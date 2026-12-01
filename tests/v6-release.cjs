const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const url = process.env.PHOENIXES_URL || 'http://127.0.0.1:8394/';
const expectedVersion = process.env.PHOENIXES_VERSION || 'V6.0.40';
const output = path.resolve(process.env.PHOENIXES_QA_DIR || 'qa-v6-release');
const executablePath = process.env.CHROMIUM_PATH;
const profiles = [
  ['desktop-1080', { width: 1920, height: 1080, hasTouch: false }],
  ['desktop-2k', { width: 2560, height: 1440, hasTouch: false }],
  ['mobile-390', { width: 390, height: 844, hasTouch: true }],
  ['mobile-360', { width: 360, height: 800, hasTouch: true }],
  ['mobile-landscape', { width: 844, height: 390, hasTouch: true }],
];

function watch(page) {
  const result = { errors: [], httpErrors: [], failedRequests: [] };
  page.on('pageerror', error => result.errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') result.errors.push(message.text()); });
  page.on('response', response => { if (response.status() >= 400) result.httpErrors.push([response.status(), response.url()]); });
  page.on('requestfailed', request => {
    const failure = request.failure();
    if (failure?.errorText === 'net::ERR_ABORTED' && /card-preview\/\d{2}\.webp/.test(request.url())) return;
    result.failedRequests.push([failure?.errorText, request.url()]);
  });
  return result;
}

async function inspectGuide(frame) {
  return frame.evaluate(() => {
    const visible = node => {
      const style = getComputedStyle(node);
      const rect = node.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
    };
    const heading = document.querySelector('#field>.heading').getBoundingClientRect();
    const field = document.querySelector('#field .field-v2').getBoundingClientRect();
    return {
      title: document.title,
      footer: document.querySelector('footer span')?.textContent.trim(),
      horizontalOverflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
      brokenImages: [...document.images].filter(image => visible(image) && (!image.complete || !image.naturalWidth)).map(image => image.getAttribute('src')),
      fieldGap: +(field.top - heading.bottom).toFixed(1),
      fieldWidth: +field.width.toFixed(1),
      targets: [...document.querySelectorAll('button,a,summary')].filter(visible).map(node => {
        const rect = node.getBoundingClientRect();
        return { text: (node.textContent || node.getAttribute('aria-label') || '').trim().slice(0, 40), width: Math.round(rect.width), height: Math.round(rect.height) };
      }).filter(item => item.width < 40 || item.height < 40),
    };
  });
}

async function runProfile(browser, name, profile) {
  const context = await browser.newContext({
    viewport: { width: profile.width, height: profile.height },
    screen: { width: profile.width, height: profile.height },
    isMobile: profile.hasTouch,
    hasTouch: profile.hasTouch,
    deviceScaleFactor: profile.hasTouch ? 3 : 1,
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  const diagnostics = watch(page);
  await page.addInitScript(() => {
    localStorage.setItem('phoenixes-portable', JSON.stringify({ 1: 1 }));
    localStorage.setItem('phoenixes-round', JSON.stringify([1]));
  });
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction(() => window.phoenixesIntroDone === true);
  assert.equal(await page.locator('.footer-version').innerText(), expectedVersion);

  const header = await page.evaluate(() => {
    const box = selector => {
      const rect = document.querySelector(selector).getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, width: rect.width, height: rect.height };
    };
    return { viewport: innerWidth, logo: box('.brand-logo'), book: box('#book'), guide: box('#guide'), duel: box('#duel') };
  });
  assert(header.logo.right <= header.book.left || header.logo.bottom <= header.book.top, 'Logo overlaps the collection button');
  assert(header.book.right <= header.guide.left + 1, 'Header buttons overlap');
  assert(header.guide.right <= header.duel.left + 1, 'Guide and duel links overlap');
  assert(header.duel.right <= header.viewport + 1 && header.duel.height >= 44, 'Duel link is clipped or too short');
  await page.screenshot({ path: path.join(output, `${name}-home.png`) });

  const storageBefore = await page.evaluate(() => [localStorage.getItem('phoenixes-portable'), localStorage.getItem('phoenixes-round')]);
  await page.getByRole('button', { name: '遊玩指南', exact: true }).click();
  const frameElement = page.locator('#guide-frame');
  await frameElement.waitFor({ state: 'visible' });
  await page.waitForFunction(() => document.getElementById('guide-frame').contentDocument?.title === '遊玩指南 — PHOENIXES V6.0');
  const frame = page.frames().find(item => /guide\.html/.test(item.url()));
  assert(frame, 'Guide iframe did not load');
  await frame.waitForLoadState('load');
  await frame.evaluate(() => document.fonts?.ready);
  await frame.evaluate(() => document.querySelectorAll('img').forEach(image => { image.loading = 'eager'; }));
  for (const section of await frame.locator('main section').all()) {
    await section.scrollIntoViewIfNeeded();
    await frame.waitForTimeout(35);
  }
  await frame.locator('footer').scrollIntoViewIfNeeded();
  await frame.waitForFunction(() => [...document.images].every(image => image.complete));

  const guide = await inspectGuide(frame);
  assert.equal(guide.title, '遊玩指南 — PHOENIXES V6.0');
  assert(guide.footer?.includes(expectedVersion), 'Guide footer version mismatch');
  assert.equal(guide.horizontalOverflow, 0);
  assert.deepEqual(guide.brokenImages, []);
  assert(guide.fieldGap < 32 && guide.fieldGap > -60, `Unexpected battlefield heading gap: ${guide.fieldGap}`);

  await frame.locator('.zone-tabs [data-zone="vacation"]').click();
  assert.match(await frame.locator('.zone-detail').innerText(), /休假區/);
  await frame.locator('#turn details.rule-detail').first().locator('summary').click();
  await frame.locator('.phase').nth(3).click();
  assert.match(await frame.locator('.phase-detail').innerText(), /戰鬥階段/);
  await frame.locator('[data-battle="2"]').click();
  await frame.locator('#attack-button').click();
  await frame.waitForFunction(() => document.querySelector('#enemy-lp')?.textContent === 'LP 7000');
  await frame.locator('#field').scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(output, `${name}-guide-field.png`) });

  await frame.locator('[data-guide-close]').click();
  await page.waitForFunction(() => document.getElementById('guide-panel').hidden);
  const storageAfter = await page.evaluate(() => [localStorage.getItem('phoenixes-portable'), localStorage.getItem('phoenixes-round')]);
  assert.deepEqual(storageAfter, storageBefore);
  assert.equal(await page.locator('main').getAttribute('inert'), null);
  assert.equal(await page.locator('#stage').evaluate(node => node.classList.contains('paused')), false);
  const audio = await page.evaluate(() => window.phoenixesAudio?.debug?.());
  assert((audio?.history || []).filter(item => item.type === 'bgm').length <= 1, 'Guide navigation duplicated BGM');

  assert.deepEqual(diagnostics.errors, []);
  assert.deepEqual(diagnostics.httpErrors, []);
  assert.deepEqual(diagnostics.failedRequests, []);
  await context.close();
  return { header, guide, storagePreserved: true, bgmStarts: (audio?.history || []).filter(item => item.type === 'bgm').length, diagnostics };
}

(async () => {
  await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ executablePath, headless: true });
  const report = { url, profiles: {} };
  try {
    for (const [name, profile] of profiles) report.profiles[name] = await runProfile(browser, name, profile);
  } finally {
    await browser.close();
  }
  await fs.writeFile(path.join(output, 'report.json'), `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report, null, 2));
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

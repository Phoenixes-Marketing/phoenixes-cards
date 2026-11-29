const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const url = process.env.GUIDE_URL || 'http://127.0.0.1:8410/guide.html';
const label = process.env.GUIDE_QA_LABEL || 'draft-04';
const output = path.resolve(process.env.GUIDE_QA_DIR || 'qa-guide-draft-04', label);
const executablePath = process.env.CHROMIUM_PATH;
const profiles = [
  ['desktop-1440x900', { width: 1440, height: 900, isMobile: false, hasTouch: false }],
  ['mobile-390x844', { width: 390, height: 844, isMobile: false, hasTouch: true }],
  ['mobile-360x800', { width: 360, height: 800, isMobile: false, hasTouch: true }],
];

async function inspectPage(page) {
  return page.evaluate(() => {
    const visible = node => {
      const style = getComputedStyle(node);
      const rect = node.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
    };
    const brokenImages = [...document.images]
      .filter(image => visible(image) && (!image.complete || image.naturalWidth === 0))
      .map(image => image.getAttribute('src'));
    const smallTargets = [...document.querySelectorAll('a,button,summary')]
      .filter(visible)
      .map(node => {
        const rect = node.getBoundingClientRect();
        return { text: (node.textContent || node.getAttribute('aria-label') || '').trim().slice(0, 60), width: Math.round(rect.width), height: Math.round(rect.height) };
      })
      .filter(item => item.width < 40 || item.height < 40);
    const overflowing = [...document.querySelectorAll('body *')]
      .map(node => {
        const rect = node.getBoundingClientRect();
        return { tag: node.tagName.toLowerCase(), id: node.id, className: String(node.className || '').slice(0, 80), left: Math.round(rect.left), right: Math.round(rect.right), width: Math.round(rect.width) };
      })
      .filter(item => item.left < -1 || item.right > innerWidth + 1)
      .slice(0, 20);
    return {
      title: document.title,
      viewport: { width: innerWidth, height: innerHeight },
      document: { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight },
      horizontalOverflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
      brokenImages,
      smallTargets,
      overflowing,
      sections: [...document.querySelectorAll('main section')].map(section => section.id).filter(Boolean),
    };
  });
}

async function exerciseGuide(page) {
  const result = {};
  await page.locator('a[href="#strategy"]').click();
  await page.waitForFunction(() => Math.abs(document.querySelector('#strategy').getBoundingClientRect().top) < 140);
  result.strategyJump = true;

  await page.locator('#queen-action').click();
  result.queen = await page.locator('#queen-result').innerText();
  await page.waitForTimeout(260);
  result.queenLpMid = await page.locator('#queen-lp').innerText();
  await page.waitForFunction(() => document.querySelector('#queen-lp')?.textContent === 'LP 6000');
  result.queenLpFinal = await page.locator('#queen-lp').innerText();

  for (let step = 0; step < 3; step += 1) await page.locator('#combo-action').click();
  result.combo = await page.locator('#combo-result').innerText();

  await page.locator('#trap-action').click();
  result.trap = await page.locator('#trap-result').innerText();

  await page.locator('.zone-tabs [data-zone="vacation"]').click();
  result.zone = await page.locator('.zone-detail').innerText();

  await page.locator('.phase').nth(3).click();
  result.phase = await page.locator('.phase-detail').innerText();

  await page.locator('[data-card="19"]').first().click();
  result.cardDialog = {
    open: await page.locator('#card-view').evaluate(node => node.open),
    image: await page.locator('#large-card').getAttribute('src'),
  };
  await page.locator('#close-card').click();

  await page.locator('[data-battle="2"]').click();
  await page.locator('#attack-button').click();
  await page.waitForFunction(() => document.querySelector('#enemy-lp')?.textContent === 'LP 7000');
  result.battle = {
    lp: await page.locator('#enemy-lp').innerText(),
    text: await page.locator('.result').innerText(),
  };
  return result;
}

(async () => {
  await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ executablePath, headless: true });
  const report = { url, label, profiles: {} };
  try {
    for (const [name, profile] of profiles) {
      const context = await browser.newContext({
        viewport: { width: profile.width, height: profile.height },
        screen: { width: profile.width, height: profile.height },
        isMobile: profile.isMobile,
        hasTouch: profile.hasTouch,
        reducedMotion: name.startsWith('desktop') ? 'no-preference' : 'reduce',
      });
      const page = await context.newPage();
      const errors = [];
      const failedRequests = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      page.on('requestfailed', request => failedRequests.push([request.failure()?.errorText, request.url()]));
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.evaluate(() => document.fonts?.ready);
      if (/guide\.html(?:$|[?#])/.test(url)) {
        for (const section of await page.locator('main section').all()) {
          await section.scrollIntoViewIfNeeded();
          await page.waitForTimeout(40);
        }
        await page.locator('#top').scrollIntoViewIfNeeded();
      }
      await page.screenshot({ path: path.join(output, `${name}-full.png`), fullPage: true });
      const layout = await inspectPage(page);
      let interactions = null;
      if (/guide\.html(?:$|[?#])/.test(url)) interactions = await exerciseGuide(page);
      report.profiles[name] = { layout, interactions, errors, failedRequests };
      await context.close();
    }
  } finally {
    await browser.close();
  }
  await fs.writeFile(path.join(output, 'report.json'), `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report, null, 2));
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

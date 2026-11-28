const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium,webkit}=require(process.env.PLAYWRIGHT_PATH||'playwright');

const base=process.env.PHOENIXES_URL||'http://127.0.0.1:8394/';
const url=new URL('index.html',base).href;
const output=process.env.PHOENIXES_QA_DIR||path.resolve(__dirname,'..','.qa-v541-compat');
const report={allowed:{},blocked:{},fallback:{},webkit:{}};

function monitor(page){const result={errors:[],warnings:[],httpErrors:[],failed:[]};page.on('pageerror',error=>result.errors.push(error.message));page.on('console',message=>{if(message.type()==='error')result.errors.push(message.text());if(message.type()==='warning')result.warnings.push(message.text())});page.on('response',response=>{if(response.status()>=400)result.httpErrors.push([response.status(),response.url()])});page.on('requestfailed',request=>{const failure=request.failure()?.errorText;if(failure==='net::ERR_ABORTED'&&new URL(request.url()).pathname.includes('/card-preview/'))return;result.failed.push([failure,request.url()])});return result}
const audio=page=>page.evaluate(()=>window.phoenixesAudio.debug());
const introCount=debug=>debug.history.filter(item=>item.type==='sfx'&&item.id==='intro').length;
const bgmCount=debug=>debug.history.filter(item=>item.type==='bgm').length;
async function waitForIntroEnd(page){await page.waitForFunction(()=>window.phoenixesIntroDone&&!document.getElementById('intro-cover'),null,{timeout:10000})}
async function readPngSize(buffer){assert.equal(buffer.subarray(1,4).toString(),'PNG');return {width:buffer.readUInt32BE(16),height:buffer.readUInt32BE(20)}}

async function testAllowed(){
  const browser=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required'],executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const context=await browser.newContext({viewport:{width:1366,height:850}}),page=await context.newPage(),events=monitor(page),started=Date.now();await page.goto(url);
    await page.waitForSelector('#intro-cover');assert.equal((await audio(page)).context,'missing');assert.equal((await audio(page)).bgmPlaying,false);const semantics=await page.locator('#intro-cover').evaluate(element=>({tag:element.tagName,label:element.getAttribute('aria-label'),hidden:element.getAttribute('aria-hidden'),tabIndex:element.tabIndex}));assert.deepEqual(semantics,{tag:'DIV',label:null,hidden:'true',tabIndex:-1});
    await page.mouse.click(20,20);await page.keyboard.press('Escape');await page.keyboard.press('Enter');await page.keyboard.press('Space');assert.equal(await page.locator('#intro-cover').count(),1,'intro must not be skippable');
    await waitForIntroEnd(page);const elapsed=Date.now()-started;assert(elapsed>=1800,`intro ended too early: ${elapsed}ms`);await page.waitForFunction(()=>window.phoenixesAudio.debug().context==='running'&&window.phoenixesAudio.debug().bgmPlaying);
    await page.evaluate(async()=>{await Promise.all(Array.from({length:8},()=>window.phoenixesAudio.unlock({timeout:200})));for(let i=0;i<4;i++)window.dispatchEvent(new PageTransitionEvent('pageshow'))});await page.waitForTimeout(200);
    const debug=await audio(page);assert.equal(introCount(debug),0);assert.equal(bgmCount(debug),1);assert.equal(debug.preset.cues.intro.on,false);assert.equal(debug.preset.master,90);assert.equal(debug.preset.cues.click.volume,35);assert.equal(debug.preset.cues.inspect.volume,30);
    const html=await (await page.request.get(url)).text();assert(!html.includes('略過開場動畫'));assert(!html.includes('輕觸畫面啟動音效'));
    const manifestResponse=await page.request.get(new URL('manifest.webmanifest',base).href);assert.equal(manifestResponse.status(),200);const manifest=await manifestResponse.json();assert.equal(manifest.id,'./');assert.equal(manifest.start_url,'./');assert.equal(manifest.scope,'./');assert.equal(manifest.display,'browser');
    for(const [file,width,height] of [['assets/ui/apple-touch-icon-180.png',180,180],['assets/ui/icon-192.png',192,192],['assets/ui/icon-512.png',512,512],['assets/ui/icon-maskable-512.png',512,512]]){const response=await page.request.get(new URL(file,base).href);assert.equal(response.status(),200);assert.match(response.headers()['content-type']||'',/image\/png/);assert.deepEqual(await readPngSize(await response.body()),{width,height})}
    await page.evaluate(()=>{localStorage.setItem('phoenixes-portable','{"7":true}');localStorage.setItem('phoenixes-round','{"drawn":[7]}')});await page.reload();await waitForIntroEnd(page);assert.deepEqual(await page.evaluate(()=>[localStorage.getItem('phoenixes-portable'),localStorage.getItem('phoenixes-round')]),['{"7":true}','{"drawn":[7]}']);assert.equal(await page.evaluate(async()=>('serviceWorker'in navigator)?(await navigator.serviceWorker.getRegistrations()).length:0),0);
    await page.screenshot({path:path.join(output,'desktop-allowed.png'),fullPage:true});assert.deepEqual(events.errors,[]);assert.deepEqual(events.httpErrors,[]);assert.deepEqual(events.failed,[]);report.allowed={elapsed,semantics,introCount:introCount(debug),bgmCount:bgmCount(debug),context:debug.context,manifest,events};await context.close();
  }finally{await browser.close()}
}

async function testBlockedThenGesture(){
  const browser=await chromium.launch({headless:true,args:['--autoplay-policy=document-user-activation-required'],executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});await context.addInitScript(()=>{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;let allowed=false;class BlockedAudioContext extends AC{constructor(...args){super(...args);super.suspend()}resume(){return allowed?super.resume():new Promise(()=>{})}}for(const type of ['pointerdown','pointerup','touchend','click','keydown'])window.addEventListener(type,()=>{allowed=true},{capture:true,once:true});Object.defineProperty(window,'AudioContext',{value:BlockedAudioContext,configurable:true});if(window.webkitAudioContext)Object.defineProperty(window,'webkitAudioContext',{value:BlockedAudioContext,configurable:true})});
    const page=await context.newPage(),events=monitor(page);await page.goto(url);await page.waitForSelector('#intro-cover');const before=Date.now();const automatic=await page.evaluate(()=>window.phoenixesAudio.unlock({timeout:90}));const returnedIn=Date.now()-before;assert.equal(automatic,false);assert(returnedIn<500,`blocked resume hung for ${returnedIn}ms`);assert.equal((await audio(page)).bgmPlaying,false);
    await page.touchscreen.tap(24,24);await page.waitForFunction(()=>window.phoenixesAudio.debug().context==='running'&&window.phoenixesAudio.debug().bgmPlaying,null,{timeout:5000});assert.equal(await page.locator('#intro-cover').count(),1,'touch unlock must not skip intro');await waitForIntroEnd(page);const after=await audio(page);assert.equal(introCount(after),0);const playedBefore=introCount(after);await page.touchscreen.tap(30,30);await page.waitForTimeout(200);assert.equal(introCount(await audio(page)),playedBefore,'expired intro must not replay');assert.equal(bgmCount(await audio(page)),1);
    await page.screenshot({path:path.join(output,'mobile-blocked-then-unlocked.png'),fullPage:true});assert.deepEqual(events.errors,[]);assert.deepEqual(events.httpErrors,[]);assert.deepEqual(events.failed,[]);report.blocked={automatic,returnedIn,afterGestureContext:after.context,introCount:introCount(after),bgmCount:bgmCount(after),events};await context.close();
  }finally{await browser.close()}
}

async function testFallback(){
  const browser=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required'],executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const context=await browser.newContext({viewport:{width:800,height:700}}),page=await context.newPage(),events=monitor(page);await page.route(/\.ogg(?:\?.*)?$/,route=>route.fulfill({status:200,contentType:'audio/ogg',body:'invalid ogg for fallback test'}));await page.goto(url);await waitForIntroEnd(page);await page.mouse.click(20,20);await page.waitForFunction(()=>window.phoenixesAudio.debug().formats.some(item=>item.key.startsWith('bgm:')&&item.format==='m4a'),null,{timeout:10000});await waitForIntroEnd(page);const debug=await audio(page);assert(debug.formats.length>=12);assert(debug.formats.every(item=>item.format==='m4a'));assert.equal(bgmCount(debug),1);assert.equal(introCount(debug),0);assert.deepEqual(events.errors,[]);assert.deepEqual(events.httpErrors,[]);assert.deepEqual(events.failed,[]);report.fallback={decoded:debug.formats.length,formats:[...new Set(debug.formats.map(item=>item.format))],introCount:introCount(debug),bgmCount:bgmCount(debug)};await context.close();
  }finally{await browser.close()}
}

async function testWebkit(){
  let browser;try{browser=await webkit.launch({headless:true});const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),page=await context.newPage(),events=monitor(page);await page.goto(url);await page.waitForSelector('#intro-cover');await page.touchscreen.tap(24,24);await waitForIntroEnd(page);await page.waitForFunction(()=>['running','missing'].includes(window.phoenixesAudio.debug().context),null,{timeout:5000});const debug=await audio(page);assert(debug.context==='missing'||debug.bgmPlaying);report.webkit={available:true,context:debug.context,bgmPlaying:debug.bgmPlaying,introCount:introCount(debug),events};await context.close()}catch(error){report.webkit={available:false,reason:String(error.message||error).split('\n')[0]}}finally{await browser?.close()}
}

(async()=>{await fs.mkdir(output,{recursive:true});await testAllowed();await testBlockedThenGesture();await testFallback();await testWebkit();await fs.writeFile(path.join(output,'report.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2))})().catch(error=>{console.error(error);process.exitCode=1});

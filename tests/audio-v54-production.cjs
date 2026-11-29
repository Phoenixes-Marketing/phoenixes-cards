const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const expectedPreset=require('../audio-v54/preset.json').settings;

const base=process.env.PHOENIXES_URL||'http://127.0.0.1:8394/';
const url=new URL('index.html',base).href;
const output=process.env.PHOENIXES_QA_DIR||path.resolve(__dirname,'..','.qa-audio-v54-production');

function monitor(page){const report={errors:[],warnings:[],httpErrors:[],failed:[]};page.on('pageerror',e=>report.errors.push(e.message));page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text());if(m.type()==='warning')report.warnings.push(m.text())});page.on('response',r=>{if(r.status()>=400)report.httpErrors.push([r.status(),r.url()])});page.on('requestfailed',r=>report.failed.push([r.failure()?.errorText,r.url()]));return report}
async function waitIntro(page){await page.waitForFunction(()=>!document.getElementById('intro-cover'),null,{timeout:10000})}
async function unlock(page){assert.equal(await page.evaluate(()=>window.phoenixesAudio.unlock()),false);await page.mouse.click(20,20);await page.waitForFunction(()=>window.phoenixesAudio.debug().context==='running'&&window.phoenixesAudio.debug().bgmPlaying)}
function chargeEvents(debug){return debug.history.filter(item=>item.type==='sfx'&&item.id==='charge')}

async function partialMouseGesture(page){
  const box=await page.locator('#pack').boundingBox();assert(box);const x=box.x+box.width/2,y=box.y+box.height*.72;
  await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,y-135,{steps:12});await page.waitForTimeout(250);
  let debug=await page.evaluate(()=>window.phoenixesAudio.debug());assert.equal(chargeEvents(debug).length,1);assert.equal(chargeEvents(debug)[0].loop,false);assert(debug.active.some(node=>node.cue==='charge'&&!node.loop));
  await page.waitForTimeout(1800);debug=await page.evaluate(()=>window.phoenixesAudio.debug());assert.equal(chargeEvents(debug).length,1);assert(chargeEvents(debug)[0].endedAt>0);
  await page.mouse.up();await page.waitForFunction(()=>window.phoenixesPackProgress===0);return debug;
}

async function quickFullMouseGesture(page){
  const box=await page.locator('#pack').boundingBox();assert(box);const x=box.x+box.width/2,y=box.y+box.height*.72;
  await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,y-360,{steps:6});
  await page.waitForFunction(()=>window.phoenixesAudio.debug().history.some(item=>item.type==='sfx'&&item.id==='tear'),{timeout:8000});
  const during=await page.evaluate(()=>window.phoenixesAudio.debug()),charges=chargeEvents(during);assert.equal(charges.length,2);assert.equal(charges[1].endedAt,0);assert(during.active.some(node=>node.cue==='charge'));assert(during.active.some(node=>node.cue==='tear'));assert(during.active.some(node=>node.cue==='burst'));
  await page.waitForFunction(()=>state==='reveal',{timeout:12000});await page.waitForFunction(()=>{const h=window.phoenixesAudio.debug().history;return h.filter(x=>x.id==='charge').at(-1)?.endedAt&&h.filter(x=>x.id==='tear').at(-1)?.endedAt&&h.filter(x=>x.id==='burst').at(-1)?.endedAt});
  const completed=await page.evaluate(()=>window.phoenixesAudio.debug()),recent=id=>completed.history.filter(item=>item.type==='sfx'&&item.id===id).at(-1);assert(recent('charge').endedAt-recent('charge').startedAt>1100);assert(recent('tear').endedAt-recent('tear').startedAt>650);assert(recent('burst').endedAt-recent('burst').startedAt>1750);assert.equal(completed.history.some(item=>item.id==='fly'),false);
  return completed;
}

async function touchGesture(page){
  const box=await page.locator('#pack').boundingBox();assert(box);const x=box.x+box.width/2,y=box.y+box.height*.72,cdp=await page.context().newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});for(let i=1;i<=10;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-13.5*i,id:1}]});await page.waitForTimeout(16)}await page.waitForTimeout(250);
  const held=await page.evaluate(()=>window.phoenixesAudio.debug());assert.equal(chargeEvents(held).length,1);assert.equal(chargeEvents(held)[0].loop,false);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await page.waitForFunction(()=>window.phoenixesPackProgress===0);await page.waitForFunction(()=>window.phoenixesAudio.debug().history.find(item=>item.type==='sfx'&&item.id==='charge')?.endedAt>0);
}

(async()=>{
  await fs.mkdir(output,{recursive:true});const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined}),result={};
  try{
    const desktop=await browser.newContext({viewport:{width:1366,height:850}}),page=await desktop.newPage(),desktopReport=monitor(page);await page.goto(url);await waitIntro(page);await unlock(page);
    const preset=await page.evaluate(()=>window.phoenixesAudio.preset);assert.equal(await page.locator('.footer-version').textContent(),process.env.PHOENIXES_VERSION||'V6.0.38');assert.deepEqual(preset,expectedPreset);
    const names=['intro-i','click-b','charge-f','tear-c','burst-f','flip-b','srcharge-c','sr-b','srfast-d','inspect-b','book-a','next-d'];const files=names.map(name=>`audio-lab-b3/sfx/${name}.ogg`).concat('audio-lab-b3/bgm/bgm-h.ogg',...names.map(name=>`audio-v54/fallback/sfx/${name}.m4a`),'audio-v54/fallback/bgm/bgm-h.m4a');for(const file of files){const response=await page.request.get(new URL(file,base).href);assert.equal(response.status(),200,file)}
    const partial=await partialMouseGesture(page),completed=await quickFullMouseGesture(page);await page.evaluate(()=>revealAll());await page.waitForFunction(()=>state==='done');const afterReveal=await page.evaluate(()=>window.phoenixesAudio.debug());assert(afterReveal.history.some(item=>item.id==='flip'||item.id==='srfast'));const collection=await page.evaluate(()=>({testing,ownedCount:Object.keys(owned).length,storage:localStorage.getItem('phoenixes-portable')}));assert.equal(Object.keys(JSON.parse(collection.storage||'{}')).length,4,JSON.stringify(collection));
    await page.screenshot({path:path.join(output,'desktop-v54.png'),fullPage:true});assert.deepEqual(desktopReport.errors,[]);assert.deepEqual(desktopReport.httpErrors,[]);assert.deepEqual(desktopReport.failed,[]);result.desktop={partialChargeCount:chargeEvents(partial).length,fullChargeCount:chargeEvents(completed).length,opening:await page.evaluate(()=>window.phoenixesOpeningMetrics),browser:desktopReport};await desktop.close();

    const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),mobilePage=await mobile.newPage(),mobileReport=monitor(mobilePage);await mobilePage.goto(url);await waitIntro(mobilePage);await unlock(mobilePage);await touchGesture(mobilePage);await mobilePage.screenshot({path:path.join(output,'mobile-v542.png'),fullPage:true});assert.deepEqual(mobileReport.errors,[]);assert.deepEqual(mobileReport.httpErrors,[]);assert.deepEqual(mobileReport.failed,[]);result.mobile={chargeCount:chargeEvents(await mobilePage.evaluate(()=>window.phoenixesAudio.debug())).length,browser:mobileReport};await mobile.close();
  }finally{await browser.close()}
  await fs.writeFile(path.join(output,'report.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
})().catch(error=>{console.error(error);process.exitCode=1});

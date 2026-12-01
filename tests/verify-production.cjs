const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const vm = require('node:vm');
const root = path.resolve(__dirname,'..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const exists = p => fs.existsSync(path.join(root,p));
const inventory = JSON.parse(read('docs/PRODUCTION-ASSETS.json'));
const expected = process.env.PHOENIXES_VERSION || inventory.version;
const listed = new Set(inventory.files.map(e=>e.path));
const baseline = process.argv.includes('--baseline');
for(const e of inventory.files){
  assert(exists(e.path),'Missing inventory file: '+e.path);
  if(baseline){
    const b=fs.readFileSync(path.join(root,e.path));
    const hash=crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
    assert.equal(hash,e.gitBlob,'Baseline blob changed: '+e.path);
    assert.equal(b.length,e.bytes,'Baseline byte count changed: '+e.path);
  }
}
const index=read('index.html'),guide=read('guide.html'),audio=read('audio-v54/audio.js'),preset=JSON.parse(read('audio-v54/preset.json'));
assert(index.includes(expected),'Main version missing');
const navFontHref = index.match(/href="([^"]*family=Noto\+Serif\+TC:wght@600&amp;text=[^"]+)"/)[1];
const navGlyphs = new URL(navFontHref.replaceAll('&amp;', '&')).searchParams.get('text');
const navMarkup = index.match(/<div class="header-actions">([\s\S]*?)<\/div>/)[1];
for (const [, label] of navMarkup.matchAll(/>([^<>]+)<\/(?:button|a)>/g)) {
  for (const glyph of label) assert(navGlyphs.includes(glyph), 'Missing navigation font glyph: '+glyph);
}
assert(guide.includes(expected),'Guide version missing');
assert(guide.includes('main{container-type:inline-size}\nmain .guide-minor-divider')&&guide.includes('width:72cqw;max-width:100%'),'Guide divider reference regression');
assert(guide.includes('id="v6038-guide-final-polish"')&&guide.includes('--guide-demo-card-width:clamp(65px,14vw,132px)'),'Guide shared teaching card scale missing');
assert((guide.match(/class="guide-demo-card-art"/g)||[]).length===3&&(guide.match(/class="q70-position-art guide-demo-card-art"/g)||[]).length===3,'Guide teaching card wrappers missing');
assert(index.includes('flipSingleFace(slot,')&&index.includes('flipSingleFace(hero,')&&index.includes('flipHalfFrames(false,true,side)'),'Single-plane flip regression');
assert(guide.includes('id="v6037-desktop-hero-fit"')&&guide.includes('--guide-hero-width:min('),'Desktop guide responsive hero regression');
assert(!index.includes('openingTurn')&&!index.includes('if(opening&&i>1'),'Fixed opening-time background throttling reintroduced');
assert(index.includes('status.backgroundCadenceMs')&&index.includes('measureLoad(now)'),'Adaptive synchronized background scheduler missing');
// V6.0.35: prevent reintroduction of removed pack-mouth smoke; retain background mist and ray burst.
for(const token of ['phoenixesWakeSmoke','phoenixesFlowReady','phoenixesSmokeState','openingSmoke2d','smokeAlpha','requestPackEnergy','goldFlow','purpleFlow','id="packEnergy"']) assert(!index.includes(token),'Removed mouth smoke/legacy canvas reintroduced: '+token);
for(const token of ['assets/vfx-purple/mist.webp','phoenixesMouthBurst','vfx-rays-fallback','premultipliedAlpha:true','status.rayFrames++','class="pack-energy"']) assert(index.includes(token),'Missing VFX compatibility/anchor: '+token);
for(const key of ['phoenixes-portable','phoenixes-round']) assert(index.includes(key),'Collection key missing: '+key);
const direct=/(?<![\w-])(?:assets|guide-ui|phoenixes-hero-v3|cards|card-preview|audio-v54|audio-lab-b3)\/[a-zA-Z0-9_.\/-]+\.(?:webp|png|jpg|jpeg|svg|js|json|ogg|m4a)\b/g;
for(const match of [index,guide,audio,read('manifest.webmanifest')].join('\n').matchAll(direct)){
  assert(exists(match[0]),'Missing direct reference: '+match[0]);
  assert(listed.has(match[0]),'Update asset inventory: '+match[0]);
}
for(let i=0;i<=40;i++){
  const id=String(i).padStart(2,'0');
  for(const p of ['cards/'+id+'.png','card-preview/'+id+'.webp']) assert(listed.has(p)&&exists(p),'Missing card: '+p);
}
const settings=preset.settings;
for(const [id,cue] of Object.entries(settings.cues)){
  const name=id+'-'+cue.variant;
  assert(listed.has('audio-lab-b3/sfx/'+name+'.ogg')&&exists('audio-lab-b3/sfx/'+name+'.ogg'),'Missing OGG: '+name);
  if(cue.on) assert(listed.has('audio-v54/fallback/sfx/'+name+'.m4a')&&exists('audio-v54/fallback/sfx/'+name+'.m4a'),'Missing AAC: '+name);
}
for(const p of ['audio-lab-b3/bgm/bgm-'+settings.bgm.variant+'.ogg','audio-v54/fallback/bgm/bgm-'+settings.bgm.variant+'.m4a']) assert(listed.has(p)&&exists(p),'Missing BGM: '+p);
for(const [name,html] of [['index.html',index],['guide.html',guide]]){
  let n=0;
  for(const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)){
    const attrs=match[1],code=match[2];
    if(/\bsrc\s*=/.test(attrs)||/\btype\s*=\s*["'](?:application\/(?:json|ld\+json)|module|importmap)["']/i.test(attrs)||!code.trim()) continue;
    new vm.Script(code,{filename:name+':script-'+(++n)});
  }
}
new vm.Script(audio,{filename:'audio-v54/audio.js'});
console.log('Static production checks passed: '+inventory.files.length+' inventoried files; '+expected+(baseline?' (baseline hashes verified)':'')+'. This is not browser QA.');

(()=>{
'use strict';
const preset={
  master:100,muted:false,
  cues:{
    intro:{on:true,volume:40,variant:'i',delay:0,rate:.9},click:{on:true,volume:35,variant:'b',delay:0,rate:1},charge:{on:true,volume:50,variant:'f',delay:0,rate:1},tear:{on:true,volume:60,variant:'c',delay:0,rate:1},burst:{on:true,volume:60,variant:'f',delay:0,rate:1},fly:{on:false,volume:10,variant:'b',delay:0,rate:1.35},flip:{on:true,volume:35,variant:'b',delay:0,rate:1},srcharge:{on:true,volume:40,variant:'c',delay:0,rate:1},sr:{on:true,volume:30,variant:'b',delay:250,rate:.7},srfast:{on:true,volume:35,variant:'d',delay:0,rate:.8},inspect:{on:true,volume:30,variant:'b',delay:0,rate:.7},book:{on:true,volume:30,variant:'a',delay:0,rate:.8},next:{on:true,volume:32,variant:'d',delay:0,rate:1}
  },
  bgm:{on:true,volume:100,variant:'h'}
};
const base='./audio-lab-b3',fallback='./audio-v54/fallback',assetVersion='5.4.2',buffers=new Map(),loading=new Map(),active=new Set(),activeByCue=new Map(),history=[];
let ctx,master,sfxBus,bgmBus,limiter,bgmSource,bgmStarting,chargeAttempt=null,chargeGesture=false,introPlayed=false,introWindow=null,introSource=null,introStarting=null,resumeAttempts=0;
const sfxUrls=id=>[{url:`${base}/sfx/${id}-${preset.cues[id].variant}.ogg?v=${assetVersion}`,format:'ogg'},{url:`${fallback}/sfx/${id}-${preset.cues[id].variant}.m4a?v=${assetVersion}`,format:'m4a'}];
const bgmUrls=()=>[{url:`${base}/bgm/bgm-${preset.bgm.variant}.ogg?v=${assetVersion}`,format:'ogg'},{url:`${fallback}/bgm/bgm-${preset.bgm.variant}.m4a?v=${assetVersion}`,format:'m4a'}];
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));

function makeContext(){
  if(ctx)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  ctx=new AC();master=ctx.createGain();sfxBus=ctx.createGain();bgmBus=ctx.createGain();limiter=ctx.createDynamicsCompressor();
  limiter.threshold.value=-8;limiter.knee.value=12;limiter.ratio.value=5;limiter.attack.value=.004;limiter.release.value=.18;
  master.gain.value=preset.muted?0:preset.master/100;bgmBus.gain.value=preset.bgm.volume/100*.42;sfxBus.connect(master);bgmBus.connect(master);master.connect(limiter);limiter.connect(ctx.destination);
  ctx.addEventListener?.('statechange',()=>{if(ctx.state==='running')onRunning()});return true;
}
async function load(key,urls){
  if(buffers.has(key))return buffers.get(key);if(loading.has(key))return loading.get(key);
  const promise=(async()=>{let lastError;for(const candidate of urls){try{const response=await fetch(candidate.url);if(!response.ok)throw new Error(`${candidate.url} HTTP ${response.status}`);const data=await response.arrayBuffer(),buffer=await ctx.decodeAudioData(data);const decoded={buffer,url:candidate.url,format:candidate.format};buffers.set(key,decoded);return decoded}catch(error){lastError=error}}throw lastError||new Error(`${key} audio unavailable`)})().finally(()=>loading.delete(key));
  loading.set(key,promise);return promise;
}
function remember(type,id,node,extra={}){const item={type,id,startedAt:performance.now(),endedAt:0,...extra};history.push(item);if(history.length>120)history.shift();node.record=item;return item}
function register(id,node){active.add(node);if(!activeByCue.has(id))activeByCue.set(id,new Set());activeByCue.get(id).add(node);node.source.onended=()=>{node.ended=true;if(node.record)node.record.endedAt=performance.now();active.delete(node);const list=activeByCue.get(id);if(list){list.delete(node);if(!list.size)activeByCue.delete(id)}}}
function shapeCharge(node,progress,direction){
  if(!ctx||node.ended)return;const cue=preset.cues.charge,p=Math.max(0,Math.min(1,progress)),now=ctx.currentTime;
  const volume=cue.volume/100*(.15+.85*Math.pow(p,.72)),rate=cue.rate*(direction<0?.55+.35*p:.72+.48*p),brightness=650+11850*Math.pow(p,1.35);
  node.gain.gain.setTargetAtTime(volume,now,.025);node.source.playbackRate.setTargetAtTime(rate,now,.025);node.filter.frequency.setTargetAtTime(brightness,now,.035);node.progress=p;node.direction=direction;
}
async function startCharge(attempt){
  if(!await unlock())return;const cue=preset.cues.charge,key=`sfx:charge:${cue.variant}`;
  try{
    const decoded=await load(key,sfxUrls('charge'));if(ctx.state!=='running'||attempt!==chargeAttempt)return;
    const {buffer,url,format}=decoded,source=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();source.buffer=buffer;source.loop=false;filter.type='lowpass';source.connect(filter);filter.connect(gain);gain.connect(sfxBus);
    const node={source,gain,filter,cue:'charge',ended:false,progress:attempt.progress,direction:1};attempt.node=node;gain.gain.setValueAtTime(.0001,ctx.currentTime);filter.frequency.setValueAtTime(650,ctx.currentTime);shapeCharge(node,attempt.progress,attempt.direction);remember('sfx','charge',node,{loop:false,bufferDuration:buffer.duration,format,url});register('charge',node);source.start();
  }catch(error){console.warn('Charge audio unavailable',error)}
}
function charge(progress){
  const p=Math.max(0,Math.min(1,Number(progress)||0));
  if(p>.015&&!chargeGesture){chargeGesture=true;chargeAttempt={progress:p,last:p,direction:1,node:null};startCharge(chargeAttempt)}
  const attempt=chargeAttempt;if(attempt){const delta=p-attempt.last;if(delta>.003)attempt.direction=1;else if(delta<-.003)attempt.direction=-1;attempt.last=p;attempt.progress=p;if(attempt.node)shapeCharge(attempt.node,p,attempt.direction)}
  if(p<.015&&chargeGesture){chargeGesture=false;if(attempt?.node)shapeCharge(attempt.node,0,-1);chargeAttempt=null}
}
function releaseCharge(){const attempt=chargeAttempt;if(attempt?.node)shapeCharge(attempt.node,1,1);chargeAttempt=null;chargeGesture=false}

async function playCue(id,delay=0,pan=0,offset=0,needsUnlock=true){
  const cue=preset.cues[id];if(!cue?.on||(needsUnlock&&!await unlock()))return false;
  const list=activeByCue.get(id);if(list?.size>=5)return false;
  try{
    const key=`sfx:${id}:${cue.variant}`,decoded=await load(key,sfxUrls(id));if(ctx.state!=='running')return false;
    const {buffer,url,format}=decoded,offsetMs=typeof offset==='function'?offset():offset,bufferOffset=Math.max(0,offsetMs/1000*cue.rate);if(!Number.isFinite(bufferOffset)||bufferOffset>=buffer.duration-.01)return false;
    const source=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();source.buffer=buffer;source.playbackRate.value=cue.rate;filter.type='lowpass';filter.frequency.value=id==='tear'||id==='flip'?13000:id==='click'?10000:16000;source.connect(filter);filter.connect(gain);
    let end=gain;if(ctx.createStereoPanner&&pan){const p=ctx.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));gain.connect(p);end=p}end.connect(sfxBus);
    const at=ctx.currentTime+Math.max(0,(delay+cue.delay)/1000),duration=(buffer.duration-bufferOffset)/Math.max(.01,cue.rate),volume=cue.volume/100;gain.gain.setValueAtTime(.0001,at);gain.gain.linearRampToValueAtTime(volume,at+Math.min(.035,duration*.12));gain.gain.setValueAtTime(volume,at+Math.max(.04,duration-.07));gain.gain.linearRampToValueAtTime(.0001,at+duration);
    const node={source,gain,cue:id,ended:false};remember('sfx',id,node,{loop:false,bufferDuration:buffer.duration,playbackDuration:duration,scheduledDelay:Math.max(0,at-ctx.currentTime),offsetMs,format,url});register(id,node);source.start(at,bufferOffset);if(id==='intro')introSource=node;return true;
  }catch(error){console.warn(`${id} audio unavailable`,error);return false}
}
const emit=(id,delay=0,pan=0)=>playCue(id,delay,pan);
async function playBgm(){
  if(!preset.bgm.on||bgmSource||!ctx||ctx.state!=='running'||document.hidden)return false;if(bgmStarting)return bgmStarting;
  bgmStarting=(async()=>{try{const decoded=await load(`bgm:${preset.bgm.variant}`,bgmUrls());if(bgmSource||ctx.state!=='running'||document.hidden)return false;const {buffer,url,format}=decoded,source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;source.loopStart=0;source.loopEnd=buffer.duration;source.connect(bgmBus);source.start();bgmSource=source;source.onended=()=>{if(bgmSource===source)bgmSource=null};history.push({type:'bgm',id:preset.bgm.variant,startedAt:performance.now(),loop:true,bufferDuration:buffer.duration,format,url});return true}catch(error){console.warn('Background audio unavailable',error);return false}finally{bgmStarting=null}})();return bgmStarting;
}
function tryStartIntro(){
  if(introPlayed||introStarting||!introWindow||!ctx||ctx.state!=='running')return false;if(performance.now()>=introWindow.end){introPlayed=true;introWindow=null;return false}
  introStarting=playCue('intro',0,0,()=>introWindow?Math.max(0,performance.now()-introWindow.start):Infinity,false).then(started=>{if(started||!introWindow||performance.now()>=introWindow.end)introPlayed=true;return started}).finally(()=>{introStarting=null});return introStarting;
}
function introStart({startedAt=performance.now(),duration=3200}={}){const start=Number.isFinite(startedAt)?startedAt:performance.now();introWindow={start,end:start+Math.max(0,duration)};if(ctx?.state==='running')tryStartIntro();else unlock({timeout:450})}
function introEnd(){introWindow=null;introPlayed=true;if(introSource&&!introSource.ended){try{introSource.source.stop()}catch{}}introSource=null}
function onRunning(){playBgm();tryStartIntro()}
async function unlock({timeout=700}={}){
  if(!makeContext())return false;if(ctx.state==='running'){onRunning();return true}
  let resume;resumeAttempts++;try{resume=Promise.resolve(ctx.resume())}catch{return false}
  resume.then(()=>{if(ctx.state==='running')onRunning()}).catch(()=>{});
  await Promise.race([resume.catch(()=>false),wait(timeout)]);if(ctx.state==='running'){onRunning();return true}return false;
}
function debug(){return {context:ctx?.state||'missing',preset,active:[...active].map(node=>({cue:node.cue,ended:node.ended,loop:!!node.source.loop,progress:node.progress??null,direction:node.direction??0})),history:history.map(item=>({...item})),chargeGesture,bgmPlaying:!!bgmSource,bgmStarting:!!bgmStarting,introPlayed,introActive:!!introWindow,resumeAttempts,formats:[...buffers.entries()].map(([key,value])=>({key,format:value.format,url:value.url}))}}

window.phoenixesAudio={preset,unlock,emit,charge,releaseCharge,introStart,introEnd,debug};
const trustedUnlock=event=>{if(event.isTrusted)unlock({timeout:1200})};
for(const type of ['pointerdown','pointerup','touchend','click','keydown'])document.addEventListener(type,trustedUnlock,{capture:true,passive:true});
document.addEventListener('click',event=>{const button=event.target.closest('button');if(!button||button.closest('.slot')||button.id==='pack')return;emit('click')},true);
document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden)ctx.suspend().catch(()=>{});else unlock({timeout:700})});
window.addEventListener('pageshow',()=>{if(ctx)unlock({timeout:700})});

if(makeContext()){
  const selected=Object.keys(preset.cues).filter(id=>preset.cues[id].on).map(id=>load(`sfx:${id}:${preset.cues[id].variant}`,sfxUrls(id)));selected.push(load(`bgm:${preset.bgm.variant}`,bgmUrls()));Promise.allSettled(selected);
  if(window.phoenixesIntroAudioWindow)introStart(window.phoenixesIntroAudioWindow);else unlock({timeout:450});
}
})();

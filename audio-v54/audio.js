(()=>{
'use strict';
const preset={
  "master": 90,
  "muted": false,
  "cues": {
    "intro": {
      "on": false,
      "volume": 40,
      "variant": "i",
      "delay": 0,
      "rate": 0.9
    },
    "click": {
      "on": true,
      "volume": 35,
      "variant": "b",
      "delay": 0,
      "rate": 1
    },
    "charge": {
      "on": true,
      "volume": 40,
      "variant": "f",
      "delay": 0,
      "rate": 1
    },
    "tear": {
      "on": true,
      "volume": 45,
      "variant": "c",
      "delay": 0,
      "rate": 1
    },
    "burst": {
      "on": true,
      "volume": 50,
      "variant": "f",
      "delay": 0,
      "rate": 1
    },
    "fly": {
      "on": false,
      "volume": 10,
      "variant": "b",
      "delay": 0,
      "rate": 1.35
    },
    "flip": {
      "on": true,
      "volume": 30,
      "variant": "b",
      "delay": 0,
      "rate": 1
    },
    "srcharge": {
      "on": true,
      "volume": 40,
      "variant": "c",
      "delay": 0,
      "rate": 1
    },
    "sr": {
      "on": true,
      "volume": 30,
      "variant": "b",
      "delay": 250,
      "rate": 0.7
    },
    "srfast": {
      "on": true,
      "volume": 30,
      "variant": "d",
      "delay": 0,
      "rate": 0.8
    },
    "inspect": {
      "on": true,
      "volume": 30,
      "variant": "b",
      "delay": 0,
      "rate": 0.7
    },
    "book": {
      "on": true,
      "volume": 30,
      "variant": "a",
      "delay": 0,
      "rate": 0.8
    },
    "next": {
      "on": true,
      "volume": 15,
      "variant": "d",
      "delay": 0,
      "rate": 1
    }
  },
  "bgm": {
    "on": true,
    "volume": 110,
    "variant": "h"
  }
};
const lifecycleRefined=true;
const targetEQ=Object.freeze({"charge":{"lowpass":4500,"frequency":3200,"db":-4.5,"q":0.9,"volume":40},"tear":{"lowpass":5500,"frequency":3500,"db":-5,"q":1,"volume":45},"burst":{"lowpass":6500,"frequency":3400,"db":-4,"q":0.9,"volume":50}});
const base='./audio-lab-b3',fallback='./audio-v54/fallback',assetVersion='5.4.2',buffers=new Map(),loading=new Map(),active=new Set(),activeByCue=new Map(),history=[];
const mobileMix=matchMedia('(pointer: coarse) and (hover: none)').matches;
const targeted=mobileMix,overlapControl=mobileMix,balanced=mobileMix;
const mix=Object.freeze(mobileMix?{profile:'mobile',headroom:.75,presenceHz:3600,presenceDb:-2.2,shelfHz:4200,shelfDb:-3.5,paperHz:9000,clickHz:6800,otherHz:11000,chargeHz:8200}:{profile:'desktop',headroom:.90,presenceHz:3600,presenceDb:-.5,shelfHz:6500,shelfDb:-1.5,paperHz:11000,clickHz:8500,otherHz:12500,chargeHz:10500});
let ctx,master,sfxBus,bgmBus,limiter,outputGate,presence,shelf,openingBus,bgmSource,bgmStarting,chargeAttempt=null,chargeGesture=false,introPlayed=false,introWindow=null,introSource=null,introStarting=null,resumeAttempts=0;
let backgrounded=document.hidden,gateTarget=backgrounded||lifecycleRefined?0:1,fadeTimer=0,lifecycleEpoch=0;
let gestureSeen=false,preloadStarted=false;const rawAudio=new Map();
const foreground=()=>!backgrounded&&!document.hidden;
const sfxUrls=id=>[{url:`${base}/sfx/${id}-${preset.cues[id].variant}.ogg?v=${assetVersion}`,format:'ogg'},{url:`${fallback}/sfx/${id}-${preset.cues[id].variant}.m4a?v=${assetVersion}`,format:'m4a'}];
const bgmUrls=()=>[{url:`${base}/bgm/bgm-${preset.bgm.variant}.ogg?v=${assetVersion}`,format:'ogg'},{url:`${fallback}/bgm/bgm-${preset.bgm.variant}.m4a?v=${assetVersion}`,format:'m4a'}];
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));

function makeContext(){
  if(ctx)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  ctx=new AC();master=ctx.createGain();sfxBus=ctx.createGain();bgmBus=ctx.createGain();limiter=ctx.createDynamicsCompressor();outputGate=ctx.createGain();
  presence=ctx.createBiquadFilter();presence.type='peaking';presence.frequency.value=mix.presenceHz;presence.Q.value=.8;presence.gain.value=mix.presenceDb;
  shelf=ctx.createBiquadFilter();shelf.type='highshelf';shelf.frequency.value=mix.shelfHz;shelf.gain.value=mix.shelfDb;
  // Keep ordinary sounds below the compressor threshold; safety compression is not a true-peak guarantee.
  limiter.threshold.value=-2.5;limiter.knee.value=3;limiter.ratio.value=12;limiter.attack.value=.003;limiter.release.value=.12;
  master.gain.value=preset.muted?0:preset.master/100*mix.headroom;bgmBus.gain.value=lifecycleRefined?0:preset.bgm.volume/100*.42;outputGate.gain.value=gateTarget*.92;
  sfxBus.connect(master);bgmBus.connect(master);master.connect(presence);presence.connect(shelf);shelf.connect(limiter);limiter.connect(outputGate);outputGate.connect(ctx.destination);
  if(overlapControl){openingBus=ctx.createGain();openingBus.gain.value=1;openingBus.connect(sfxBus)}
  ctx.addEventListener?.('statechange',()=>{if(ctx.state==='running')onRunning();else if(lifecycleRefined){gateTarget=0;rampParam(outputGate.gain,0,0)}});return true;
}
function readAudio(url){
  if(!lifecycleRefined)return fetch(url).then(response=>{if(!response.ok)throw new Error(url+' HTTP '+response.status);return response.arrayBuffer()});
  if(!rawAudio.has(url)){const request=fetch(url).then(response=>{if(!response.ok)throw new Error(url+' HTTP '+response.status);return response.arrayBuffer()}).catch(error=>{rawAudio.delete(url);throw error});rawAudio.set(url,request)}
  return rawAudio.get(url).then(data=>data.slice(0));
}
function selectedAudio(){return [...Object.keys(preset.cues).filter(id=>preset.cues[id].on).map(id=>({key:'sfx:'+id+':'+preset.cues[id].variant,urls:sfxUrls(id)})),{key:'bgm:'+preset.bgm.variant,urls:bgmUrls()}]}
function preloadSelected(){if(preloadStarted)return;preloadStarted=true;Promise.allSettled(selectedAudio().map(x=>load(x.key,x.urls)))}
async function load(key,urls){
  if(buffers.has(key))return buffers.get(key);if(loading.has(key))return loading.get(key);
  const promise=(async()=>{let lastError;for(const candidate of urls){try{const data=await readAudio(candidate.url),buffer=await ctx.decodeAudioData(data);if(lifecycleRefined)rawAudio.delete(candidate.url);const decoded={buffer,url:candidate.url,format:candidate.format};buffers.set(key,decoded);return decoded}catch(error){lastError=error}}throw lastError||new Error(`${key} audio unavailable`)})().finally(()=>loading.delete(key));
  loading.set(key,promise);return promise;
}
function remember(type,id,node,extra={}){const item={type,id,startedAt:performance.now(),endedAt:0,...extra};history.push(item);if(history.length>120)history.shift();node.record=item;return item}
function isOpeningCue(id){return Object.prototype.hasOwnProperty.call(targetEQ,id)}
function openingCount(){return [...active].filter(n=>isOpeningCue(n.cue)&&!n.ended).length}
let openingTarget=1;
function rebalanceOpening(){if(!openingBus)return;const n=openingCount();const next=n>=3?.62:n===2?.78:1;if(next===openingTarget)return;openingTarget=next;rampParam(openingBus.gain,next,next<openingBus.gain.value?.018:.14)}
function routeCue(id,input,gain){const e=targeted?targetEQ[id]:null;if(!e){input.connect(gain);return}const eq=ctx.createBiquadFilter();eq.type='peaking';eq.frequency.value=e.frequency;eq.Q.value=e.q;eq.gain.value=e.db;input.connect(eq);eq.connect(gain)}
function register(id,node){active.add(node);if(!activeByCue.has(id))activeByCue.set(id,new Set());activeByCue.get(id).add(node);if(overlapControl&&isOpeningCue(id))rebalanceOpening();node.source.onended=()=>{node.ended=true;if(node.record)node.record.endedAt=performance.now();active.delete(node);const list=activeByCue.get(id);if(list){list.delete(node);if(!list.size)activeByCue.delete(id)}if(overlapControl&&isOpeningCue(id))rebalanceOpening()}}
function shapeCharge(node,progress,direction){
  if(!ctx||node.ended)return;const cue=preset.cues.charge,p=Math.max(0,Math.min(1,progress)),now=ctx.currentTime;
  const volume=cue.volume/100*(.15+.85*Math.pow(p,.72)),rate=cue.rate*(direction<0?.55+.35*p:.72+.48*p),brightness=650+((targeted?targetEQ.charge.lowpass:mix.chargeHz)-650)*Math.pow(p,1.35);
  node.gain.gain.setTargetAtTime(volume,now,.025);node.source.playbackRate.setTargetAtTime(rate,now,.025);node.filter.frequency.setTargetAtTime(brightness,now,.035);node.progress=p;node.direction=direction;
}
async function startCharge(attempt){
  if(!foreground()||!await unlock())return;const cue=preset.cues.charge,key=`sfx:charge:${cue.variant}`;
  try{
    const decoded=await load(key,sfxUrls('charge'));if(!foreground()||ctx.state!=='running'||attempt!==chargeAttempt)return;
    const {buffer,url,format}=decoded,source=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();source.buffer=buffer;source.loop=false;filter.type='lowpass';filter.Q.value=.707;source.connect(filter);routeCue('charge',filter,gain);gain.connect(openingBus||sfxBus);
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

async function playCue(id,delay=0,pan=0,offset=0,needsUnlock=true,volumeOverride=null){
  const cue=preset.cues[id];if(!foreground()||!cue?.on||(needsUnlock&&!await unlock()))return false;
  const list=activeByCue.get(id);if(list?.size>=5)return false;
  try{
    const key=`sfx:${id}:${cue.variant}`,decoded=await load(key,sfxUrls(id));if(!foreground()||ctx.state!=='running')return false;
    const {buffer,url,format}=decoded,offsetMs=typeof offset==='function'?offset():offset,bufferOffset=Math.max(0,offsetMs/1000*cue.rate);if(!Number.isFinite(bufferOffset)||bufferOffset>=buffer.duration-.01)return false;
    const source=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();source.buffer=buffer;source.playbackRate.value=cue.rate;filter.type='lowpass';filter.frequency.value=Math.min(ctx.sampleRate*.45,(targeted&&isOpeningCue(id))?targetEQ[id].lowpass:id==='tear'||id==='flip'?mix.paperHz:id==='click'?mix.clickHz:mix.otherHz);filter.Q.value=.707;source.connect(filter);routeCue(id,filter,gain);
    let end=gain;if(ctx.createStereoPanner&&pan){const p=ctx.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));gain.connect(p);end=p}end.connect(openingBus&&isOpeningCue(id)?openingBus:sfxBus);
    const at=ctx.currentTime+Math.max(0,(delay+cue.delay)/1000),duration=(buffer.duration-bufferOffset)/Math.max(.01,cue.rate),volume=(volumeOverride??cue.volume)/100;
    const attack=Math.min(id==='click'||id==='flip'||id==='tear'?.018:.035,duration*.18),release=Math.min(.085,duration*.35);
    gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(volume,at+attack);gain.gain.setValueAtTime(volume,at+Math.max(attack,duration-release));gain.gain.linearRampToValueAtTime(0,at+duration);
    const node={source,gain,cue:id,ended:false};remember('sfx',id,node,{loop:false,bufferDuration:buffer.duration,playbackDuration:duration,scheduledDelay:Math.max(0,at-ctx.currentTime),offsetMs,format,url});register(id,node);source.start(at,bufferOffset);if(id==='intro')introSource=node;return true;
  }catch(error){console.warn(`${id} audio unavailable`,error);return false}
}
const emit=(id,delay=0,pan=0)=>playCue(id,delay,pan);
// V6.0.26: same Book A cue; independent guide-control level for the existing mobile mix.
const emitGuideControl=()=>playCue('book',0,0,0,true,mobileMix?20:30);
async function playBgm(){
  if(!preset.bgm.on||(lifecycleRefined&&!gestureSeen)||bgmSource||!ctx||ctx.state!=='running'||!foreground())return false;if(bgmStarting)return bgmStarting;
  bgmStarting=(async()=>{try{const decoded=await load(`bgm:${preset.bgm.variant}`,bgmUrls());if(bgmSource||ctx.state!=='running'||!foreground())return false;const {buffer,url,format}=decoded,source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;source.loopStart=0;source.loopEnd=buffer.duration;source.connect(bgmBus);if(lifecycleRefined){const now=ctx.currentTime;bgmBus.gain.cancelScheduledValues(now);bgmBus.gain.setValueAtTime(0,now);bgmBus.gain.linearRampToValueAtTime(preset.bgm.volume/100*.42,now+1.8)}source.start();bgmSource=source;source.onended=()=>{if(bgmSource===source)bgmSource=null};history.push({type:'bgm',id:preset.bgm.variant,startedAt:performance.now(),loop:true,bufferDuration:buffer.duration,format,url});return true}catch(error){console.warn('Background audio unavailable',error);return false}finally{bgmStarting=null}})();return bgmStarting;
}
function tryStartIntro(){
  if(lifecycleRefined||!foreground()||introPlayed||introStarting||!introWindow||!ctx||ctx.state!=='running')return false;if(performance.now()>=introWindow.end){introPlayed=true;introWindow=null;return false}
  introStarting=playCue('intro',0,0,()=>introWindow?Math.max(0,performance.now()-introWindow.start):Infinity,false).then(started=>{if(started||!introWindow||performance.now()>=introWindow.end)introPlayed=true;return started}).finally(()=>{introStarting=null});return introStarting;
}
function introStart({startedAt=performance.now(),duration=3200}={}){if(lifecycleRefined){introPlayed=true;introWindow=null;return}const start=Number.isFinite(startedAt)?startedAt:performance.now();introWindow={start,end:start+Math.max(0,duration)};if(ctx?.state==='running')tryStartIntro();else unlock({timeout:450})}
function rampParam(param,target,seconds){const now=ctx.currentTime;if(typeof param.cancelAndHoldAtTime==='function'){try{param.cancelAndHoldAtTime(now)}catch{const value=param.value;param.cancelScheduledValues(now);param.setValueAtTime(value,now)}}else{const value=param.value;param.cancelScheduledValues(now);param.setValueAtTime(value,now)}if(seconds>0)param.linearRampToValueAtTime(target,now+seconds);else param.setValueAtTime(target,now)}
function fadeStop(node,seconds=.035){if(!node||node.ended)return;try{rampParam(node.gain.gain,0,seconds);node.source.stop(ctx.currentTime+seconds+.005)}catch{}}
function introEnd(){introWindow=null;introPlayed=true;fadeStop(introSource);introSource=null}
function onRunning(){if(!foreground()||(lifecycleRefined&&!gestureSeen))return;if(gateTarget!==1){gateTarget=1;rampParam(outputGate.gain,.92,lifecycleRefined?.32:.09)}playBgm();tryStartIntro()}
function setBackground(hidden){
  if(lifecycleRefined){
    if(hidden===backgrounded)return;
    backgrounded=hidden;const epoch=++lifecycleEpoch;clearTimeout(fadeTimer);fadeTimer=0;if(!ctx)return;
    if(!hidden){if(ctx.state!=='running'){gateTarget=0;rampParam(outputGate.gain,0,0)}unlock({timeout:700});return}
    gateTarget=0;rampParam(outputGate.gain,0,ctx.state==='running'?.12:0);
    // Do not explicitly suspend/close the audio device. OS may still interrupt/freeze it.
    fadeTimer=setTimeout(()=>{fadeTimer=0;if(epoch!==lifecycleEpoch||foreground())return;
      rampParam(outputGate.gain,0,0);
      for(const node of active){try{node.source.stop()}catch{}}
      chargeAttempt=null;chargeGesture=false;
    },160);
    return;
  }
  if(hidden===backgrounded&&(!hidden||fadeTimer))return;
  backgrounded=hidden;const epoch=++lifecycleEpoch;clearTimeout(fadeTimer);fadeTimer=0;if(!ctx)return;
  if(!hidden){unlock({timeout:700});return}
  gateTarget=0;rampParam(outputGate.gain,0,ctx.state==='running'?.06:0);
  // A backgrounded browser may freeze immediately; schedule the fade on the audio clock first.
  // Retain BGM source for a seamless resume, discard outdated one-shots only after muting.
  fadeTimer=setTimeout(()=>{
    fadeTimer=0;if(epoch!==lifecycleEpoch||foreground())return;
    rampParam(outputGate.gain,0,0);
    for(const node of active){try{node.source.stop()}catch{}}
    chargeAttempt=null;chargeGesture=false;
    if(ctx.state==='running')ctx.suspend().then(()=>{if(epoch!==lifecycleEpoch&&foreground())unlock({timeout:700})}).catch(()=>{});
  },90);
}
async function unlock({timeout=700}={}){
  if(!foreground()||(lifecycleRefined&&!gestureSeen)||!makeContext())return false;if(lifecycleRefined)preloadSelected();if(ctx.state==='running'){onRunning();return true}
  let resume;resumeAttempts++;try{resume=Promise.resolve(ctx.resume())}catch{return false}
  resume.then(()=>{if(ctx.state==='running')onRunning()}).catch(()=>{});
  await Promise.race([resume.catch(()=>false),wait(timeout)]);if(ctx.state==='running'&&foreground()){onRunning();return true}return false;
}
function debug(){return {context:ctx?.state||'missing',audioSessionStatus,preset,active:[...active].map(node=>({cue:node.cue,ended:node.ended,loop:!!node.source.loop,progress:node.progress??null,direction:node.direction??0})),history:history.map(item=>({...item})),chargeGesture,bgmPlaying:!!bgmSource,bgmStarting:!!bgmStarting,introPlayed,introActive:!!introWindow,resumeAttempts,lifecycle:lifecycleRefined?{gestureSeen,contextCreated:!!ctx,fadeInSeconds:1.8,gateTarget,explicitSuspend:false}:null,targeted:targeted?{mode:'H',settings:targetEQ,balanced,overlapControl,openingTarget,openingCount:openingCount()}:null,mix:{...mix,gateTarget,backgrounded,limiterThreshold:limiter?.threshold.value,limiterRatio:limiter?.ratio.value,masterGain:master?.gain.value},formats:[...buffers.entries()].map(([key,value])=>({key,format:value.format,url:value.url}))}}

window.phoenixesAudio={preset,unlock,emit,emitGuideControl,charge,releaseCharge,introStart,introEnd,debug};
let audioSessionStatus='not-attempted';
// V6.0.21: only on a trusted iOS gesture, before creating/resuming Web Audio.
function configureIOSPlayback(nav){
  if(audioSessionStatus!=='not-attempted')return;
  try{
    const ios=/iPhone|iPad|iPod/i.test(nav.userAgent)||(nav.platform==='MacIntel'&&nav.maxTouchPoints>1);
    if(!ios){audioSessionStatus='not-ios';return}
    const session=nav.audioSession;
    if(!session){audioSessionStatus='unsupported';return}
    session.type='playback';
    audioSessionStatus=session.type==='playback'?'playback':'not-applied';
  }catch{audioSessionStatus='failed'}
}
const trustedUnlock=event=>{if(!event.isTrusted)return;if(lifecycleRefined){if(event.type==='pointerdown'&&event.pointerType!=='mouse')return;gestureSeen=true;if(foreground())configureIOSPlayback(navigator)}unlock({timeout:1200})};
for(const type of ['pointerdown','pointerup','touchend','click','keydown'])document.addEventListener(type,trustedUnlock,{capture:true,passive:true});
document.addEventListener('click',event=>{const button=event.target.closest('button');if(!button||button.closest('.slot')||button.id==='pack')return;emit('click')},true);
document.addEventListener('visibilitychange',()=>setBackground(document.hidden));
window.addEventListener('pagehide',()=>setBackground(true));
window.addEventListener('pageshow',()=>{if(backgrounded!==document.hidden)setBackground(document.hidden);else if(foreground())unlock({timeout:700})});

if(lifecycleRefined){
  // Download only, not decode or start any audio device before a trusted user gesture.
  Promise.allSettled(selectedAudio().map(x=>readAudio(x.urls[0].url)));
}else if(makeContext()){
  const selected=Object.keys(preset.cues).filter(id=>preset.cues[id].on).map(id=>load(`sfx:${id}:${preset.cues[id].variant}`,sfxUrls(id)));selected.push(load(`bgm:${preset.bgm.variant}`,bgmUrls()));Promise.allSettled(selected);
  if(window.phoenixesIntroAudioWindow)introStart(window.phoenixesIntroAudioWindow);else unlock({timeout:450});
}
})();

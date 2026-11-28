(()=>{
'use strict';
const preset={
  master:100,muted:false,
  cues:{
    intro:{on:true,volume:30,variant:'i',delay:0,rate:.9},click:{on:true,volume:20,variant:'b',delay:0,rate:1},charge:{on:true,volume:50,variant:'f',delay:0,rate:1},tear:{on:true,volume:60,variant:'c',delay:0,rate:1},burst:{on:true,volume:60,variant:'f',delay:0,rate:1},fly:{on:false,volume:10,variant:'b',delay:0,rate:1.35},flip:{on:true,volume:35,variant:'b',delay:0,rate:1},srcharge:{on:true,volume:40,variant:'c',delay:0,rate:1},sr:{on:true,volume:30,variant:'b',delay:250,rate:.7},srfast:{on:true,volume:35,variant:'d',delay:0,rate:.8},inspect:{on:true,volume:20,variant:'b',delay:0,rate:.7},book:{on:true,volume:30,variant:'a',delay:0,rate:.8},next:{on:true,volume:32,variant:'d',delay:0,rate:1}
  },
  bgm:{on:true,volume:100,variant:'h'}
};
const base='./audio-lab-b3',buffers=new Map(),loading=new Map(),active=new Set(),activeByCue=new Map(),history=[];
let ctx,master,sfxBus,bgmBus,limiter,bgmSource,unlocking,chargeAttempt=null,chargeGesture=false,introPlayed=false;
const sfxUrl=id=>`${base}/sfx/${id}-${preset.cues[id].variant}.ogg`,bgmUrl=()=>`${base}/bgm/bgm-${preset.bgm.variant}.ogg`;

function makeContext(){
  if(ctx)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  ctx=new AC();master=ctx.createGain();sfxBus=ctx.createGain();bgmBus=ctx.createGain();limiter=ctx.createDynamicsCompressor();
  limiter.threshold.value=-8;limiter.knee.value=12;limiter.ratio.value=5;limiter.attack.value=.004;limiter.release.value=.18;
  master.gain.value=preset.muted?0:preset.master/100;bgmBus.gain.value=preset.bgm.volume/100*.42;sfxBus.connect(master);bgmBus.connect(master);master.connect(limiter);limiter.connect(ctx.destination);return true;
}
async function load(key,url){
  if(buffers.has(key))return buffers.get(key);if(loading.has(key))return loading.get(key);
  const promise=fetch(url).then(response=>{if(!response.ok)throw new Error(`${url} HTTP ${response.status}`);return response.arrayBuffer()}).then(data=>ctx.decodeAudioData(data)).then(buffer=>{buffers.set(key,buffer);loading.delete(key);return buffer}).catch(error=>{loading.delete(key);throw error});loading.set(key,promise);return promise;
}
function remember(type,id,node,extra={}){const item={type,id,startedAt:performance.now(),endedAt:0,...extra};history.push(item);if(history.length>120)history.shift();node.record=item;return item}
function register(id,node){active.add(node);if(!activeByCue.has(id))activeByCue.set(id,new Set());activeByCue.get(id).add(node);node.source.onended=()=>{node.ended=true;node.record.endedAt=performance.now();active.delete(node);const list=activeByCue.get(id);if(list){list.delete(node);if(!list.size)activeByCue.delete(id)}}}
function shapeCharge(node,progress,direction){
  if(!ctx||node.ended)return;const cue=preset.cues.charge,p=Math.max(0,Math.min(1,progress)),now=ctx.currentTime;
  const volume=cue.volume/100*(.15+.85*Math.pow(p,.72)),rate=cue.rate*(direction<0?.55+.35*p:.72+.48*p),brightness=650+11850*Math.pow(p,1.35);
  node.gain.gain.setTargetAtTime(volume,now,.025);node.source.playbackRate.setTargetAtTime(rate,now,.025);node.filter.frequency.setTargetAtTime(brightness,now,.035);node.progress=p;node.direction=direction;
}
async function startCharge(attempt){
  if(!await unlock())return;const cue=preset.cues.charge,key=`sfx:charge:${cue.variant}`;
  try{
    const buffer=await load(key,sfxUrl('charge')),source=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();source.buffer=buffer;source.loop=false;filter.type='lowpass';source.connect(filter);filter.connect(gain);gain.connect(sfxBus);
    const node={source,gain,filter,cue:'charge',ended:false,progress:attempt.progress,direction:1};attempt.node=node;gain.gain.setValueAtTime(.0001,ctx.currentTime);filter.frequency.setValueAtTime(650,ctx.currentTime);shapeCharge(node,attempt.progress,attempt.direction);remember('sfx','charge',node,{loop:false,bufferDuration:buffer.duration});register('charge',node);source.start();
  }catch(error){console.warn('Charge audio unavailable',error)}
}
function charge(progress){
  const p=Math.max(0,Math.min(1,Number(progress)||0));
  if(p>.015&&!chargeGesture){chargeGesture=true;chargeAttempt={progress:p,last:p,direction:1,node:null};startCharge(chargeAttempt)}
  const attempt=chargeAttempt;if(attempt){const delta=p-attempt.last;if(delta>.003)attempt.direction=1;else if(delta<-.003)attempt.direction=-1;attempt.last=p;attempt.progress=p;if(attempt.node)shapeCharge(attempt.node,p,attempt.direction)}
  if(p<.015&&chargeGesture){chargeGesture=false;if(attempt?.node)shapeCharge(attempt.node,0,-1);chargeAttempt=null}
}
function releaseCharge(){const attempt=chargeAttempt;if(attempt?.node)shapeCharge(attempt.node,1,1);chargeAttempt=null;chargeGesture=false}

async function emit(id,delay=0,pan=0){
  const cue=preset.cues[id];if(!cue?.on||!await unlock())return false;
  const list=activeByCue.get(id);if(list?.size>=5)return false;
  try{
    const key=`sfx:${id}:${cue.variant}`,buffer=await load(key,sfxUrl(id)),source=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();source.buffer=buffer;source.playbackRate.value=cue.rate;filter.type='lowpass';filter.frequency.value=id==='tear'||id==='flip'?11000:id==='click'?8500:12500;source.connect(filter);filter.connect(gain);
    let end=gain;if(ctx.createStereoPanner&&pan){const p=ctx.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));gain.connect(p);end=p}end.connect(sfxBus);
    const at=ctx.currentTime+Math.max(0,(delay+cue.delay)/1000),duration=buffer.duration/Math.max(.01,cue.rate),volume=cue.volume/100;gain.gain.setValueAtTime(.0001,at);gain.gain.linearRampToValueAtTime(volume,at+Math.min(.035,duration*.12));gain.gain.setValueAtTime(volume,at+Math.max(.04,duration-.07));gain.gain.linearRampToValueAtTime(.0001,at+duration);
    const node={source,gain,cue:id,ended:false};remember('sfx',id,node,{loop:false,bufferDuration:buffer.duration,playbackDuration:duration,scheduledDelay:Math.max(0,at-ctx.currentTime)});register(id,node);source.start(at);return true;
  }catch(error){console.warn(`${id} audio unavailable`,error);return false}
}
async function playBgm(){
  if(!preset.bgm.on||bgmSource||!ctx||ctx.state!=='running'||document.hidden)return;
  try{const buffer=await load(`bgm:${preset.bgm.variant}`,bgmUrl()),source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;source.connect(bgmBus);source.start();bgmSource=source;source.onended=()=>{if(bgmSource===source)bgmSource=null};history.push({type:'bgm',id:preset.bgm.variant,startedAt:performance.now(),loop:true})}catch(error){console.warn('Background audio unavailable',error)}
}
async function unlock(){
  if(!makeContext())return false;if(unlocking)return unlocking;
  unlocking=(async()=>{try{await ctx.resume();if(ctx.state!=='running')return false;playBgm();return true}catch{return false}finally{unlocking=null}})();return unlocking;
}
function debug(){return {context:ctx?.state||'missing',preset,active:[...active].map(node=>({cue:node.cue,ended:node.ended,loop:!!node.source.loop,progress:node.progress??null,direction:node.direction??0})),history:history.map(item=>({...item})),chargeGesture,bgmPlaying:!!bgmSource}}

window.phoenixesAudio={preset,unlock,emit,charge,releaseCharge,debug};
for(const type of ['pointerdown','keydown','touchstart'])document.addEventListener(type,unlock,{capture:true,passive:true});
document.addEventListener('click',event=>{const button=event.target.closest('button');if(!button||button.id==='intro-cover'||button.closest('.slot')||button.id==='pack')return;emit('click')},true);
document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden)ctx.suspend();else ctx.resume().then(playBgm)});

if(makeContext()){
  const selected=Object.keys(preset.cues).filter(id=>preset.cues[id].on).map(id=>load(`sfx:${id}:${preset.cues[id].variant}`,sfxUrl(id)));selected.push(load(`bgm:${preset.bgm.variant}`,bgmUrl()));Promise.allSettled(selected);
  if(ctx.state==='running'){introPlayed=true;emit('intro');playBgm()}
}
})();

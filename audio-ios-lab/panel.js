(()=>{
const {mode,codec}=window.iosLabMode,api=window.phoenixesAudio,main=document.querySelector('main');
const root=document.createElement('aside');root.id='ios-audio-lab';root.innerHTML=`<button id="ioslab-toggle" type="button">♫ 音質比較 · ${mode}</button><section id="ioslab-panel"><h2>iPhone 音質比較</h2><p>V5.4.3 畫面與原音效 · A–H 比較 · 收藏獨立</p><div class="ioslab-grid"><a data-mode="A">A 現行版</a><a data-mode="B">B 柔和版</a><a data-mode="C">C 原音直出</a><a data-mode="D">D 原生 AAC</a><a data-mode="E">E 精準柔化</a><a data-mode="F">F 柔和平衡</a><a data-mode="G">G 防爆音平衡</a><a data-mode="H">H 平滑進出</a></div><p class="ioslab-note">E–G 只調蓄力／撕包／能量。E：局部 EQ；F：再降個別音量；G：再降低重疊時的輸出。其他聲音同 A。H 保留 G，關閉開場音效，第一次自然操作後音樂漸入，背景切換不主動暫停音訊裝置。</p><div class="ioslab-row"><button id="ioslab-codec">格式：${codec==='aac'?'AAC':'OGG 優先'}</button><button id="ioslab-start">開始／恢復聲音</button></div><div class="ioslab-row"><button id="ioslab-intro">重播開場</button><button id="ioslab-sr">SR 卡包（手動翻）</button><button id="ioslab-n">N 卡包</button></div><label>單項試聽<select id="ioslab-cue"><option value="intro">開場</option><option value="click">按鈕</option><option value="charge">蓄力</option><option value="tear">撕包</option><option value="burst">能量</option><option value="flip">翻牌</option><option value="srcharge">SR 蓄力</option><option value="sr">SR 揭曉</option><option value="srfast">快速 SR</option><option value="inspect">檢視</option><option value="book">圖鑑</option><option value="next">下一包</option></select></label><div class="ioslab-row"><button id="ioslab-play">試聽選取音效</button><button id="ioslab-status">更新狀態</button></div><p id="ioslab-msg" role="status"></p><p class="ioslab-note">先將手機音量調低再比較。D 模式可能受 iOS 原生音量與逐音源播放限制；若無聲請直接試聽一次。切換模式會重載頁面，不會混播。</p><button id="ioslab-close">收起面板</button></section>`;
document.body.append(root);
const css=document.createElement('style');css.textContent=`
#ios-audio-lab{position:fixed;bottom:max(58px,env(safe-area-inset-bottom));right:8px;z-index:9997;font:14px system-ui,sans-serif;color:#f0e6f5;text-align:left;max-width:calc(100vw - 16px)}
#ioslab-toggle{background:#281c3c;border:1px solid #9678ba;border-radius:12px;padding:9px 14px;box-shadow:0 4px 18px #0008}
#ioslab-panel{display:none;position:absolute;bottom:44px;right:0;width:min(360px,calc(100vw - 16px));max-height:min(70dvh,540px);overflow:auto;overscroll-behavior:contain;background:#181020f5;border:1px solid #9074b1;border-radius:14px;padding:12px;box-shadow:0 12px 40px #000b}
#ios-audio-lab.open #ioslab-panel{display:block}#ioslab-panel h2{font-size:16px;margin:0 0 8px}#ioslab-panel p{font-size:12px;line-height:1.45;margin:7px 0}
#ioslab-panel button,#ioslab-panel a,#ioslab-panel select{color:#f0e6f5;background:#2d2140;border:1px solid #6f578b;border-radius:7px;padding:8px;font:12px system-ui;text-decoration:none;cursor:pointer}
#ioslab-panel a[aria-current]{border-color:#e0c185;background:#4a3657;color:#f9e4b0}
#ioslab-panel .ioslab-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:9px}#ioslab-panel .ioslab-row{display:flex;gap:6px;margin:7px 0;flex-wrap:wrap}#ioslab-panel label{display:flex;align-items:center;gap:8px;margin-top:7px}#ioslab-panel select{flex:1;min-width:0}#ioslab-msg{color:#e5c994}#ioslab-panel .ioslab-note{color:#bcaecb}
html.intro-pending #ios-audio-lab{visibility:hidden}
`;document.head.append(css);
const q=id=>document.getElementById(id),say=s=>q('ioslab-msg').textContent=s;
if(mode==='H'){q('ioslab-cue').querySelector('option[value="intro"]').disabled=true;q('ioslab-cue').value='charge'}
function close(){root.classList.remove('open')}
function status(){const d=api.debug();say((d.bgmPlaying?'背景音樂播放中':'背景音樂未播放')+' · '+(mode==='D'?'原生音源受阻 '+d.blocked+' 次':d.context+' · '+(d.mix?.profile||''))+(d.targeted?.overlapControl?' · 三音效重疊保護':'') );}
for(const link of root.querySelectorAll('[data-mode]')){const m=link.dataset.mode;const u=new URL(location.href);u.searchParams.set('mode',m);if(m==='D')u.searchParams.delete('codec');link.href=u.href;if(m===mode)link.setAttribute('aria-current','true')}
q('ioslab-codec').disabled=mode==='D';q('ioslab-codec').onclick=()=>{const u=new URL(location.href);if(codec==='aac')u.searchParams.delete('codec');else u.searchParams.set('codec','aac');location.href=u.href};
q('ioslab-toggle').onclick=()=>{root.classList.toggle('open');status()};q('ioslab-close').onclick=close;
q('ioslab-start').onclick=()=>{api.unlock();setTimeout(status,400)};
q('ioslab-status').onclick=status;
q('ioslab-play').onclick=()=>{const id=q('ioslab-cue').value;api.unlock();Promise.resolve(api.audition?api.audition(id):api.emit(id)).then(ok=>say(ok?'試聽：'+q('ioslab-cue').selectedOptions[0].textContent:'未能播放，請再點一次'))};
function replay(){
 if(!window.iosLabCanReplay()){say('請先結束目前卡片動畫或關閉圖鑑');return}
 close();api.replayIntro();api.unlock();const html=document.documentElement;
 const cover=document.createElement('div');cover.id='intro-cover';cover.setAttribute('aria-hidden','true');cover.innerHTML='<i id="intro-backdrop"></i><span>Duel Start.</span>';document.body.insertBefore(cover,main);html.classList.add('intro-pending','intro-mounted');main.inert=true;
 const startedAt=performance.now(),duration=3200;
 api.introStart({startedAt,duration});const animations=[cover.querySelector('i').animate([{opacity:1},{opacity:0}],{duration:1000,delay:2050,easing:'cubic-bezier(.22,.65,.25,1)',fill:'both'}),cover.querySelector('span').animate([{opacity:1},{opacity:0}],{duration:600,delay:1400,easing:'ease-in-out',fill:'forwards'})];
 setTimeout(()=>{api.introEnd();animations.forEach(a=>a.cancel());cover.remove();html.classList.remove('intro-pending','intro-mounted');main.inert=false},duration)
}
q('ioslab-intro').onclick=replay;
function pack(m){if(!window.iosLabCanReplay()){say('請先結束目前卡片動畫或關閉圖鑑');return}api.unlock();close();window.iosLabPack(m).catch(e=>{root.classList.add('open');say('測試卡包未能開啟：'+e.message)})}
q('ioslab-sr').onclick=()=>pack('sr');q('ioslab-n').onclick=()=>pack('normal');
status();
})();

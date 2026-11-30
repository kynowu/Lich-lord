// ===== Boot & loop =====
function offlineProgress(){
 const now=Date.now();const cap=(8+S.rb.rv)*3600;const secs=Math.min(cap,(now-(S.last||now))/1000);
 if(secs<60)return null;
 const o={secs,s0:S.stage+'-'+S.part,l0:{...S.lv},coins:0};
 let t=0,guard=0;
 const spellDps=()=>{let d=0;for(let i=0;i<3;i++){const sp=S.eq.s[i];if(sp)d+=spellDmg(i,true)/SPELLS[sp.t].cd;}return d;};
 while(t<secs&&guard++<20000){
  const dps=(squadDps(true)+spellDps())*0.85;const idx=stageIdx(S.stage,S.part);
  const n=S.part===5?1:4+Math.min(S.part,2);const hp=enemyHp(idx)*(S.part===5?ENEMIES.captain.hp+2:n*1.1);
  const tt=Math.max(1.5,hp/dps+2.5);
  const capped=S.stage>=S.maxStage&&S.part===5;
  if(capped){ // farm the last part for the remaining time
   const rem=secs-t;const reps=Math.floor(rem/tt);const c=killCoins(idx)*(S.part===5?8+2:n)*coinMult()*reps;S.coins+=c;o.coins+=c;t=secs;buyOffline();break;}
  if(t+tt>secs)break;
  t+=tt;const c=killCoins(idx)*(S.part===5?8+2:n)*coinMult();S.coins+=c;o.coins+=c;S.stats.kills+=n;
  S.part++;if(S.part>5){S.part=1;S.stage++;}
  buyOffline();
 }
 o.s1=S.stage+'-'+S.part;return o;
}
function buyOffline(){for(let n=0;n<200;n++){const ks=['p','s','m'].sort((a,b)=>upCost(a)-upCost(b));const c=upCost(ks[0]);if(S.coins<c)break;S.coins-=c;S.lv[ks[0]]++;}}
let lastT=0,acc=0,saveT=0,autoT=0;
// adaptive quality: if the phone can't keep ~40fps, lower the canvas resolution a step (max 3 steps)
let pfT=0,pfN=0,pfSlow=0;
function perfWatch(dt){if(document.hidden)return;pfT+=dt;pfN++;if(pfT<2.5)return;const fps=pfN/pfT;pfT=0;pfN=0;
 const target=S.set.eco?26:40;if(fps<target){pfSlow++;if(pfSlow>=2&&(S.set.q||0)<3){S.set.q=(S.set.q||0)+1;pfSlow=0;resize();if(W.mode==='main'){W.lich.y=GY;buildSquad();}saveState();}}else pfSlow=0;}
function frame(ts){
 requestAnimationFrame(frame);
 let dt=Math.min(0.05,(ts-lastT)/1000||0);
 if(S.set.eco){acc+=dt;lastT=ts;if(acc<1/31)return;dt=Math.min(0.05,acc);acc=0;}else lastT=ts;
 update(dt);render();UI.tick();perfWatch(dt);
 autoT+=dt;if(autoT>0.4){autoT=0;if(W.mode==='main')autoUpgrade();}
 saveT+=dt;if(saveT>10){saveT=0;saveState();}
}
function applyOffline(){const o=offlineProgress();if(o&&o.coins>0){if(W.mode==='main')startMode('main');UI.open('offline',o);}}
async function boot(){
 const had=loadState();
 resize();bakeIcons();loadSheets();
 try{await document.fonts.load('700 28px Fredoka');}catch(e){}
 await initGfx();addEventListener('resize',()=>{resize();if(W.mode==='main'){W.lich.y=GY;buildSquad();}});
 UI.init();startMode('main');
 if(had)applyOffline();else{setTimeout(()=>UI.open('intro'),900);}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)saveState();else{if(W.mode==='main')applyOffline();checkUpdate();}});
 setTimeout(()=>checkUpdate(true),2500);
 addEventListener('pagehide',saveState);
 try{const A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(A){A.addListener('backButton',()=>{if(UI.screen)UI.close();else if(W.mode!=='main')$('#mhExit').click();else A.minimizeApp();});A.addListener('pause',saveState);}}catch(e){}
 const go=()=>{$('#load').style.opacity=0;setTimeout(()=>$('#load').remove(),500);};
 (document.fonts?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(go,500));
 requestAnimationFrame(t=>{lastT=t;requestAnimationFrame(frame);});
}
// ---------- In-app update check (GitHub releases) ----------
const UPD_API='https://api.github.com/repos/kynowu/Lich-lord/releases/latest';
let updLast=0,updPending=null;const APP_BUILD='__BUILD__';
async function myBuild(){const n=parseInt(APP_BUILD);if(n>0)return n;try{const info=await window.Capacitor.Plugins.App.getInfo();return parseInt(info.build)||0;}catch(e){return 0;}}
async function checkUpdate(force,manual){
 const C=window.Capacitor;const native=C&&C.isNativePlatform&&C.isNativePlatform();
 if(!native){if(manual)toast('Updates are checked in the Android app');return;}
 if(!force&&Date.now()-updLast<20*60000)return;
 try{const cur=await myBuild();
  const r=await fetch(UPD_API+'?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();updLast=Date.now();
  const n=parseInt(String(j.tag_name||'').replace(/\D/g,''))||0;const a=(j.assets||[]).find(x=>/\.apk$/i.test(x.name));
  if(n>cur&&a){const info={n,cur,url:a.browser_download_url,notes:String(j.body||'').split('\n')[0].trim()};
   if(UI.screen&&UI.screen!=='update'&&!manual){updPending=info;}else UI.open('update',info);}
  else if(manual)toast(`You have the latest version (${cur})`);
 }catch(e){if(manual)toast("Couldn't reach the update server");}
}
async function doUpdate(url){saveState();try{const L=window.Capacitor.Plugins.AppLauncher;if(L){await L.openUrl({url});}else window.open(url,'_system');}catch(e){window.open(url,'_blank');}
 UI.open('updating');}
SCREENS.update=(o)=>({mid:1,t:'A New Power Stirs',h:`<div style="text-align:center"><img src="${ICON.s_lich}" style="width:84px;filter:drop-shadow(0 0 14px rgba(141,255,110,.6))"></div>
 <p style="text-align:center;margin:6px 0">A fresh update has risen from the crypt.<br>Update now to get the newest fixes and features.</p>
 ${o.notes?`<div class="sec" style="text-align:center"><h4>What's new</h4>${o.notes.replace(/[<>&]/g,'')}</div>`:''}
 <div class="hint">Version ${o.cur} → <b class="gt">${o.n}</b> · Your progress is safe.</div>
 <div class="row" style="margin-top:10px"><button class="pbtn" style="flex:1" onclick="UI.close()">Later</button><button class="pbtn go" style="flex:2;font-size:18px" onclick="doUpdate('${o.url}')">Update</button></div>`});
SCREENS.updating=()=>({mid:1,t:'Almost There',h:`<div class="lst" style="font-size:14px">
 <div class="li"><div class="ii">1</div><div class="tx">Wait for <i class="k">LichLord.apk</i> to finish downloading.</div></div>
 <div class="li"><div class="ii">2</div><div class="tx">Open it from the notification or your Downloads.</div></div>
 <div class="li"><div class="ii">3</div><div class="tx">Tap <i class="k">Update</i> / <i class="k">Install</i>. Your save carries over.</div></div></div>
 <button class="pbtn go" style="width:100%;margin-top:12px" onclick="UI.close()">OK</button>`});
SCREENS.intro=()=>({mid:1,t:'Rise, Lich Lord',h:`<div style="text-align:center"><img class="px" src="${ICON.s_lich}" style="width:84px"></div>
 <p>The Crimson Order marches to purge your crypts. Raise the dead and march against them.</p>
 <div class="lst" style="font-size:13px">
 <div class="li"><div class="ii">${ic('s_zombie')}</div><div class="tx">Your undead fight by themselves. Spend <i class="k">coins</i> on Power, Speed and Money below.</div></div>
 <div class="li"><div class="ii">${ic('bolt')}</div><div class="tx">Tap the glowing <i class="k">hexes</i> to cast spells.</div></div>
 <div class="li"><div class="ii">${ic('gem')}</div><div class="tx">Spend <i class="k">gems</i> to summon more undead, spells and pets. Merge two of a grade to make the next.</div></div>
 <div class="li"><div class="ii">${ic('soul')}</div><div class="tx">When the Order grows too strong, <i class="k">Rebirth</i> for Souls and come back mightier.</div></div></div>
 <button class="pbtn go" style="width:100%;margin-top:12px;font-size:18px" onclick="UI.close()">Raise the Dead</button>`});
boot();

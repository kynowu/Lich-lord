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
function frame(ts){
 requestAnimationFrame(frame);
 let dt=Math.min(0.05,(ts-lastT)/1000||0);
 if(S.set.eco){acc+=dt;lastT=ts;if(acc<1/31)return;dt=Math.min(0.05,acc);acc=0;}else lastT=ts;
 update(dt);render();UI.tick();
 autoT+=dt;if(autoT>0.4){autoT=0;if(W.mode==='main')autoUpgrade();}
 saveT+=dt;if(saveT>10){saveT=0;saveState();}
}
function applyOffline(){const o=offlineProgress();if(o&&o.coins>0){if(W.mode==='main')startMode('main');UI.open('offline',o);}}
function boot(){
 bakeSprites();bakeLichSkins();bakeIcons();
 const had=loadState();
 resize();addEventListener('resize',()=>{resize();if(W.mode==='main'){W.lich.y=GY;buildSquad();}});
 UI.init();startMode('main');
 if(had)applyOffline();else{setTimeout(()=>UI.open('intro'),900);}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)saveState();else if(W.mode==='main')applyOffline();});
 addEventListener('pagehide',saveState);
 try{const A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(A){A.addListener('backButton',()=>{if(UI.screen)UI.close();else if(W.mode!=='main')$('#mhExit').click();else A.minimizeApp();});A.addListener('pause',saveState);}}catch(e){}
 const go=()=>{$('#load').style.opacity=0;setTimeout(()=>$('#load').remove(),500);};
 (document.fonts?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(go,500));
 requestAnimationFrame(t=>{lastT=t;requestAnimationFrame(frame);});
}
SCREENS.intro=()=>({mid:1,t:'Rise, Lich Lord',h:`<div style="text-align:center"><img class="px" src="${ICON.s_lich}" style="width:84px"></div>
 <p>The Crimson Order marches to purge your crypts. Raise the dead and march against them.</p>
 <div class="lst" style="font-size:13px">
 <div class="li"><div class="ii">${ic('s_zombie')}</div><div class="tx">Your undead fight by themselves. Spend <b>coins</b> on Power, Speed and Money below.</div></div>
 <div class="li"><div class="ii">${ic('bolt')}</div><div class="tx">Tap the glowing <b>hexes</b> to cast spells.</div></div>
 <div class="li"><div class="ii">${ic('gem')}</div><div class="tx">Spend <b>gems</b> to summon more undead, spells and pets. Merge two of a grade to make the next.</div></div>
 <div class="li"><div class="ii">${ic('soul')}</div><div class="tx">When the Order grows too strong, <b>Rebirth</b> for Souls and come back mightier.</div></div></div>
 <button class="pbtn go" style="width:100%;margin-top:12px;font-size:18px" onclick="UI.close()">Raise the Dead</button>`});
boot();

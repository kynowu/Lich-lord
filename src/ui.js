// ===== UI layer =====
const $=s=>document.querySelector(s);
const GA=['ROT','RST','CUR','HNT','DMN','DRD','ABY','ELD','LCH','UND'];
const KN={u:'Undead',s:'Spells',p:'Pets'};
const UI={dirty:true,sel:null,kind:'u',vaultMode:false,screen:null};
function itemIcon(k,t){return k==='u'?ICON['s_'+UNDEAD[t].spr]:k==='s'?ICON[SPELL_IC[t]]:ICON['s_'+PETS[t].spr];}
function itemName(k,t){return (k==='u'?UNDEAD:k==='s'?SPELLS:PETS)[t].n;}
const FRESH=new WeakSet();
function itHtml(k,it,attrs=''){const G=GRADES[it.g];return `<div class="it g${it.g}${FRESH.has(it)?' fresh':''}" style="--gc:${G.c};--gc2:${G.c2}" ${attrs}><img class="px" src="${itemIcon(k,it.t)}"><span class="gl">${GA[it.g]}</span><span class="tn">${itemName(k,it.t)}</span></div>`;}
function toast(m){document.querySelectorAll('.toast').forEach(e=>e.remove());const d=document.createElement('div');d.className='toast';d.innerHTML=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2300);}
UI.toast=toast;
function curPop(id){const e=$('#'+id);if(e){e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');}}
// ---------- Build static HUD ----------
UI.init=function(){
 $('#gearB').innerHTML=ic('gear');$('#gearB').onclick=()=>UI.open('settings');
 $('#trophyB').insertAdjacentHTML('afterbegin',ic('trophy'));$('#trophyB').onclick=()=>UI.open('ach');
 $('#stagePill').onclick=()=>UI.open('road');$('#stagePill').insertAdjacentHTML('beforeend','<i class="dot"></i>');
 $('#ldImg').src=ICON.s_lich;
 $('#curr').innerHTML=`<div class="cur num" id="cCoin">${ic('coin')}<span></span></div><div class="cur num" id="cGem">${ic('gem')}<span></span></div>`;
 $('#cGem').onclick=()=>UI.open('shop');
 const L=[['shop','Shop','shop'],['rebirth','Rebirth','rebirth'],['gear_u','Undead','s_zombie'],['gear_s','Spells','book'],['gear_p','Pets','s_hound'],['col','Book','scroll']];
 const R=[['miss','Missions','flag'],['login','Daily','cal'],['wb','Weekly','boss'],['wave','Waves','wave'],['lvl','Levels','s_foot'],['bl','Bosses','bosslv']];
 const mk=(a)=>a.map(([id,n,i])=>`<button class="pbtn sb" id="sb_${id}" data-o="${id}">${ic(i)}<span>${n}</span><i class="dot"></i></button>`).join('');
 $('#lcol').innerHTML=mk(L);$('#rcol').innerHTML=mk(R);
 document.querySelectorAll('.sb').forEach(b=>b.onclick=()=>{const o=b.dataset.o;if(b.classList.contains('locked')){toast(b.dataset.lk);return;}if(o.startsWith('gear_'))UI.open('gear',o[5]);else UI.open(o);});
 // spell bar
 let h=`<button class="pbtn mini" id="ritB">${ic('ritual')}<span>x4</span></button>`;
 for(let i=0;i<3;i++)h+=`<div class="hex" id="hx${i}"><div class="hb"></div><div class="hi"></div><div class="cdm"></div><div class="cdt"></div></div>`;
 h+=`<button class="pbtn mini" id="acB">${ic('auto')}<span>Auto</span></button>`;
 $('#spb').innerHTML=h;
 for(let i=0;i<3;i++)$('#hx'+i).onpointerdown=()=>{if(!S.eq.s[i]){UI.open('gear','s');return;}if(castSpell(i))vib(15);};
 $('#ritB').onclick=()=>UI.open('ritual');
 $('#acB').onclick=()=>{if(!S.pk.cast){UI.open('shop');toast('Unlock Auto Cast in the Shop');return;}S.ac=!S.ac;UI.dirty=true;toast('Auto Cast '+(S.ac?'ON':'OFF'));};
 // cards
 const C=[['p','Power','s_knight'],['s','Speed','bolt'],['m','Money','coin']];
 $('#cards').innerHTML=C.map(([k,n,i])=>`<div class="card" id="cd_${k}"><span class="x4">x4 RITUAL</span><div class="h"><span>${ic(i)} ${n}</span><span id="cl_${k}">Lv.0</span></div><div class="v num" id="cv_${k}">x1</div><button class="pbtn b num" id="cb_${k}">${ic('coin')}<span>0</span></button></div>`).join('');
 for(const [k] of C){const b=$('#cb_'+k);let tm=null,iv=null;const stop=()=>{clearTimeout(tm);clearInterval(iv);};
  b.onpointerdown=e=>{e.preventDefault();buyUp(k);tm=setTimeout(()=>{iv=setInterval(()=>buyUp(k),70);},350);};
  b.onpointerup=b.onpointerleave=b.onpointercancel=stop;}
 $('#mhExit').onclick=()=>{if(W.mode==='main')return;if(W.mode==='wave'&&!W.over){endMode(false);return;}if(!W.over){W.over=true;endMode(W.mode==='wb');}};
 $('#mod').onclick=e=>{if(e.target.id==='mod')UI.close();};
 UI.checkUnlocks();
};
function upCost(k){const l=S.lv[k];return k==='p'?B.powCost(l):k==='s'?B.spdCost(l):B.monCost(l);}
function buyUp(k){const c=upCost(k);if(S.coins<c)return false;S.coins-=c;S.lv[k]++;mprog('upg');UI.dirty=true;return true;}
function autoUpgrade(){if(!(S.pk.auto&&S.au))return;for(let n=0;n<40;n++){const ks=['p','s','m'].sort((a,b)=>upCost(a)-upCost(b));if(!buyUp(ks[0]))break;}}
UI.checkUnlocks=function(){
 const lk={wave:5,lvl:3,bl:8,wb:6,rebirth:B.rbMin};
 for(const k in lk){const b=$('#sb_'+k);if(!b)continue;const l=S.best<lk[k];b.classList.toggle('locked',l);b.dataset.lk=`Reach Stage ${lk[k]} to unlock`;}
};
// ---------- Per-tick HUD ----------
let lastUi=0;
UI.tick=function(){
 const now=performance.now();if(now-lastUi<100&&!UI.dirty)return;lastUi=now;UI.dirty=false;
 $('#cCoin span').textContent=fmt(S.coins);$('#cGem span').textContent=fmt(S.gems);
 document.body.classList.toggle('rit',ritualOn());
 if(W.mode==='main'){
  $('#stageTx').textContent=`Stage ${S.stage}-${S.part}`;$('#biomeTx').textContent=biome().n;
  let d='';for(let i=1;i<=5;i++){d+=`<b class="${i<S.part?'on':i===S.part?'now':''}"></b>`;if(i<5)d+=`<i class="${i<S.part?'on':''}"></i>`;}
  if($('#dots').dataset.k!==S.stage+'-'+S.part){$('#dots').innerHTML=d;$('#dots').dataset.k=S.stage+'-'+S.part;}
 }
 const vals={p:B.pow(S.lv.p),s:B.spd(S.lv.s),m:B.mon(S.lv.m)};
 for(const k of ['p','s','m']){const c=upCost(k);$('#cl_'+k).textContent='Lv.'+S.lv[k];$('#cv_'+k).textContent='x'+fmt(vals[k]);$('#cb_'+k+' span').textContent=fmt(c);$('#cd_'+k).classList.toggle('can',S.coins>=c);}
 for(let i=0;i<3;i++){const h=$('#hx'+i),sp=S.eq.s[i];const open=slotOpen('s',i);
  const key=(sp?sp.t+'.'+sp.g:'e')+(open?'':'L');if(h.dataset.k!==key){h.dataset.k=key;h.querySelector('.hi').innerHTML=open?(sp?`<img class="px" src="${ICON[SPELL_IC[sp.t]]}">`:'<span style="font-size:22px;opacity:.6">+</span>'):ic('lock');}
  h.classList.toggle('empty',!sp);const cd=sp?W.spellCd[i]/SPELLS[sp.t].cd:0;h.style.setProperty('--cd',cd);h.classList.toggle('ready',!!sp&&cd<=0);h.querySelector('.cdt').textContent=sp&&W.spellCd[i]>0?Math.ceil(W.spellCd[i]):'';}
 $('#acB').classList.toggle('on',S.pk.cast&&S.ac);
 $('#ritB span').textContent=ritualOn()?fmtT((S.ritualEnd-Date.now())/1000):'x4';$('#ritB').classList.toggle('on',ritualOn());
 // alerts
 $('#sb_login').classList.toggle('alert',S.login.last!==today());
 $('#trophyB').classList.toggle('alert',achClaimable()>0);
 $('#stagePill').classList.toggle('alert',roadClaimable()>0);
 $('#sb_miss').classList.toggle('alert',missClaimable()>0);
 $('#sb_shop').classList.toggle('alert',S.shopFree!==today());
 $('#sb_rebirth').classList.toggle('alert',S.maxStage>=B.rbMin&&B.souls(S.maxStage)>=Math.max(10,B.rbUp[0].cost(S.rb.rp)));
 $('#sb_rebirth').classList.toggle('stall',W.mode==='main'&&(W.partT||0)>45&&S.maxStage>=B.rbMin);
 const wk=weekInfo();if(S.wb.week!==wk.id){S.wb={week:wk.id,tries:3,best:0,claimed:0};}
 $('#sb_wb').classList.toggle('alert',S.wb.tries>0&&S.best>=6);
 if(W.mode!=='main')UI.modeTick();
 if(UI.screen==='gear'&&UI.live)UI.live();
};
// ---------- Mode HUD ----------
UI.modeHud=function(){
 document.body.classList.toggle('inmode',W.mode!=='main');$('#mhExit').textContent=W.mode==='wave'?'Retreat':'Exit';
 const t={wb:'Weekly Boss',bl:'Boss Level '+S.bl,lvl:'Level '+S.lvl,wave:'Wave Rush'}[W.mode]||'';$('#mhTitle').textContent=t;
 $('#bossBar').style.display=(W.mode==='wb'||W.mode==='bl')?'block':'none';
};
UI.modeTick=function(){
 const tb=$('#mhBar');
 if(W.mode==='wave'){tb.querySelector('i').style.transform='scaleX(1)';tb.querySelector('span').textContent=`Wave ${W.wave}  ·  Best ${S.wave.best}`;$('#mhSub').textContent=`Next gems: wave ${S.wave.ms+5}`;}
 else{tb.querySelector('i').style.transform=`scaleX(${W.modeT/W.modeMax})`;tb.querySelector('span').textContent=Math.ceil(W.modeT)+'s';}
 if(W.mode==='lvl'){const left=W.foes.filter(f=>!f.dead).length+Math.max(0,W.levelLeft);$('#mhSub').textContent=`Crusaders left: ${left}`;}
 if(W.mode==='wb'||W.mode==='bl'){const f=W.foes.find(f=>f.boss);if(f){$('#bossBar i').style.transform=`scaleX(${Math.max(0,f.hp/f.max)})`;$('#bossBar span').textContent=fmt(Math.max(0,f.hp));$('#bossBar b').textContent=W.mode==='wb'?'Lv.'+W.bossLv:'';}
  $('#mhSub').innerHTML=W.mode==='wb'?`Best this week: Lv.${S.wb.best}`:'Power & Speed off';}
};
// ---------- Modal plumbing ----------
UI.open=function(name,arg){UI.screen=name;UI.arg=arg;UI.live=null;UI.render();$('#mod').classList.add('show');};
UI.close=function(){$('#mod').classList.remove('show','mid');UI.screen=null;UI.sel=null;UI.vaultMode=false;UI.live=null;saveState();if(typeof updPending!=='undefined'&&updPending){const u=updPending;updPending=null;setTimeout(()=>UI.open('update',u),350);}};
UI.render=function(){const f=SCREENS[UI.screen];if(!f)return;const r=f(UI.arg);const mid=r.mid;$('#mod').classList.toggle('mid',!!mid);
 $('#mod').innerHTML=`<div class="pan ${mid?'center':''}"><div class="ptitle">${r.t}${r.sub?`<small>${r.sub}</small>`:''}</div><button class="pbtn cls" onclick="UI.close()">${ic('x')}</button>${r.h}</div>`;
 if(r.after)r.after();};
UI.rr=function(){const p=$('#mod .pan');const st=p?p.scrollTop:0;UI.render();const q=$('#mod .pan');if(q)q.scrollTop=st;};
// ---------- Screens ----------
const SCREENS={};
SCREENS.settings=()=>({t:'Settings',h:`
 <div class="sec"><div class="row" style="justify-content:space-between"><span>Vibration</span><span class="tog ${S.set.vib?'on':''}" onclick="S.set.vib=!S.set.vib;UI.rr()"><i></i></span></div>
 <div class="row" style="justify-content:space-between;margin-top:10px"><span>Graphics <small style="color:var(--bone2)">(auto-lowers if laggy)</small></span><span><button class="pbtn" style="padding:4px 10px;font-size:13px" onclick="S.set.q=((S.set.q||0)+1)%4;resize();buildSquad();UI.rr()">${['High','Medium','Low','Lowest'][S.set.q||0]}</button></span></div>
 <div class="row" style="justify-content:space-between;margin-top:10px"><span>Eco mode <small style="color:var(--bone2)">(30 fps, fewer effects)</small></span><span class="tog ${S.set.eco?'on':''}" onclick="S.set.eco=!S.set.eco;UI.rr()"><i></i></span></div></div>
 <div class="sec"><h4>Save backup</h4><div class="hint" style="text-align:left">Copy this code somewhere safe. Paste it into Load to restore your progress on any device.</div>
 <div class="row"><button class="pbtn gold" style="flex:1" onclick="$('#svc').value=exportCode();$('#svc').select();try{navigator.clipboard.writeText($('#svc').value);toast('Save code copied')}catch(e){}">Save</button><button class="pbtn red" style="flex:1" onclick="try{importCode($('#svc').value);location.reload()}catch(e){toast('That code is not valid')}">Load</button></div>
 <textarea id="svc" style="margin-top:8px" placeholder="Save code appears here, or paste one to load"></textarea></div>
 <button class="pbtn" style="width:100%" onclick="toast('Checking for updates…');checkUpdate(true,true)">Check for updates</button>
 <div class="hint">Lich Lord: Idle Undead</div>`});
// --- Shop
const PKGS=[
 {k:'auto',n:'Auto Upgrade',d:'Power, Speed & Money buy themselves.',c:500,ic:'auto'},
 {k:'merge',n:'Auto Merge',d:'Summons merge themselves (vault is safe).',c:400,ic:'s_skel'},
 {k:'cast',n:'Auto Cast',d:'Spells fire the moment they are ready.',c:400,ic:'bolt'},
 {k:'time',n:'Time Pact',d:'Levels & Boss Levels last twice as long.',c:600,ic:'cal'},
 {k:'pact',n:'Dark Pact',d:'Permanent x4 Power & Money. Free at best Stage 60.',c:3000,ic:'ritual'},
];
SCREENS.shop=()=>{
 const free=S.shopFree!==today();
 let h=`<div class="li"><div class="ii">${ic('gem')}</div><div class="tx"><b>Crypt Offering</b><span>A free handful of gems, every day.</span></div><button class="pbtn ${free?'go':'off'}" onclick="if(S.shopFree!==today()){S.shopFree=today();S.gems+=40;toast('+40 gems');UI.rr()}">${free?'Free 40':'Tomorrow'}</button></div>`;
 h+=`<div class="li" style="margin-top:7px"><div class="ii">${ic('ritual')}</div><div class="tx"><b>Dark Ritual</b><span>x4 Power & Money, x1.5 Speed for 10 min.</span></div><button class="pbtn gold" onclick="UI.open('ritual')">Open</button></div>`;
 h+=`<div class="sec" style="margin-top:10px"><h4>Packages</h4><div class="lst">`;
 for(const p of PKGS){const own=S.pk[p.k];const free=p.k==='pact'&&S.best>=60&&!own;
  h+=`<div class="li"><div class="ii">${ic(p.ic)}</div><div class="tx"><b>${p.n}</b><span>${p.d}</span></div>${own?'<span class="gt">Owned</span>':`<button class="pbtn ${free?'go':S.gems>=p.c?'gold':'off'}" onclick="buyPkg('${p.k}')">${free?'Claim':ic('gem')+' '+p.c}</button>`}</div>`;}
 h+=`</div></div><div class="sec"><h4>Lich Skins</h4><div class="grid" style="grid-template-columns:repeat(3,1fr)">`;
 SKINS.forEach((s,i)=>{const own=S.skins.includes(i);h+=`<div style="text-align:center"><div class="it" style="--gc:${s.P};--gc2:${s.d}" onclick="skin(${i})"><img class="px" src="${skinURL(i)}"></div><div style="font-size:11px;margin-top:3px">${s.n}</div><div style="font-size:12px">${S.skin===i?'<span class="gt">Worn</span>':own?'Tap to wear':ic('gem')+' '+s.cost}</div></div>`;});
 h+='</div></div>';return {t:'Shop',sub:'Gems: '+fmt(S.gems),h};
};
function buyPkg(k){const p=PKGS.find(x=>x.k===k);if(S.pk[k])return;const free=k==='pact'&&S.best>=60;if(!free){if(S.gems<p.c){toast('Not enough gems');return;}S.gems-=p.c;}S.pk[k]=true;if(k==='auto')S.au=true;if(k==='cast')S.ac=true;if(k==='merge')S.am={u:true,s:true,p:true};toast(p.n+' unlocked!');vib(30);UI.rr();}
function skin(i){if(S.skins.includes(i)){S.skin=i;UI.rr();return;}const c=SKINS[i].cost;if(S.gems<c){toast('Not enough gems');return;}S.gems-=c;S.skins.push(i);S.skin=i;toast(SKINS[i].n+' unlocked!');UI.rr();}
SCREENS.ritual=()=>({mid:1,t:'Dark Ritual',h:`<div style="text-align:center"><img class="px" src="${ICON.ritual}" style="width:72px"><p>For 10 minutes:<br><b class="gt">x4 Power · x4 Money · x1.5 Speed</b></p>${ritualOn()?`<p class="yl">Active: ${fmtT((S.ritualEnd-Date.now())/1000)} left<br>Buying again adds 10 min.</p>`:''}
 <button class="pbtn gold" onclick="if(S.gems<40){toast('Not enough gems');return}S.gems-=40;S.ritualEnd=Math.max(Date.now(),S.ritualEnd)+600000;vib(30);toast('The ritual begins…');UI.close()">${ic('gem')} 40</button></div>`});
// --- Rebirth
SCREENS.rebirth=()=>{
 const so=B.souls(S.maxStage),sh=B.shards(S.maxStage),can=S.maxStage>=B.rbMin;
 let h=`<div class="sec" style="text-align:center"><div class="hint">Rebirth returns you to Stage 1 and resets coins and Power/Speed/Money. Undead, spells, pets, gems and rebirth upgrades stay.</div>
 <div class="row" style="justify-content:center;gap:18px;margin:6px 0 10px"><span class="big">${ic('soul')} ${fmt(so)}</span><span class="big">${ic('shard')} ${fmt(sh)}</span></div>
 <div class="hint">Based on your furthest stage this life: <b>${S.maxStage}</b>${can?'':` · need Stage ${B.rbMin}`}</div>
 ${can?`<div class="li" style="margin:6px 0 10px;border-color:var(--grn)"><div class="tx"><b>After rebirth</b><span>Spend all your Souls on Soul Power</span></div><b class="gt big">x${fmt(rbPreview(so))} dmg</b></div>`:''}
 <div class="lst">
 <button class="pbtn go ${can?'':'off'}" onclick="doRebirth(1,0)">Rebirth</button>
 <button class="pbtn gold ${can?'':'off'}" onclick="doRebirth(3,300)">Super Rebirth x3 · ${ic('gem')} 300</button>
 <button class="pbtn red ${can&&S.best>=40?'':'off'}" onclick="doRebirth(10,1500)">Ultra Rebirth x10 · ${ic('gem')} 1500${S.best<40?' · Stage 40':''}</button></div></div>
 <div class="row" style="justify-content:center;gap:16px;margin-bottom:8px"><span>${ic('soul')} <b>${fmt(S.souls)}</b> Souls</span><span>${ic('shard')} <b>${fmt(S.shards)}</b> Shards</span></div><div class="lst">`;
 for(const u of B.rbUp){const l=S.rb[u.k],c=u.cost(l),have=S[u.cur],mx=u.max&&l>=u.max;
  const ev=u.k==='rv'?`+${l}h → +${l+1}h`:u.k==='rs'?`x${u.eff(l).toFixed(2)} → x${u.eff(l+1).toFixed(2)}`:`x${fmt(u.eff(l))} → x${fmt(u.eff(l+1))}`;
  h+=`<div class="li"><div class="ii">${ic(u.cur==='souls'?'soul':'shard')}</div><div class="tx"><b>${u.n} <small style="color:var(--bone2)">Lv.${l}</small></b><span>${u.d}: ${mx?'MAX':ev}</span></div><button class="pbtn ${!mx&&have>=c?'go':'off'}" onclick="rbBuy('${u.k}')">${mx?'MAX':ic(u.cur==='souls'?'soul':'shard')+' '+fmt(c)}</button></div>`;}
 return {t:'Rebirth',sub:`Rebirths: ${S.rebirths}`,h:h+'</div>'};
};
function rbPreview(gain){let souls=S.souls+gain,l=S.rb.rp;const u=B.rbUp[0];while(souls>=u.cost(l)&&l<5000){souls-=u.cost(l);l++;}return u.eff(l)/u.eff(S.rb.rp);}
function rbBuy(k){const u=B.rbUp.find(x=>x.k===k),l=S.rb[k],c=u.cost(l);if(u.max&&l>=u.max)return;if(S[u.cur]<c)return;S[u.cur]-=c;S.rb[k]++;vib(15);UI.rr();}
function doRebirth(mult,cost){if(S.maxStage<B.rbMin)return;if(cost&&S.gems<cost){toast('Not enough gems');return;}if(mult===10&&S.best<40)return;
 S.gems-=cost;const so=B.souls(S.maxStage)*mult,sh=B.shards(S.maxStage)*mult;S.souls+=so;S.shards+=sh;S.rebirths++;
 S.coins=0;S.lv={p:0,s:0,m:0};S.stage=1;S.part=1;S.maxStage=1;saveState();startMode('main');W.flash=0.6;W.banner={t:'Reborn',sub:`+${fmt(so)} Souls${sh?` · +${fmt(sh)} Shards`:''}`,l:2.4};vib(60);UI.rr();}
// --- Gear (undead / spells / pets)
const EQN={u:5,s:3,p:3};
SCREENS.gear=(k)=>{
 UI.kind=k;const inv=S.inv[k],eq=S.eq[k];const sel=UI.sel;
 let h=`<div class="sec"><h4>Equipped</h4><div class="eqrow">`;
 for(let i=0;i<EQN[k];i++){const open=slotOpen(k,i),it=eq[i];
  const req=(k==='u'?B.slotUnlock:k==='s'?B.spellUnlock:B.petUnlock)[i];
  let stat='';
  if(it&&k==='u'){stat=`${fmt(unitDmg(i,true)*globalSpd(true)/UNDEAD[it.t].iv)}/s`;}
  if(it&&k==='s'){stat=`${fmt(spellDmg(i,true))} · ${SPELLS[it.t].cd}s`;}
  if(it&&k==='p'){const P=PETS[it.t];stat=`+${fmt(P.m*30*Math.pow(2.6,it.g))}% ${ic('coin')}<br>+${fmt(P.s*5*(1+it.g*0.8))}% spd`;}
  const st=k!=='p'?`<div class="st" onclick="UI.open('enh','${k}${i}')">${ic('star')} ${S.stars[k][i]}</div>`:'<div style="height:21px"></div>';
  h+=`<div class="eqs">${open?st:'<div style="height:21px"></div>'}${!open?`<div class="cell lk">${ic('lock')}</div><div class="sv">Stage ${req}</div>`:it?itHtml(k,it,`data-e="${i}"`).replace('class="it','class="it'+(sel&&sel.e===i?' sel':'')+(sel&&sel.i!=null&&inv[sel.i]&&inv[sel.i].g===it.g&&it.g<MAXG?' mt':'')):`<div class="cell" data-e="${i}"></div>`}<div class="sv">${stat}</div></div>`;}
 h+=`</div></div>`;
 if(sel){const it=sel.i!=null?inv[sel.i]:eq[sel.e];if(it){const D=(k==='u'?UNDEAD:k==='s'?SPELLS:PETS)[it.t];h+=`<div class="hint"><b style="color:${GRADES[it.g].c}">${GRADES[it.g].n}</b> ${D.n}: ${D.d||(k==='p'?'Collects coins, boosts money & speed.':'')}</div>`;}}
 else h+=`<div class="hint">Tap an item, then tap a slot to equip, or a glowing same-grade item to merge.</div>`;
 h+=`<div class="grid">`;
 inv.forEach((it,i)=>{if(!it){h+=`<div class="cell" data-i="${i}"></div>`;return;}
  const s=sel&&sel.i===i,m=sel&&((sel.i!=null&&sel.i!==i&&inv[sel.i]&&inv[sel.i].g===it.g)||(sel.e!=null&&eq[sel.e]&&eq[sel.e].g===it.g))&&it.g<MAXG;
  h+=itHtml(k,it,`data-i="${i}"`).replace('class="it',`class="it${s?' sel':''}${m?' mt':''}`);});
 h+=`</div><div class="row" style="margin-top:10px;gap:6px">
 <button class="pbtn" onclick="mergeAll('${k}');UI.rr()">Merge All</button>
 <button class="pbtn" onclick="UI.open('vault','${k}')">Vault</button>
 <button class="pbtn" onclick="UI.open('col','${k}')">Book</button>
 <span style="flex:1"></span>
 <span class="tog ${S.pk.merge&&S.am[k]?'on':''}" onclick="if(!S.pk.merge){toast('Unlock Auto Merge in the Shop');return}S.am['${k}']=!S.am['${k}'];UI.rr()"><span>Auto</span><i></i></span></div>
 ${(S.tix&&S.tix[k])?`<button class="pbtn go" style="width:100%;margin-top:10px" onclick="summon('${k}',${Math.min(10,S.tix[k])},true)">Free summon ×${Math.min(10,S.tix[k])} <small>(${S.tix[k]} tickets)</small></button>`:''}
 <div class="row" style="margin-top:10px"><button class="pbtn gold" style="flex:1" onclick="summon('${k}',1)">Summon ${ic('gem')} 100</button><button class="pbtn gold" style="flex:1" onclick="summon('${k}',10)">Summon x10 ${ic('gem')} 900</button></div>
 <div class="hint">Summons are always ${GRADES[0].n}. Merge two of a grade to raise it. Gems: <b>${fmt(S.gems)}</b></div>`;
 return {t:KN[k],sub:k==='u'?'Your army of the dead':k==='s'?'Tap a spell slot in battle to cast':'Pets collect coins and grant boons',h,after:()=>bindGear(k)};
};
function bindGear(k){
 document.querySelectorAll('#mod [data-i]').forEach(e=>e.onclick=()=>tapInv(k,+e.dataset.i));
 document.querySelectorAll('#mod [data-e]').forEach(e=>e.onclick=()=>tapEq(k,+e.dataset.e));
}
function mergeUp(k,it){FRESH.add(it);setTimeout(()=>FRESH.delete(it),900);it.g++;const pool=(k==='u'?UNDEAD:k==='s'?SPELLS:PETS).length;it.t=Math.floor(Math.random()*pool);record(k,it);mprog('merge');return it;}
function mergedMsg(k,it){return `Merged into <b style="color:${GRADES[it.g].c}">${GRADES[it.g].n} ${itemName(k,it.t)}</b>!`;}
function tapInv(k,i){const inv=S.inv[k],eq=S.eq[k],sel=UI.sel,it=inv[i];
 if(sel&&sel.i!=null&&sel.i!==i&&it&&inv[sel.i]&&inv[sel.i].g===it.g&&it.g<MAXG){mergeUp(k,it);inv[sel.i]=null;UI.sel=null;vib(20);toast(mergedMsg(k,it));}
 else if(sel&&sel.e!=null){const e=eq[sel.e];if(it&&e&&it.g===e.g&&e.g<MAXG){mergeUp(k,e);inv[i]=null;vib(20);toast(mergedMsg(k,e));}
  else if(k==='u'&&eq.filter(Boolean).length<=1&&!it){toast('Keep at least one undead');}
  else{inv[i]=e;eq[sel.e]=it||null;}UI.sel=null;afterEq(k);}
 else if(it)UI.sel=sel&&sel.i===i?null:{i};else UI.sel=null;
 UI.rr();}
function tapEq(k,e){const inv=S.inv[k],eq=S.eq[k],sel=UI.sel;if(!slotOpen(k,e))return;
 if(sel&&sel.i!=null){const it=inv[sel.i];if(it&&eq[e]&&eq[e].g===it.g&&it.g<MAXG){mergeUp(k,eq[e]);inv[sel.i]=null;vib(20);toast(mergedMsg(k,eq[e]));}else{inv[sel.i]=eq[e];eq[e]=it;}UI.sel=null;afterEq(k);}
 else if(sel&&sel.e!=null&&sel.e!==e){const t=eq[e];eq[e]=eq[sel.e];eq[sel.e]=t;UI.sel=null;afterEq(k);}
 else UI.sel=eq[e]?(sel&&sel.e===e?null:{e}):null;
 UI.rr();}
function afterEq(k){if(k==='u'||k==='p')buildSquad();UI.dirty=true;}
function mergeAll(k,silent){const inv=S.inv[k];let n=0;
 for(let g=0;g<MAXG;g++){let idx=[];inv.forEach((it,i)=>{if(it&&it.g===g)idx.push(i);});
  while(idx.length>=2){const a=idx.shift(),b=idx.shift();mergeUp(k,inv[a]);inv[b]=null;n++;}}
 if(n&&!silent)toast(`Merged ${n} time${n>1?'s':''}`);return n;}
function summon(k,n,tix){const cost=tix?0:n===10?900:100;if(!S.tix)S.tix={u:0,s:0,p:0};if(tix){n=Math.min(n,S.tix[k]);if(n<=0)return;}else if(S.gems<cost){toast('Not enough gems');return;}
 const inv=S.inv[k];const free=inv.filter(x=>!x).length;if(free<n){if(S.am[k]&&S.pk.merge)mergeAll(k,true);if(inv.filter(x=>!x).length<n){toast('Bag full: merge or vault some first');UI.rr();return;}}
 if(tix)S.tix[k]-=n;else S.gems-=cost;mprog('summon',n);const got=[];const pool=(k==='u'?UNDEAD:k==='s'?SPELLS:PETS).length;
 for(let j=0;j<n;j++){const it={t:Math.floor(Math.random()*pool),g:0};const i=inv.indexOf(null);inv[i]=it;record(k,it);got.push(it);}
 if(S.pk.merge&&S.am[k])mergeAll(k,true);
 UI.sel=null;got.forEach(it=>FRESH.add(it));const best=got.reduce((a,b)=>b.g>a.g?b:a,got[0]);
 toast(n===1?`Summoned <b style="color:${GRADES[got[0].g].c}">${itemName(k,got[0].t)}</b>`:`Summoned ${n} ${KN[k].toLowerCase()}`);
 if(UI.screen==='gear'&&UI.arg===k)UI.rr();else UI.open('gear',k);vib(25);setTimeout(()=>got.forEach(it=>FRESH.delete(it)),900);}
SCREENS.reveal=({k,got})=>({mid:1,t:'Summoned!',h:`<div class="reveal">${got.map((it,i)=>itHtml(k,it,`style="animation-delay:${i*0.07}s"`)).join('')}</div><div class="row"><button class="pbtn gold" style="flex:1" onclick="${S.tix&&S.tix[k]?`summon('${k}',Math.min(10,S.tix['${k}']),true)`:`summon('${k}',${got.length})`}">${S.tix&&S.tix[k]?'Use ticket':'Again'}</button><button class="pbtn go" style="flex:1" onclick="UI.open('gear','${k}')">OK</button></div>`});
SCREENS.vault=(k)=>{const v=S.vault[k],inv=S.inv[k],open=S.vaultOpen[k];const sel=UI.sel;
 let h=`<div class="hint">Items in the vault are never auto-merged. Tap a bag item, then an empty vault slot. Tap a vault item to take it out.</div><div class="sec"><h4>Vault</h4><div class="grid">`;
 v.forEach((it,i)=>{if(i>=open){h+=i===open?`<div class="cell lk" onclick="if(S.gems<50){toast('Not enough gems');return}S.gems-=50;S.vaultOpen['${k}']++;UI.rr()" style="background:#1f6b5f">${ic('gem')}<small>50</small></div>`:`<div class="cell lk">${ic('lock')}</div>`;return;}
  h+=it?itHtml(k,it,`onclick="vaultOut('${k}',${i})"`):`<div class="cell" onclick="vaultIn('${k}',${i})"></div>`;});
 h+=`</div></div><div class="sec"><h4>Bag</h4><div class="grid">`;
 inv.forEach((it,i)=>{h+=it?itHtml(k,it,`onclick="UI.sel={i:${i}};UI.rr()"`).replace('class="it',`class="it${sel&&sel.i===i?' sel':''}`):`<div class="cell"></div>`;});
 h+=`</div></div><button class="pbtn" style="width:100%" onclick="UI.sel=null;UI.open('gear','${k}')">Back</button>`;
 return {t:'Vault',sub:KN[k],h};};
function vaultIn(k,i){const s=UI.sel;if(!s||s.i==null||!S.inv[k][s.i])return;S.vault[k][i]=S.inv[k][s.i];S.inv[k][s.i]=null;UI.sel=null;UI.rr();}
function vaultOut(k,i){const inv=S.inv[k];const j=inv.indexOf(null);if(j<0){toast('Bag is full');return;}inv[j]=S.vault[k][i];S.vault[k][i]=null;UI.rr();}
// --- Enhance slot
SCREENS.enh=(a)=>{const k=a[0],i=+a.slice(1),s=S.stars[k][i];const c=B.enhCost(s),r=B.enhRate(s);
 return {mid:1,t:`Enhance ${k==='u'?'Undead':'Spell'} Slot ${i+1}`,h:`<div class="hint">Spend Crimson Seals from the Weekly Boss. Whatever sits in an enhanced slot grows stronger.</div>
 <div class="row" style="justify-content:center;gap:14px;margin:10px 0"><div style="text-align:center"><div class="big">${ic('star')} ${s}</div><div class="gt">x${fmt(Math.pow(B.starMult,s))}</div></div><span class="big">›</span><div style="text-align:center"><div class="big">${ic('star')} ${s+1}</div><div class="gt">x${fmt(Math.pow(B.starMult,s+1))}</div></div></div>
 <div class="li"><div class="tx"><b>Success rate</b></div><b class="${r<0.5?'rd':'gt'}">${Math.round(r*100)}%</b></div>
 <div class="row" style="margin-top:10px"><span>${ic('seal')} <b>${fmt(S.seals)}</b></span><span style="flex:1"></span><button class="pbtn ${S.seals>=c?'gold':'off'}" onclick="enhance('${k}',${i})">Enhance ${ic('seal')} ${c}</button></div>`};};
function enhance(k,i){const s=S.stars[k][i],c=B.enhCost(s);if(S.seals<c)return;S.seals-=c;if(Math.random()<B.enhRate(s)){S.stars[k][i]++;toast(`<span class="gt">Success!</span> Slot ${i+1} is now ${S.stars[k][i]}★`);vib(40);}else{toast('<span class="rd">The seal crumbles…</span> Failed');vib(10);}UI.rr();}
// --- Collection
SCREENS.col=(k)=>{k=k||'u';const D=k==='u'?UNDEAD:k==='s'?SPELLS:PETS;let h=`<div class="tabs">${['u','s','p'].map(x=>`<button class="pbtn ${x===k?'act':''}" onclick="UI.open('col','${x}')">${KN[x]}</button>`).join('')}</div>`;
 let found=0,total=D.length*GRADES.length;
 h+=`<div class="grid bk" style="grid-template-columns:repeat(${D.length},1fr);gap:4px">`;
 for(let g=0;g<GRADES.length;g++)for(let t=0;t<D.length;t++){const have=(S.col[k][t]??-1)>=g;if(have)found++;h+=have?itHtml(k,{t,g}):`<div class="cell lk" style="opacity:.6"><span style="font-size:10px;color:${GRADES[g].c}">${GA[g]}</span></div>`;}
 return {t:'Book of the Dead',sub:`${found}/${total} discovered`,h:h+'</div>'};};
// --- Missions
const MISS=[
 {k:'kill',n:'Slay 200 crusaders',g:200,r:30},{k:'kill',n:'Slay 1,500 crusaders',g:1500,r:60,id:'kill2'},
 {k:'part',n:'Clear 20 stage parts',g:20,r:30},{k:'upg',n:'Buy 50 upgrades',g:50,r:30},
 {k:'cast',n:'Cast 25 spells',g:25,r:30},{k:'summon',n:'Summon 3 times',g:3,r:40},
 {k:'merge',n:'Merge 5 times',g:5,r:40},{k:'mode',n:'Play any challenge',g:1,r:50},
];
function missClaimable(){if(S.miss.date!==today())return 0;let n=0;MISS.forEach((m,i)=>{if(!S.miss.c[i]&&(S.miss.p[m.k]||0)>=m.g)n++;});if(!S.miss.c.all&&MISS.every((m,i)=>S.miss.c[i]))n++;return n;}
SCREENS.miss=()=>{if(S.miss.date!==today())S.miss={date:today(),p:{},c:{}};const d=new Date(),mid=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);
 let h='<div class="lst">';MISS.forEach((m,i)=>{const p=Math.min(m.g,S.miss.p[m.k]||0),done=p>=m.g,c=S.miss.c[i];
  h+=`<div class="li"><div class="ii">${ic('gem')}<small style="position:absolute"></small></div><div class="tx"><b>${m.n}</b><span>${fmt(p)}/${fmt(m.g)} · ${m.r} gems</span><div class="bar"><i style="width:${p/m.g*100}%"></i></div></div><button class="pbtn ${c?'off':done?'go':'off'}" onclick="claimM(${i})">${c?'Done':'Claim'}</button></div>`;});
 const all=MISS.every((m,i)=>S.miss.c[i]);h+=`<div class="li" style="border-color:var(--gold)"><div class="ii">${ic('star')}</div><div class="tx"><b>Complete every mission</b><span>Bonus 120 gems</span></div><button class="pbtn ${S.miss.c.all?'off':all?'gold':'off'}" onclick="claimM('all')">${S.miss.c.all?'Done':'Claim'}</button></div></div>`;
 return {t:'Daily Missions',sub:'Resets in '+fmtT((mid-d)/1000),h};};
function claimM(i){if(S.miss.c[i])return;if(i==='all'){if(!MISS.every((m,j)=>S.miss.c[j]))return;S.miss.c.all=1;S.gems+=120;toast('+120 gems');}else{const m=MISS[i];if((S.miss.p[m.k]||0)<m.g)return;S.miss.c[i]=1;S.gems+=m.r;toast(`+${m.r} gems`);}vib(20);UI.rr();}
// --- Login calendar
SCREENS.login=()=>{const can=S.login.last!==today();const day=S.login.day%7;
 let h='<div class="cal">';LOGIN.forEach((g,i)=>{const got=i<day,td=i===day&&can;h+=`<div class="cd ${got?'got':''} ${td?'today':''} ${i===6?'d7':''}"><h5>Day ${i+1}</h5><div>${ic('gem')}${g}</div></div>`;});
 h+=`</div><button class="pbtn ${can?'go':'off'}" style="width:100%;margin-top:12px" onclick="claimLogin()">${can?'Claim':'Come back tomorrow'}</button>`;
 return {t:'Daily Offering',sub:'Log in each day for gems',h};};
function claimLogin(){if(S.login.last===today())return;const g=LOGIN[S.login.day%7];S.gems+=g;S.login.day++;S.login.last=today();toast(`+${g} gems`);vib(30);UI.rr();}
// --- Weekly boss
SCREENS.wb=()=>{const wk=weekInfo();const b=BOSSES[wk.n%BOSSES.length];const bonus=wk.n%2===0?`<b class="yl">${UNDEAD[Math.floor(wk.n/2)%UNDEAD.length].n}</b> deal x10 damage!`:`<b class="yl">${SPELLS[Math.floor(wk.n/2)%SPELLS.length].n}</b> deals x10 damage!`;
 let ms='';for(let l=S.wb.claimed+1;l<=S.wb.claimed+4;l++)ms+=`<span style="margin:0 6px">Lv.${l}: ${ic('seal')}${sealsFor(l)-sealsFor(l-1)}</span>`;
 return {t:'Weekly Boss',sub:`${b.n} · resets in ${fmtT(wk.left)}`,h:`<div class="bossart"><img class="px" src="${ICON['s_'+b.spr]}" style="transform:scaleX(-1)"></div>
 <div class="sec" style="text-align:center">Its health never runs out. Every time you empty the bar it <b>levels up</b>. Each new level earns Crimson Seals.<div class="hint">Power & Speed upgrades are not applied. ${bonus}</div></div>
 <div class="row" style="justify-content:space-around;margin-bottom:10px"><span>Best: <b class="big">Lv.${S.wb.best}</b></span><span>${ic('seal')} <b>${fmt(S.seals)}</b></span></div>
 <div class="hint">Next rewards: ${ms}</div>
 <button class="pbtn gold ${S.wb.tries>0?'':'off'}" style="width:100%;font-size:18px" onclick="S.wb.tries--;UI.close();startMode('wb')">Challenge ${S.wb.tries}/3</button>`};};
SCREENS.wave=()=>({t:'Wave Rush',sub:'Hold the line',h:`<div class="sec" style="text-align:center">The lich stands its ground while ever-larger waves of the Crimson Order charge in. If a single crusader reaches you, the run ends.<div class="hint">Gems every 5 waves (first time). Upgrades apply.</div></div>
 <div class="row" style="justify-content:space-around;margin-bottom:12px"><span>Best: <b class="big">Wave ${S.wave.best}</b></span><span>Next gems: <b>Wave ${S.wave.ms+5}</b> (${40+(S.wave.ms+5)*4})</span></div>
 <button class="pbtn gold" style="width:100%;font-size:18px" onclick="UI.close();startMode('wave')">Start</button>`});
SCREENS.lvl=()=>({t:`Level ${S.lvl}`,sub:'Slay them all in time',h:`<div class="bossart"><img class="px" src="${ICON.s_paladin}" style="transform:scaleX(-1);height:96px"></div>
 <div class="sec" style="text-align:center">Destroy all 15 crusaders within <b>${S.pk.time?2:1} minute${S.pk.time?'s':''}</b>!<div class="hint">Difficulty matches Stage ${S.lvl+1}. Upgrades apply.</div></div>
 <div class="row" style="justify-content:center;margin-bottom:12px">Reward: <b class="big" style="margin-left:6px">${ic('gem')} ${30+S.lvl}</b></div>
 <button class="pbtn gold" style="width:100%;font-size:18px" onclick="UI.close();startMode('lvl')">Challenge</button>`});
SCREENS.bl=()=>{const n=S.bl,b=BOSSES[(n-1)%BOSSES.length];return {t:`Boss Level ${n}`,sub:b.n,h:`<div class="bossart"><img class="px" src="${ICON['s_'+b.spr]}" style="transform:scaleX(-1)"></div>
 <div class="row" style="justify-content:center"><span>${ic('x')}</span> <b class="big" style="margin-left:6px">${fmt(blHp(n))}</b></div>
 <div class="sec" style="text-align:center;margin-top:8px">Defeat the boss within <b>${S.pk.time?2:1} minute${S.pk.time?'s':''}</b>!<div class="hint">Power & Speed upgrades are disabled.</div></div>
 <div class="row" style="justify-content:center;margin-bottom:12px">Reward: <b class="big" style="margin-left:6px">${ic('gem')} ${100+5*n}</b></div>
 <button class="pbtn gold" style="width:100%;font-size:18px" onclick="UI.close();startMode('bl')">Challenge</button>`};};
// --- Results
UI.result=function(r){let h='',t='';
 if(r.mode==='wb'){t='Boss Retreats';h=`<p style="text-align:center">You reached <b class="big">Lv.${r.lv}</b></p>${r.seals?`<p style="text-align:center" class="big">${ic('seal')} +${r.seals}</p>`:'<p class="hint">Beat your best level to earn more seals.</p>'}<p class="hint">Tries left this week: ${S.wb.tries}</p>`;}
 else if(r.mode==='wave'){t=r.wave>=S.wave.best?'New Record!':'Overrun!';h=`<p style="text-align:center">You held until <b class="big">Wave ${r.wave}</b></p>${r.gems?`<p style="text-align:center" class="big">${ic('gem')} +${r.gems}</p>`:''}`;}
 else{t=r.win?'Victory!':'Out of Time';h=r.win?`<p style="text-align:center">${r.mode==='bl'?'Boss Level':'Level'} ${r.n} cleared</p><p style="text-align:center" class="big">${ic('gem')} +${r.gems}</p>`:`<p class="hint">Grow stronger and try again: merge undead, enhance slots, rebirth.</p>`;}
 h+=`<button class="pbtn go" style="width:100%;margin-top:8px" onclick="UI.close();W.result=null;startMode('main')">Continue</button>`;
 SCREENS._r=()=>({mid:1,t,h});UI.open('_r');if(r.win||r.seals||r.gems)vib(50);
};
// --- Offline
SCREENS.offline=(o)=>({mid:1,t:'Welcome Back!',sub:fmtT(o.secs)+' away',h:`<div class="row" style="justify-content:space-around;text-align:center;margin:6px 0 10px"><div>Stage ${o.s0}</div><span class="big">›</span><div>Stage ${o.s1}${o.s1>=S.maxStage?' <small class="yl">MAX</small>':''}</div></div>
 <div class="lst"><div class="li"><div class="tx"><b>Power</b></div>Lv.${o.l0.p} › <b class="gt">Lv.${S.lv.p}</b></div><div class="li"><div class="tx"><b>Speed</b></div>Lv.${o.l0.s} › <b class="gt">Lv.${S.lv.s}</b></div><div class="li"><div class="tx"><b>Money</b></div>Lv.${o.l0.m} › <b class="gt">Lv.${S.lv.m}</b></div></div>
 <p style="text-align:center" class="big">${ic('coin')} +${fmt(o.coins)}</p><div class="hint">Offline progress won't pass your furthest stage. Cap: ${8+S.rb.rv}h</div>
 <button class="pbtn go" style="width:100%" onclick="UI.close()">Collect</button>`});

// ---------- Achievements ----------
const maxG=k=>Math.max(-1,...Object.values(S.col[k]||{}));
const colCount=()=>['u','s','p'].reduce((n,k)=>n+Object.values(S.col[k]||{}).reduce((m,g)=>m+g+1,0),0);
const ACH=[
 {id:'kill',n:'Slayer',d:'Slay crusaders',ic:'s_foot',v:()=>S.stats.kills||0,t:[[1e3,30],[1e4,60],[1e5,120],[1e6,250],[1e7,500]]},
 {id:'stage',n:'Deep Crusade',d:'Reach a stage',ic:'flag',v:()=>S.best,t:[[10,30],[25,60],[50,100],[75,160],[100,250],[150,400],[200,600]]},
 {id:'reb',n:'Undying Cycle',d:'Rebirth',ic:'rebirth',v:()=>S.rebirths,t:[[1,50],[5,80],[10,120],[25,200],[50,300],[100,500]]},
 {id:'gu',n:'Army of Darkness',d:'Raise an undead to a grade',ic:'s_knight',v:()=>maxG('u'),g:1,t:[[1,30],[3,80],[5,160],[7,300],[9,600]]},
 {id:'gs',n:'Grimoire',d:'Raise a spell to a grade',ic:'book',v:()=>maxG('s'),g:1,t:[[1,30],[3,80],[5,160],[7,300],[9,600]]},
 {id:'gp',n:'Beastmaster',d:'Raise a pet to a grade',ic:'s_hound',v:()=>maxG('p'),g:1,t:[[1,30],[3,80],[5,160],[7,300],[9,600]]},
 {id:'book',n:'Book of the Dead',d:'Discover entries in the Book',ic:'scroll',v:colCount,t:[[10,30],[25,60],[50,120],[100,250],[150,400],[210,700]]},
 {id:'sum',n:'Summoner',d:'Summon',ic:'gem',v:()=>S.stats.summon||0,t:[[10,30],[50,60],[200,120],[1000,300]]},
 {id:'mrg',n:'Alchemist',d:'Merge items',ic:'s_skel',v:()=>S.stats.merge||0,t:[[25,30],[100,60],[500,150],[2500,400]]},
 {id:'cast',n:'Spellweaver',d:'Cast spells',ic:'bolt',v:()=>S.stats.cast||0,t:[[100,30],[1000,60],[1e4,150],[5e4,300]]},
 {id:'star',n:'Star Forger',d:'Total slot stars',ic:'star',v:()=>S.stars.u.concat(S.stars.s).reduce((a,b)=>a+b,0),t:[[1,40],[5,80],[10,150],[20,300],[40,600]]},
 {id:'wb',n:'Bane of the Order',d:'Weekly Boss level reached',ic:'boss',v:()=>Math.max(S.stats.wbBest||0,S.wb.best||0),t:[[5,40],[10,80],[20,160],[35,300],[50,500]]},
 {id:'wave',n:'Hold the Line',d:'Survive to a wave',ic:'wave',v:()=>S.wave.best,t:[[10,40],[25,80],[50,160],[100,300]]},
 {id:'lvl',n:'Trialist',d:'Clear Levels',ic:'s_paladin',v:()=>S.lvl-1,t:[[5,30],[15,60],[30,120],[60,250],[100,400]]},
 {id:'bl',n:'Bossbreaker',d:'Clear Boss Levels',ic:'bosslv',v:()=>S.bl-1,t:[[3,40],[10,100],[25,200],[50,400]]},
 {id:'upg',n:'Ever Stronger',d:'Buy upgrades',ic:'s_zombie',v:()=>S.stats.upg||0,t:[[100,30],[1000,60],[5000,150],[2e4,300]]},
 {id:'login',n:'Devotee',d:'Claim daily offerings',ic:'cal',v:()=>S.login.day,t:[[7,60],[30,200],[100,500]]},
];
const ROMAN=['I','II','III','IV','V','VI','VII','VIII'];
function achTier(a){return (S.ach||{})[a.id]||0;}
function achReady(a){const k=achTier(a);return k<a.t.length&&a.v()>=a.t[k][0];}
function achClaimable(){if(!S.ach)S.ach={};let n=0;for(const a of ACH)if(achReady(a))n++;return n;}
function achGoal(a,g){return a.g?GRADES[g].n:fmt(g);}
function claimAch(id,silent){const a=ACH.find(x=>x.id===id);if(!a||!achReady(a))return 0;const r=a.t[achTier(a)][1];S.ach[a.id]=achTier(a)+1;S.gems+=r;if(!silent){toast(`${a.n} ${ROMAN[achTier(a)-1]}: <b class="gt">+${r}</b> gems`);vib(25);UI.rr();}return r;}
function claimAllAch(){let g=0;let guard=0;while(achClaimable()&&guard++<200)for(const a of ACH)g+=claimAch(a.id,true);if(g){toast(`Claimed <b class="gt">+${g}</b> gems`);vib(35);}UI.rr();}
SCREENS.ach=()=>{if(!S.ach)S.ach={};const n=achClaimable();let done=0,total=0;
 let h=n?`<button class="pbtn go" style="width:100%;margin-bottom:10px;font-size:16px" onclick="claimAllAch()">Claim all (${n})</button>`:'';
 const list=ACH.map(a=>{const k=achTier(a),max=k>=a.t.length,ready=achReady(a);total+=a.t.length;done+=k;return {a,k,max,ready};})
  .sort((x,y)=>(y.ready-x.ready)||(x.max-y.max));
 h+='<div class="lst">';
 for(const {a,k,max,ready} of list){const v=a.v();
  if(max){h+=`<div class="li done"><div class="ii">${ic(a.ic)}</div><div class="tx"><b>${a.n}<span class="ach-t">${ROMAN[a.t.length-1]} ✓</span></b><span>${a.d}: complete</span></div></div>`;continue;}
  const [goal,rw]=a.t[k];const prev=k?a.t[k-1][0]:0;const pct=a.g?Math.min(1,(Math.max(0,v)+1)/(goal+1)):Math.min(1,Math.max(0,(v-prev)/(goal-prev)));
  h+=`<div class="li"><div class="ii">${ic(a.ic)}</div><div class="tx"><b>${a.n}<span class="ach-t">${ROMAN[k]}</span></b><span>${a.d}: ${a.g?`${v>=0?GRADES[Math.min(v,MAXG)].n:'none'} / ${achGoal(a,goal)}`:`${fmt(Math.max(0,v))} / ${fmt(goal)}`} · ${rw} gems</span><div class="bar"><i style="width:${pct*100}%"></i></div></div>
   <button class="pbtn ${ready?'go':'off'}" onclick="claimAch('${a.id}')">${ready?'Claim':ic('gem')+' '+rw}</button></div>`;}
 h+='</div>';
 return {t:'Trophies',sub:`${done}/${total} tiers earned`,h};};

// ---------- Crusade Road (stage reward track) ----------
const ROAD_KIND=['u','s','p'];
function roadNode(i){const st=(i+1)*10,n=i+1;const r={st,gems:40+20*n};
 if(n%2===0)r.seals=15+8*n;if(n%3===0)r.tix={k:ROAD_KIND[(n/3-1)%3],n:5};if(n%5===0)r.souls=Math.max(10,Math.floor(B.souls(st)*0.08));return r;}
function roadClaimable(){if(!S.road)S.road={};let n=0;for(let i=0;(i+1)*10<=S.best;i++)if(!S.road[i])n++;return n;}
function roadLabel(r){const p=[`${ic('gem')}${r.gems}`];if(r.seals)p.push(`${ic('seal')}${r.seals}`);if(r.tix)p.push(`${ic(r.tix.k==='u'?'s_zombie':r.tix.k==='s'?'book':'s_hound')}×${r.tix.n}`);if(r.souls)p.push(`${ic('soul')}${fmt(r.souls)}`);return p.join('<br>');}
function claimRoad(i,silent){if(!S.road)S.road={};const r=roadNode(i);if(S.road[i]||S.best<r.st)return null;S.road[i]=1;S.gems+=r.gems;if(r.seals)S.seals+=r.seals;if(r.souls)S.souls+=r.souls;if(r.tix){if(!S.tix)S.tix={u:0,s:0,p:0};S.tix[r.tix.k]+=r.tix.n;}
 if(!silent){toast(`Stage ${r.st} rewards claimed!`);vib(30);UI.rr();}return r;}
function claimAllRoad(){let c=0;for(let i=0;(i+1)*10<=S.best;i++)if(claimRoad(i,true))c++;if(c){toast(`Claimed ${c} reward${c>1?'s':''}`);vib(35);}UI.rr();}
SCREENS.road=()=>{if(!S.road)S.road={};const reach=Math.floor(S.best/10);const last=Math.max(reach+6,10);const n=roadClaimable();
 let h=`<div class="hint">Rewards for reaching new stages. Progress counts your best stage ever, so rebirth never resets it.</div>`;
 if(n)h+=`<button class="pbtn go" style="width:100%;margin:6px 0 10px;font-size:16px" onclick="claimAllRoad()">Claim all (${n})</button>`;
 h+=`<div class="road" id="road">`;
 for(let i=0;i<last;i++){const r=roadNode(i);const got=S.road[i],ok=S.best>=r.st;const st=got?'got':ok?'ready':'lock';const big=(i+1)%5===0;
  h+=`<div class="rn ${st} ${big?'big':''}" ${st==='ready'?`onclick="claimRoad(${i})"`:''}><div class="rl"></div><div class="rd">${got?'✓':ok?'!':''}</div><div class="rs">Stage ${r.st}</div><div class="rc">${roadLabel(r)}</div>${st==='ready'?'<div class="rb">Claim</div>':''}</div>`;}
 h+=`</div><div class="hint">Your best stage: <b>${S.best}</b>${S.tix&&(S.tix.u+S.tix.s+S.tix.p)?` · Summon tickets: ${S.tix.u?`${S.tix.u} undead `:''}${S.tix.s?`${S.tix.s} spell `:''}${S.tix.p?`${S.tix.p} pet`:''}`:''}</div>`;
 return {t:'Crusade Road',sub:'Stage milestones',h,after:()=>{const R=document.getElementById('road');const tgt=R&&R.querySelector('.ready')||R&&R.querySelector('.lock');if(tgt)R.scrollLeft=Math.max(0,tgt.offsetLeft-R.clientWidth/2+48);}};};

// ===== Battle engine & renderer =====
const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
const w=ctx;
let DPR=1,SC=4,WW=200,WH=360,GY=210,CW=0,CH=0;
let T=0; // game time
const rng=(a,b)=>a+Math.random()*(b-a);
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
// ---------- World state ----------
const W={mode:'main',lich:{x:0,y:0,walk:0,cast:0},cam:0,units:[],foes:[],proj:[],parts:[],texts:[],coins:[],corpses:[],fx:[],summons:[],
 spellCd:[0,0,0],waveLive:false,walkLeft:0,shake:0,flash:0,banner:null,
 modeT:0,modeMax:60,bossLv:1,bossHp:0,bossMax:1,wave:0,levelSpawned:0,over:false,result:null,bonusT:-1,bonusS:-1,useUpg:true};
// ---------- Resize ----------

const QDPR=[2,1.6,1.3,1];
function resize(){
 DPR=Math.min(window.devicePixelRatio||1,QDPR[Math.min(QDPR.length-1,(S&&S.set.q)||0)]);CW=innerWidth;CH=innerHeight;
 cv.width=Math.round(CW*DPR);cv.height=Math.round(CH*DPR);cv.style.width=CW+'px';cv.style.height=CH+'px';
 SC=cv.width/122;WW=122;WH=cv.height/SC;GY=Math.round(WH*0.66);
 bg={};if(typeof clearSprCache==='function')clearSprCache();
}
// ---------- Particles & texts ----------
function part(x,y,o){const lim=S.set.eco?140:380;if(W.parts.length>lim)return;W.parts.push(Object.assign({x,y,vx:0,vy:0,l:0.6,m:0.6,c:'#fff',s:1,g:0,glow:false,dr:0.98},o));}
function burst(x,y,c,n,sp=40,glow=true,g=60){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=rng(sp*0.3,sp);part(x,y,{vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*0.3,c,l:rng(0.3,0.7),m:0.7,s:Math.random()<0.3?2:1,glow,g});}}
function dmgText(f,d,col){if(!f)return;f.acc=(f.acc||0)+d;if(f.tt>0)return;f.tt=0.18;W.texts.push({x:f.x+rng(-4,4),y:f.y-artH(f.spr,f.sc||1)-2,v:f.acc,l:0.9,c:col||'#fff',big:f.boss});f.acc=0;}
// ---------- Units (equipped undead) ----------
const HOMES={melee:[[22,4],[32,-4],[14,-8],[40,6],[28,10]],ranged:[[-12,-5],[-22,5],[2,-10],[-30,-2],[-6,8]]};
function buildSquad(){
 W.units=[];let mi=0,ri=0;
 S.eq.u.forEach((u,i)=>{if(!u)return;const U=UNDEAD[u.t];const melee=U.kind==='melee'||U.kind==='cleave';const h=melee?HOMES.melee[mi++]:HOMES.ranged[ri++];
  W.units.push({slot:i,t:u.t,U,hx:h[0],hy:h[1],x:W.lich.x+h[0],y:GY+h[1],cd:rng(0,0.5),anim:0,melee,tgt:null,ph:Math.random()*6});});
 W.pets=S.eq.p.map((p,i)=>p?{t:p.t,x:W.lich.x-20-i*10,y:GY+8+i*3,ph:Math.random()*6,hx:-18-i*12}:null).filter(Boolean);
}
function nearestFoe(x,maxd,from){let b=null,bd=1e9;for(const f of W.foes){if(f.dead||f.x<(from??-1e9))continue;const d=Math.abs(f.x-x);if(d<bd&&d<=maxd){bd=d;b=f;}}return b;}
function frontFoe(){let b=null;for(const f of W.foes){if(f.dead)continue;if(!b||f.x<b.x)b=f;}return b;}
function strongestFoe(){let b=null;for(const f of W.foes){if(f.dead)continue;if(!b||f.hp>b.hp)b=f;}return b;}
function hurt(f,d,col,src){
 if(!f||f.dead)return;if(f.vuln>0)d*=1.5;
 f.hp-=d;f.flash=0.08;dmgText(f,d,col);
 if(W.mode==='wb'){W.bossDealt=(W.bossDealt||0)+d;}
 if(f.hp<=0){
  if(f.boss&&(W.mode==='wb')){ // level up the weekly boss
   let over=-f.hp;W.bossLv++;f.max=bossHpFor(W.bossLv);f.hp=f.max-over;while(f.hp<=0){W.bossLv++;over=-f.hp;f.max=bossHpFor(W.bossLv);f.hp=f.max-over;}
   W.flash=0.25;W.shake=0.3;burst(f.x,f.y-30,'#ffe066',30,90);vib(30);return;}
  kill(f);
 }
}
function kill(f){
 f.dead=true;f.dieT=0.35;S.stats.kills++;mprog('kill');
 const b=biome();burst(f.x,f.y-6,'#c0283a',8,50,false,90);burst(f.x,f.y-6,b.acc,6,30);
 for(let i=0;i<3;i++)part(f.x+rng(-3,3),f.y-8,{vx:rng(-8,8),vy:rng(-30,-14),c:'#8dff6e',l:1.1,m:1.1,s:1,glow:true,g:-10,soul:true});
 W.corpses.push({x:f.x,y:f.y,t:8});
 if(W.mode==='main'||W.mode==='lvl'||W.mode==='wave'){
  const c=(f.coin||0)*coinMult();if(c>0){S.coins+=c;for(let i=0;i<(f.boss||f.cap?6:2);i++)W.coins.push({x:f.x,y:f.y-4,vx:rng(-30,30),vy:rng(-60,-30),t:0,v:0});}
 }
 if(f.boss&&W.mode==='bl'){W.over=true;endMode(true);}
}
// ---------- Projectiles ----------
function shoot(u,tgt){
 const U=u.U,d=unitDmg(u.slot,W.useUpg,W.bonusT)*u.dmul;const sx=u.x+4,sy=u.y-8;
 switch(U.kind){
  case 'arrow':W.proj.push({k:'arrow',x:sx,y:sy,tx:tgt.x,ty:tgt.y-8,f:tgt,sp:220,d});break;
  case 'cannon':W.proj.push({k:'skull',x:sx,y:sy,x0:sx,y0:sy,tx:tgt.x,ty:tgt.y-4,t:0,dur:0.55,d,f:tgt});burst(sx+4,sy,'#c8ffd2',4,30);break;
  case 'pierce':W.proj.push({k:'ghost',x:sx,y:u.y-10,vx:170,d,hit:new Set(),l:1.4});break;
  case 'plague':W.proj.push({k:'glob',x:sx,y:sy,x0:sx,y0:sy,tx:tgt.x,ty:tgt.y-2,t:0,dur:0.6,d,f:tgt});break;
  case 'scream':W.fx.push({k:'ring',x:u.x,y:u.y-8,r:3,max:26,c:'#c7b6ff',l:0.35});W.fx.push({k:'ring',x:u.x,y:u.y-8,r:2,max:16,c:'#ffffff',l:0.25});for(const f of W.foes)if(!f.dead&&Math.abs(f.x-u.x)<U.rng)hurt(f,d,'#e3d8ff');break;
 }
}
function updProj(dt){
 for(const p of W.proj){
  if(p.k==='arrow'||p.k==='bolt'||p.k==='swarm'){
   if(p.f&&!p.f.dead){p.tx=p.f.x;p.ty=p.f.y-(p.k==='bolt'?10:8);}
   const dx=p.tx-p.x,dy=p.ty-p.y,dd=Math.hypot(dx,dy);
   if(p.k==='swarm'){p.a=(p.a??-1.5);const ta=Math.atan2(dy,dx);let da=ta-p.a;while(da>Math.PI)da-=Math.PI*2;while(da<-Math.PI)da+=Math.PI*2;p.a+=da*Math.min(1,dt*6);p.x+=Math.cos(p.a)*p.sp*dt;p.y+=Math.sin(p.a)*p.sp*dt;part(p.x,p.y,{c:'#9ee8ff',l:0.25,m:0.25,glow:true});if(dd<5){if(p.f)hurt(p.f,p.d,'#9ee8ff');burst(p.x,p.y,'#9ee8ff',6,30);p.done=true;}p.l=(p.l??3)-dt;if(p.l<0||(!p.f||p.f.dead)&&!retarget(p))p.done=true;continue;}
   const st=p.sp*dt;if(dd<=st+2){if(p.f&&!p.f.dead)hurt(p.f,p.d,p.k==='bolt'?'#8dff6e':undefined);if(p.k==='bolt'){burst(p.x,p.y,'#8dff6e',24,80);W.shake=0.15;W.fx.push({k:'ring',x:p.x,y:p.y,r:2,max:26,c:'#8dff6e',l:0.35});}else burst(p.x,p.y,'#ece3c8',3,25,false);p.done=true;}
   else{p.x+=dx/dd*st;p.y+=dy/dd*st;if(p.k==='bolt'){part(p.x,p.y,{c:'#8dff6e',l:0.4,m:0.4,s:2,glow:true,vx:rng(-10,10),vy:rng(-10,10)});}}
  }else if(p.k==='skull'||p.k==='glob'){
   p.t+=dt;const k=Math.min(1,p.t/p.dur);if(p.f&&!p.f.dead){p.tx=p.f.x;}p.x=p.x0+(p.tx-p.x0)*k;p.y=p.y0+(p.ty-p.y0)*k-Math.sin(k*Math.PI)*24;
   part(p.x,p.y,{c:p.k==='skull'?'#8dff6e':'#a7d84a',l:0.3,m:0.3,glow:true});
   if(k>=1){p.done=true;
    if(p.k==='skull'){for(const f of W.foes)if(!f.dead&&Math.abs(f.x-p.x)<22)hurt(f,p.d);burst(p.x,p.y,'#8dff6e',16,70);burst(p.x,p.y,'#ece3c8',6,50,false);W.fx.push({k:'ring',x:p.x,y:p.y,r:3,max:22,c:'#8dff6e',l:0.3});W.shake=Math.max(W.shake,0.06);}
    else W.fx.push({k:'cloud',x:p.x,y:p.ty+2,l:3,m:3,d:p.d*0.7,tk:0});}
  }else if(p.k==='ghost'){
   p.x+=p.vx*dt;p.l-=dt;part(p.x-3,p.y+rng(-2,2),{c:'#9ee8ff',l:0.35,m:0.35,glow:true,vx:-20});
   for(const f of W.foes)if(!f.dead&&!p.hit.has(f)&&Math.abs(f.x-p.x)<6){p.hit.add(f);hurt(f,p.d,'#bff3ff');}
   if(p.l<=0||p.x>W.cam+WW+20)p.done=true;
  }
 }
 W.proj=W.proj.filter(p=>!p.done);
}
function retarget(p){const f=strongestFoe();if(f){p.f=f;return true;}return false;}
// ---------- Spells ----------
function castSpell(i,auto){
 const sp=S.eq.s[i];if(!sp||W.spellCd[i]>0||W.over)return false;
 const live=W.foes.filter(f=>!f.dead&&f.x<W.cam+WW+10);if(!live.length)return false;
 const d=spellDmg(i,W.useUpg,W.bonusS);const L=W.lich;W.spellCd[i]=SPELLS[sp.t].cd/(W.useUpg?1:1);L.cast=0.45;mprog('cast');
 const sx=L.ox??L.x+9,sy=L.oy??L.y-29;burst(sx,sy,SKINS[S.skin].g,12,40);
 switch(sp.t){
  case 0:W.proj.push({k:'bolt',x:sx,y:sy,f:strongestFoe(),tx:0,ty:0,sp:180,d});break;
  case 1:for(const f of live){W.fx.push({k:'spike',x:f.x,y:f.y,l:0.6,m:0.6});hurt(f,d,'#ece3c8');}W.shake=0.12;break;
  case 2:{const pts=W.corpses.length?W.corpses.slice(-6):live.slice(0,4);for(const c of pts){W.fx.push({k:'ring',x:c.x,y:c.y-4,r:2,max:30,c:'#a7ff4a',l:0.4});burst(c.x,c.y-4,'#a7ff4a',18,80);burst(c.x,c.y-4,'#c0283a',8,60,false);}
   for(const f of live)hurt(f,d,'#a7ff4a');W.corpses=[];W.shake=0.2;break;}
  case 3:for(let k=0;k<3;k++){const x=L.x+30+k*10;W.summons.push({x,y:GY+(k-1)*6,l:12,cd:0,d:Math.max(squadDps(W.useUpg),5)*SPELLS[3].f*Math.pow(B.gradeMult,sp.g)*Math.pow(B.starMult,S.stars.s[i]),rise:0.5});burst(x,GY,'#6a5a7a',10,30,false);}break;
  case 4:{const f=strongestFoe();W.fx.push({k:'beam',f,l:3,m:3,d,tk:0});break;}
  case 5:for(const f of live){f.root=4;f.vuln=4;W.fx.push({k:'hands',f,l:4,m:4});hurt(f,d,'#c79bff');}break;
  case 6:for(let k=0;k<8;k++)W.proj.push({k:'swarm',x:sx,y:sy-4,a:-Math.PI/2+rng(-1,1),f:live[k%live.length],tx:0,ty:0,sp:120+rng(0,40),d,l:3});break;
  case 7:W.fx.push({k:'nova',x:L.x,y:L.y-10,r:4,max:WW*1.2,l:0.7});W.flash=0.35;W.shake=0.4;for(const f of live)hurt(f,d,'#8dff6e');vib(40);break;
 }
 return true;
}
// ---------- Foes ----------
function spawnFoe(type,x,idx,o={}){
 const E=ENEMIES[type];const hp=enemyHp(idx)*E.hp*(o.hpm||1);
 const f={type,spr:type,x,y:GY+Math.round(rng(-6,8)),hp,max:hp,coin:killCoins(idx)*(type==='captain'?8:1),sp:(type==='paladin'?11:type==='captain'?9:14)*(o.spm||1),flash:0,tt:0,root:0,vuln:0,ph:Math.random()*6,cap:type==='captain',sc:type==='captain'?1.1:1,swing:0};
 W.foes.push(f);return f;
}
function spawnPart(){
 const idx=stageIdx(S.stage,S.part);const x0=W.lich.x+WW-30;
 if(S.part===5){spawnFoe('captain',x0+20,idx);spawnFoe('foot',x0,idx);spawnFoe('foot',x0+36,idx);}
 else{const n=4+Math.min(S.part,2);for(let i=0;i<n;i++){const r=Math.random();spawnFoe(r<0.6?'foot':r<0.8?'priest':'paladin',x0+i*12+rng(0,6),idx);}}
 W.waveLive=true;
}
function bossHpFor(lv){return 150*Math.pow(1.35,lv-1);}
function blHp(n){return 500*Math.pow(1.42,n-1);}
// ---------- Modes ----------
function resetWorld(){W.partT=0;W.stallShown=false;W.foes=[];W.proj=[];W.parts=[];W.texts=[];W.coins=[];W.corpses=[];W.fx=[];W.summons=[];W.spellCd=[0,0,0];W.waveLive=false;W.walkLeft=0;W.over=false;W.lich.x=0;W.lich.y=GY;W.cam=-40;W.bossDealt=0;buildSquad();}
function startMode(m,opt={}){
 W.mode=m;W.useUpg=!(m==='wb'||m==='bl');W.bonusT=-1;W.bonusS=-1;resetWorld();
 const tm=S.pk.time?2:1;
 if(m==='main'){spawnSoon();}
 if(m==='wb'){const wk=weekInfo();W.boss=BOSSES[wk.n%BOSSES.length];if(wk.n%2===0)W.bonusT=Math.floor(wk.n/2)%UNDEAD.length;else W.bonusS=Math.floor(wk.n/2)%SPELLS.length;
  W.bossLv=1;W.modeT=60;W.modeMax=60;const f=spawnFoe('foot',W.lich.x+Math.round(WW*0.7)-40,0);Object.assign(f,{boss:true,spr:W.boss.spr,sc:1.7,hp:bossHpFor(1),max:bossHpFor(1),sp:0,y:GY+4,coin:0,tint:W.boss.tint});}
 if(m==='bl'){const n=S.bl;W.boss=BOSSES[(n-1)%BOSSES.length];W.modeT=60*tm;W.modeMax=W.modeT;const hp=blHp(n);const f=spawnFoe('foot',W.lich.x+Math.round(WW*0.7)-40,0);Object.assign(f,{boss:true,spr:W.boss.spr,sc:1.7,hp,max:hp,sp:0,y:GY+4,coin:0,tint:W.boss.tint});}
 if(m==='lvl'){W.modeT=60*tm;W.modeMax=W.modeT;W.levelLeft=15;W.levelSpawn=0;}
 if(m==='wave'){W.wave=0;W.modeT=0;nextWave();}
 UI.modeHud();
}
function spawnSoon(){W.walkLeft=24;}
function nextWave(){W.wave++;const idx=Math.floor(W.wave*1.6);const n=Math.min(22,5+Math.floor(W.wave/2));
 for(let i=0;i<n;i++){const r=Math.random();spawnFoe(W.wave%5===0&&i===0?'captain':r<0.6?'foot':r<0.8?'priest':'paladin',W.lich.x+WW+i*14+rng(0,8),idx,{spm:1.2+W.wave*0.01});}
 W.banner={t:`Wave ${W.wave}`,l:1.4};
}
function endMode(win){
 if(W.result)return;let r={win,mode:W.mode};
 if(W.mode==='wb'){const lv=W.bossLv;r.lv=lv;S.wb.best=Math.max(S.wb.best,lv);const newSeals=sealsFor(lv)-sealsFor(S.wb.claimed);if(newSeals>0){S.seals+=newSeals;r.seals=newSeals;S.wb.claimed=Math.max(S.wb.claimed,lv);}}
 if(W.mode==='bl'&&win){r.gems=100+5*S.bl;S.gems+=r.gems;r.n=S.bl;S.bl++;}
 if(W.mode==='lvl'&&win){r.gems=30+S.lvl;S.gems+=r.gems;r.n=S.lvl;S.lvl++;}
 if(W.mode==='wave'){r.wave=W.wave-1;S.wave.best=Math.max(S.wave.best,r.wave);let g=0;while(S.wave.ms+5<=r.wave){S.wave.ms+=5;g+=40+S.wave.ms*4;}if(g){S.gems+=g;r.gems=g;}}
 if(W.mode!=='main')mprog('mode');
 W.result=r;W.over=true;saveState();setTimeout(()=>UI.result(r),700);
}
function sealsFor(lv){let s=0;for(let l=2;l<=lv;l++)s+=4+Math.floor(l*1.5);return s;}
// ---------- Update ----------
function update(dt){
 T+=dt;const L=W.lich;
 if(W.mode!=='main'&&!W.over&&W.mode!=='wave'){W.modeT-=dt;if(W.modeT<=0){W.modeT=0;endMode(W.mode==='wb');}}
 if(W.mode==='wave'&&!W.over)W.modeT+=dt;
 // lich movement (main): walk when nothing ahead
 const ff=frontFoe();
 if(W.mode==='main'){
  if(!W.waveLive&&!W.foes.some(f=>!f.dead)){
   if(W.walkLeft>0){const st=34*dt;L.x+=st;W.walkLeft-=st;L.walk+=dt;}else{spawnPart();}
  }else if(ff&&ff.x-L.x>70){L.x+=30*dt;L.walk+=dt;}
  if(W.waveLive){W.partT=(W.partT||0)+dt;if(W.partT>45&&S.maxStage>=B.rbMin&&!W.stallShown){W.stallShown=true;W.banner={t:'The Order grows too strong',sub:'Rebirth to return mightier',l:3.2,tot:3.2};}}
  if(W.waveLive&&!W.foes.some(f=>!f.dead)){W.waveLive=false;W.partT=0;mprog('part');advancePart();}
 }
 if(W.mode==='lvl'&&ff&&ff.x-L.x>70){L.x+=34*dt;L.walk+=dt;}
 if(W.mode==='lvl'&&!W.over){W.levelSpawn-=dt;if(W.levelLeft>0&&W.levelSpawn<=0){const idx=stageIdx(S.lvl+1,3);for(let i=0;i<5;i++){const r=Math.random();spawnFoe(r<0.6?'foot':r<0.8?'priest':'paladin',L.x+WW+i*12,idx);}W.levelLeft-=5;W.levelSpawn=6;}
  if(W.levelLeft<=0&&!W.foes.some(f=>!f.dead))endMode(true);}
 if(W.mode==='wave'&&!W.over){if(!W.foes.some(f=>!f.dead))nextWave();}
 W.cam+=((L.x-40)-W.cam)*Math.min(1,dt*8);
 // units
 const sm=globalSpd(W.useUpg);
 for(const u of W.units){
  const U=u.U;let iv=U.iv/sm;u.dmul=1;if(iv<0.14){u.dmul=0.14/iv;iv=0.14;}
  u.cd-=dt;u.anim=Math.max(0,u.anim-dt);
  let tgt=null;
  if(u.melee){
   tgt=ff&&ff.x-L.x<130?ff:null;
   const gx=tgt?tgt.x-10:L.x+u.hx,gy=tgt?tgt.y:GY+u.hy;const dx=gx-u.x;const sp=tgt?70:45;
   if(Math.abs(dx)>1){u.x+=Math.sign(dx)*Math.min(Math.abs(dx),sp*dt);u.moving=true;}else u.moving=false;
   u.y+=(gy-u.y)*Math.min(1,dt*4);
   if(tgt&&Math.abs(tgt.x-u.x)<=U.rng&&u.cd<=0){u.cd=iv;u.anim=0.18;const d=unitDmg(u.slot,W.useUpg,W.bonusT)*u.dmul;
    if(U.kind==='cleave'){for(const f of W.foes)if(!f.dead&&f.x-u.x<U.rng+14&&f.x>=u.x-4)hurt(f,d);W.fx.push({k:'slash',x:u.x+8,y:u.y-8,l:0.18,m:0.18});}
    else{hurt(tgt,d);burst(tgt.x-3,tgt.y-8,'#c0283a',3,30,false);}
   }
  }else{
   u.x+=((L.x+u.hx)-u.x)*Math.min(1,dt*5);u.y+=((GY+u.hy)-u.y)*Math.min(1,dt*5);u.moving=L.walk>0&&W.walkLeft>0;
   tgt=nearestFoe(u.x,U.rng+(W.mode==='main'?0:60),u.x-8);
   if(tgt&&u.cd<=0){u.cd=iv;u.anim=0.2;shoot(u,tgt);}
  }
 }
 // pets follow
 for(const p of (W.pets||[])){p.x+=((L.x+p.hx)-p.x)*Math.min(1,dt*3);}
 // summons
 for(const s of W.summons){s.l-=dt;if(s.rise>0){s.rise-=dt;continue;}const t=nearestFoe(s.x,200,s.x-30);if(t){if(Math.abs(t.x-8-s.x)>2)s.x+=Math.sign(t.x-8-s.x)*60*dt;s.cd-=dt;if(s.cd<=0&&Math.abs(t.x-s.x)<14){s.cd=0.6;hurt(t,s.d*0.6,'#d8d0ff');}}}
 W.summons=W.summons.filter(s=>{if(s.l<=0){burst(s.x,s.y-4,'#6a5a7a',6,20,false);return false;}return true;});
 // foes
 const front=Math.max(L.x+18,...W.units.filter(u=>u.melee).map(u=>u.x+8));
 for(const f of W.foes){
  f.flash=Math.max(0,f.flash-dt);f.tt-=dt;f.root=Math.max(0,f.root-dt);f.vuln=Math.max(0,f.vuln-dt);
  if(f.dead){f.dieT-=dt;continue;}
  if(f.boss){continue;}
  const stop=W.mode==='wave'?L.x+6:front;
  if(f.root<=0&&f.x>stop){f.x-=f.sp*dt;f.walk=(f.walk||0)+dt;}
  else if(f.x<=stop){f.swing-=dt;if(f.swing<=0){f.swing=1.2;W.fx.push({k:'clang',x:f.x-6,y:f.y-8,l:0.15,m:0.15});}}
  if(W.mode==='wave'&&!W.over&&f.x<=L.x+8){W.over=true;W.shake=0.4;endMode(false);}
 }
 W.foes=W.foes.filter(f=>!(f.dead&&f.dieT<=0));
 for(const c of W.corpses)c.t-=dt;W.corpses=W.corpses.filter(c=>c.t>0);
 updProj(dt);
 // fx
 for(const e of W.fx){e.l-=dt;
  if(e.k==='ring'||e.k==='nova'){e.r+=(e.max-e.r)*Math.min(1,dt*(e.k==='nova'?5:9));}
  if(e.k==='cloud'){e.tk-=dt;if(Math.random()<0.5)part(e.x+rng(-10,10),e.y-rng(0,6),{c:'#a7d84a',l:0.6,m:0.6,vy:-8,glow:true,s:2});if(e.tk<=0){e.tk=0.25;for(const f of W.foes)if(!f.dead&&Math.abs(f.x-e.x)<20)hurt(f,e.d/12*2,'#c8f07a');}}
  if(e.k==='beam'){if(!e.f||e.f.dead){e.f=strongestFoe();if(!e.f){e.l=0;continue;}}e.tk-=dt;if(e.tk<=0){e.tk=0.15;hurt(e.f,e.d/20,'#8dff6e');part(e.f.x,e.f.y-10,{vx:(L.x-e.f.x)*1.4,vy:rng(-10,10),c:'#8dff6e',l:0.6,m:0.6,glow:true,s:2});}}
 }
 W.fx=W.fx.filter(e=>e.l>0);
 // spells
 for(let i=0;i<3;i++){W.spellCd[i]=Math.max(0,W.spellCd[i]-dt);if(S.ac&&S.pk.cast&&W.spellCd[i]<=0&&S.eq.s[i])castSpell(i,true);}
 // particles
 for(const p of W.parts){p.l-=dt;p.vy+=p.g*dt;p.vx*=p.dr;p.vy*=p.dr;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.soul&&p.l<0.6){p.vx+=(L.x-p.x)*dt*6;p.vy+=((L.y-14)-p.y)*dt*6;}}
 W.parts=W.parts.filter(p=>p.l>0);
 for(const t of W.texts){t.l-=dt;t.y-=dt*14;}W.texts=W.texts.filter(t=>t.l>0);
 for(const c of W.coins){c.t+=dt;if(c.t<0.45){c.vy+=200*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;if(c.y>GY+6){c.y=GY+6;c.vy*=-0.4;}}else{const p=(W.pets&&W.pets[0])||L;const tx=p.x,ty=(p.y||L.y)-6;c.x+=(tx-c.x)*Math.min(1,dt*9);c.y+=(ty-c.y)*Math.min(1,dt*9);if(Math.abs(tx-c.x)<3)c.done=true;}}
 W.coins=W.coins.filter(c=>!c.done);
 W.shake=Math.max(0,W.shake-dt);W.flash=Math.max(0,W.flash-dt);L.cast=Math.max(0,L.cast-dt);
 if(W.banner){W.banner.l-=dt;if(W.banner.l<=0)W.banner=null;}
}
function advancePart(){
 S.part++;if(S.part>5){S.part=1;S.stage++;const nb=Math.floor((S.stage-1)/10)!==Math.floor((S.stage-2)/10);
  if(S.stage>S.maxStage)S.maxStage=S.stage;if(S.stage>S.best){S.best=S.stage;UI.checkUnlocks();}
  W.banner={t:nb?biome().n:`Stage ${S.stage}`,sub:nb?`Stage ${S.stage}`:null,l:nb?2.4:1.4};}
 spawnSoon();UI.dirty=true;
}
// ---------- Render ----------
function vib(ms){if(!S.set.vib)return;try{const H=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Haptics;if(H)H.impact({style:'LIGHT'});else navigator.vibrate&&navigator.vibrate(ms);}catch(e){}}
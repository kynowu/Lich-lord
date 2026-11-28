// ===== Battle engine & renderer =====
const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
const wc=document.createElement('canvas'),w=wc.getContext('2d');
let DPR=1,SC=4,WW=200,WH=360,GY=210,CW=0,CH=0;
let T=0; // game time
const rng=(a,b)=>a+Math.random()*(b-a);
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
// ---------- World state ----------
const W={mode:'main',lich:{x:0,y:0,walk:0,cast:0},cam:0,units:[],foes:[],proj:[],parts:[],texts:[],coins:[],corpses:[],fx:[],summons:[],
 spellCd:[0,0,0],waveLive:false,walkLeft:0,shake:0,flash:0,banner:null,
 modeT:0,modeMax:60,bossLv:1,bossHp:0,bossMax:1,wave:0,levelSpawned:0,over:false,result:null,bonusT:-1,bonusS:-1,useUpg:true};
// ---------- Resize ----------
let bg={};
function resize(){
 DPR=Math.min(window.devicePixelRatio||1,3);CW=innerWidth;CH=innerHeight;
 cv.width=Math.round(CW*DPR);cv.height=Math.round(CH*DPR);cv.style.width=CW+'px';cv.style.height=CH+'px';
 SC=Math.max(2,Math.round(cv.width/150));
 WW=Math.ceil(cv.width/SC);WH=Math.ceil(cv.height/SC);wc.width=WW;wc.height=WH;
 GY=Math.round(WH*0.66);
 bg={};
}
// ---------- Background generation (cached per biome) ----------
function biome(){const st=W.mode==='main'?S.stage:W.mode==='lvl'?S.lvl:W.mode==='wave'?Math.max(1,W.wave):1;
 if(W.mode==='wb')return BIOMES[2];if(W.mode==='bl')return BIOMES[4];return BIOMES[Math.floor((st-1)/10)%BIOMES.length];}
function makeBg(b){
 const key=b.n;if(bg[key])return bg[key];
 const R=mulberry(key.length*977+WW);
 // sky
 const sky=document.createElement('canvas');sky.width=WW;sky.height=GY+4;const s=sky.getContext('2d');
 const gr=s.createLinearGradient(0,0,0,GY);gr.addColorStop(0,b.sky[0]);gr.addColorStop(0.6,b.sky[1]);gr.addColorStop(1,b.sky[2]);s.fillStyle=gr;s.fillRect(0,0,WW,GY+4);
 // dither bands for pixel feel
 for(let y=0;y<GY;y+=2)for(let x=(y/2)%2;x<WW;x+=4){if(R()<0.06){s.fillStyle='rgba(255,255,255,0.03)';s.fillRect(x,y,1,1);}}
 const stars=[];for(let i=0;i<70;i++)stars.push({x:R()*WW,y:R()*GY*0.7,p:R()*6,b:R()});
 // far silhouettes (tile 256)
 const TW=256;
 const far=document.createElement('canvas');far.width=TW;far.height=GY+2;const f=far.getContext('2d');
 f.fillStyle=b.far;let h=GY*0.7;
 for(let x=0;x<TW;x++){h+= (R()-0.5)*3;h=Math.max(GY*0.55,Math.min(GY*0.8,h));const hh=h+Math.sin(x/TW*Math.PI*2)*6;f.fillRect(x,hh,1,GY-hh+2);}
 // castle spires
 for(let k=0;k<3;k++){const cx=Math.floor(R()*TW),tw=4+Math.floor(R()*5),th=18+R()*30,base=GY*0.72;
  f.fillRect(cx,base-th,tw,th+40);for(let j=0;j<tw/2+1;j++)f.fillRect(cx+j,base-th-(tw/2-j)*2,tw-j*2,2);
  f.fillStyle='rgba(255,220,120,0.5)';if(R()<0.8)f.fillRect(cx+Math.floor(tw/2),base-th+6,1,2);f.fillStyle=b.far;}
 // mid deco (tile 256)
 const mid=document.createElement('canvas');mid.width=TW;mid.height=GY+2;const m=mid.getContext('2d');
 m.fillStyle=b.mid;h=GY*0.86;for(let x=0;x<TW;x++){h+=(R()-0.5)*2;h=Math.max(GY*0.8,Math.min(GY*0.92,h));const hh=h+Math.sin(x/TW*Math.PI*4)*3;m.fillRect(x,hh,1,GY-hh+2);}
 for(let k=0;k<9;k++){const x=Math.floor(R()*TW),y=Math.floor(GY*0.9+R()*4);decoDraw(m,b.deco,x,y,R,b);}
 // ground strip
 const gnd=document.createElement('canvas');gnd.width=TW;gnd.height=WH-GY+2;const g=gnd.getContext('2d');
 const gh=WH-GY+2;const gg=g.createLinearGradient(0,0,0,gh);gg.addColorStop(0,b.gr[0]);gg.addColorStop(1,b.gr[1]);g.fillStyle=gg;g.fillRect(0,0,TW,gh);
 for(let i=0;i<700;i++){g.fillStyle=R()<0.5?b.gr[2]:b.gr[1];g.fillRect(Math.floor(R()*TW),Math.floor(R()*gh),1,1);}
 g.fillStyle=b.gr[2];g.fillRect(0,0,TW,1);g.fillStyle='rgba(0,0,0,0.35)';g.fillRect(0,1,TW,1);
 for(let x=0;x<TW;x+=1){if(R()<0.35){g.fillStyle=b.acc;g.globalAlpha=0.25+R()*0.3;g.fillRect(x,0,1,-Math.floor(R()*3));g.globalAlpha=1;}}
 for(let k=0;k<10;k++){const x=Math.floor(R()*TW),y=Math.floor(6+R()*(gh-12));g.fillStyle='#9d927a';if(R()<0.5){g.fillRect(x,y,4,1);g.fillRect(x-1,y-1,1,3);g.fillRect(x+4,y-1,1,3);}else{g.fillRect(x,y,3,2);g.fillStyle='#1a1420';g.fillRect(x,y+1,1,1);g.fillRect(x+2,y+1,1,1);}}
 for(let k=0;k<30;k++){g.fillStyle='rgba(0,0,0,0.25)';g.fillRect(Math.floor(R()*TW),Math.floor(4+R()*gh),2+Math.floor(R()*4),1);}
 return bg[key]={sky,stars,far,mid,gnd,TW};
}
function decoDraw(m,type,x,y,R,b){
 const dk='#0e0a16';
 if(type==='tomb'){const t=Math.floor(R()*3);m.fillStyle='#3a3448';
  if(t===0){m.fillRect(x,y-9,6,9);m.fillRect(x+1,y-10,4,1);m.fillStyle='#2a2436';m.fillRect(x+1,y-6,4,1);}
  else if(t===1){m.fillRect(x+2,y-12,2,12);m.fillRect(x,y-9,6,2);}
  else{m.fillRect(x,y-7,8,7);m.fillRect(x+1,y-8,6,1);m.fillStyle=b.acc;m.globalAlpha=0.4;m.fillRect(x+3,y-5,2,1);m.globalAlpha=1;}}
 else if(type==='tree'){m.fillStyle=dk;const h=16+R()*14;m.fillRect(x,y-h,2,h);for(let k=0;k<4;k++){const yy=y-h+k*4+2,d=R()<0.5?-1:1,l=3+R()*6;for(let j=0;j<l;j++)m.fillRect(x+(d>0?2+j:-1-j),yy-Math.floor(j/2),1,1);}}
 else if(type==='pillar'){m.fillStyle='#3a1a24';const h=22+R()*12;m.fillRect(x,y-h,5,h);m.fillRect(x-1,y-h-2,7,2);m.fillStyle='#4a2430';m.fillRect(x+1,y-h,1,h);m.fillStyle='rgba(255,90,90,0.4)';m.fillRect(x+2,y-h+4,1,3);}
 else if(type==='crystal'){const h=8+R()*14;for(let j=0;j<h;j++){m.fillStyle=j%3?'#4f8fb9':'#9ee8ff';const ww=Math.max(1,Math.floor((h-j)/3));m.fillRect(x-ww+1,y-j,ww*2-1,1);}}
 else {m.fillStyle='#241208';const h=12+R()*18;for(let j=0;j<h;j++){const ww=Math.max(1,Math.floor((h-j)/4)+1);m.fillRect(x-ww,y-j,ww*2,1);}m.fillStyle='#ff9a3c';m.globalAlpha=0.6;m.fillRect(x,y-h+2,1,1);m.globalAlpha=1;}
}
// ---------- Sprite drawing ----------
const LICH_SKINS=[];
function bakeLichSkins(){for(const sk of SKINS){const src=SPR.lich.c;const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const x=c.getContext('2d');
 const rows=SPR_SRC.lich;for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){const ch=rows[j][i];if(ch==='.')continue;let col=PAL[ch];if(ch==='p')col=sk.p;if(ch==='P')col=sk.P;if(ch==='d')col=sk.d;if(ch==='g'||ch==='G')col=sk.g;x.fillStyle=col;x.fillRect(i,j,1,1);}
 LICH_SKINS.push(c);}}
function spr(name,x,y,o={}){ // bottom-center anchored
 const s=SPR[name];const sc=o.sc||1;let img=o.flash?s.f:s.c;if(name==='lich'&&!o.flash)img=LICH_SKINS[S.skin]||s.c;
 const ww=s.w*sc,hh=s.h*sc;const dx=Math.round(x-W.cam-ww/2),dy=Math.round(y-hh);
 if(o.a!=null)w.globalAlpha=o.a;
 if(o.flip){w.save();w.translate(dx+ww,dy);w.scale(-1,1);w.drawImage(img,0,0,ww,hh);w.restore();}
 else w.drawImage(img,dx,dy,ww,hh);
 if(o.tint){w.globalCompositeOperation='source-atop';}
 w.globalAlpha=1;
}
function shadow(x,y,r){w.fillStyle='rgba(0,0,0,0.35)';w.fillRect(Math.round(x-W.cam-r),Math.round(y-1),r*2,2);w.fillRect(Math.round(x-W.cam-r+1),Math.round(y),r*2-2,1);}
// ---------- Particles & texts ----------
function part(x,y,o){const lim=S.set.eco?140:380;if(W.parts.length>lim)return;W.parts.push(Object.assign({x,y,vx:0,vy:0,l:0.6,m:0.6,c:'#fff',s:1,g:0,glow:false,dr:0.98},o));}
function burst(x,y,c,n,sp=40,glow=true,g=60){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=rng(sp*0.3,sp);part(x,y,{vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*0.3,c,l:rng(0.3,0.7),m:0.7,s:Math.random()<0.3?2:1,glow,g});}}
function dmgText(f,d,col){if(!f)return;f.acc=(f.acc||0)+d;if(f.tt>0)return;f.tt=0.18;W.texts.push({x:f.x+rng(-4,4),y:f.y-(SPR[f.spr].h*(f.sc||1))-2,v:f.acc,l:0.9,c:col||'#fff',big:f.boss});f.acc=0;}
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
 const d=spellDmg(i,W.useUpg,W.bonusS);const L=W.lich;W.spellCd[i]=SPELLS[sp.t].cd/(W.useUpg?1:1);L.cast=0.4;mprog('cast');
 const sx=L.x+6,sy=L.y-16;burst(sx,sy,'#8dff6e',10,40);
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
 const f={type,spr:type,x,y:GY+Math.round(rng(-6,8)),hp,max:hp,coin:killCoins(idx)*(type==='captain'?8:1),sp:(type==='paladin'?11:type==='captain'?9:14)*(o.spm||1),flash:0,tt:0,root:0,vuln:0,ph:Math.random()*6,cap:type==='captain',sc:type==='captain'?1.4:1,swing:0};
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
function resetWorld(){W.foes=[];W.proj=[];W.parts=[];W.texts=[];W.coins=[];W.corpses=[];W.fx=[];W.summons=[];W.spellCd=[0,0,0];W.waveLive=false;W.walkLeft=0;W.over=false;W.lich.x=0;W.lich.y=GY;W.cam=-46;W.bossDealt=0;buildSquad();}
function startMode(m,opt={}){
 W.mode=m;W.useUpg=!(m==='wb'||m==='bl');W.bonusT=-1;W.bonusS=-1;resetWorld();
 const tm=S.pk.time?2:1;
 if(m==='main'){spawnSoon();}
 if(m==='wb'){const wk=weekInfo();W.boss=BOSSES[wk.n%BOSSES.length];if(wk.n%2===0)W.bonusT=Math.floor(wk.n/2)%UNDEAD.length;else W.bonusS=Math.floor(wk.n/2)%SPELLS.length;
  W.bossLv=1;W.modeT=60;W.modeMax=60;const f=spawnFoe('foot',W.lich.x+Math.round(WW*0.74)-46,0);Object.assign(f,{boss:true,spr:W.boss.spr,sc:2.4,hp:bossHpFor(1),max:bossHpFor(1),sp:0,y:GY+4,coin:0,tint:W.boss.tint});}
 if(m==='bl'){const n=S.bl;W.boss=BOSSES[(n-1)%BOSSES.length];W.modeT=60*tm;W.modeMax=W.modeT;const hp=blHp(n);const f=spawnFoe('foot',W.lich.x+Math.round(WW*0.74)-46,0);Object.assign(f,{boss:true,spr:W.boss.spr,sc:2.4,hp,max:hp,sp:0,y:GY+4,coin:0,tint:W.boss.tint});}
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
  if(W.waveLive&&!W.foes.some(f=>!f.dead)){W.waveLive=false;mprog('part');advancePart();}
 }
 if(W.mode==='lvl'&&ff&&ff.x-L.x>70){L.x+=34*dt;L.walk+=dt;}
 if(W.mode==='lvl'&&!W.over){W.levelSpawn-=dt;if(W.levelLeft>0&&W.levelSpawn<=0){const idx=stageIdx(S.lvl+1,3);for(let i=0;i<5;i++){const r=Math.random();spawnFoe(r<0.6?'foot':r<0.8?'priest':'paladin',L.x+WW+i*12,idx);}W.levelLeft-=5;W.levelSpawn=6;}
  if(W.levelLeft<=0&&!W.foes.some(f=>!f.dead))endMode(true);}
 if(W.mode==='wave'&&!W.over){if(!W.foes.some(f=>!f.dead))nextWave();}
 W.cam+=((L.x-46)-W.cam)*Math.min(1,dt*8);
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
function render(){
 const b=biome(),BG=makeBg(b);
 const sx=W.shake>0?Math.round(rng(-1,1)*W.shake*8):0,sy=W.shake>0?Math.round(rng(-1,1)*W.shake*6):0;
 w.setTransform(1,0,0,1,sx,sy);
 w.drawImage(BG.sky,0,0);
 // stars + moon
 for(const s of BG.stars){const a=0.35+0.65*Math.abs(Math.sin(T*0.8+s.p));w.fillStyle=`rgba(255,255,240,${a*0.8})`;w.fillRect(Math.floor(s.x),Math.floor(s.y),1,1);}
 const mx=Math.floor(WW*0.72),my=Math.floor(GY*0.22),mr=Math.max(9,Math.floor(WW*0.07));
 w.globalCompositeOperation='lighter';for(let r=mr*3;r>mr;r-=3){w.fillStyle=`rgba(${hexRgb(b.moon)},0.025)`;w.beginPath();w.arc(mx,my,r,0,7);w.fill();}w.globalCompositeOperation='source-over';
 w.fillStyle=b.moon;w.beginPath();w.arc(mx,my,mr,0,7);w.fill();w.fillStyle='rgba(0,0,0,0.12)';w.beginPath();w.arc(mx-3,my-2,mr*0.3,0,7);w.arc(mx+4,my+3,mr*0.2,0,7);w.fill();
 // parallax layers
 tile(BG.far,W.cam*0.12,0);
 tile(BG.mid,W.cam*0.4,0);
 tile(BG.gnd,W.cam,GY-1);
 // fog band
 w.fillStyle=b.fog;for(let i=0;i<5;i++){const fx=((T*5*(i%3+1)-W.cam*(0.3+i*0.1)+i*97)%(WW*1.6)+WW*1.6)%(WW*1.6)-WW*0.4;w.beginPath();w.ellipse(fx,GY-3+i*3,WW*0.35,3+i%2*2,0,0,7);w.fill();}
 // corpses
 for(const c of W.corpses){w.globalAlpha=Math.min(1,c.t/2)*0.8;w.fillStyle='#4a1a22';w.fillRect(Math.round(c.x-W.cam-4),Math.round(c.y-1),8,2);w.fillStyle='#7d7260';w.fillRect(Math.round(c.x-W.cam-1),Math.round(c.y-2),2,1);}w.globalAlpha=1;
 // fx under
 for(const e of W.fx){if(e.k==='cloud'){const a=Math.min(1,e.l)*0.35;w.fillStyle=`rgba(167,216,74,${a})`;for(let k=0;k<5;k++){const ox=Math.sin(T*2+k)*8,r=6+Math.sin(T*3+k*2)*2;w.beginPath();w.arc(e.x-W.cam+ox+(k-2)*5,e.y-3,r,0,7);w.fill();}}
  if(e.k==='spike'){const k=1-e.l/e.m,h=Math.round(Math.min(1,k*5)*14*(e.l/e.m+0.2));w.fillStyle='#ece3c8';for(let j=-1;j<=1;j++){const x=Math.round(e.x-W.cam+j*4);for(let y=0;y<h-Math.abs(j)*4;y++){const ww=Math.max(1,Math.floor((h-Math.abs(j)*4-y)/4));w.fillRect(x-Math.floor(ww/2),e.y-y,ww,1);}}}
  if(e.k==='hands'&&e.f&&!e.f.dead){const x=Math.round(e.f.x-W.cam),y=e.f.y;w.fillStyle='#5a2f86';const g=Math.sin(T*10)*1;w.fillRect(x-6,y-3+g,2,4);w.fillRect(x+4,y-3-g,2,4);w.fillRect(x-7,y-4+g,1,2);w.fillRect(x+6,y-4-g,1,2);w.fillStyle='#8f5ad6';w.fillRect(x-6,y-4+g,2,1);w.fillRect(x+4,y-4-g,2,1);}}
 // entities sorted by y
 const ents=[];
 ents.push({y:W.lich.y,d:drawLich});
 for(const u of W.units)ents.push({y:u.y,d:()=>drawUnit(u)});
 for(const p of (W.pets||[]))ents.push({y:p.y,d:()=>drawPet(p)});
 for(const f of W.foes)ents.push({y:f.y,d:()=>drawFoe(f)});
 for(const s of W.summons)ents.push({y:s.y,d:()=>{const r=s.rise>0?1-s.rise/0.5:1;w.save();w.beginPath();w.rect(0,0,WW,s.y);w.clip();spr('skel',s.x,s.y+Math.round((1-r)*10),{a:Math.min(1,s.l)});w.restore();}});
 ents.sort((a,b)=>a.y-b.y);for(const e of ents){shadowFor(e);e.d();}
 // projectiles
 for(const p of W.proj){const x=Math.round(p.x-W.cam),y=Math.round(p.y);
  if(p.k==='arrow'){w.fillStyle='#ece3c8';w.fillRect(x-3,y,4,1);w.fillStyle='#8dff6e';w.fillRect(x+1,y,1,1);}
  else if(p.k==='skull'){w.fillStyle='#ece3c8';w.fillRect(x-1,y-1,3,3);w.fillStyle='#0d0714';w.fillRect(x-1,y,1,1);w.fillRect(x+1,y,1,1);}
  else if(p.k==='glob'){w.fillStyle='#a7d84a';w.fillRect(x-1,y-1,3,3);}
  else if(p.k==='ghost'){spr('wraith',p.x,p.y+6,{a:0.7});}
 }
 // additive glow pass
 w.globalCompositeOperation='lighter';
 for(const p of W.parts){if(!p.glow)continue;const a=Math.max(0,p.l/p.m);w.globalAlpha=a;w.fillStyle=p.c;w.fillRect(Math.round(p.x-W.cam),Math.round(p.y),p.s,p.s);if(p.s>1){w.globalAlpha=a*0.3;w.fillRect(Math.round(p.x-W.cam)-1,Math.round(p.y)-1,p.s+2,p.s+2);}}
 for(const p of W.proj){if(p.k==='bolt'){const x=p.x-W.cam;for(let r=6;r>0;r-=2){w.globalAlpha=0.25;w.fillStyle='#8dff6e';w.beginPath();w.arc(x,p.y,r,0,7);w.fill();}w.globalAlpha=1;w.fillStyle='#e8ffe0';w.fillRect(Math.round(x)-1,Math.round(p.y)-1,3,3);}
  if(p.k==='swarm'){w.globalAlpha=0.9;w.fillStyle='#9ee8ff';w.fillRect(Math.round(p.x-W.cam)-1,Math.round(p.y)-1,3,2);}}
 for(const e of W.fx){
  if(e.k==='ring'||e.k==='nova'){const a=Math.max(0,e.l/(e.k==='nova'?0.7:0.4));w.globalAlpha=a;w.strokeStyle=e.c||'#8dff6e';w.lineWidth=e.k==='nova'?3:1;w.beginPath();w.arc(Math.round(e.x-W.cam),Math.round(e.y),e.r,0,7);w.stroke();if(e.k==='nova'){w.globalAlpha=a*0.4;w.lineWidth=8;w.stroke();}}
  if(e.k==='beam'&&e.f){const x0=W.lich.x-W.cam+6,y0=W.lich.y-16,x1=e.f.x-W.cam,y1=e.f.y-10;w.globalAlpha=0.5+Math.sin(T*40)*0.2;w.strokeStyle='#8dff6e';w.lineWidth=3;w.beginPath();w.moveTo(x0,y0);for(let k=1;k<=6;k++){const t=k/6;w.lineTo(x0+(x1-x0)*t,y0+(y1-y0)*t+Math.sin(T*30+k)*2);}w.stroke();w.lineWidth=1;w.strokeStyle='#e8ffe0';w.globalAlpha=1;w.stroke();}
  if(e.k==='slash'){w.globalAlpha=e.l/e.m;w.strokeStyle='#ff8080';w.lineWidth=1;w.beginPath();w.arc(Math.round(e.x-W.cam),Math.round(e.y),9,-1.2,1.2);w.stroke();}
  if(e.k==='clang'){w.globalAlpha=e.l/e.m;w.fillStyle='#ffe7b8';w.fillRect(Math.round(e.x-W.cam),Math.round(e.y),1,1);w.fillRect(Math.round(e.x-W.cam)-1,Math.round(e.y)+1,1,1);w.fillRect(Math.round(e.x-W.cam)+1,Math.round(e.y)-1,1,1);}
 }
 w.globalAlpha=1;w.lineWidth=1;w.globalCompositeOperation='source-over';
 for(const p of W.parts){if(p.glow)continue;w.globalAlpha=Math.max(0,p.l/p.m);w.fillStyle=p.c;w.fillRect(Math.round(p.x-W.cam),Math.round(p.y),p.s,p.s);}w.globalAlpha=1;
 // coins
 for(const c of W.coins){const x=Math.round(c.x-W.cam),y=Math.round(c.y);w.fillStyle='#e6c15a';w.fillRect(x-1,y-1,3,3);w.fillStyle='#8dff6e';w.fillRect(x,y,1,1);}
 // hp bars
 for(const f of W.foes){if(f.dead||f.boss||f.hp>=f.max)continue;const h=SPR[f.spr].h*f.sc,x=Math.round(f.x-W.cam-6),y=Math.round(f.y-h-3);w.fillStyle='#0d0714';w.fillRect(x-1,y-1,14,4);w.fillStyle='#3a1018';w.fillRect(x,y,12,2);w.fillStyle=f.cap?'#ffcf4a':'#ff4a5a';w.fillRect(x,y,Math.max(1,Math.round(12*f.hp/f.max)),2);}
 // flash
 if(W.flash>0){w.fillStyle=`rgba(200,255,200,${W.flash*0.6})`;w.fillRect(-4,-4,WW+8,WH+8);}
 // blit
 ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(wc,0,0,WW*SC,WH*SC);
 // texts in device res
 ctx.textAlign='center';ctx.textBaseline='middle';
 for(const t of W.texts){const a=Math.min(1,t.l*2.5);const px=(t.x-W.cam+sx)*SC,py=(t.y+sy)*SC;const fs=Math.round((t.big?17:11)*DPR*(1+Math.max(0,t.l-0.75)*1.5));
  ctx.font=`700 ${fs}px "Pixelify Sans",monospace`;ctx.globalAlpha=a;ctx.lineWidth=Math.max(2,fs/4);ctx.strokeStyle='#0d0714';const s=fmt(t.v);ctx.strokeText(s,px,py);ctx.fillStyle=t.c;ctx.fillText(s,px,py);}
 ctx.globalAlpha=1;
 if(W.banner){const bn=W.banner,a=Math.min(1,bn.l*2,( (bn.sub?2.4:1.4)-bn.l)*4);ctx.globalAlpha=Math.max(0,a);const y=CH*0.3*DPR;
  const g=ctx.createLinearGradient(0,y-30*DPR,0,y+30*DPR);g.addColorStop(0,'rgba(10,5,20,0)');g.addColorStop(0.5,'rgba(10,5,20,0.75)');g.addColorStop(1,'rgba(10,5,20,0)');ctx.fillStyle=g;ctx.fillRect(0,y-34*DPR,cv.width,68*DPR);
  ctx.font=`700 ${Math.round(24*DPR)}px "Jersey 10","Pixelify Sans",monospace`;ctx.fillStyle=b.acc;ctx.lineWidth=4*DPR;ctx.strokeStyle='#0d0714';ctx.strokeText(bn.t,cv.width/2,y-(bn.sub?6*DPR:0));ctx.fillText(bn.t,cv.width/2,y-(bn.sub?6*DPR:0));
  if(bn.sub){ctx.font=`600 ${Math.round(13*DPR)}px "Pixelify Sans",monospace`;ctx.fillStyle='#ece3c8';ctx.fillText(bn.sub,cv.width/2,y+16*DPR);}ctx.globalAlpha=1;}
}
function shadowFor(e){}
function tile(img,off,y){const TW=img.width;let x=-(((off%TW)+TW)%TW);for(;x<WW;x+=TW)w.drawImage(img,Math.floor(x),y);}
function hexRgb(h){const n=parseInt(h.slice(1),16);return `${n>>16&255},${n>>8&255},${n&255}`;}
function drawLich(){const L=W.lich;const bob=Math.round(Math.sin(T*3)*1);const walking=W.walkLeft>0||false;
 shadow(L.x,L.y+1,6);
 // aura
 w.globalCompositeOperation='lighter';w.globalAlpha=0.18+Math.sin(T*2)*0.05;w.fillStyle=SKINS[S.skin].g;w.beginPath();w.ellipse(L.x-W.cam,L.y-1,12,3,0,0,7);w.fill();w.globalAlpha=1;w.globalCompositeOperation='source-over';
 spr('lich',L.x,L.y-4+bob-(walking?Math.abs(Math.round(Math.sin(T*10))):0));
 // staff orb glow & embers
 const ox=L.x+5,oy=L.y-4+bob-17;w.globalCompositeOperation='lighter';w.globalAlpha=0.35+(L.cast>0?0.4:0)+Math.sin(T*5)*0.1;w.fillStyle=SKINS[S.skin].g;w.beginPath();w.arc(ox-W.cam,oy,3+(L.cast>0?3:0),0,7);w.fill();w.globalAlpha=1;w.globalCompositeOperation='source-over';
 if(Math.random()<0.3)part(ox+rng(-1,1),oy,{vy:rng(-14,-6),vx:rng(-3,3),c:SKINS[S.skin].g,l:0.6,m:0.6,glow:true});
 if(Math.random()<0.15)part(L.x+rng(-6,6),L.y-rng(0,3),{vy:rng(-6,-2),c:'#6a35a0',l:1,m:1,glow:true});
}
function drawUnit(u){const bob=u.moving?Math.abs(Math.round(Math.sin(T*10+u.ph)*1.5)):Math.round(Math.sin(T*2.5+u.ph)*0.6);
 shadow(u.x,u.y+1,4);const float=(u.U.kind==='pierce'||u.U.kind==='scream')?Math.round(Math.sin(T*3+u.ph)*2)-4:0;
 const lunge=u.anim>0&&u.melee?2:0;const recoil=u.anim>0&&!u.melee?-1:0;
 spr(u.U.spr,u.x+lunge+recoil,u.y-bob+float,{a:u.U.kind==='pierce'?0.85:1});
 if(W.bonusT===u.t&&Math.random()<0.2)part(u.x+rng(-4,4),u.y-rng(4,14),{vy:-10,c:'#ffe066',l:0.5,m:0.5,glow:true});}
function drawPet(p){const P=PETS[p.t];const fly=P.spr==='crow'||P.spr==='bat'||P.spr==='owl';const y=p.y-(fly?14+Math.sin(T*4+p.ph)*3:Math.abs(Math.sin(T*8+p.ph))*1.5);
 if(!fly)shadow(p.x,p.y+1,3);spr(P.spr,p.x,Math.round(y));}
function drawFoe(f){
 const walk=f.walk&&!f.dead&&f.root<=0?Math.abs(Math.round(Math.sin(f.walk*10+f.ph)*1)):0;
 if(f.dead){const k=Math.max(0,f.dieT/0.35);w.globalAlpha=k;spr(f.spr,f.x,f.y+Math.round((1-k)*3),{flip:true,flash:true,sc:f.sc});w.globalAlpha=1;return;}
 shadow(f.x,f.y+1,Math.round(5*f.sc));
 if(f.boss){const fl=Math.round(Math.sin(T*1.5)*2);
  w.globalCompositeOperation='lighter';w.globalAlpha=0.25;w.fillStyle=f.tint||'#ffe7a0';w.beginPath();w.arc(f.x-W.cam,f.y-SPR[f.spr].h*f.sc*0.55+fl,SPR[f.spr].h*f.sc*0.55,0,7);w.fill();w.globalAlpha=1;w.globalCompositeOperation='source-over';
  spr(f.spr,f.x,f.y+fl,{flip:true,flash:f.flash>0,sc:f.sc});
  if(f.tint){w.globalCompositeOperation='source-atop';}
  w.globalCompositeOperation='source-over';
  if(Math.random()<0.3)part(f.x+rng(-20,20),f.y-rng(10,50),{vy:-10,c:'#ffe7a0',l:0.8,m:0.8,glow:true});return;}
 const sw=f.swing>0.9?-2:0;
 spr(f.spr,f.x+sw,f.y-walk,{flip:true,flash:f.flash>0,sc:f.sc});
 if(f.root>0&&Math.random()<0.2)part(f.x+rng(-4,4),f.y-2,{vy:-6,c:'#8f5ad6',l:0.5,m:0.5,glow:true});
}
function vib(ms){if(!S.set.vib)return;try{const H=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Haptics;if(H)H.impact({style:'LIGHT'});else navigator.vibrate&&navigator.vibrate(ms);}catch(e){}}

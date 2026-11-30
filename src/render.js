// ===== Smooth renderer (world units, drawn at full device resolution) =====
function biome(){const st=W.mode==='main'?S.stage:W.mode==='lvl'?S.lvl:W.mode==='wave'?Math.max(1,W.wave):1;
 if(W.mode==='wb')return BIOMES[2];if(W.mode==='bl')return BIOMES[4];return BIOMES[Math.floor((st-1)/10)%BIOMES.length];}
const SKIN_URL={};function skinURL(i){if(SKIN_URL[i])return SKIN_URL[i];const s=SHEETS.lich;if(s&&s.ready){const c=document.createElement('canvas');c.width=s.cw;c.height=s.ch;c.getContext('2d').drawImage(sheetSkin(s,i),0,0,s.cw,s.ch,0,0,s.cw,s.ch);return SKIN_URL[i]=c.toDataURL();}return sprURL('lich',96,i);}
function hexRgb(h){const n=parseInt(h.slice(1),16);return `${n>>16&255},${n>>8&255},${n&255}`;}
function rgba(h,a){return `rgba(${hexRgb(h)},${a})`;}
// ---------- Backgrounds (cached per biome) ----------
let bg={};
function cnv(wu,hu,BS){const c=document.createElement('canvas');c.width=Math.ceil(wu*BS);c.height=Math.ceil(hu*BS);const x=c.getContext('2d');x.scale(BS,BS);return [c,x];}
function makeBg(b){
 if(bg.key===b.n)return bg;
 const R=mulberry(b.n.length*977+7);const BS=Math.min(SC*DPR,6)*0.75;const TW=300;
 // sky + moon
 const [sky,s]=cnv(WW,GY+2,BS);
 s.fillStyle=lg(s,0,0,0,GY,b.sky[0],b.sky[1],b.sky[2]);s.fillRect(0,0,WW,GY+2);
 for(let i=0;i<4;i++){const x=R()*WW,y=R()*GY*0.7,r=30+R()*40;s.fillStyle=rg(s,x,y,r,rgba(b.acc,0.07),rgba(b.acc,0));s.fillRect(x-r,y-r,r*2,r*2);}
 const mx=WW*0.72,my=GY*0.22,mr=10;
 s.fillStyle=rg(s,mx,my,mr*5,rgba(b.moon,0.28),rgba(b.moon,0.08),rgba(b.moon,0));s.fillRect(mx-mr*5,my-mr*5,mr*10,mr*10);
 s.save();s.shadowColor=b.moon;s.shadowBlur=mr*BS*1.2;s.fillStyle=rg(s,mx-3,my-3,mr*1.3,'#ffffff',b.moon,rgba(b.moon,0.9));s.beginPath();s.arc(mx,my,mr,0,7);s.fill();s.restore();
 s.fillStyle='rgba(0,0,0,0.08)';for(const [dx,dy,r] of [[-3,-2,2.6],[3.5,2.5,1.8],[1,-5,1.2],[-4,4,1.4]]){s.beginPath();s.arc(mx+dx,my+dy,r,0,7);s.fill();}
 // wispy clouds across moon
 s.fillStyle=rgba(b.sky[1],0.55);for(let i=0;i<3;i++){s.beginPath();s.ellipse(mx-14+i*14,my+6+i*3,14,1.6,0,0,7);s.fill();}
 const stars=[];for(let i=0;i<90;i++){const st={x:R()*WW,y:R()*GY*0.72,p:R()*6,r:R()<0.12?0.55:0.25+R()*0.2};if(i<14)stars.push(st);else{s.globalAlpha=0.35+R()*0.5;s.fillStyle='#fffbe8';s.beginPath();s.arc(st.x,st.y,st.r,0,7);s.fill();s.globalAlpha=1;}}
 // far range + castle
 const [far,f]=cnv(TW,GY+2,BS);
 const ridge=(base,amp,step,col,top)=>{f.beginPath();f.moveTo(0,GY+2);let pts=[];for(let x=0;x<=TW;x+=step)pts.push([x,base-R()*amp]);pts[pts.length-1][1]=pts[0][1];f.lineTo(0,pts[0][1]);
  for(let i=1;i<pts.length;i++){const p0=pts[i-1],p1=pts[i];f.quadraticCurveTo(p0[0]+step/2,p0[1]-amp*0.2,(p0[0]+p1[0])/2,(p0[1]+p1[1])/2);f.lineTo(p1[0],p1[1]);}
  f.lineTo(TW,GY+2);f.closePath();f.fillStyle=lg(f,0,base-amp,0,GY,top,col);f.fill();};
 ridge(GY*0.7,GY*0.16,30,b.far,rgba(b.sky[2],0.9));
 const cx=TW*0.55,base=GY*0.74;f.fillStyle=b.far;
 for(const [ox,tw,th] of [[-14,6,30],[-4,9,44],[8,6,34],[16,4,24]]){f.fillRect(cx+ox,base-th,tw,th+30);f.beginPath();f.moveTo(cx+ox-1,base-th);f.lineTo(cx+ox+tw/2,base-th-tw*1.6);f.lineTo(cx+ox+tw+1,base-th);f.fill();}
 f.fillRect(cx-14,base-14,34,40);
 f.save();f.shadowColor='#ffd27a';f.shadowBlur=4*BS;f.fillStyle='#ffd27a';for(const [ox,oy] of [[-2,-34],[1,-26],[10,-24],[-12,-20],[17,-14]]){f.fillRect(cx+ox,base+oy,1,1.6);}f.restore();
 // mid hills + deco
 const [mid,m]=cnv(TW,GY+2,BS);
 {m.beginPath();m.moveTo(0,GY+2);let y0=GY*0.86;m.lineTo(0,y0);for(let x=0;x<=TW;x+=40){const y=GY*0.82+R()*GY*0.08;m.quadraticCurveTo(x+20,y-6,x+40,x+40>=TW?y0:y);}m.lineTo(TW,GY+2);m.closePath();m.fillStyle=lg(m,0,GY*0.78,0,GY,b.mid,b.far);m.fill();
  m.save();m.globalAlpha=0.12;m.strokeStyle=b.acc;m.lineWidth=0.4;m.stroke();m.restore();}
 for(let k=0;k<10;k++){const x=R()*TW,y=GY*0.88+R()*GY*0.06;deco(m,b,x,y,R);}
 // ground strip
 const GH=WH-GY+2;const [gnd,g]=cnv(TW,GH,BS);
 g.fillStyle=lg(g,0,0,0,GH,b.gr[2],b.gr[0],b.gr[1]);g.fillRect(0,0,TW,GH);
 for(let i=0;i<40;i++){const x=R()*TW,y=4+R()*GH,r=6+R()*16;g.fillStyle=rg(g,x,y,r,'rgba(0,0,0,0.22)','rgba(0,0,0,0)');g.fillRect(x-r,y-r,r*2,r*2);}
 for(let i=0;i<70;i++){const x=R()*TW,y=3+R()*(GH-4);g.fillStyle=R()<0.5?rgba(b.gr[2],0.8):'rgba(0,0,0,0.3)';g.beginPath();g.ellipse(x,y,0.6+R()*1.2,0.4+R()*0.6,0,0,7);g.fill();}
 for(let i=0;i<9;i++){const x=R()*TW,y=8+R()*(GH-14);g.save();g.translate(x,y);g.rotate(R()*3);g.globalAlpha=0.75;
  if(R()<0.6){ST(g,'M-2.4 0 L2.4 0',PAL.bone2,0.7);E(g,-2.6,-0.4,0.5,0.5,PAL.bone2,0);E(g,-2.6,0.4,0.5,0.5,PAL.bone2,0);E(g,2.6,-0.4,0.5,0.5,PAL.bone2,0);E(g,2.6,0.4,0.5,0.5,PAL.bone2,0);}
  else{E(g,0,0,1.5,1.3,PAL.bone2,0.2);g.fillStyle='#120a08';g.beginPath();g.arc(-0.5,-0.1,0.35,0,7);g.arc(0.5,-0.1,0.35,0,7);g.fill();}g.restore();}
 g.fillStyle=lg(g,0,0,0,3,rgba(b.acc,0.35),rgba(b.acc,0));g.fillRect(0,0,TW,3);
 g.strokeStyle=rgba(b.acc,0.35);g.lineWidth=0.35;g.lineCap='round';
 for(let x=0;x<TW;x+=1.2+R()*1.8){const h=0.8+R()*2.4,lean=(R()-0.5)*1.6;g.globalAlpha=0.3+R()*0.5;g.beginPath();g.moveTo(x,0.6);g.quadraticCurveTo(x+lean*0.4,-h*0.5,x+lean,-h+0.6);g.stroke();}
 g.globalAlpha=1;
 const puff=document.createElement('canvas');puff.width=128;puff.height=32;const pp=puff.getContext('2d');const pg=pp.createRadialGradient(64,16,0,64,16,64);pg.addColorStop(0,b.fog.replace(/[\d.]+\)$/,'0.9)'));pg.addColorStop(1,'rgba(0,0,0,0)');pp.setTransform(1,0,0,0.25,0,12);pp.fillStyle=pg;pp.fillRect(0,-48,128,128);
 bg={key:b.n,sky,stars,far,mid,gnd,TW,GH,puff};return bg;
}
function deco(m,b,x,y,R){
 const t=b.deco;m.save();
 if(t==='tomb'){const k=Math.floor(R()*3),h=7+R()*4;
  if(k===0)F(m,`M${x-3} ${y} L${x-3} ${y-h+3} C${x-3} ${y-h-0.6} ${x+3} ${y-h-0.6} ${x+3} ${y-h+3} L${x+3} ${y}Z`,lg(m,0,y-h,0,y,'#4a4058','#221c2e'),0.4,'#0e0a16');
  else if(k===1){F(m,`M${x-0.9} ${y} L${x-0.9} ${y-h+3} L${x-3.2} ${y-h+3} L${x-3.2} ${y-h+1.4} L${x-0.9} ${y-h+1.4} L${x-0.9} ${y-h-1} L${x+0.9} ${y-h-1} L${x+0.9} ${y-h+1.4} L${x+3.2} ${y-h+1.4} L${x+3.2} ${y-h+3} L${x+0.9} ${y-h+3} L${x+0.9} ${y}Z`,lg(m,0,y-h,0,y,'#4a4058','#221c2e'),0.4,'#0e0a16');}
  else{F(m,`M${x-4} ${y} L${x-4} ${y-5} C${x-4} ${y-8} ${x+4} ${y-8} ${x+4} ${y-5} L${x+4} ${y}Z`,lg(m,0,y-8,0,y,'#4a4058','#221c2e'),0.4,'#0e0a16');m.globalAlpha=0.5;glowDot(m,4,x,y-4.5,0.6,b.acc,3);}
  m.globalAlpha=0.35;ST(m,`M${x-3} ${y-1} C${x-1} ${y-2} ${x+1} ${y-1.2} ${x+3} ${y-1.6}`,b.acc,0.4);}
 else if(t==='tree'){const h=18+R()*16;F(m,`M${x-1.6} ${y} C${x-0.6} ${y-h*0.5} ${x-0.8} ${y-h*0.8} ${x} ${y-h} C${x+0.8} ${y-h*0.8} ${x+0.6} ${y-h*0.5} ${x+1.6} ${y}Z`,'#0c0a10',0);
  m.strokeStyle='#0c0a10';m.lineCap='round';for(let i=0;i<5;i++){const yy=y-h*(0.35+i*0.13),d=i%2?1:-1,l=4+R()*7;m.lineWidth=1.1-i*0.15;m.beginPath();m.moveTo(x,yy);m.quadraticCurveTo(x+d*l*0.5,yy-l*0.1,x+d*l,yy-l*0.5);m.stroke();m.lineWidth=0.4;m.beginPath();m.moveTo(x+d*l*0.7,yy-l*0.3);m.lineTo(x+d*(l*0.8),yy-l*0.8);m.stroke();}}
 else if(t==='pillar'){const h=22+R()*14,br=R()<0.5;F(m,`M${x-2.4} ${y} L${x-2.4} ${y-h} L${x-3.4} ${y-h-1.5} L${x+3.4} ${y-h-1.5} L${x+2.4} ${y-h} L${x+2.4} ${y}Z`,lg(m,x-3,0,x+3,0,'#5a2a36','#2a0e16','#1a0810'),0.4,'#0e0408');
  if(br){m.fillStyle=b.sky[1];m.beginPath();m.moveTo(x-3.5,y-h-1.6);m.lineTo(x,y-h+2);m.lineTo(x+3.5,y-h-1.6);m.fill();}
  m.globalAlpha=0.6;glowDot(m,4,x,y-h*0.6,0.5,'#ff5a6a',4);}
 else if(t==='crystal'){for(let j=0;j<3;j++){const h=6+R()*12,ox=(j-1)*2.6,a=(j-1)*0.25;m.save();m.translate(x+ox,y);m.rotate(a);m.shadowColor='#9ee8ff';m.shadowBlur=6;F(m,`M-1.6 0 L-1.2 ${-h*0.8} L0 ${-h} L1.2 ${-h*0.8} L1.6 0Z`,lg(m,0,-h,0,0,'rgba(220,250,255,0.9)','rgba(80,170,220,0.7)','rgba(30,60,100,0.8)'),0.3,'#0a1a2a');m.restore();}}
 else{const h=12+R()*20;F(m,`M${x-4} ${y} C${x-2.4} ${y-h*0.5} ${x-1} ${y-h*0.8} ${x} ${y-h} C${x+0.8} ${y-h*0.7} ${x+2} ${y-h*0.4} ${x+4} ${y}Z`,lg(m,0,y-h,0,y,'#3a2014','#140804'),0.4,'#0a0402');
  m.globalAlpha=0.8;ST(m,`M${x-0.4} ${y-h*0.7} L${x+0.6} ${y-h*0.45} L${x-0.2} ${y-h*0.2}`,'#ff8a3c',0.4);glowDot(m,4,x+0.6,y-h*0.45,0.4,'#ffb05a',4);}
 m.restore();
}
// ---------- Render (WebGL via gfx.js) ----------
function setTile(ts,canvas,tw,th,y){const tex=texOf(canvas,false);tex.source.addressMode='repeat';tex.source.update&&tex.source.update();ts.texture=tex;ts.width=WW+2;ts.height=th;ts.position.set(-1,y);ts.tileScale.set(tw/tex.width,th/tex.height);}
function render(){
 if(!G.ready)return;
 const b=biome(),BG=makeBg(b);
 const sx=W.shake>0?rng(-1,1)*W.shake*5:0,sy=W.shake>0?rng(-1,1)*W.shake*4:0;
 beginFrame();
 for(const C of [G.bgC,G.world]){C.scale.set(SC);C.position.set(sx*SC,sy*SC);}
 if(G.bgKey!==BG.key){G.bgKey=BG.key;G.sky.texture=texOf(BG.sky,false);G.sky.width=WW;G.sky.height=GY+2;
  setTile(G.far,BG.far,BG.TW,GY+2,0);setTile(G.mid,BG.mid,BG.TW,GY+2,0);setTile(G.gnd,BG.gnd,BG.TW,BG.GH,GY-1);
  for(const f of G.backFog)f.texture=texOf(BG.puff,false);}
 G.stars.forEach((sp,i)=>{const st=BG.stars[i];if(!st){sp.visible=false;return;}sp.visible=true;sp.position.set(st.x,st.y);sp.alpha=0.35+0.65*Math.abs(Math.sin(T*0.7+st.p));sp.scale.set(st.r*(st.r>0.5?9:5)/64);});
 G.far.tilePosition.x=-(W.cam*0.12);G.mid.tilePosition.x=-(W.cam*0.4);G.gnd.tilePosition.x=-W.cam;
 const nf=S.set.eco||(S.set.q||0)>=2?2:3;
 G.backFog.forEach((f,i)=>{if(i>=nf){f.visible=false;return;}f.visible=true;const span=WW*1.8;const fx=((T*(3+i*2)-W.cam*0.45+i*71)%span+span)%span-WW*0.4;f.alpha=0.25;f.position.set(fx-45,GY-11+i*2.5);f.width=90;f.height=12+i*2;});
 // corpses
 for(const c of W.corpses){const s=pSpr(G.T.circle);s.tint=0x3a0c16;s.alpha=Math.min(1,c.t/2)*0.75;s.position.set(c.x-W.cam,c.y);s.scale.set(9/32,2.2/32);}
 // under fx
 for(const e of W.fx){
  if(e.k==='cloud'){const a=Math.min(1,e.l)*0.55;for(let k=0;k<6;k++){const ox=Math.sin(T*2+k)*6+(k-2.5)*4,r=7+Math.sin(T*3+k*2)*2;glow(e.x+ox,e.y-3-Math.sin(T*1.6+k)*2,r,'#a7d84a',a*0.6);}}
  if(e.k==='spike'){const k=1-e.l/e.m,grow=Math.min(1,k*6),fade=Math.min(1,e.l/e.m*3);
   for(const [ox,hh,sw] of [[-3.5,8,1.6],[0,13,2.2],[3.5,9,1.6]]){const h=Math.max(0.01,hh*grow);sprImg(G.T.spike,e.x+ox,e.y+1,0.5,1,sw*2.35,h*1.03,{a:fade});}
   if(k<0.2)for(let i=0;i<2;i++)part(e.x+rng(-4,4),e.y,{vx:rng(-20,20),vy:rng(-30,-10),c:'#6a5a4a',l:0.5,m:0.5,g:80,s:1});}
 }
 // entities sorted by y
 const ents=[];ents.push({y:W.lich.y,d:drawLich});
 for(const u of W.units)ents.push({y:u.y,d:()=>drawUnit(u)});
 for(const p of (W.pets||[]))ents.push({y:p.y,d:()=>drawPet(p)});
 for(const f of W.foes)ents.push({y:f.y,d:()=>drawFoe(f)});
 for(const s of W.summons)ents.push({y:s.y,d:()=>{const r=s.rise>0?1-s.rise/0.5:1;shadow(s.x,s.y+0.4,3);spr('skel',s.x,s.y+(1-r)*4,{a:Math.min(1,s.l,r)});}});
 ents.sort((a,b)=>a.y-b.y);for(const e of ents)e.d();
 // projectiles
 for(const p of W.proj){
  if(p.k==='arrow'){sprImg(G.T.arrow,p.x,p.y,5.5/8,0.5,8,2,{rot:Math.atan2(p.ty-p.y,p.tx-p.x)});}
  else if(p.k==='skull'){sprImg(G.T.skull,p.x,p.y,0.5,0.5,4,4,{rot:p.t*12});}
  else if(p.k==='glob'){sprImg(G.T.glob,p.x,p.y,0.5,0.5,4,4,{});}
  else if(p.k==='ghost'){spr('wraith',p.x,p.y+7,{a:0.75,sc:0.7});}
 }
 // additive glows
 for(const p of W.parts){if(!p.glow)continue;glow(p.x,p.y,p.s*1.6+0.6,p.c,Math.max(0,p.l/p.m));}
 for(const p of W.proj){
  if(p.k==='bolt'){glow(p.x,p.y,7,'#8dff6e',0.9);glow(p.x,p.y,2.4,'#ffffff',1);}
  if(p.k==='swarm'){glow(p.x,p.y,3.2,'#9ee8ff',0.9);glow(p.x,p.y,1,'#ffffff',1);}
  if(p.k==='skull'||p.k==='glob')glow(p.x,p.y,3.4,p.k==='skull'?'#8dff6e':'#a7d84a',0.6);
  if(p.k==='arrow')glow(p.x,p.y,1.6,'#8dff6e',0.6);
  if(p.k==='ghost')glow(p.x,p.y,5,'#9ee8ff',0.4);
 }
 for(const e of W.fx){
  if(e.k==='ring'||e.k==='nova'){const a=Math.max(0,e.l/(e.k==='nova'?0.7:0.4));const c=coln(e.c||'#8dff6e');const g=pGfx();g.blendMode='add';
   g.circle(e.x-W.cam,e.y,Math.max(0.1,e.r)).stroke({width:e.k==='nova'?6:2.2,color:c,alpha:a*0.35});g.circle(e.x-W.cam,e.y,Math.max(0.1,e.r)).stroke({width:e.k==='nova'?1.6:0.6,color:c,alpha:a});}
  if(e.k==='beam'&&e.f){const x0=(W.lich.ox!=null?W.lich.ox:W.lich.x+9)-W.cam,y0=W.lich.oy!=null?W.lich.oy:W.lich.y-27,x1=e.f.x-W.cam,y1=e.f.y-artH(e.f.spr,e.f.sc||1)*0.55;
   const g=pGfx();g.blendMode='add';const path=()=>{g.moveTo(x0,y0);for(let k=1;k<=10;k++){const t=k/10;g.lineTo(x0+(x1-x0)*t,y0+(y1-y0)*t+Math.sin(T*28+k*1.3)*1.4*Math.sin(t*Math.PI));}};
   path();g.stroke({width:4,color:0x8dff6e,alpha:0.3,cap:'round',join:'round'});path();g.stroke({width:1.4,color:0x8dff6e,alpha:0.8,cap:'round',join:'round'});path();g.stroke({width:0.5,color:0xf0fff0,alpha:1,cap:'round',join:'round'});
   glow(e.f.x,y1,5,'#8dff6e',0.8);}
  if(e.k==='slash'){const a=e.l/e.m;const g=pGfx();g.arc(e.x-W.cam,e.y,8,-1.2,1.2).stroke({width:1.6*a+0.3,color:0xff8a9a,alpha:a,cap:'round'});g.arc(e.x-W.cam,e.y,8,-1.2,1.2).stroke({width:0.4,color:0xffffff,alpha:a,cap:'round'});}
  if(e.k==='clang'){glow(e.x,e.y,2.2,'#ffe7b8',e.l/e.m);}
 }
 for(const p of W.parts){if(p.glow)continue;dotc(p.x,p.y,p.s*0.55,p.c,Math.max(0,p.l/p.m));}
 // grave hands
 for(const e of W.fx){if(e.k==='hands'&&e.f&&!e.f.dead){const g=Math.sin(T*8)*0.6;const a=Math.min(1,e.l*2,(e.m-e.l)*4);
  for(const s of [-1,1])sprImg(G.T.hand,e.f.x+s*3.2,e.f.y+0.5,4.6/10.67,10.6/16,10.67*0.55,16*(0.55+g*0.05),{flip:s<0,a});}}
 // front fog
 for(let i=0;i<nf;i++){const span=WW*1.8;const fx=((T*(3+i*2)-W.cam*1+i*71)%span+span)%span-WW*0.4;const s=pSpr(texOf(BG.puff,false));s.anchor.set(0);s.alpha=0.35;s.position.set(fx-45,GY+4-5+i*2.5);s.scale.set(90/s.texture.width,(12+i*2)/s.texture.height);}
 // coins
 for(const c of W.coins){dotc(c.x,c.y,1.1,'#f2cf68',1);glow(c.x,c.y,2,'#f2cf68',0.5);}
 // hp bars
 {const g=pGfx();let any=false;for(const f of W.foes){if(f.dead||f.boss||f.hp>=f.max)continue;any=true;const h=artH(f.spr,f.sc),x=f.x-W.cam-6,y=f.y-h-3.4;
   g.roundRect(x-0.5,y-0.5,13,2.6,1.2).fill({color:0x07040c,alpha:0.85});g.roundRect(x,y,12,1.6,0.8).fill({color:0x3a1018});g.roundRect(x,y,Math.max(0.8,12*f.hp/f.max),1.6,0.8).fill({color:f.cap?0xffcf4a:0xff4a5a});}}
 if(W.flash>0){const g=pGfx();g.rect(-10,-10,WW+20,WH+20).fill({color:0xd2ffd2,alpha:W.flash*0.5});}
 // overlay texts (CSS px)
 for(const t of W.texts){const a=Math.min(1,t.l*2.5);const pop=1+Math.max(0,t.l-0.72)*2.2;txt(fmt(t.v),(t.x-W.cam+sx)*SC,(t.y+sy)*SC,(t.big?20:13)*pop,t.c,a);}
 if(W.banner){const bn=W.banner,tot=bn.tot||(bn.sub?2.4:1.4),a=Math.max(0,Math.min(1,bn.l*2,(tot-bn.l)*4));const y=CH*0.3;
  G.bandS.visible=G.bannerT.visible=true;G.bandS.alpha=a;G.bandS.position.set(0,y-40);G.bandS.width=CW;G.bandS.height=80;
  if(G.bannerT.text!==bn.t){G.bannerT.text=bn.t;G.bannerT.style.fontSize=28;if(G.bannerT.width>CW*0.7)G.bannerT.style.fontSize=28*CW*0.7/G.bannerT.width;}
  G.bannerT.style.dropShadow.color=b.acc;G.bannerT.alpha=a;G.bannerT.position.set(CW/2,y-(bn.sub?7:0));
  G.bannerS.visible=!!bn.sub;if(bn.sub){if(G.bannerS.text!==bn.sub)G.bannerS.text=bn.sub;G.bannerS.alpha=a;G.bannerS.position.set(CW/2,y+17);}}
 else{G.bandS.visible=G.bannerT.visible=G.bannerS.visible=false;}
 endFrame();
}
// ---------- Actors ----------
function drawLich(){const L=W.lich;const sk=SKINS[S.skin];const fl=Math.sin(T*2.2)*0.8;const walking=W.walkLeft>0||(L.walk&&L.lastX!==L.x);L.lastX=L.x;
 glowRect(L.x,L.y,28,8,sk.g,0.35+Math.sin(T*2)*0.08);
 shadow(L.x,L.y+0.4,6);
 const sway=walking?Math.sin(T*8)*0.04:Math.sin(T*1.6)*0.015;let ox=L.x+9.1,oy=L.y-2.5+fl-26.7;
 if(SHEETS.lich.ready){const s=SHEETS.lich,u=s.units/s.figH;let an='idle',t=T*6;if(L.cast>0){an='cast';t=(0.45-L.cast)/0.45*5;}else if(walking){an='walk';t=T*9;}
  drawSheet('lich',an,Math.min(t,an==='cast'?4.99:1e9),L.x,L.y+0.5);ox=L.x+(s.orb[0]-s.cw/2)*u;oy=L.y+0.5-(s.foot-s.orb[1])*u;}
 else spr('lich',L.x,L.y-2.5+fl,{rot:sway,sy:1+Math.sin(T*2.2+1)*0.012});
 L.ox=ox;L.oy=oy;glow(ox,oy,4+(L.cast>0?5:0)+Math.sin(T*5)*0.6,sk.g,0.7);
 if(Math.random()<0.35)part(ox+rng(-1,1),oy,{vy:rng(-14,-6),vx:rng(-3,3),c:sk.g,l:0.7,m:0.7,glow:true,s:0.8});
 if(Math.random()<0.2)part(L.x+rng(-8,8),L.y-rng(0,3),{vy:rng(-8,-3),vx:rng(-2,2),c:sk.P,l:1.2,m:1.2,glow:true,s:1});
}
function drawUnit(u){const k=u.U.kind;const ghost=k==='pierce'||k==='scream';
 const bob=u.moving?Math.abs(Math.sin(T*10+u.ph))*1.2:Math.sin(T*2.5+u.ph)*0.3;const float=ghost?Math.sin(T*3+u.ph)*1.6-4:0;
 const lunge=u.anim>0&&u.melee?Math.sin(u.anim/0.18*Math.PI)*3:0;const recoil=u.anim>0&&!u.melee?-Math.sin(u.anim/0.2*Math.PI)*1:0;
 shadow(u.x,u.y+0.4,ghost?3:4);
 const squash=u.anim>0?1-Math.sin(u.anim/0.2*Math.PI)*0.06:1+Math.sin(T*2.5+u.ph)*0.015;
 spr(u.U.spr,u.x+lunge+recoil,u.y-bob+float,{sy:squash,sx:2-squash,rot:u.moving?Math.sin(T*10+u.ph)*0.06:0,a:ghost?0.9:1});
 if(ghost&&Math.random()<0.15)part(u.x+rng(-3,3),u.y-4+float,{vy:rng(4,10),c:k==='pierce'?'#9ee8ff':'#c7b6ff',l:0.6,m:0.6,glow:true,s:0.8});
 if(W.bonusT===u.t&&Math.random()<0.25)part(u.x+rng(-4,4),u.y-rng(4,14),{vy:-10,c:'#ffe066',l:0.6,m:0.6,glow:true});}
function drawPet(p){const P=PETS[p.t];const fly=P.spr==='crow'||P.spr==='bat'||P.spr==='owl';const y=p.y-(fly?14+Math.sin(T*4+p.ph)*2.5:Math.abs(Math.sin(T*9+p.ph))*1.2);
 shadow(p.x,p.y+0.4,fly?2:3);spr(P.spr,p.x,y,{rot:fly?Math.sin(T*4+p.ph)*0.1:0,sy:fly?1+Math.sin(T*14+p.ph)*0.08:1});}
function drawFoe(f){
 const walk=f.walk&&!f.dead&&f.root<=0;
 if(f.dead){const k=Math.max(0,f.dieT/0.35);spr(f.spr,f.x,f.y,{flip:true,flash:true,sc:f.sc,a:k,sy:0.6+k*0.4,sx:1+(1-k)*0.3});return;}
 shadow(f.x,f.y+0.4,5*f.sc);
 if(f.boss){const fl=Math.sin(T*1.5)*1.4;const h=artH(f.spr,f.sc);
  glow(f.x,f.y-h*0.55+fl,h*0.75,f.tint||'#ffe7a0',0.35);
  spr(f.spr,f.x,f.y+fl,{flip:true,flash:f.flash>0,flashA:0.28,sc:f.sc,sy:1+Math.sin(T*1.5)*0.01});
  if(Math.random()<0.4)part(f.x+rng(-22,22),f.y-rng(10,h),{vy:-10,c:f.tint||'#ffe7a0',l:0.9,m:0.9,glow:true,s:1});return;}
 const step=walk?Math.sin(f.walk*10+f.ph):0;const sw=f.swing>0.9?-2.5*Math.sin((f.swing-0.9)/0.3*Math.PI):0;
 spr(f.spr,f.x+sw,f.y-Math.abs(step)*0.9,{flip:true,flash:f.flash>0,flashA:0.6,sc:f.sc,rot:step*0.05+(f.flash>0?-0.08:0)});
 if(f.root>0&&Math.random()<0.25)part(f.x+rng(-4,4),f.y-2,{vy:-6,c:'#b48aff',l:0.5,m:0.5,glow:true});
}

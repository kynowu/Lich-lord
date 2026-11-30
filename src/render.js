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
 const R=mulberry(b.n.length*977+7);const BS=Math.min(SC,6)*0.75;const TW=300;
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
// ---------- Sprite drawing ----------
function spr(name,x,y,o={}){ // bottom-center anchored, world units
 const sc=o.sc||1;const s=getSpr(name,sc,name==='lich'?S.skin:0);
 if(s.px){w.save();w.imageSmoothingEnabled=false;w.translate(x-W.cam,y);if(o.rot)w.rotate(o.rot);if(o.flip)w.scale(-1,1);if(o.sy||o.sx)w.scale(o.sx||1,o.sy||1);const a0=o.a!=null?o.a:1;w.globalAlpha=a0;
  if(o.flash&&o.flashA==null){w.drawImage(s.f,-s.ax,-s.ay,s.dw,s.dh);}else{w.drawImage(s.c,-s.ax,-s.ay,s.dw,s.dh);if(o.flash){w.globalAlpha=a0*o.flashA;w.drawImage(s.f,-s.ax,-s.ay,s.dw,s.dh);}}w.restore();return;}
 const ww=(s.w+s.pad*2)*sc,hh=(s.h+s.pad*2)*sc;const img=o.flash?s.f:s.c;
 w.save();w.translate(x-W.cam,y);if(o.rot)w.rotate(o.rot);if(o.flip)w.scale(-1,1);if(o.sy||o.sx)w.scale(o.sx||1,o.sy||1);
 if(o.a!=null)w.globalAlpha=o.a;
 w.drawImage(img,-ww/2,-hh+s.pad*sc,ww,hh);w.restore();
}
function shadow(x,y,r){w.fillStyle='rgba(0,0,0,0.38)';w.beginPath();w.ellipse(x-W.cam,y,r,r*0.28,0,0,7);w.fill();}
function glow(x,y,r,col,a=1){w.globalAlpha=a;w.drawImage(dot(col),x-W.cam-r,y-r,r*2,r*2);w.globalAlpha=1;}
// ---------- Render ----------
function render(){
 const b=biome(),BG=makeBg(b);
 const sx=W.shake>0?rng(-1,1)*W.shake*5:0,sy=W.shake>0?rng(-1,1)*W.shake*4:0;
 ctx.setTransform(SC,0,0,SC,sx*SC,sy*SC);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 w.drawImage(BG.sky,0,0,WW,GY+2);
 for(const s of BG.stars){const a=0.3+0.7*Math.abs(Math.sin(T*0.7+s.p));w.globalAlpha=a;w.fillStyle='#fffbe8';w.beginPath();w.arc(s.x,s.y,s.r,0,7);w.fill();if(s.r>0.5){w.globalAlpha=a*0.5;w.fillRect(s.x-1.6,s.y-0.1,3.2,0.2);w.fillRect(s.x-0.1,s.y-1.6,0.2,3.2);}}w.globalAlpha=1;
 tile(BG.far,W.cam*0.12,0,BG.TW,GY+2);
 tile(BG.mid,W.cam*0.4,0,BG.TW,GY+2);
 // back fog
 fog(BG,0.45,GY-6,0.25);
 tile(BG.gnd,W.cam,GY-1,BG.TW,BG.GH);
 // corpses
 for(const c of W.corpses){w.globalAlpha=Math.min(1,c.t/2)*0.75;w.fillStyle='#3a0c16';w.beginPath();w.ellipse(c.x-W.cam,c.y,4.5,1.1,0,0,7);w.fill();}w.globalAlpha=1;
 // under fx
 for(const e of W.fx){
  if(e.k==='cloud'){const a=Math.min(1,e.l)*0.55;w.globalCompositeOperation='lighter';for(let k=0;k<6;k++){const ox=Math.sin(T*2+k)*6+(k-2.5)*4,r=7+Math.sin(T*3+k*2)*2;glow(e.x+ox,e.y-3-Math.sin(T*1.6+k)*2,r,'#a7d84a',a*0.6);}w.globalCompositeOperation='source-over';}
  if(e.k==='spike'){const k=1-e.l/e.m,grow=Math.min(1,k*6),fade=Math.min(1,e.l/e.m*3);w.globalAlpha=fade;
   for(const [ox,hh,s] of [[-3.5,8,1.6],[0,13,2.2],[3.5,9,1.6]]){const h=hh*grow;F(w,`M${e.x-W.cam+ox-s} ${e.y+1} L${e.x-W.cam+ox} ${e.y+1-h} L${e.x-W.cam+ox+s} ${e.y+1}Z`,lg(w,0,e.y-h,0,e.y,'#ffffff','#efe6cc','#8a7c5c'),0.35);}w.globalAlpha=1;
   if(k<0.2)for(let i=0;i<2;i++)part(e.x+rng(-4,4),e.y,{vx:rng(-20,20),vy:rng(-30,-10),c:'#6a5a4a',l:0.5,m:0.5,g:80,s:1});}
 }
 // entities sorted by y
 const ents=[];ents.push({y:W.lich.y,d:drawLich});
 for(const u of W.units)ents.push({y:u.y,d:()=>drawUnit(u)});
 for(const p of (W.pets||[]))ents.push({y:p.y,d:()=>drawPet(p)});
 for(const f of W.foes)ents.push({y:f.y,d:()=>drawFoe(f)});
 for(const s of W.summons)ents.push({y:s.y,d:()=>{const r=s.rise>0?1-s.rise/0.5:1;w.save();w.beginPath();w.rect(-1e4,-1e4,2e4,1e4+s.y+0.4);w.clip();shadow(s.x,s.y+0.4,3);spr('skel',s.x,s.y+(1-r)*12,{a:Math.min(1,s.l)});w.restore();}});
 ents.sort((a,b)=>a.y-b.y);for(const e of ents)e.d();
 // projectiles
 for(const p of W.proj){const x=p.x-W.cam,y=p.y;
  if(p.k==='arrow'){const a=Math.atan2(p.ty-p.y,p.tx-p.x);w.save();w.translate(x,y);w.rotate(a);ST(w,'M-4 0 L1 0','#efe6cc',0.45);F(w,'M1.8 0 L0.4 -0.8 L0.4 0.8Z',PAL.green,0);ST(w,'M-4 0 L-5 -0.8 M-4 0 L-5 0.8','#c8b4ff',0.3);w.restore();}
  else if(p.k==='skull'){w.save();w.translate(x,y);w.rotate(p.t*12);E(w,0,0,1.7,1.6,lg(w,0,-2,0,2,'#ffffff','#cbbd9c'),0.3);w.fillStyle='#1a2a08';w.beginPath();w.arc(-0.6,-0.2,0.45,0,7);w.arc(0.6,-0.2,0.45,0,7);w.fill();w.restore();}
  else if(p.k==='glob'){E(w,x,y,1.4,1.2,rg(w,x-0.4,y-0.4,1.6,'#f4ffb0','#a7d84a','#4e6e1c'),0.25);}
  else if(p.k==='ghost'){spr('wraith',p.x,p.y+7,{a:0.75,sc:0.7});}
 }
 // additive glow pass
 w.globalCompositeOperation='lighter';
 for(const p of W.parts){if(!p.glow)continue;const a=Math.max(0,p.l/p.m);glow(p.x,p.y,p.s*1.6+0.6,p.c,a);}
 for(const p of W.proj){
  if(p.k==='bolt'){glow(p.x,p.y,7,'#8dff6e',0.9);glow(p.x,p.y,2.4,'#ffffff',1);}
  if(p.k==='swarm'){glow(p.x,p.y,3.2,'#9ee8ff',0.9);glow(p.x,p.y,1,'#ffffff',1);}
  if(p.k==='skull'||p.k==='glob')glow(p.x,p.y,3.4,p.k==='skull'?'#8dff6e':'#a7d84a',0.6);
  if(p.k==='arrow')glow(p.x,p.y,1.6,'#8dff6e',0.6);
  if(p.k==='ghost')glow(p.x,p.y,5,'#9ee8ff',0.4);
 }
 for(const e of W.fx){
  if(e.k==='ring'||e.k==='nova'){const a=Math.max(0,e.l/(e.k==='nova'?0.7:0.4));const c=e.c||'#8dff6e';
   w.strokeStyle=c;w.globalAlpha=a*0.35;w.lineWidth=e.k==='nova'?6:2.2;w.beginPath();w.arc(e.x-W.cam,e.y,e.r,0,7);w.stroke();
   w.globalAlpha=a;w.lineWidth=e.k==='nova'?1.6:0.6;w.stroke();}
  if(e.k==='beam'&&e.f){const x0=W.lich.ox!=null?W.lich.ox-W.cam:W.lich.x-W.cam+9,y0=W.lich.oy!=null?W.lich.oy:W.lich.y-27,x1=e.f.x-W.cam,y1=e.f.y-artH(e.f.spr,e.f.sc||1)*0.55;const path=()=>{w.beginPath();w.moveTo(x0,y0);for(let k=1;k<=10;k++){const t=k/10;w.lineTo(x0+(x1-x0)*t,y0+(y1-y0)*t+Math.sin(T*28+k*1.3)*1.4*Math.sin(t*Math.PI));}};
   w.lineCap='round';path();w.globalAlpha=0.3;w.strokeStyle='#8dff6e';w.lineWidth=4;w.stroke();w.globalAlpha=0.8;w.lineWidth=1.4;w.stroke();w.globalAlpha=1;w.strokeStyle='#f0fff0';w.lineWidth=0.5;w.stroke();glow(e.f.x,y1,5,'#8dff6e',0.8);}
  if(e.k==='slash'){const a=e.l/e.m;w.globalAlpha=a;w.strokeStyle='#ff8a9a';w.lineWidth=1.6*a+0.3;w.lineCap='round';w.beginPath();w.arc(e.x-W.cam,e.y,8,-1.2,1.2);w.stroke();w.strokeStyle='#ffffff';w.lineWidth=0.4;w.stroke();}
  if(e.k==='clang'){glow(e.x,e.y,2.2,'#ffe7b8',e.l/e.m);}
 }
 w.globalAlpha=1;w.globalCompositeOperation='source-over';
 for(const p of W.parts){if(p.glow)continue;w.globalAlpha=Math.max(0,p.l/p.m);w.fillStyle=p.c;w.beginPath();w.arc(p.x-W.cam,p.y,p.s*0.55,0,7);w.fill();}w.globalAlpha=1;
 // hands on top
 for(const e of W.fx){if(e.k==='hands'&&e.f&&!e.f.dead){const x=e.f.x-W.cam,y=e.f.y+0.5,g=Math.sin(T*8)*0.6;const a=Math.min(1,e.l*2,(e.m-e.l)*4);w.globalAlpha=a;
  for(const s of [-1,1]){w.save();w.translate(x+s*3.2,y);w.scale(s*0.55,0.55+g*0.05);F(w,'M-1.6 0 L-1.4 -5 L-2.6 -8.4 L-1.6 -8.6 L-0.6 -6 L-0.4 -9.6 L0.6 -9.6 L0.8 -6.2 L1.6 -9 L2.6 -8.6 L1.8 -5.4 L3 -6.8 L3.6 -6.2 L1.8 -3 L1.6 0Z',lg(w,0,-10,0,0,'#d8b8ff','#6a35a0'),0.5);w.restore();}w.globalAlpha=1;}}
 // front fog
 fog(BG,1,GY+4,0.35);
 // coins
 w.fillStyle='#f2cf68';for(const c of W.coins){w.beginPath();w.arc(c.x-W.cam,c.y,1.1,0,7);w.fill();}
 w.globalCompositeOperation='lighter';for(const c of W.coins)glow(c.x,c.y,2,'#f2cf68',0.5);w.globalCompositeOperation='source-over';
 // hp bars
 for(const f of W.foes){if(f.dead||f.boss||f.hp>=f.max)continue;const h=artH(f.spr,f.sc),x=f.x-W.cam-6,y=f.y-h-3.4;
  w.fillStyle='rgba(7,4,12,0.85)';rr(x-0.5,y-0.5,13,2.6,1.2);w.fillStyle='#3a1018';rr(x,y,12,1.6,0.8);w.fillStyle=f.cap?'#ffcf4a':'#ff4a5a';rr(x,y,Math.max(0.8,12*f.hp/f.max),1.6,0.8);}
 if(W.flash>0){w.fillStyle=`rgba(210,255,210,${W.flash*0.5})`;w.fillRect(-10,-10,WW+20,WH+20);}
 // device-res overlay: texts & banner
 ctx.setTransform(1,0,0,1,0,0);
 ctx.textAlign='center';ctx.textBaseline='middle';
 for(const t of W.texts){const a=Math.min(1,t.l*2.5);const px=(t.x-W.cam+sx)*SC,py=(t.y+sy)*SC;const pop=1+Math.max(0,t.l-0.72)*2.2;const fs=Math.round((t.big?20:13)*DPR*pop);
  ctx.font=`700 ${fs}px Fredoka,sans-serif`;ctx.globalAlpha=a;ctx.lineJoin='round';ctx.lineWidth=Math.max(2,fs/4.5);ctx.strokeStyle='rgba(7,4,12,0.9)';const s=fmt(t.v);ctx.strokeText(s,px,py);ctx.fillStyle=t.c;ctx.fillText(s,px,py);}
 ctx.globalAlpha=1;
 if(W.banner){const bn=W.banner,tot=bn.tot||(bn.sub?2.4:1.4),a=Math.max(0,Math.min(1,bn.l*2,(tot-bn.l)*4));ctx.globalAlpha=a;const y=CH*0.3*DPR;
  const g=ctx.createLinearGradient(0,y-34*DPR,0,y+34*DPR);g.addColorStop(0,'rgba(10,5,20,0)');g.addColorStop(0.5,'rgba(10,5,20,0.7)');g.addColorStop(1,'rgba(10,5,20,0)');ctx.fillStyle=g;ctx.fillRect(0,y-40*DPR,cv.width,80*DPR);
  let bfs=28*DPR;ctx.font=`700 ${Math.round(bfs)}px Fredoka,sans-serif`;const tw=ctx.measureText(bn.t).width;if(tw>cv.width*0.7){bfs*=cv.width*0.7/tw;ctx.font=`700 ${Math.round(bfs)}px Fredoka,sans-serif`;}ctx.save();ctx.shadowColor=b.acc;ctx.shadowBlur=18*DPR;ctx.fillStyle=b.acc;ctx.fillText(bn.t,cv.width/2,y-(bn.sub?7*DPR:0));ctx.restore();ctx.fillStyle='#fff';ctx.globalAlpha=a*0.85;ctx.fillText(bn.t,cv.width/2,y-(bn.sub?7*DPR:0));
  if(bn.sub){ctx.globalAlpha=a;ctx.font=`600 ${Math.round(14*DPR)}px Fredoka,sans-serif`;ctx.fillStyle='#efe6cc';ctx.fillText(bn.sub,cv.width/2,y+17*DPR);}ctx.globalAlpha=1;}
}
function rr(x,y,ww,hh,r){w.beginPath();w.moveTo(x+r,y);w.arcTo(x+ww,y,x+ww,y+hh,r);w.arcTo(x+ww,y+hh,x,y+hh,r);w.arcTo(x,y+hh,x,y,r);w.arcTo(x,y,x+ww,y,r);w.fill();}
function tile(img,off,y,tw,th){let x=-(((off%tw)+tw)%tw);for(;x<WW;x+=tw)w.drawImage(img,x,y,tw+0.3,th);}
function fog(BG,par,y,a){const n=S.set.eco||(S.set.q||0)>=2?2:3;for(let i=0;i<n;i++){const span=WW*1.8;const fx=((T*(3+i*2)-W.cam*par+i*71)%span+span)%span-WW*0.4;w.globalAlpha=a;w.drawImage(BG.puff,fx-45,y-5+i*2.5,90,12+i*2);}w.globalAlpha=1;}
// ---------- Actors ----------
function drawLich(){const L=W.lich;const sk=SKINS[S.skin];const fl=Math.sin(T*2.2)*0.8;const walking=W.walkLeft>0||(L.walk&&L.lastX!==L.x);L.lastX=L.x;
 w.globalCompositeOperation='lighter';w.globalAlpha=0.35+Math.sin(T*2)*0.08;w.drawImage(dot(sk.g),L.x-W.cam-14,L.y-4,28,8);w.globalAlpha=1;w.globalCompositeOperation='source-over';
 shadow(L.x,L.y+0.4,6);
 const sway=walking?Math.sin(T*8)*0.04:Math.sin(T*1.6)*0.015;let ox=L.x+9.1,oy=L.y-2.5+fl-26.7;
 if(SHEETS.lich.ready){const s=SHEETS.lich,u=s.units/s.figH;let an='idle',t=T*6;if(L.cast>0){an='cast';t=(0.45-L.cast)/0.45*5;}else if(walking){an='walk';t=T*9;}
  drawSheet('lich',an,Math.min(t,an==='cast'?4.99:1e9),L.x,L.y+0.5);ox=L.x+(s.orb[0]-s.cw/2)*u;oy=L.y+0.5-(s.foot-s.orb[1])*u;}
 else spr('lich',L.x,L.y-2.5+fl,{rot:sway,sy:1+Math.sin(T*2.2+1)*0.012});
 L.ox=ox;L.oy=oy;w.globalCompositeOperation='lighter';glow(ox,oy,4+(L.cast>0?5:0)+Math.sin(T*5)*0.6,sk.g,0.7);w.globalCompositeOperation='source-over';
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
  w.globalCompositeOperation='lighter';glow(f.x,f.y-h*0.55+fl,h*0.75,f.tint||'#ffe7a0',0.35);w.globalCompositeOperation='source-over';
  spr(f.spr,f.x,f.y+fl,{flip:true,flash:f.flash>0,flashA:0.28,sc:f.sc,sy:1+Math.sin(T*1.5)*0.01});
  if(Math.random()<0.4)part(f.x+rng(-22,22),f.y-rng(10,h),{vy:-10,c:f.tint||'#ffe7a0',l:0.9,m:0.9,glow:true,s:1});return;}
 const step=walk?Math.sin(f.walk*10+f.ph):0;const sw=f.swing>0.9?-2.5*Math.sin((f.swing-0.9)/0.3*Math.PI):0;
 spr(f.spr,f.x+sw,f.y-Math.abs(step)*0.9,{flip:true,flash:f.flash>0,flashA:0.6,sc:f.sc,rot:step*0.05+(f.flash>0?-0.08:0)});
 if(f.root>0&&Math.random()<0.25)part(f.x+rng(-4,4),f.y-2,{vy:-6,c:'#b48aff',l:0.5,m:0.5,glow:true});
}

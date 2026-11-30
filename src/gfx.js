// ===== WebGL rendering layer (PixiJS 8), immediate-mode style over pooled objects =====
const G={ready:false};
const TEXC=new WeakMap();
function texOf(canvas,nearest){let t=TEXC.get(canvas);if(t)return t;t=PIXI.Texture.from(canvas);t.source.scaleMode=nearest?'nearest':'linear';TEXC.set(canvas,t);return t;}
const COLN={};function coln(c){if(COLN[c]!=null)return COLN[c];let n=0xffffff;if(c&&c[0]==='#')n=parseInt(c.length===4?c.slice(1).split('').map(x=>x+x).join(''):c.slice(1,7),16);return COLN[c]=n;}
function mkCanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
async function initGfx(){
 const app=new PIXI.Application();
 await app.init({canvas:cv,width:CW,height:CH,resolution:DPR,autoDensity:true,antialias:false,background:'#0b0716',preference:'webgl',autoStart:false,sharedTicker:false,powerPreference:'high-performance'});
 G.app=app;
 G.bgC=new PIXI.Container();G.world=new PIXI.Container();G.world.sortableChildren=true;G.ui=new PIXI.Container();
 app.stage.addChild(G.bgC,G.world,G.ui);
 // shared textures
 G.T={
  dot:texOf(mkCanvas(64,64,(x)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(0.2,'rgba(255,255,255,0.85)');g.addColorStop(0.5,'rgba(255,255,255,0.3)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);})),
  circle:texOf(mkCanvas(32,32,(x)=>{x.fillStyle='#fff';x.beginPath();x.arc(16,16,15,0,7);x.fill();})),
  shadow:texOf(mkCanvas(64,32,(x)=>{const g=x.createRadialGradient(32,16,0,32,16,32);g.addColorStop(0,'rgba(0,0,0,0.5)');g.addColorStop(0.65,'rgba(0,0,0,0.38)');g.addColorStop(1,'rgba(0,0,0,0)');x.setTransform(1,0,0,0.5,0,8);x.fillStyle=g;x.fillRect(0,-16,64,64);})),
  arrow:texOf(mkCanvas(64,16,(x)=>{x.scale(8,8);x.translate(5.5,1);ST(x,'M-4 0 L1 0','#efe6cc',0.45);F(x,'M1.8 0 L0.4 -0.8 L0.4 0.8Z',PAL.green,0);ST(x,'M-4 0 L-5 -0.8 M-4 0 L-5 0.8','#c8b4ff',0.3);})),
  skull:texOf(mkCanvas(32,32,(x)=>{x.scale(8,8);x.translate(2,2);E(x,0,0,1.7,1.6,lg(x,0,-2,0,2,'#ffffff','#cbbd9c'),0.3);x.fillStyle='#1a2a08';x.beginPath();x.arc(-0.6,-0.2,0.45,0,7);x.arc(0.6,-0.2,0.45,0,7);x.fill();})),
  glob:texOf(mkCanvas(32,32,(x)=>{x.scale(8,8);x.translate(2,2);E(x,0,0,1.4,1.2,rg(x,-0.4,-0.4,1.6,'#f4ffb0','#a7d84a','#4e6e1c'),0.25);})),
  spike:texOf(mkCanvas(32,96,(x)=>{x.scale(8,8);F(x,'M0.3 12 L2 0.4 L3.7 12Z',lg(x,0,0,0,12,'#ffffff','#efe6cc','#8a7c5c'),0.35);})),
  hand:texOf(mkCanvas(64,96,(x)=>{x.scale(6,6);x.translate(4.6,10.6);F(x,'M-1.6 0 L-1.4 -5 L-2.6 -8.4 L-1.6 -8.6 L-0.6 -6 L-0.4 -9.6 L0.6 -9.6 L0.8 -6.2 L1.6 -9 L2.6 -8.6 L1.8 -5.4 L3 -6.8 L3.6 -6.2 L1.8 -3 L1.6 0Z',lg(x,0,-10,0,0,'#d8b8ff','#6a35a0'),0.5);})),
  band:texOf(mkCanvas(4,64,(x)=>{const g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'rgba(10,5,20,0)');g.addColorStop(0.5,'rgba(10,5,20,0.72)');g.addColorStop(1,'rgba(10,5,20,0)');x.fillStyle=g;x.fillRect(0,0,4,64);})),
 };
 // background layer objects (textures swapped per biome)
 G.sky=new PIXI.Sprite();G.far=new PIXI.TilingSprite({texture:PIXI.Texture.WHITE,width:10,height:10});G.mid=new PIXI.TilingSprite({texture:PIXI.Texture.WHITE,width:10,height:10});G.gnd=new PIXI.TilingSprite({texture:PIXI.Texture.WHITE,width:10,height:10});
 G.stars=[];for(let i=0;i<14;i++){const s=new PIXI.Sprite(G.T.dot);s.anchor.set(0.5);s.blendMode='add';G.stars.push(s);}
 G.backFog=[];for(let i=0;i<3;i++){const s=new PIXI.Sprite();G.backFog.push(s);}
 G.bgC.addChild(G.sky,...G.stars,G.far,G.mid,...G.backFog,G.gnd);
 // bitmap font for damage numbers
 PIXI.BitmapFont.install({name:'dmg',style:{fontFamily:'Fredoka',fontWeight:'700',fontSize:44,fill:'#ffffff',stroke:{color:'#07040c',width:9,join:'round'}},chars:[['0','9'],['a','z'],['A','Z'],'.-+ '],resolution:1});
 G.texts=[];
 G.bandS=new PIXI.Sprite(G.T.band);G.bannerT=new PIXI.Text({text:'',style:{fontFamily:'Fredoka',fontWeight:'700',fontSize:28,fill:'#ffffff',dropShadow:{color:'#8dff6e',blur:14,distance:0,alpha:1},align:'center'}});G.bannerT.anchor.set(0.5);
 G.bannerS=new PIXI.Text({text:'',style:{fontFamily:'Fredoka',fontWeight:'600',fontSize:14,fill:'#efe6cc',align:'center'}});G.bannerS.anchor.set(0.5);
 G.ui.addChild(G.bandS,G.bannerT,G.bannerS);
 G.pool={spr:[],gfx:[]};G.pi={spr:0,gfx:0};G.seq=0;G.bgKey=null;
 G.ready=true;
}
function gfxResize(){if(!G.ready)return;G.app.renderer.resolution=DPR;G.app.renderer.resize(CW,CH);G.bgKey=null;}
// ---- pooled primitives (world units) ----
function pSpr(tex){let s=G.pool.spr[G.pi.spr++];if(!s){s=new PIXI.Sprite();G.world.addChild(s);G.pool.spr.push(s);}
 s.texture=tex;s.visible=true;s.zIndex=G.seq++;s.alpha=1;s.tint=0xffffff;s.blendMode='normal';s.rotation=0;s.anchor.set(0.5);return s;}
function pGfx(){let g=G.pool.gfx[G.pi.gfx++];if(!g){g=new PIXI.Graphics();G.world.addChild(g);G.pool.gfx.push(g);}g.clear();g.visible=true;g.zIndex=G.seq++;g.alpha=1;g.blendMode='normal';return g;}
function sprImg(tex,x,y,ax,ay,dw,dh,o){const s=pSpr(tex);s.anchor.set(ax,ay);s.position.set(x-W.cam,y);s.rotation=o.rot||0;
 s.scale.set(dw/tex.width*(o.sx||1)*(o.flip?-1:1),dh/tex.height*(o.sy||1));if(o.a!=null)s.alpha=o.a;if(o.add)s.blendMode='add';if(o.tint!=null)s.tint=o.tint;return s;}
function spr(name,x,y,o={}){
 const sc=o.sc||1;const s=getSpr(name,sc,name==='lich'?S.skin:0);
 if(s.px){const ax=s.ax/s.dw,ay=s.ay/s.dh;const a0=o.a!=null?o.a:1;
  if(o.flash&&o.flashA==null){sprImg(texOf(s.f,true),x,y,ax,ay,s.dw,s.dh,{...o,a:a0});return;}
  sprImg(texOf(s.c,true),x,y,ax,ay,s.dw,s.dh,{...o,a:a0});if(o.flash)sprImg(texOf(s.f,true),x,y,ax,ay,s.dw,s.dh,{...o,a:a0*o.flashA});return;}
 const ww=(s.w+s.pad*2)*sc,hh=(s.h+s.pad*2)*sc;sprImg(texOf(o.flash?s.f:s.c,false),x,y,0.5,(hh-s.pad*sc)/hh,ww,hh,o);
}
function glow(x,y,r,col,a=1){const s=pSpr(G.T.dot);s.blendMode='add';s.tint=coln(col);s.alpha=a;s.position.set(x-W.cam,y);s.scale.set(r*2/64);}
function glowRect(cx,cy,ww,hh,col,a){const s=pSpr(G.T.dot);s.blendMode='add';s.tint=coln(col);s.alpha=a;s.position.set(cx-W.cam,cy);s.scale.set(ww/64,hh/64);}
function shadow(x,y,r){const s=pSpr(G.T.shadow);s.position.set(x-W.cam,y);s.scale.set(r*2.2/64,r*0.9/32);}
function dotc(x,y,r,col,a){const s=pSpr(G.T.circle);s.tint=coln(col);s.alpha=a;s.position.set(x-W.cam,y);s.scale.set(r*2/32);}
const SHEET_TEX={};
function drawSheet(name,anim,t,x,y,o={}){const s=SHEETS[name];const fr=s.anim[anim];const i=fr[Math.floor(t)%fr.length];const u=s.units/s.figH;
 const skin=name==='lich'?S.skin:0;const key=name+skin+'_'+i;let tex=SHEET_TEX[key];
 if(!tex){const base=texOf(name==='lich'?sheetSkin(s,skin):s.img,true);tex=SHEET_TEX[key]=new PIXI.Texture({source:base.source,frame:new PIXI.Rectangle(i*s.cw,0,s.cw,s.ch)});}
 sprImg(tex,x,y,0.5,s.foot/s.ch,s.cw*u,s.ch*u,o);}
function txt(str,px,py,size,col,a){let t=G.texts[G.ti];if(!t){t=new PIXI.BitmapText({text:'',style:{fontFamily:'dmg',fontSize:44}});t.anchor.set(0.5);G.ui.addChild(t);G.texts.push(t);}
 G.ti++;if(t.text!==str)t.text=str;t.visible=true;t.style.fontSize=size;t.tint=coln(col);t.alpha=a;t.position.set(px,py);}
function beginFrame(){G.pi.spr=0;G.pi.gfx=0;G.seq=0;G.ti=0;}
function endFrame(){for(let i=G.pi.spr;i<G.pool.spr.length;i++)G.pool.spr[i].visible=false;for(let i=G.pi.gfx;i<G.pool.gfx.length;i++){const g=G.pool.gfx[i];if(g.visible){g.clear();g.visible=false;}}
 for(let i=G.ti;i<G.texts.length;i++)G.texts[i].visible=false;G.app.renderer.render(G.app.stage);}

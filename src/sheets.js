// ===== Painted sprite sheets (frames aligned on the feet) =====
const SHEETS={lich:{src:'/*LICH_ATLAS*/',cw:176,ch:160,foot:156,figH:134,units:32,anim:{idle:[0,1,2,3,4],walk:[5,6,7,8,9],cast:[10,11,12,13,14]},orb:[142.3,41]}};
const SKIN_HUE=[0,-55,95,150,0];
function loadSheets(){for(const k in SHEETS){const s=SHEETS[k];const img=new Image();img.onload=()=>{s.img=img;s.skins=[];s.ready=true;
  try{const c=document.createElement('canvas');c.width=s.cw;c.height=s.ch;const x=c.getContext('2d');x.drawImage(img,0,0,s.cw,s.ch,0,0,s.cw,s.ch);ICON.s_lich=c.toDataURL();for(const kk in SKIN_URL)delete SKIN_URL[kk];}catch(e){}
 };img.src=s.src;}}
function sheetSkin(s,i){if(!i)return s.img;if(s.skins[i])return s.skins[i];const c=document.createElement('canvas');c.width=s.img.width;c.height=s.img.height;const x=c.getContext('2d');
 if(i===4)x.filter='saturate(0.35) brightness(0.75) contrast(1.2)';else x.filter=`hue-rotate(${SKIN_HUE[i]}deg) saturate(1.2)`;x.drawImage(s.img,0,0);return s.skins[i]=c;}
function drawSheet(name,anim,t,x,y,o={}){const s=SHEETS[name];const fr=s.anim[anim];const i=fr[Math.floor(t)%fr.length];const u=s.units/s.figH;
 const img=name==='lich'?sheetSkin(s,S.skin):s.img;w.save();w.imageSmoothingEnabled=false;w.translate(x-W.cam,y);if(o.rot)w.rotate(o.rot);if(o.flip)w.scale(-1,1);
 w.drawImage(img,i*s.cw,0,s.cw,s.ch,-s.cw/2*u,-s.foot*u,s.cw*u,s.ch*u);w.restore();}

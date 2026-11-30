// ===== Smooth vector icons (16x16 box) rendered to data URLs =====
const ICON_DRAW={
coin(c,K){E(c,8,8,6.6,6.6,lg(c,0,1,0,15,'#fff1a8','#f2cf68','#a9741c'),0.8);E(c,8,8,4.6,4.6,lg(c,0,3,0,13,'#c8962e','#f2cf68'),0);
 F(c,'M8 4.4 C6 4.4 5.2 5.8 5.3 7 C5.4 8.2 6 8.9 6.4 9.1 L6.5 10.6 L9.5 10.6 L9.6 9.1 C10 8.9 10.6 8.2 10.7 7 C10.8 5.8 10 4.4 8 4.4Z','#3a2408',0);glowDot(c,K,7,7.1,0.6,'#8dff6e',2);glowDot(c,K,9,7.1,0.6,'#8dff6e',2);},
gem(c,K){F(c,'M4 2.4 L12 2.4 L15 6.2 L8 14.6 L1 6.2Z',lg(c,0,2,0,15,'#d8f6ff','#6ac8f0','#1e6a9a'),0.8);ST(c,'M1 6.2 L15 6.2','rgba(10,30,50,.6)',0.5);
 ST(c,'M4 2.4 L6 6.2 L8 14.6 L10 6.2 L12 2.4','rgba(10,30,50,.5)',0.45);F(c,'M4.6 3.2 L7 3.2 L5.6 5.6Z','rgba(255,255,255,.8)',0);},
seal(c,K){F(c,'M8 1.2 C9.4 1.2 10 2.6 11.4 2.8 C12.8 3 14 4 13.8 5.6 C13.6 7 14.8 8 14.4 9.6 C14 11.2 12.4 11.4 11.6 12.6 C10.8 13.8 9.4 14.8 8 14.6 C6.6 14.8 5.2 13.8 4.4 12.6 C3.6 11.4 2 11.2 1.6 9.6 C1.2 8 2.4 7 2.2 5.6 C2 4 3.2 3 4.6 2.8 C6 2.6 6.6 1.2 8 1.2Z',rg(c,7,6,8,'#ff6a7a','#c0283a','#6e1222'),0.8);
 F(c,'M8 5 L9 7.4 L11.4 7.6 L9.6 9.2 L10.2 11.4 L8 10.2 L5.8 11.4 L6.4 9.2 L4.6 7.6 L7 7.4Z','#ffd0d6',0.3,'#6e1222');},
soul(c,K){c.save();c.shadowColor='#c7a6ff';c.shadowBlur=4*K;F(c,'M8 15 C4.2 15 2.4 12.4 2.8 9.6 C3.2 7 5.4 6 5.6 3.4 C7 4.6 7.4 6 7.2 7.2 C8.6 5.6 9 3 8.4 0.8 C11.8 2.6 13.6 6.4 13.4 9.8 C13.2 12.8 11.2 15 8 15Z',lg(c,0,1,0,15,'#f0e4ff','#b48aff','#5a2fa0'),0.7);c.restore();
 c.fillStyle='#2a1050';c.beginPath();c.ellipse(6.6,10.6,0.8,1,0,0,7);c.ellipse(9.4,10.6,0.8,1,0,0,7);c.fill();},
shard(c,K){c.save();c.shadowColor='#5af0d8';c.shadowBlur=4*K;F(c,'M8 0.8 L11.4 5 L10.2 13 L8 15.2 L5.8 13 L4.6 5Z',lg(c,0,1,0,15,'#e0fff8','#33e0c8','#0e6b5f'),0.7);c.restore();ST(c,'M8 0.8 L8 15.2','rgba(0,60,50,.5)',0.4);F(c,'M6.4 4.4 L7.4 4 L6.8 9Z','rgba(255,255,255,.7)',0);},
gear(c,K){c.save();c.translate(8,8);const gg=lg(c,0,-8,0,8,'#e0d6f0','#8a7ab0');c.strokeStyle=OUT;c.lineWidth=0.8;for(let i=0;i<8;i++){c.save();c.rotate(i*Math.PI/4);c.fillStyle=gg;c.beginPath();c.rect(-1.4,-7.4,2.8,3.4);c.stroke();c.fill();c.restore();}
 E(c,0,0,5,5,gg,0.8);E(c,0,0,2,2,'#2a1a3e',0.6);c.restore();},
shop(c,K){F(c,'M2.4 6 L13.6 6 L12.8 14.6 L3.2 14.6Z',lg(c,0,6,0,15,'#8a5a34','#4a2c14'),0.8);F(c,'M1.4 3 L14.6 3 L14.6 6.4 L1.4 6.4Z',lg(c,0,3,0,6,'#e8404e','#8a1f36'),0.7);
 for(let i=0;i<3;i++){c.fillStyle='#f6eee0';c.fillRect(3.2+i*4,3.3,2,2.8);}E(c,8,10.2,2,2,lg(c,0,8,0,12,'#fff1a8','#c08a24'),0.5);},
rebirth(c,K){c.save();c.shadowColor='#c7a6ff';c.shadowBlur=4*K;F(c,'M8 1 C11.6 1 13.6 3.6 13.6 7 C13.6 10.8 11 14.6 8 15 C5 14.6 2.4 10.8 2.4 7 C2.4 3.6 4.4 1 8 1Z',lg(c,0,1,0,15,'#e8d8ff','#9a6ae0','#3d1f61'),0.8);c.restore();
 ST(c,'M5 8 A3 3 0 1 1 8 11','#ffffff',1);F(c,'M8 9.4 L8 12.6 L5.8 11Z','#ffffff',0);},
book(c,K){F(c,'M2.6 2 L12.6 2 C13.4 2 13.8 2.6 13.8 3.4 L13.8 14.6 L3.6 14.6 C3 14.6 2.6 14.2 2.6 13.6Z',lg(c,0,2,0,15,'#7a46b8','#3d1f61'),0.8);
 F(c,'M3.6 12.6 L13.8 12.6 L13.8 14.6 L3.6 14.6Z','#efe6cc',0.4);c.save();c.shadowColor='#8dff6e';c.shadowBlur=4*K;c.lineWidth=0.9;c.strokeStyle='#8dff6e';c.beginPath();c.arc(8.4,7.2,2.6,0,7);c.stroke();ST(c,'M8.4 4.6 L8.4 9.8 M5.8 7.2 L11 7.2','#8dff6e',0.6);c.restore();},
scroll(c,K){F(c,'M3.6 2.4 L12.4 2.4 L12.4 13.6 L3.6 13.6Z',lg(c,0,2,0,14,'#fbf3dc','#d8c8a0'),0.7);E(c,3.6,2.6,1.4,1.4,'#c8b080',0.6);E(c,12.4,13.4,1.4,1.4,'#c8b080',0.6);
 for(let i=0;i<4;i++){c.fillStyle='#8a7a5a';c.fillRect(5,5+i*2,6-(i%2)*2,0.7);}},
trophy(c,K){F(c,'M4 1.6 L12 1.6 L12 6 C12 8.6 10.2 10.2 8 10.2 C5.8 10.2 4 8.6 4 6Z',lg(c,0,1,0,10,'#fff6c8','#f2cf68','#b8862a'),0.8);
 ST(c,'M4 3 C1.4 3 1.4 7 4.6 7.6',OUT,1.6);ST(c,'M4 3 C1.4 3 1.4 7 4.6 7.6','#f2cf68',0.8);ST(c,'M12 3 C14.6 3 14.6 7 11.4 7.6',OUT,1.6);ST(c,'M12 3 C14.6 3 14.6 7 11.4 7.6','#f2cf68',0.8);
 F(c,'M7 10 L9 10 L9.4 12.6 L6.6 12.6Z',lg(c,0,10,0,13,'#f2cf68','#a9741c'),0.5);F(c,'M4.4 12.6 L11.6 12.6 L11.6 14.8 L4.4 14.8Z',lg(c,0,12,0,15,'#6a35a0','#3d1f61'),0.6);
 F(c,'M5.4 2.6 L6.6 2.6 L6 7Z','rgba(255,255,255,0.7)',0);c.save();c.shadowColor='#8dff6e';c.shadowBlur=3*K;E(c,8,5.4,1.2,1.2,'#8dff6e',0.3);c.restore();},
cal(c,K){F(c,'M1.8 3.2 L14.2 3.2 L14.2 14.6 L1.8 14.6Z',lg(c,0,3,0,15,'#fbf3dc','#d8c8a0'),0.8);F(c,'M1.8 3.2 L14.2 3.2 L14.2 6.4 L1.8 6.4Z',lg(c,0,3,0,6,'#b48aff','#6a35a0'),0.6);
 ST(c,'M5 1.4 L5 4.6',OUT,1.4);ST(c,'M11 1.4 L11 4.6',OUT,1.4);c.save();c.shadowColor='#8dff6e';c.shadowBlur=3*K;ST(c,'M5.6 10.4 L7.4 12.2 L10.8 8.4','#2fd15a',1.2);c.restore();},
boss(c,K){F(c,'M3 5.2 L4 1.4 L6 3.6 L8 0.6 L10 3.6 L12 1.4 L13 5.2Z',lg(c,0,0,0,5,'#fff1a8','#c08a24'),0.6);
 F(c,'M8 4.6 C4.4 4.6 3 6.8 3.2 9.2 C3.3 10.8 4.2 11.8 5 12.2 L5.2 14.6 L10.8 14.6 L11 12.2 C11.8 11.8 12.7 10.8 12.8 9.2 C13 6.8 11.6 4.6 8 4.6Z',lg(c,0,5,0,15,'#ffffff','#e6dcc0','#a8987a'),0.8);
 c.fillStyle='#120a08';c.beginPath();c.ellipse(6.2,9,1.3,1.4,0,0,7);c.ellipse(9.8,9,1.3,1.4,0,0,7);c.fill();glowDot(c,K,6.2,9,0.6,'#ff4a5a',3);glowDot(c,K,9.8,9,0.6,'#ff4a5a',3);
 for(let i=0;i<3;i++){c.fillStyle='#3a2e20';c.fillRect(6.4+i*1.3,12.6,0.4,1.6);}},
wave(c,K){F(c,'M8 1 L14 3 L14 8 C14 11.6 11 14 8 15.2 C5 14 2 11.6 2 8 L2 3Z',lg(c,0,1,0,15,'#c8d0e0','#6a7286','#2a2e3a'),0.8);
 F(c,'M8 3 L12 4.4 L12 8 C12 10.6 10 12.4 8 13.2Z',lg(c,0,3,0,13,'#9a6ae0','#3d1f61'),0);c.save();c.shadowColor='#8dff6e';c.shadowBlur=3*K;E(c,8,8,1.6,1.6,'#8dff6e',0);c.restore();},
flag(c,K){ST(c,'M3 1 L3 15.4',OUT,1.6);ST(c,'M3 1 L3 15.4','#8a6238',0.9);F(c,'M3.4 2 C6 1 8.4 3.4 13.6 2.2 L12 6 L13.6 9.4 C8.4 10.6 6 8.2 3.4 9.2Z',lg(c,0,1,0,10,'#b4ff8a','#2fd15a','#145a1a'),0.7);
 E(c,8.2,5.6,1.4,1.4,'#efe6cc',0.4);},
bosslv(c,K){c.save();c.shadowColor='#ff6a3a';c.shadowBlur=4*K;F(c,'M8 1 C10 3.6 13.4 4.4 13.4 9 C13.4 12.6 11 15 8 15 C5 15 2.6 12.6 2.6 9 C2.6 6.6 4 5.4 5 4.4 C5.2 6 6 6.8 6.6 7 C6.4 4.6 7 2.4 8 1Z',lg(c,0,1,0,15,'#ffd36b','#ff6a3a','#a01a1a'),0.8);c.restore();
 F(c,'M8 8 C6.4 8 5.8 9 5.9 10 C6 11 6.6 11.6 7 11.8 L7 13 L9 13 L9 11.8 C9.4 11.6 10 11 10.1 10 C10.2 9 9.6 8 8 8Z','#2a0a08',0);},
lock(c,K){ST(c,'M5 7 L5 4.6 C5 2.6 6.4 1.6 8 1.6 C9.6 1.6 11 2.6 11 4.6 L11 7',OUT,2.2);ST(c,'M5 7 L5 4.6 C5 2.6 6.4 1.6 8 1.6 C9.6 1.6 11 2.6 11 4.6 L11 7','#b8c0d0',1.2);
 F(c,'M2.8 6.6 L13.2 6.6 L13.2 14.6 L2.8 14.6Z',lg(c,0,7,0,15,'#f2cf68','#a9741c'),0.8);E(c,8,10,1.1,1.1,'#2a1a08',0);c.fillStyle='#2a1a08';c.fillRect(7.6,10,0.8,2.4);},
star(c,K){c.save();c.shadowColor='#ffd36b';c.shadowBlur=3*K;F(c,'M8 0.8 L10.2 5.6 L15.2 6 L11.4 9.4 L12.6 14.6 L8 11.8 L3.4 14.6 L4.6 9.4 L0.8 6 L5.8 5.6Z',lg(c,0,1,0,15,'#fff8c8','#f2cf68','#c0861c'),0.7);c.restore();},
ritual(c,K){c.save();c.shadowColor='#ff3a5a';c.shadowBlur=4*K;E(c,8,8,7,7,rg(c,8,8,7,'#4a0a18','#1a0208'),0.8);c.restore();ST(c,'M8 1.6 L12 13 L2.4 5.8 L13.6 5.8 L4 13Z','#ff4a5a',0.6);
 E(c,8,8,2.6,1.7,'#ffe0e6',0.4);E(c,8,8,1,1.4,'#1a0208',0);},
auto(c,K){c.save();c.shadowColor='#8dff6e';c.shadowBlur=3*K;ST(c,'M13 8 A5 5 0 1 1 10.5 3.7','#8dff6e',1.8);c.restore();F(c,'M9 1.2 L13.4 3 L10.4 6.6Z','#8dff6e',0);F(c,'M6.6 5.6 L11 8 L6.6 10.4Z','#efe6cc',0);},
x(c,K){ST(c,'M3.5 3.5 L12.5 12.5 M12.5 3.5 L3.5 12.5',OUT,3.6);ST(c,'M3.5 3.5 L12.5 12.5 M12.5 3.5 L3.5 12.5','#fff',2);},
bolt(c,K){c.save();c.shadowColor='#8dff6e';c.shadowBlur=6*K;F(c,'M15 1 C10 2 6 4.6 3.6 8.4 C2.4 10.4 2 12.6 3 13.6 C4 14.6 6.2 14.2 8 12.8 C11.6 10 14 6 15 1Z',rg(c,4.6,11.4,10,'#ffffff','#8dff6e','#1e8a3a'),0.7);c.restore();E(c,5,11,1.8,1.8,'#ffffff',0);},
spikes(c,K){for(const [x,h,s] of [[3.4,9,2.2],[8,13,2.8],[12.6,8,2.2]])F(c,`M${x-s} 15 L${x} ${15-h} L${x+s} 15Z`,lg(c,0,2,0,15,'#ffffff','#efe6cc','#9a8c6c'),0.7);ST(c,'M0.5 15.2 L15.5 15.2','#4a3a2a',1);},
corpse(c,K){c.save();c.shadowColor='#a7ff4a';c.shadowBlur=6*K;for(let i=0;i<8;i++){const a=i*Math.PI/4;ST(c,`M${8+Math.cos(a)*3} ${8+Math.sin(a)*3} L${8+Math.cos(a)*7} ${8+Math.sin(a)*7}`,'#a7ff4a',1.2);}c.restore();
 F(c,'M8 3.6 C5.6 3.6 4.8 5.2 4.9 6.6 C5 8 5.8 8.8 6.2 9 L6.3 10.8 L9.7 10.8 L9.8 9 C10.2 8.8 11 8 11.1 6.6 C11.2 5.2 10.4 3.6 8 3.6Z',lg(c,0,4,0,11,'#ffffff','#d8cca8'),0.6);c.fillStyle='#1a2a08';c.beginPath();c.arc(6.9,6.8,0.8,0,7);c.arc(9.1,6.8,0.8,0,7);c.fill();},
raise(c,K){F(c,'M0.6 12 C4 10.6 12 10.6 15.4 12 L15.4 15.4 L0.6 15.4Z',lg(c,0,10,0,15,'#4a3a2a','#1a1008'),0.6);
 F(c,'M8 1.4 C6 1.4 5.2 2.8 5.3 4 C5.4 5.2 6 5.9 6.4 6.1 L6.5 7.4 L9.5 7.4 L9.6 6.1 C10 5.9 10.6 5.2 10.7 4 C10.8 2.8 10 1.4 8 1.4Z',lg(c,0,1,0,8,'#ffffff','#d8cca8'),0.6);
 ST(c,'M4 11 L3 8.2 M3 8.2 L2.2 7.4 M3 8.2 L3.6 7.2 M12 11 L13 8.2 M13 8.2 L13.8 7.4 M13 8.2 L12.4 7.2',PAL.bone,0.8);glowDot(c,K,7,3.8,0.5,'#c8b4ff',2);glowDot(c,K,9,3.8,0.5,'#c8b4ff',2);},
drain(c,K){c.save();c.shadowColor='#8dff6e';c.shadowBlur=5*K;ST(c,'M1.4 14.6 C4 12 4 9 7 8 C10 7 11 4 14.6 1.4','#8dff6e',2.2);ST(c,'M1.4 14.6 C4 12 4 9 7 8 C10 7 11 4 14.6 1.4','#ffffff',0.8);c.restore();
 for(const [x,y] of [[4,6],[11,11],[6,13]])glowDot(c,K,x,y,0.8,'#8dff6e',3);},
hands(c,K){F(c,'M0.6 12.6 C4 11.4 12 11.4 15.4 12.6 L15.4 15.4 L0.6 15.4Z',lg(c,0,11,0,15,'#4a3a2a','#1a1008'),0.6);
 for(const s of [-1,1]){c.save();c.translate(8+s*3.6,12);c.scale(s,1);F(c,'M-1.6 0 L-1.4 -5 L-2.6 -8.4 L-1.6 -8.6 L-0.6 -6 L-0.4 -9.6 L0.6 -9.6 L0.8 -6.2 L1.6 -9 L2.6 -8.6 L1.8 -5.4 L3 -6.8 L3.6 -6.2 L1.8 -3 L1.6 0Z',lg(c,0,-10,0,0,'#c8a6ff','#6a35a0'),0.6);c.restore();}},
swarm(c,K){for(const [x,y,s] of [[5,6,1],[11,4,0.75],[11,11,0.85]]){c.save();c.translate(x,y);c.scale(s,s);F(c,'M0 -4 C-2.6 -4 -3.2 -1.6 -3.2 0.6 C-3.2 2.6 -3.6 3.6 -4.2 4.4 C-3 4 -2 4.6 -1.2 5.4 C-0.6 4.4 0.6 4.4 1.2 5.4 C2 4.6 3 4 4.2 4.4 C3.6 3.6 3.2 2.6 3.2 0.6 C3.2 -1.6 2.6 -4 0 -4Z',lg(c,0,-4,0,5,'#e0fbff','#6ac8f0'),0.5,'#0a2a3a');
 c.fillStyle='#0a1a24';c.beginPath();c.arc(-1,-1,0.7,0,7);c.arc(1,-1,0.7,0,7);c.fill();c.restore();}},
nova(c,K){c.save();c.shadowColor='#8dff6e';c.shadowBlur=6*K;c.lineWidth=1.4;c.strokeStyle='#8dff6e';c.beginPath();c.arc(8,8,6.6,0,7);c.stroke();c.lineWidth=0.9;c.strokeStyle='#c8ffd2';c.beginPath();c.arc(8,8,3.8,0,7);c.stroke();c.restore();
 E(c,8,8,1.8,1.8,'#ffffff',0);for(let i=0;i<8;i++){const a=i*Math.PI/4+0.4;glowDot(c,K,8+Math.cos(a)*6.6,8+Math.sin(a)*6.6,0.6,'#ffffff',2);}},
};
const ICON={};
function bakeIcons(){
 for(const n in ICON_DRAW){const px=64;const c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');const K=px/16;x.scale(K,K);ICON_DRAW[n](x,K);ICON[n]=c.toDataURL();}
 for(const n in ART){ICON['s_'+n]=sprURL(n,n==='colossus'||n==='seraph'?160:96);}
}
const SPELL_IC=['bolt','spikes','corpse','raise','drain','hands','swarm','nova'];
function ic(n,cls=''){return `<img class="ic ${cls}" src="${ICON[n]}">`;}

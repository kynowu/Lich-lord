// ===== Smooth vector art: every character is drawn with paths, baked once at screen resolution =====
const OUT='#07040c';
const PAL={bone:'#efe6cc',bone2:'#b9ab8c',gold:'#f2cf68',gold2:'#a9741c',crim:'#d0303f',crim2:'#6e1222',iron:'#5a6070',iron2:'#1c1e28',steel:'#dfe4ee',steel2:'#7d8698',green:'#8dff6e',cyan:'#9ee8ff'};
function lg(c,x0,y0,x1,y1,...st){const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g;}
function rg(c,x,y,r,...st){const g=c.createRadialGradient(x,y,0,x,y,r);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g;}
function F(c,d,fill,lw=0.5,stroke=OUT){const p=new Path2D(d);if(stroke&&lw){c.lineWidth=lw;c.strokeStyle=stroke;c.lineJoin='round';c.lineCap='round';c.stroke(p);}c.fillStyle=fill;c.fill(p);return p;}
function ST(c,d,col,lw){c.lineWidth=lw;c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.stroke(new Path2D(d));}
function E(c,x,y,rx,ry,fill,lw=0.5,stroke=OUT){c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);if(lw&&stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke();}c.fillStyle=fill;c.fill();}
function glowDot(c,K,x,y,r,col,blur=3){c.save();c.shadowColor=col;c.shadowBlur=blur*K;c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,r*0.8,0,0,7);c.fill();c.fill();c.restore();}
function eyes(c,K,x1,x2,y,r,col){glowDot(c,K,x1,y,r,col);glowDot(c,K,x2,y,r,col);c.fillStyle='#fff';c.globalAlpha=0.9;c.beginPath();c.arc(x1,y,r*0.35,0,7);c.arc(x2,y,r*0.35,0,7);c.fill();c.globalAlpha=1;}
function rim(c,d,col,a=0.5,lw=0.35){c.save();c.globalAlpha=a;ST(c,d,col,lw);c.restore();}
// ---- Characters: {w,h,f(c,K,o)}; drawn facing right, bottom-center anchored ----
const ART={
lich:{w:24,h:30,f(c,K,o){const sk=o.skin||SKINS[0];
 // staff (behind)
 ST(c,'M19.3 4 L19.6 29',OUT,1.3);ST(c,'M19.3 4 L19.6 29',lg(c,0,0,0,30,'#7a5634','#3a2414'),0.8);
 // robe
 F(c,'M12 7 C6 8 3.6 14 3.4 20 C3.2 24 2.4 27 1 29.6 L4.2 27.6 L6.3 29.8 L8.6 27.8 L11.6 29.9 L14.4 27.8 L16.8 29.8 L19 27.6 L22.4 29.6 C21 26.5 20.6 23 20.6 19 C20.6 13 18 8 12 7Z',lg(c,0,7,0,30,sk.P,sk.p,sk.d));
 F(c,'M12 13 C10 17 9.6 23 10 28.6 L12 27.6 L14 28.6 C14.4 23 14 17 12 13Z',lg(c,0,13,0,29,sk.d,'#05030a'),0.3);
 rim(c,'M4 19 C4.2 14 6.5 9.5 11 8.2',sk.g,0.45,0.4);
 // belt w/ skull clasp
 F(c,'M5.6 17.4 C9 18.4 15 18.4 18.4 17.4 L18.3 18.8 C15 19.8 9 19.8 5.7 18.8Z',lg(c,0,17,0,19,'#3a2a14','#1a1008'),0.3);
 E(c,12,18.4,1.1,1,PAL.bone,0.3);c.fillStyle=OUT;c.beginPath();c.arc(11.6,18.3,0.25,0,7);c.arc(12.4,18.3,0.25,0,7);c.fill();
 // shoulder spikes
 F(c,'M6 11.2 L2.6 9.2 L5.4 12.8Z',lg(c,0,9,0,13,PAL.bone,PAL.bone2),0.35);F(c,'M18 11.2 L21.4 9.2 L18.6 12.8Z',lg(c,0,9,0,13,PAL.bone,PAL.bone2),0.35);
 // arm + bony hand on staff
 F(c,'M16.5 11.5 C18.5 12.5 19.3 14 19.4 15.6 L17.6 16.4 C17.2 15 16.4 14 15.4 13.4Z',lg(c,0,11,0,16,sk.P,sk.p),0.4);
 E(c,19.4,15.8,1,0.85,lg(c,0,15,0,17,PAL.bone,PAL.bone2),0.35);
 // hood
 F(c,'M12 2.2 C7.2 2.2 5.6 6 6 10 C6.4 13.4 8.6 15 12 15 C15.4 15 17.6 13.4 18 10 C18.4 6 16.8 2.2 12 2.2Z',lg(c,0,2,0,15,sk.P,sk.p));
 F(c,'M12 5.2 C9.1 5.2 8.2 7.6 8.5 9.8 C8.8 12 10.2 13.2 12 13.2 C13.8 13.2 15.2 12 15.5 9.8 C15.8 7.6 14.9 5.2 12 5.2Z','#040208',0);
 // skull in shadow
 c.globalAlpha=0.9;E(c,12,9.4,2.5,2.6,rg(c,12,8.6,3,'#f4ecd6','#a8987a'),0);c.globalAlpha=1;
 F(c,'M10.6 11.4 L13.4 11.4 L13 12.8 L11 12.8Z','#cbbd9c',0.2);c.fillStyle='#2a1e14';for(let i=0;i<3;i++)c.fillRect(11.25+i*0.6,11.6,0.18,0.9);
 c.fillStyle='#120a08';c.beginPath();c.ellipse(10.9,9.2,0.85,0.75,0,0,7);c.ellipse(13.1,9.2,0.85,0.75,0,0,7);c.fill();
 eyes(c,K,10.9,13.1,9.25,0.55,sk.g);
 rim(c,'M6.6 8 C7 5 9 3 12 2.8',sk.g,0.35,0.35);
 // crown
 F(c,'M8 4 L8.4 0.9 L9.9 2.9 L12 0 L14.1 2.9 L15.6 0.9 L16 4 C13.5 3.3 10.5 3.3 8 4Z',lg(c,0,0,0,4,'#fff1a8',PAL.gold,PAL.gold2),0.4);
 glowDot(c,K,12,2.6,0.45,'#ff5a7a',2);
 // staff head
 ST(c,'M19.4 5 C19 2.6 21.6 1.4 22.4 3.2 C23 4.6 21.4 5.4 20.8 4.4',OUT,1);ST(c,'M19.4 5 C19 2.6 21.6 1.4 22.4 3.2 C23 4.6 21.4 5.4 20.8 4.4',PAL.bone,0.55);
 c.save();c.shadowColor=sk.g;c.shadowBlur=6*K;E(c,21.1,3.3,1.15,1.15,rg(c,20.8,3,1.3,'#ffffff',sk.g),0);c.restore();
}},
zombie:{w:13,h:17,f(c,K){
 F(c,'M4.4 11.8 L3.9 16.7 L5.7 16.7 L6.1 11.8Z',lg(c,0,12,0,17,'#2f3e58','#1a2336'),0.4);F(c,'M7.2 11.8 L7 16.7 L8.8 16.7 L8.9 11.8Z',lg(c,0,12,0,17,'#2f3e58','#1a2336'),0.4);
 F(c,'M7.6 7.6 C9.4 7.6 11 8 12.4 8.6 L12.2 9.8 C10.8 9.4 9.4 9.4 8 9.6Z',lg(c,0,7,0,10,'#9cc072','#56783a'),0.4);
 F(c,'M3 7.2 C3 5.8 4.4 5.2 6.3 5.2 C8.6 5.2 9.7 6.2 9.6 7.8 L9.4 12.3 L8.2 11.6 L7.2 12.8 L6 11.8 L4.7 12.9 L3.2 12Z',lg(c,0,5,0,13,'#5d80ad','#2c3f60'),0.45);
 rim(c,'M3.4 11 L3.4 7.4 C3.6 6 4.6 5.6 6 5.5',PAL.green,0.35);
 F(c,'M6.8 8.2 C8.6 8.6 10.2 9.4 11.8 10.4 L11.4 11.4 C9.8 10.6 8.4 10.2 6.8 10Z',lg(c,0,8,0,11,'#9cc072','#56783a'),0.4);
 F(c,'M7.6 0.8 C5.2 0.6 4 2.4 4.2 4.2 C4.4 5.9 5.7 6.9 7.4 6.9 C9.3 6.9 10.4 5.6 10.4 3.9 C10.4 2 9.6 0.9 7.6 0.8Z',rg(c,6.8,3,4.5,'#b6d68a','#7aa052','#46662c'));
 F(c,'M5 1.4 C6 0.6 8.4 0.4 9.6 1.4 C8.2 1.2 6.4 1.4 5 2.6Z','#2a3a1c',0.2);
 eyes(c,K,7.4,9.3,3.5,0.5,'#e8ff6a');
 ST(c,'M7.6 5.4 C8.4 5.8 9.2 5.7 9.8 5.2','#1c2410',0.4);c.fillStyle=PAL.bone;c.fillRect(8.4,5.4,0.35,0.5);
}},
archer:{w:14,h:18,f(c,K){
 const B=lg(c,0,0,0,18,'#fbf3dc',PAL.bone2);
 ST(c,'M5.4 12 L4.8 17.6',OUT,1.1);ST(c,'M5.4 12 L4.8 17.6',B,0.6);ST(c,'M7.6 12 L8.2 17.6',OUT,1.1);ST(c,'M7.6 12 L8.2 17.6',B,0.6);
 E(c,6.5,12,1.8,0.9,B,0.35);ST(c,'M6.5 6.5 L6.5 11.8',OUT,0.9);ST(c,'M6.5 6.5 L6.5 11.8',B,0.5);
 F(c,'M4.2 6.8 C4.4 6 8.6 6 8.8 6.8 L8.4 9.6 C7.4 10.4 5.6 10.4 4.6 9.6Z',B,0.4);
 c.strokeStyle='#5a4c38';c.lineWidth=0.25;for(let i=0;i<3;i++){c.beginPath();c.moveTo(4.6,7.4+i*0.8);c.quadraticCurveTo(6.5,8+i*0.8,8.4,7.4+i*0.8);c.stroke();}
 // tattered hood scarf
 F(c,'M3.6 5.6 C4 3 9 3 9.6 5.6 L8.8 6.4 L7.6 5.8 L6.4 6.6 L5.2 5.8 L4.2 6.6Z',lg(c,0,3,0,7,'#3a3048','#1a1424'),0.3);
 F(c,'M6.6 0.6 C4.6 0.6 3.8 2 3.9 3.4 C4 4.8 5 5.6 6.6 5.6 C8.2 5.6 9.2 4.8 9.3 3.4 C9.4 2 8.6 0.6 6.6 0.6Z',rg(c,6.2,2.6,4,'#fffaea',PAL.bone,PAL.bone2));
 c.fillStyle='#120a08';c.beginPath();c.ellipse(5.7,3.1,0.75,0.7,0,0,7);c.ellipse(7.8,3.1,0.75,0.7,0,0,7);c.fill();eyes(c,K,5.7,7.8,3.15,0.42,PAL.green);
 c.fillStyle='#3a2e20';for(let i=0;i<4;i++)c.fillRect(5.4+i*0.55,4.7,0.2,0.6);
 // arm & bow
 ST(c,'M8.4 7.4 L11 8.6',OUT,0.9);ST(c,'M8.4 7.4 L11 8.6',B,0.5);
 ST(c,'M11 1.8 C14.6 5.6 14.6 11.6 11 15.4',OUT,1.1);ST(c,'M11 1.8 C14.6 5.6 14.6 11.6 11 15.4',lg(c,0,2,0,15,'#8a6238','#4a3018'),0.6);
 ST(c,'M11 1.8 L11 15.4','rgba(230,230,210,0.8)',0.18);ST(c,'M8 8.6 L13.6 8.6',PAL.bone,0.3);c.fillStyle=PAL.green;c.beginPath();c.moveTo(13.9,8.6);c.lineTo(13.1,8.1);c.lineTo(13.1,9.1);c.fill();
}},
cannon:{w:19,h:14,f(c,K){
 const B=lg(c,0,0,0,11,'#fbf3dc',PAL.bone,PAL.bone2);
 F(c,'M2 6.4 C2 2.8 5 1 8.8 1 C12.4 1 14.4 3 15 5 L18.4 4.4 L18.4 8.6 L14.8 8 C14 9.8 12 10.8 8.8 10.8 C5 10.8 2 9.6 2 6.4Z',B,0.55);
 F(c,'M18.4 4.4 L18.4 8.6 L17.4 8.4 L17.4 4.6Z','#2a2018',0.3);
 c.fillStyle='#120a08';c.beginPath();c.ellipse(7.2,4.8,1.4,1.2,0,0,7);c.ellipse(11,4.8,1.4,1.2,0,0,7);c.fill();eyes(c,K,7.2,11,4.9,0.65,PAL.green);
 c.fillStyle='#2a1e14';c.beginPath();c.moveTo(9,6.6);c.lineTo(8.4,7.8);c.lineTo(9.6,7.8);c.fill();
 for(let i=0;i<5;i++){c.fillStyle=PAL.bone;c.fillRect(6.6+i*1,8.6,0.7,1);c.strokeStyle='#3a2e20';c.lineWidth=0.15;c.strokeRect(6.6+i*1,8.6,0.7,1);}
 ST(c,'M3 3.6 C4 2.4 5.6 1.8 7 1.7','rgba(255,255,255,0.6)',0.35);
 for(const x of [5,13]){E(c,x,11,2.6,2.6,lg(c,0,8,0,14,'#4a3420','#1e140a'),0.5);E(c,x,11,1.6,1.6,'#2a1c10',0.25,PAL.bone);c.strokeStyle=PAL.bone2;c.lineWidth=0.3;for(let a=0;a<4;a++){c.beginPath();c.moveTo(x,11);c.lineTo(x+Math.cos(a*0.8)*2.2,11+Math.sin(a*0.8)*2.2);c.stroke();}E(c,x,11,0.55,0.55,PAL.bone,0.2);}
 c.save();c.globalAlpha=0.5;c.shadowColor=PAL.green;c.shadowBlur=5*K;E(c,18.6,6.5,0.8,1.6,PAL.green,0);c.restore();
}},
wraith:{w:14,h:19,f(c,K){
 c.save();c.globalAlpha=0.9;
 F(c,'M7 1 C3.4 1 2.2 4 2.2 7.2 C2.2 10.4 2.8 12.4 1.4 14.6 C3 14 3.8 15.8 4.8 18 C5.6 16 6.4 16.2 7.2 18.4 C8 16.2 8.8 16 9.8 17.8 C10.4 15.4 11.2 14 12.6 14.2 C11.4 11.8 11.8 9.8 11.8 7.2 C11.8 4 10.6 1 7 1Z',lg(c,0,1,0,18,'rgba(200,248,255,0.95)','rgba(110,200,235,0.75)','rgba(60,140,190,0.05)'),0.35,'rgba(20,60,90,0.8)');
 c.restore();
 F(c,'M7 3.6 C5 3.6 4.4 5.4 4.6 7 C4.8 8.8 5.8 9.8 7 9.8 C8.2 9.8 9.2 8.8 9.4 7 C9.6 5.4 9 3.6 7 3.6Z','#061018',0);
 eyes(c,K,6,8,6.6,0.55,'#bff6ff');
 ST(c,'M3 9 C1.6 10.4 1 11.6 0.6 12.6','rgba(180,240,255,0.7)',0.6);ST(c,'M11 9 C12.8 9.6 13.6 10.6 13.8 11.6','rgba(180,240,255,0.7)',0.6);
 rim(c,'M3 7 C3 4 4.6 1.8 7 1.6','#ffffff',0.6,0.35);
}},
ghoul:{w:14,h:15,f(c,K){
 const SK=lg(c,0,4,0,15,'#b4d65a','#7aa02a','#3e5a12');
 F(c,'M2 14.6 C1.8 11 2.4 7.2 5 5.6 C7.2 4.2 10.2 4.8 11.2 7 C12.2 9.4 11.8 12 11.2 14.6 L9.4 14.6 L8.8 12.2 L6.8 12.4 L6 14.6Z',SK,0.5);
 F(c,'M9.6 7.6 C11.4 8.4 12.6 9.6 13.4 11 L12.4 11.6 C11.6 10.4 10.6 9.6 9.4 9.2Z',SK,0.4);
 c.strokeStyle='#e8ff9a';c.lineWidth=0.3;for(let i=0;i<3;i++){c.beginPath();c.moveTo(13.2+i*0.1,11+i*0.2);c.lineTo(13.9,11.8+i*0.3);c.stroke();}
 F(c,'M10.4 2.6 C8.4 2.4 7.4 3.8 7.6 5.4 C7.8 7 9 7.8 10.4 7.8 C12 7.8 13 6.8 13 5.2 C13 3.6 12.2 2.7 10.4 2.6Z',rg(c,10,4.4,3.6,'#ccec7a','#86ae34','#4a6a18'),0.45);
 F(c,'M10.4 6 C11.2 6.6 12.4 6.6 13 5.8 C12.8 7 12 7.6 10.8 7.4Z','#1a0a08',0.2);c.fillStyle='#c8f07a';c.beginPath();c.ellipse(11.6,7.6,0.25,0.6,0,0,7);c.fill();
 eyes(c,K,10.2,12,4.3,0.45,'#ffe85a');
 for(const [x,y,r] of [[4,8,0.7],[6.4,10.4,0.55],[3.4,11.4,0.5],[8.6,8.6,0.45]]){E(c,x,y,r,r,rg(c,x-0.2,y-0.2,r,'#f4ffb0','#a8d04a'),0.2,'#4a6a18');}
 rim(c,'M2.4 13 C2.2 9.8 3 7.2 5 6',PAL.green,0.4);
}},
knight:{w:16,h:20,f(c,K){
 F(c,'M4 6 C2.6 9 2.2 14 1.6 19 L3.4 18 L4.6 19.6 L6 18.2 L6.6 12Z',lg(c,0,6,0,19,'#6a1424','#2a060e'),0.4);
 const M=lg(c,0,0,0,20,'#7a8296','#3a3f4e','#14161e');
 F(c,'M5.2 12.6 L4.8 19.4 L6.8 19.4 L7.2 12.6Z',M,0.45);F(c,'M8.2 12.6 L8.2 19.4 L10.2 19.4 L10 12.6Z',M,0.45);
 F(c,'M4 7 C4 5.8 5.6 5 7.6 5 C9.6 5 11.2 5.8 11.2 7 L10.8 12.8 L4.4 12.8Z',M,0.5);
 ST(c,'M7.6 6 L7.6 12.4','rgba(0,0,0,0.5)',0.3);rim(c,'M4.4 12 L4.4 7.2 C4.6 6 5.6 5.4 7.2 5.3','#c8b4ff',0.5);
 F(c,'M3 6.4 C3 4.8 5 4.4 6 5.6 L5.6 8.2 L3.4 8Z',M,0.4);F(c,'M2.6 5 L3.2 3.2 L4 5Z',M,0.3);
 F(c,'M9.6 5.8 C10.6 4.4 12.6 4.8 12.6 6.4 L12.2 8 L10 8.2Z',M,0.4);F(c,'M12.2 4.8 L12.4 3 L11.4 4.6Z',M,0.3);
 // sword
 c.save();c.shadowColor='#b48aff';c.shadowBlur=3*K;F(c,'M13.6 0.6 L14.4 1.4 L14.2 14 L13 14 L12.8 1.4Z',lg(c,12,0,15,0,'#eef0ff','#9aa2c0','#5a6080'),0.35);c.restore();
 ST(c,'M13.6 3 L13.6 12','rgba(190,150,255,0.9)',0.25);
 F(c,'M11.4 14 L16 14 L15.8 14.9 L11.6 14.9Z',lg(c,0,14,0,15,PAL.gold,PAL.gold2),0.3);F(c,'M13.2 14.9 L14 14.9 L13.9 17 L13.3 17Z','#3a2414',0.25);
 F(c,'M10.2 6.6 C11.8 8.6 12.8 11.8 13.1 15.4 L14.3 15.3 C14 11.4 12.9 8 11.4 6Z',M,0.4);E(c,13.65,15.9,1.05,1.15,M,0.35);ST(c,'M12.9 15.5 L14.4 15.5',OUT,0.25);
 // helm w/ horns
 F(c,'M4.6 2.6 C3.2 1.6 2.4 0.2 2.8 -0.2 C3.6 0.6 4.6 1.4 5.6 1.8Z',lg(c,0,0,0,3,'#e8e0cc','#8a7e66'),0.3);F(c,'M10.4 2.6 C11.8 1.6 12.6 0.2 12.2 -0.2 C11.4 0.6 10.4 1.4 9.4 1.8Z',lg(c,0,0,0,3,'#e8e0cc','#8a7e66'),0.3);
 F(c,'M7.5 0.8 C5.2 0.8 4.6 2.4 4.7 4 L5 6.2 L10 6.2 L10.3 4 C10.4 2.4 9.8 0.8 7.5 0.8Z',M,0.45);
 c.save();c.shadowColor='#ff3a3a';c.shadowBlur=4*K;c.fillStyle='#ff4a4a';c.fillRect(5.6,3.4,3.8,0.55);c.fillRect(7.2,3.4,0.6,1.8);c.restore();
}},
banshee:{w:14,h:19,f(c,K){
 c.save();c.globalAlpha=0.92;
 F(c,'M7 2 C3 2 1.6 5 1.4 9 C1.2 12 0.4 14 0.2 16 C1.6 15 2.4 15.6 3 16.4 C3 13 3.6 10 4.6 8Z',lg(c,0,2,0,16,'#b9a2ff','#6a4ac0','rgba(60,30,120,0.1)'),0.3);
 F(c,'M7 2 C11 2 12.4 5 12.6 9 C12.8 12 13.6 14 13.8 16 C12.4 15 11.6 15.6 11 16.4 C11 13 10.4 10 9.4 8Z',lg(c,0,2,0,16,'#b9a2ff','#6a4ac0','rgba(60,30,120,0.1)'),0.3);
 F(c,'M4.4 7.6 C5 7 9 7 9.6 7.6 C10.6 10 11 13 10.8 15.6 C10 15 9.4 16.2 8.6 18.6 C8 16.6 7.4 16.8 7 18.8 C6.6 16.8 6 16.6 5.4 18.6 C4.6 16.2 4 15 3.2 15.6 C3 13 3.4 10 4.4 7.6Z',lg(c,0,7,0,19,'rgba(240,232,255,0.95)','rgba(190,170,255,0.6)','rgba(140,110,230,0.02)'),0.3,'rgba(40,20,80,0.6)');
 c.restore();
 F(c,'M7 2.4 C5.2 2.4 4.4 3.8 4.5 5.2 C4.6 6.8 5.6 7.8 7 7.8 C8.4 7.8 9.4 6.8 9.5 5.2 C9.6 3.8 8.8 2.4 7 2.4Z',rg(c,7,4.6,3.4,'#ffffff','#e6defa','#b4a6dc'),0.35);
 E(c,7,6.5,0.6,0.9,'#1a0c2a',0);eyes(c,K,6,8,4.8,0.42,'#e8d8ff');
 ST(c,'M4.4 9 C2.8 9.6 1.6 10.8 1 12','rgba(230,220,255,0.8)',0.5);ST(c,'M9.6 9 C11.2 9.6 12.4 10.8 13 12','rgba(230,220,255,0.8)',0.5);
}},
skel:{w:10,h:13,f(c,K){const B=lg(c,0,0,0,13,'#fbf3dc',PAL.bone2);
 ST(c,'M4 9 L3.6 12.8',OUT,0.9);ST(c,'M4 9 L3.6 12.8',B,0.5);ST(c,'M5.6 9 L6 12.8',OUT,0.9);ST(c,'M5.6 9 L6 12.8',B,0.5);
 F(c,'M3 5 C3 4.4 6.6 4.4 6.6 5 L6.3 7.4 C5.6 8 4 8 3.3 7.4Z',B,0.35);ST(c,'M4.8 7.6 L4.8 9.2',B,0.5);
 F(c,'M4.8 0.6 C3.3 0.6 2.8 1.6 2.9 2.6 C3 3.7 3.8 4.3 4.8 4.3 C5.9 4.3 6.6 3.7 6.7 2.6 C6.8 1.6 6.3 0.6 4.8 0.6Z',B,0.35);
 c.fillStyle='#120a08';c.beginPath();c.arc(4.2,2.4,0.5,0,7);c.arc(5.6,2.4,0.5,0,7);c.fill();eyes(c,K,4.2,5.6,2.45,0.3,'#c8b4ff');
 ST(c,'M6.4 5.6 L8.6 4.6',B,0.5);F(c,'M8.2 4.8 L9.8 0.8 L10 1 L8.8 5.2Z','#a89878',0.25);
}},
// ---- Crimson Order ----
foot:{w:13,h:17,f(c,K){const M=lg(c,0,0,0,17,'#eef2fa','#9aa4b8','#4a5266');
 F(c,'M4.4 12 L4 16.8 L5.8 16.8 L6 12Z',lg(c,0,12,0,17,'#6a7286','#2a2e3a'),0.4);F(c,'M7 12 L7 16.8 L8.8 16.8 L8.6 12Z',lg(c,0,12,0,17,'#6a7286','#2a2e3a'),0.4);
 F(c,'M3.2 7.4 C3.2 6.2 4.6 5.6 6.4 5.6 C8.2 5.6 9.6 6.2 9.6 7.4 L9.4 12.4 L3.4 12.4Z',lg(c,0,5,0,12,'#8a92a6','#4a5266'),0.45);
 F(c,'M4 6.8 L8.8 6.8 L9.2 13.4 L3.6 13.4Z',lg(c,0,7,0,13,'#e8404e',PAL.crim,PAL.crim2),0.4);
 c.save();c.shadowColor=PAL.gold;c.shadowBlur=2*K;E(c,6.4,9.2,1.1,1.1,lg(c,0,8,0,10,'#fff1a8',PAL.gold),0.2,PAL.gold2);c.restore();
 F(c,'M9 7.6 C10.2 8 10.8 8.8 11 9.6 L10 10 C9.8 9.4 9.4 9 8.8 8.8Z',M,0.35);
 F(c,'M10.4 9.6 L12.8 3.4 L13.3 3.6 L11.1 9.9Z',lg(c,10,0,13,0,'#ffffff','#aab4c8'),0.25);F(c,'M9.8 9.2 L11.8 10 L11.6 10.4 L9.6 9.6Z',PAL.gold,0.2);
 F(c,'M6.4 0.8 C4.4 0.8 3.6 2.2 3.6 3.8 L3.8 6 L9 6 L9.2 3.8 C9.2 2.2 8.4 0.8 6.4 0.8Z',M,0.45);
 F(c,'M2.8 4.4 C4.6 3.8 8.2 3.8 10 4.4 L9.8 5 C8 4.6 4.8 4.6 3 5Z',M,0.3);
 c.fillStyle='#14161e';c.fillRect(4.6,3,3.6,0.6);c.fillRect(6.1,3,0.6,2);
 F(c,'M6.4 0.9 C6 -0.4 7.6 -1 8.8 -0.2 C7.8 -0.2 7.2 0.2 6.8 0.9Z',PAL.crim,0.25);
 rim(c,'M3.8 5 L3.8 3.4 C3.9 2 4.8 1.1 6.2 1',PAL.steel,0.7,0.3);
}},
priest:{w:12,h:17,f(c,K){
 c.save();c.shadowColor=PAL.gold;c.shadowBlur=5*K;c.strokeStyle=PAL.gold;c.lineWidth=0.5;c.beginPath();c.ellipse(5.6,3.2,3.4,3.4,0,0,7);c.stroke();c.restore();
 F(c,'M5.6 4.6 C3.4 4.6 2.6 7 2.4 10 C2.2 13 1.6 15 1.2 16.8 L10 16.8 C9.6 15 9 13 8.8 10 C8.6 7 7.8 4.6 5.6 4.6Z',lg(c,0,4,0,17,'#ffffff','#e6e0d2','#a8a090'),0.45);
 F(c,'M4.8 5.4 L6.4 5.4 L6.8 16.8 L4.4 16.8Z',lg(c,0,5,0,17,'#f2cf68','#c08a24'),0.25);
 F(c,'M5.6 0.8 C3.6 0.8 3 2.4 3.1 3.8 C3.2 5.4 4.2 6.4 5.6 6.4 C7 6.4 8 5.4 8.1 3.8 C8.2 2.4 7.6 0.8 5.6 0.8Z',lg(c,0,0,0,6,'#ffffff','#d8d0c0'),0.4);
 E(c,5.8,4,1.6,1.7,rg(c,5.8,3.6,2,'#ffe7c8','#e0b07a'),0.25);eyes(c,K,5.2,6.6,3.9,0.25,'#3a2a20');
 ST(c,'M9.6 2 L9.6 16.8',OUT,0.8);ST(c,'M9.6 2 L9.6 16.8',lg(c,0,0,0,17,'#fff1a8',PAL.gold2),0.45);
 c.save();c.shadowColor='#ffe08a';c.shadowBlur=6*K;E(c,9.6,2,1.3,1.3,rg(c,9.6,2,1.4,'#ffffff','#ffd36b'),0.3,PAL.gold2);c.restore();
 F(c,'M7.6 8.4 C8.6 8.8 9.2 9.4 9.6 10.2 L8.8 10.6 C8.4 10 8 9.6 7.4 9.4Z','#ece6d8',0.3);
}},
paladin:{w:15,h:17,f(c,K){const M=lg(c,0,0,0,17,'#f8f0d8','#c8b47a','#6a5a2a');
 F(c,'M5 12 L4.6 16.8 L6.6 16.8 L6.8 12Z',M,0.45);F(c,'M8 12 L8 16.8 L10 16.8 L9.8 12Z',M,0.45);
 F(c,'M3.6 7.2 C3.6 5.8 5.4 5 7.4 5 C9.4 5 11 5.8 11 7.2 L10.6 12.6 L4 12.6Z',M,0.5);
 F(c,'M7.4 0.4 C5.2 0.4 4.4 2 4.4 3.8 L4.6 6 L10.2 6 L10.4 3.8 C10.4 2 9.6 0.4 7.4 0.4Z',M,0.45);
 F(c,'M7.4 0.4 C7 -0.8 8.2 -1.4 9.6 -1 C9 -0.4 8.6 0.2 8.2 0.8Z','#ffffff',0.25);
 c.fillStyle='#1a1408';c.fillRect(5.4,2.8,4,0.6);
 // tower shield
 F(c,'M8.6 4.6 C10.6 4.2 13 4.2 14.6 4.6 L14.6 10.6 C14.6 13.6 12.6 15.4 11.6 16 C10.6 15.4 8.6 13.6 8.6 10.6Z',lg(c,0,4,0,16,'#e8404e',PAL.crim,PAL.crim2),0.5);
 ST(c,'M8.6 4.6 C10.6 4.2 13 4.2 14.6 4.6 L14.6 10.6 C14.6 13.6 12.6 15.4 11.6 16 C10.6 15.4 8.6 13.6 8.6 10.6Z',PAL.gold,0.45);
 c.save();c.shadowColor='#fff1a8';c.shadowBlur=3*K;c.fillStyle='#fff6d8';c.fillRect(11.2,6,0.8,7);c.fillRect(9.8,8.2,3.6,0.8);c.restore();
 rim(c,'M3.9 11.6 L3.9 7.4 C4 6 5 5.3 7 5.2',PAL.steel,0.7,0.3);
}},
captain:{w:15,h:19,f(c,K){const M=lg(c,0,0,0,19,'#fff6d8',PAL.gold,PAL.gold2);
 F(c,'M3.6 7 C2.2 10 1.6 15 1 18.8 L3 17.8 L4.4 19 L5.8 17.6 L6.6 12Z',lg(c,0,7,0,19,'#e8404e',PAL.crim2),0.4);
 F(c,'M5 13.2 L4.6 18.8 L6.6 18.8 L6.8 13.2Z',lg(c,0,13,0,19,'#8a92a6','#3a3f4e'),0.45);F(c,'M8.2 13.2 L8.2 18.8 L10.2 18.8 L10 13.2Z',lg(c,0,13,0,19,'#8a92a6','#3a3f4e'),0.45);
 F(c,'M3.6 7.8 C3.6 6.4 5.4 5.6 7.4 5.6 C9.4 5.6 11 6.4 11 7.8 L10.8 13.4 L4 13.4Z',M,0.5);
 F(c,'M4.6 8.4 L10 8.4 L10.4 14.6 L4.2 14.6Z',lg(c,0,8,0,15,'#e8404e',PAL.crim,PAL.crim2),0.4);
 c.save();c.shadowColor=PAL.gold;c.shadowBlur=3*K;E(c,7.3,10.8,1.3,1.3,lg(c,0,9,0,12,'#fff1a8',PAL.gold),0.2,PAL.gold2);c.restore();
 F(c,'M11 8.6 L14.6 1 L15.2 1.3 L11.8 9Z',lg(c,11,0,15,0,'#ffffff','#aab4c8'),0.25);F(c,'M10.2 8.4 L12.6 9.4 L12.4 9.8 L10 8.8Z',PAL.gold,0.2);
 F(c,'M7.4 0.8 C5.2 0.8 4.4 2.4 4.4 4.2 L4.6 6.6 L10.2 6.6 L10.4 4.2 C10.4 2.4 9.6 0.8 7.4 0.8Z',M,0.45);
 c.fillStyle='#14161e';c.fillRect(5.4,3.4,4,0.6);c.save();c.shadowColor='#ff3a3a';c.shadowBlur=2*K;c.fillStyle='#ff6a5a';c.fillRect(5.8,3.5,1,0.4);c.fillRect(8,3.5,1,0.4);c.restore();
 F(c,'M7.4 0.9 C6.4 -1.4 9.4 -2.2 11.6 -1 C10 -1 9 -0.2 8.4 1Z','#ffffff',0.3);
}},
// ---- Bosses ----
colossus:{w:26,h:30,f(c,K){const M=lg(c,0,0,0,30,'#fff8e0','#d8c48a','#7a6428','#2a2010');
 c.save();c.shadowColor='#ffe08a';c.shadowBlur=8*K;c.strokeStyle='#ffe7a0';c.lineWidth=0.7;c.beginPath();c.ellipse(13,4.4,5.6,1.6,0,0,7);c.stroke();c.restore();
 F(c,'M8 19 L7 29.6 L11 29.6 L11.6 19Z',M,0.6);F(c,'M14.4 19 L15 29.6 L19 29.6 L18 19Z',M,0.6);
 F(c,'M4 11 C4 7.6 8 6 13 6 C18 6 22 7.6 22 11 L20.6 20.4 L5.4 20.4Z',M,0.7);
 F(c,'M8 10 L18 10 L18.6 22 L7.4 22Z',lg(c,0,10,0,22,'#e8404e',PAL.crim,PAL.crim2),0.5);
 c.save();c.shadowColor='#fff1a8';c.shadowBlur=6*K;c.fillStyle='#fff6d8';c.fillRect(12.4,11.6,1.2,8);c.fillRect(10,14,6,1.2);c.restore();
 F(c,'M1 10.6 C1 7.4 4.4 6.6 6.4 8.4 L6 13.4 L1.6 13Z',M,0.6);F(c,'M25 10.6 C25 7.4 21.6 6.6 19.6 8.4 L20 13.4 L24.4 13Z',M,0.6);
 F(c,'M2 13 L4.6 13.4 L4.4 19 L2.6 19.2Z',M,0.5);F(c,'M24 13 L21.4 13.4 L21.8 19 L23.6 19.2Z',M,0.5);
 // hammer
 ST(c,'M23 19 L23 4',OUT,1.3);ST(c,'M23 19 L23 4',lg(c,0,0,0,19,'#7a5634','#3a2414'),0.8);
 F(c,'M19.6 1.4 L26.4 1.4 L26.4 6.4 L19.6 6.4Z',M,0.6);c.save();c.shadowColor='#ffe08a';c.shadowBlur=4*K;c.fillStyle='#fff1a8';c.fillRect(22.4,2.6,1.2,2.6);c.restore();
 F(c,'M13 2.6 C10.4 2.6 9.6 4.2 9.6 6 L10 8.8 L16 8.8 L16.4 6 C16.4 4.2 15.6 2.6 13 2.6Z',M,0.6);
 c.save();c.shadowColor='#ffd36b';c.shadowBlur=5*K;c.fillStyle='#fff1a8';c.fillRect(10.6,5.2,4.8,0.8);c.restore();
 rim(c,'M4.6 19 L4.4 11 C4.6 8 8 6.6 12 6.4','#ffffff',0.6,0.4);
}},
seraph:{w:32,h:28,f(c,K){
 const WG=lg(c,0,0,0,24,'#ffffff','#f0e6c8','rgba(220,200,150,0.6)');
 for(const s of [-1,1]){c.save();c.translate(16,10);c.scale(s,1);
  for(let i=0;i<5;i++){F(c,`M2 ${-2+i*1.4} C6 ${-9+i*2.2} 11 ${-11+i*3} 15.6 ${-9+i*3.4} C12 ${-6+i*3} 8 ${-2+i*2} 3 ${1+i*1.2}Z`,WG,0.35,'rgba(90,70,30,0.7)');}
  c.restore();}
 c.save();c.shadowColor='#ffe08a';c.shadowBlur=8*K;c.strokeStyle='#fff1a8';c.lineWidth=0.7;c.beginPath();c.ellipse(16,2.4,4,1.2,0,0,7);c.stroke();c.restore();
 F(c,'M16 7 C12.4 7 11 10 10.6 14 C10.2 18.6 9 23 7.6 27.6 L24.4 27.6 C23 23 21.8 18.6 21.4 14 C21 10 19.6 7 16 7Z',lg(c,0,7,0,28,'#ffffff','#f2ead6','#c8b88a'),0.6);
 F(c,'M14.8 8 L17.2 8 L18 27.6 L14 27.6Z',lg(c,0,8,0,28,PAL.gold,PAL.gold2),0.3);
 F(c,'M16 2.6 C13.8 2.6 13 4.2 13.1 5.8 C13.2 7.6 14.4 8.6 16 8.6 C17.6 8.6 18.8 7.6 18.9 5.8 C19 4.2 18.2 2.6 16 2.6Z',lg(c,0,2,0,9,PAL.gold,PAL.gold2),0.45);
 c.save();c.shadowColor='#fff';c.shadowBlur=4*K;c.fillStyle='#ffffff';c.fillRect(14,5.4,4,0.6);c.restore();
 // spear
 ST(c,'M25 26 L27 2',OUT,1);ST(c,'M25 26 L27 2',PAL.gold,0.6);c.save();c.shadowColor='#fff';c.shadowBlur=6*K;F(c,'M27.2 -0.4 L28.2 3 L26.6 3Z','#ffffff',0.3);c.restore();
}},
// ---- Pets ----
hound:{w:11,h:8,f(c,K){const B=lg(c,0,0,0,8,'#fbf3dc',PAL.bone2);
 for(const x of [2.6,4,7,8.4])ST(c,`M${x} 5 L${x-0.2} 7.8`,B,0.55);
 F(c,'M1.6 3.6 C1.6 2.6 7.4 2.6 8.2 3.4 L8 5.4 C6 6 3.4 6 1.8 5.2Z',B,0.35);c.strokeStyle='#5a4c38';c.lineWidth=0.2;for(let i=0;i<3;i++){c.beginPath();c.moveTo(3+i*1.4,3);c.lineTo(3+i*1.4,5.4);c.stroke();}
 ST(c,'M1.8 3.6 C0.8 3 0.4 2 0.6 1.2',B,0.45);
 F(c,'M7.6 1.4 C8.6 0.8 10.4 1.2 10.8 2.4 L10.6 3.4 L8.6 3.8 C7.8 3.4 7.4 2.4 7.6 1.4Z',B,0.35);F(c,'M8 1.2 L8.4 -0.2 L9 1Z',B,0.25);
 glowDot(c,K,9.3,2,0.3,PAL.green,2);
}},
crow:{w:9,h:8,f(c,K){
 F(c,'M1.2 4.4 C1.6 2.4 3.6 1.6 5.4 2 C7.4 2.4 8 4 7.4 5.4 C6.4 6.8 3.6 7 1.2 4.4Z',lg(c,0,1,0,7,'#3a3448','#120e1a'),0.35);
 F(c,'M2.4 3.4 C3.4 1.6 5 0.4 6 0.8 C5.4 2 4.4 3.4 3 4.2Z',lg(c,0,0,0,4,'#4a4060','#1a1424'),0.3);
 F(c,'M7.2 3.2 L8.8 3.6 L7.2 4.2Z',PAL.gold,0.2);glowDot(c,K,6.4,3.1,0.35,PAL.green,2);
 ST(c,'M1.4 4.6 L0.2 5.6',OUT,0.4);
}},
cat:{w:10,h:8,f(c,K){const G2=lg(c,0,0,0,8,'#a8c87a','#4a6a2a');
 F(c,'M1.6 4.6 C1.6 3.4 6 3.2 7 3.8 L7 6.2 C5 6.8 3 6.8 1.8 6Z',G2,0.35);for(const x of [2.4,3.6,5.6,6.6])ST(c,`M${x} 6 L${x} 7.8`,G2,0.6);
 ST(c,'M1.6 4.6 C0.4 4 0.2 2.6 0.8 1.6','#5a7a38',0.5);
 F(c,'M6 1.6 C6.6 1.2 8.8 1.2 9.4 2 L9.4 4 C8.6 4.8 6.8 4.8 6 4Z',G2,0.35);F(c,'M6.2 1.8 L6.4 0.2 L7.2 1.4Z',G2,0.25);F(c,'M9.2 1.8 L9.2 0.2 L8.4 1.4Z',G2,0.25);
 eyes(c,K,7.2,8.6,2.7,0.32,'#e8ff6a');
}},
bat:{w:10,h:7,f(c,K){
 F(c,'M5 2.4 C3 0.6 1 0.8 0.2 2 C1 2.2 1.4 2.8 1.4 3.6 C2.2 3.2 2.8 3.4 3.2 4.2 C3.8 3.8 4.4 4 5 4.6Z',lg(c,0,0,0,5,'#4a3a5e','#1a1024'),0.3);
 F(c,'M5 2.4 C7 0.6 9 0.8 9.8 2 C9 2.2 8.6 2.8 8.6 3.6 C7.8 3.2 7.2 3.4 6.8 4.2 C6.2 3.8 5.6 4 5 4.6Z',lg(c,0,0,0,5,'#4a3a5e','#1a1024'),0.3);
 E(c,5,3.4,1.5,1.6,rg(c,5,3,1.8,'#fbf3dc',PAL.bone2),0.3);c.fillStyle='#120a08';c.beginPath();c.arc(4.4,3.2,0.35,0,7);c.arc(5.6,3.2,0.35,0,7);c.fill();glowDot(c,K,4.4,3.2,0.2,'#ff5a7a',1.5);glowDot(c,K,5.6,3.2,0.2,'#ff5a7a',1.5);
}},
owl:{w:8,h:9,f(c,K){c.save();c.globalAlpha=0.9;
 F(c,'M4 0.8 C1.6 0.8 0.8 2.8 1 4.6 C1.2 7 2.4 8.6 4 8.6 C5.6 8.6 6.8 7 7 4.6 C7.2 2.8 6.4 0.8 4 0.8Z',lg(c,0,0,0,9,'#d8f8ff','#7ac8e6','rgba(60,140,190,0.3)'),0.3,'rgba(20,60,90,0.8)');c.restore();
 F(c,'M1.2 1.6 L1.6 0 L2.6 1Z','#9ee8ff',0.2);F(c,'M6.8 1.6 L6.4 0 L5.4 1Z','#9ee8ff',0.2);
 E(c,2.8,3.4,1.1,1.1,'#0a1a24',0);E(c,5.2,3.4,1.1,1.1,'#0a1a24',0);eyes(c,K,2.8,5.2,3.4,0.55,'#bff6ff');F(c,'M4 4 L4.5 4.8 L3.5 4.8Z',PAL.gold,0.15);
}},
rat:{w:11,h:6,f(c,K){
 ST(c,'M1.6 4 C0.6 3.6 0.2 2.6 0.4 1.6','#c88a8a',0.35);
 F(c,'M1.4 3.6 C1.6 2 5 1.4 7.6 2.2 L9.8 3.4 C9.6 4.4 8.6 5 7.4 5 L2.4 5 C1.8 5 1.4 4.4 1.4 3.6Z',lg(c,0,1,0,5,'#9cb860','#4a5e22'),0.35);
 E(c,7.4,1.8,0.7,0.6,'#d89a9a',0.2);glowDot(c,K,8.4,3,0.3,'#ffe85a',2);
 for(const [x,y] of [[3.4,2.6],[5,2.4],[4.2,3.8]])E(c,x,y,0.4,0.4,'#d8f07a',0.15,'#4a5e22');
 ST(c,'M3 5 L3 5.8',OUT,0.4);ST(c,'M7 5 L7 5.8',OUT,0.4);
}},
};
// ---- Baking ----
const SPR={};
function artH(name,sc=1){const A=ART[name];return A.h*(A.ws||1)*sc;}
function getSpr(name,sc=1,skin=0){
 const key=name+'|'+sc+'|'+(name==='lich'?skin:0);if(SPR[key])return SPR[key];
 const A=ART[name];
 if(A.ws){const K=PD*A.ws*sc;const P=pixelize(A,K);const fl=document.createElement('canvas');fl.width=P.c.width;fl.height=P.c.height;const y=fl.getContext('2d');y.drawImage(P.c,0,0);y.globalCompositeOperation='source-atop';y.fillStyle='rgba(255,250,235,0.92)';y.fillRect(0,0,fl.width,fl.height);
  return SPR[key]={c:P.c,f:fl,px:true,ax:(A.w/2+P.pad)*K/PD,ay:(A.h+P.pad+P.top)*K/PD,dw:P.c.width/PD,dh:P.c.height/PD};}const K=Math.max(1,SC*sc);const pad=3;
 const cw=Math.ceil((A.w+pad*2)*K),chh=Math.ceil((A.h+pad*2)*K);
 const c=document.createElement('canvas');c.width=cw;c.height=chh;const x=c.getContext('2d');x.scale(K,K);x.translate(pad,pad);if(typeof _ac!=='undefined')_ac=x;A.f(x,K,{skin:SKINS[skin]});
 const fl=document.createElement('canvas');fl.width=cw;fl.height=chh;const y=fl.getContext('2d');y.drawImage(c,0,0);y.globalCompositeOperation='source-atop';y.fillStyle='rgba(255,250,235,0.9)';y.fillRect(0,0,cw,chh);
 return SPR[key]={c,f:fl,w:A.w,h:A.h,pad,K};
}
function clearSprCache(){for(const k in SPR)delete SPR[k];}
// sprite thumbnails for UI (data URLs)
function sprURL(name,px=72,skin=0){const A=ART[name];
 if(A.ws){const P2=pixelize(A,px*0.98/Math.max(A.w+4,A.h+8));const c2=document.createElement('canvas');c2.width=c2.height=px;const x2=c2.getContext('2d');x2.imageSmoothingEnabled=false;const z=Math.max(1,Math.floor(px/Math.max(P2.c.width,P2.c.height)));const ww=P2.c.width*z,hh=P2.c.height*z;x2.drawImage(P2.c,(px-ww)/2,(px-hh)/2,ww,hh);return c2.toDataURL();}const c=document.createElement('canvas');c.width=px;c.height=px;const x=c.getContext('2d');const K=px/(Math.max(A.w,A.h)+2);
 x.translate((px-A.w*K)/2,(px-A.h*K)/2);x.scale(K,K);if(typeof _ac!=='undefined')_ac=x;A.f(x,K,{skin:SKINS[skin]});return c.toDataURL();}
// soft glow dot cache
const DOTS={};
function dot(col){if(DOTS[col])return DOTS[col];const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');const g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#ffffff');g.addColorStop(0.18,col);g.addColorStop(0.5,col.length===7?col+'55':col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return DOTS[col]=c;}

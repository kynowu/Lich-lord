// ===== Game data & balance =====
const GRADES=[
 {n:'Rotting',c:'#8a8f7a',c2:'#4d5244'},
 {n:'Restless',c:'#6fbf73',c2:'#2f6b33'},
 {n:'Cursed',c:'#58a6ff',c2:'#1f4e8a'},
 {n:'Haunted',c:'#9d7bff',c2:'#4b2fa0'},
 {n:'Damned',c:'#ff5c7a',c2:'#8a1f36'},
 {n:'Dread',c:'#ff9a3c',c2:'#8a4410'},
 {n:'Abyssal',c:'#33e0c8',c2:'#0e6b5f'},
 {n:'Eldritch',c:'#e86bff',c2:'#6d1f85'},
 {n:'Lich-Bound',c:'#ffe066',c2:'#8a6d10'},
 {n:'Undying',c:'#ffffff',c2:'#5a5a7a'},
];
const MAXG=GRADES.length-1;
// Undead (the "weapons"): dmg factor, attack interval (s), range (world px), behaviour
const UNDEAD=[
 {n:'Zombie',spr:'zombie',dmg:1.0,iv:0.8,rng:14,kind:'melee',d:'Shambles up and bites.'},
 {n:'Skeleton Archer',spr:'archer',dmg:0.85,iv:1.0,rng:150,kind:'arrow',d:'Looses bone arrows from range.'},
 {n:'Bone Cannon',spr:'cannon',dmg:2.4,iv:2.2,rng:160,kind:'cannon',d:'Lobs skulls that burst on impact.'},
 {n:'Wraith',spr:'wraith',dmg:1.3,iv:1.5,rng:160,kind:'pierce',d:'Phases through every foe in a line.'},
 {n:'Plague Ghoul',spr:'ghoul',dmg:0.7,iv:1.7,rng:120,kind:'plague',d:'Spits a festering cloud that lingers.'},
 {n:'Death Knight',spr:'knight',dmg:2.0,iv:1.4,rng:16,kind:'cleave',d:'Cleaves everything in front of it.'},
 {n:'Banshee',spr:'banshee',dmg:1.0,iv:2.0,rng:110,kind:'scream',d:'A wail that hits all nearby foes.'},
];
const SPELLS=[
 {n:'Soul Bolt',ic:'bolt',cd:6,f:6,d:'A shrieking bolt of soulfire at the toughest foe.'},
 {n:'Bone Spikes',ic:'spikes',cd:10,f:3.5,d:'Spikes erupt beneath every foe on the ground.'},
 {n:'Corpse Explosion',ic:'corpse',cd:12,f:5,d:'Fallen foes detonate, blasting all nearby.'},
 {n:'Raise Dead',ic:'raise',cd:18,f:0.35,d:'Three skeletons claw out of the earth for 12s.'},
 {n:'Soul Drain',ic:'drain',cd:14,f:14,d:'A beam that drains one foe over 3s.'},
 {n:'Grave Hands',ic:'hands',cd:16,f:2,d:'Hands grab every foe: rooted, +50% damage taken.'},
 {n:'Wraith Swarm',ic:'swarm',cd:15,f:1.4,d:'Eight homing wraiths hunt the living.'},
 {n:'Death Nova',ic:'nova',cd:30,f:9,d:'A ring of death across the whole field.'},
];
const PETS=[
 {n:'Bone Hound',spr:'hound',m:1,s:1},
 {n:'Grave Crow',spr:'crow',m:1.3,s:0.6},
 {n:'Zombie Cat',spr:'cat',m:0.8,s:1.3},
 {n:'Skull Bat',spr:'bat',m:1.1,s:0.9},
 {n:'Spirit Owl',spr:'owl',m:0.6,s:1.6},
 {n:'Plague Rat',spr:'rat',m:1.6,s:0.4},
];
const ENEMIES={
 foot:{n:'Crimson Footman',hp:1,w:1},
 priest:{n:'Sun Priest',hp:0.8,w:0.8},
 paladin:{n:'Paladin',hp:1.8,w:0.6},
 captain:{n:'Crusade Captain',hp:9,w:0},
};
const BOSSES=[
 {n:'Holy Colossus',spr:'colossus',tint:null},
 {n:'Radiant Seraph',spr:'seraph',tint:null},
 {n:'Grand Inquisitor',spr:'colossus',tint:'#ffcf4a'},
 {n:'Archangel of Dawn',spr:'seraph',tint:'#ff7b5a'},
];
const BIOMES=[
 {n:'Forsaken Graveyard',sky:['#0b0716','#2a1440','#4a2050'],moon:'#d9f7c8',far:'#1a0f2a',mid:'#24163a',gr:['#2b2236','#1a1424','#3c3050'],fog:'rgba(150,255,170,0.06)',acc:'#8dff6e',deco:'tomb'},
 {n:'Withered Woods',sky:['#06100c','#122a22','#2a4a38'],moon:'#e8ffd8',far:'#0c1a14',mid:'#132a1e',gr:['#1e2a1c','#121a10','#2e3e2a'],fog:'rgba(170,255,140,0.07)',acc:'#b8ff6a',deco:'tree'},
 {n:'Crimson Cathedral',sky:['#14050a','#3a0c1a','#6a1a24'],moon:'#ffd8c8',far:'#22080e',mid:'#300c16',gr:['#2e1418','#1c0a0e','#44202a'],fog:'rgba(255,90,90,0.06)',acc:'#ff5a6a',deco:'pillar'},
 {n:'Frostbone Crypt',sky:['#050a16','#10243e','#28486a'],moon:'#e0f4ff',far:'#0a1424',mid:'#122038',gr:['#1e2a3a','#121a26','#30445c'],fog:'rgba(160,220,255,0.08)',acc:'#9ee8ff',deco:'crystal'},
 {n:'Ashen Wastes',sky:['#120804','#2e1408','#5a2a10'],moon:'#ffe0a0',far:'#1c0c06',mid:'#2a1408',gr:['#2a1e18','#1a120e','#40302a'],fog:'rgba(255,160,80,0.07)',acc:'#ff9a3c',deco:'spire'},
];
const SKINS=[
 {n:'Grave Robes',p:'#3d1f61',P:'#6a35a0',d:'#22113a',g:'#8dff6e',cost:0},
 {n:'Frost Lich',p:'#1f3d61',P:'#3a7ab0',d:'#112238',g:'#9ee8ff',cost:800},
 {n:'Blood Lich',p:'#611f2a',P:'#a0354a',d:'#3a1118',g:'#ff5a5a',cost:1200},
 {n:'Gilded Lich',p:'#5a4a1a',P:'#a08a35',d:'#33280e',g:'#ffe066',cost:2000},
 {n:'Void Lich',p:'#141420',P:'#34345a',d:'#08080e',g:'#e86bff',cost:3500},
];
// ---------- Balance ----------
const B={
 hpBase:6, hpGrow:1.19, hpCurve:0.0003, // curve makes deep stages climb ever faster: rebirth is the way through        // per stage-part
 coinBase:2.2, coinGrow:1.185,
 gradeMult:3.2,
 starMult:1.45,
 pow:l=>(1+0.25*l)*Math.pow(1.055,l),
 spd:l=>1+0.035*l,
 mon:l=>(1+0.2*l)*Math.pow(1.04,l),
 powCost:l=>10*Math.pow(1.16,l),
 spdCost:l=>14*Math.pow(1.2,l),
 monCost:l=>12*Math.pow(1.19,l),
 rbMin:10,
 souls:m=>m<10?0:Math.floor(4*Math.pow(1.6,(m-10))+m),
 shards:m=>m<20?0:Math.floor(Math.pow((m-15)/5,1.4)),
 rbUp:[ // rebirth upgrades
  {k:'rp',n:'Soul Power',d:'All damage',cur:'souls',cost:l=>Math.ceil(3*Math.pow(1.4,l)),eff:l=>Math.pow(1.35,l)},
  {k:'rs',n:'Soul Haste',d:'Attack speed',cur:'souls',cost:l=>Math.ceil(5*Math.pow(1.6,l)),eff:l=>1+0.08*l},
  {k:'rm',n:'Soul Greed',d:'Coins earned',cur:'souls',cost:l=>Math.ceil(3*Math.pow(1.45,l)),eff:l=>Math.pow(1.35,l)},
  {k:'rx',n:'Phylactery Might',d:'Extra damage',cur:'shards',cost:l=>Math.ceil(2*Math.pow(1.7,l)),eff:l=>Math.pow(1.6,l)},
  {k:'rv',n:'Phylactery Hunger',d:'Offline cap +1h',cur:'shards',cost:l=>Math.ceil(5*Math.pow(2,l)),eff:l=>l,max:8},
 ],
 slotUnlock:[1,3,8,15,25], // stage needed for undead slot i
 spellUnlock:[1,5,12],
 petUnlock:[2,6,14],
 enhCost:s=>Math.ceil(30*Math.pow(1.35,s)),
 enhRate:s=>Math.max(0.15,1-s*0.09),
};
const LOGIN=[70,200,400,600,800,1000,1500];
// ---------- Number format ----------
const SUF=['','K','M','B','T','Qu','Qi','Sx','Sp','Oc','No','Dc'];
function fmt(n){
 if(!isFinite(n))return '∞';
 if(n<0)return '-'+fmt(-n);
 if(n<1000)return n<10&&n%1?n.toFixed(1):Math.floor(n).toString();
 let e=Math.floor(Math.log10(n)/3);
 let s;
 if(e<SUF.length)s=SUF[e];
 else{const k=e-SUF.length;s=String.fromCharCode(97+Math.floor(k/26)%26)+String.fromCharCode(97+k%26);}
 const v=n/Math.pow(1000,e);
 return (v>=100?v.toFixed(0):v>=10?v.toFixed(1):v.toFixed(2))+s;
}
function fmtT(s){s=Math.max(0,Math.floor(s));const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),x=s%60;
 return d?`${d}d ${h}h ${m}m`:h?`${h}h ${m}m`:m?`${m}m ${x}s`:`${x}s`;}

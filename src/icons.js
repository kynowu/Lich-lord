// ===== Pixel icons (rendered to data URLs) =====
const ICON_SRC={
coin:["..kkkk..",".kyyyyk.","kyFyyYyk","kyygGyYk","kyyGgyYk","kyYyyYYk",".kYYYYk.","..kkkk.."],
gem:["..kkkk..",".kvvVVk.","kvvvVVVk","kkkkkkkk","kvVVuuVk",".kVVuuk.","..kVuk..","...kk..."],
seal:["..kkkk..",".krrrrk.","krReeRrk","kreyyeRk","kreyyeRk","krReeRrk",".krrrRk.","..kRRk.."],
soul:["...k....","..kAk...",".kAak.k.",".kaAkkAk","kaAaAaAk","kAalaAak",".kalAak.","..kkkk.."],
shard:["...kk...","..kvVk..","..kvVk..",".kvvVuk.",".kvVVuk.",".kvVuuk.","..kVuk..","...kk..."],
gear:["...kk...",".k.kk.k.","kkkMMkkk",".kMkkMk.",".kMkkMk.","kkkMMkkk",".k.kk.k.","...kk..."],
shop:[".kkkkkk.","krlrlrlk","kkkkkkkk","kWwwwwWk","kwkkkkwk","kwkyykwk","kwkyykwk","kkkkkkkk"],
rebirth:["..kkkk..",".kaAAak.","kaAggAak","kAgooga k".replace(' ',''),"kAgooGAk","kaAggAak",".kaAAak.","..kkkk.."],
book:["kkkkkkk.","kpPPPpkk","kpPggpkk","kpgPPgkk","kpPggpkk","kpPPPpkk","kpppppkk","kkkkkkk."],
scroll:[".kkkkkk.","kllllllk",".kLLLLk.",".klkklk.",".kLLLLk.",".klkkLk.","kllllllk",".kkkkkk."],
cal:["k.k..k.k","kkkkkkkk","krrrrrrk","kllllllk","klkllkLk","kllllllk","kLlkLlLk","kkkkkkkk"],
boss:["y.y..y.y","yyyyyyyy",".kkkkkk.","kssssssk","kskssksk","kssssssk",".ksksks.","..kkkk.."],
wave:[".kkkkkk.","kmmmmmmk","kmryyrmk","kmyyyymk","kmryyrmk",".kmyymk.","..kmmk..","...kk..."],
flag:["kk......","kgkkkk..","kgGGgGk.","kgGgGgk.","kgkkkkk.","kk......","kk......","kk......"],
bosslv:["r.r..r.r","rrrrrrrr",".kkkkkk.","kssssssk","kskeeksk","kssssssk",".ksksks.","..kkkk.."],
lock:["..kkkk..",".kMkkMk.",".kMkkMk.","kkkkkkkk","kyyyyyYk","kyykkyYk","kyYkkYYk","kkkkkkkk"],
star:["...kk...","...ky...","kkkyykkk","kyyyyyYk",".kyyyYk.",".kyYyYk.","kyYkkYYk","kk....kk"],
ritual:["..kkkk..",".kRRRRk.","kRrrrrRk","krgkkgrk","krGkkGrk","kRrrrrRk",".kRRRRk.","..kkkk.."],
auto:["..kkkk..",".kggggk.","kgkkkkgk","kgk..kgk","kgk..kkk","kgkk.kgk",".kggggk.","..kkkk.."],
x:["kk....kk","kek..kek",".kek.ek.","..keek..","..keek..",".kek.ek.","kek..kek","kk....kk"],
// spells
bolt:["....kkk.","...kggk.","..kgok..",".kgook..","kgoggk..",".kkgok..","..kgk...","..kk...."],
spikes:["........","..k...k.",".ksk.ksk",".ksk.ksk","kssk.ssk","kssskssk","ksSSsSSk","kkkkkkkk"],
corpse:["..kkkk..",".kqqqqk.","kqgkkgqk","kqqqqqqk",".kqkkqk.","q.kkkk.q",".q....q.","q..qq..q"],
raise:["..kkk...",".ksssk..",".kgsgk..","..kSk...",".kSsSk..","kxxxxxxk","kxZxxZxk","kkkkkkkk"],
drain:["k......k",".kg..gk.","..kggk..","...gg...","..kggk..",".kg..gk.","kgg..ggk",".kk..kk."],
hands:["k.k..k.k","kpkk kpk".replace(' ','k'),"kpPkkPpk","kpPkkPpk",".kpkkpk.",".kpkkpk.","kxxxxxxk","kkkkkkkk"],
swarm:["..kk....",".kvvk.kk","kvukvkvv",".kvvkvuv","..kk.kvv","kk....kk","vvk.....","kk......"],
nova:["k..k..k.",".kgggk..","kgoooogk",".gokkog.","kgokkogk",".kgoogk.","..kggk..","k..k..k."],
};
const ICON={};
function bakeIcons(){
 for(const n in ICON_SRC){const rows=ICON_SRC[n];const h=rows.length,wd=8;const c=document.createElement('canvas');c.width=wd;c.height=h;const x=c.getContext('2d');
  for(let j=0;j<h;j++)for(let i=0;i<wd;i++){const ch=rows[j][i];if(!ch||ch==='.'||ch===' ')continue;x.fillStyle=PAL[ch]||'#f0f';x.fillRect(i,j,1,1);}
  ICON[n]=c.toDataURL();}
 for(const n in SPR){ICON['s_'+n]=SPR[n].c.toDataURL();}
}
const SPELL_IC=['bolt','spikes','corpse','raise','drain','hands','swarm','nova'];
function ic(n,cls=''){return `<img class="px ic ${cls}" src="${ICON[n]}">`;}

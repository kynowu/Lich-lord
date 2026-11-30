// ===== Save state =====
const SAVE_KEY='lichlord_v1';
function newState(){
 return {v:1,coins:0,gems:300,seals:0,souls:0,shards:0,
  stage:1,part:1,maxStage:1,best:1,lv:{p:0,s:0,m:0},
  rb:{rp:0,rs:0,rm:0,rx:0,rv:0},rebirths:0,
  inv:{u:Array(24).fill(null),s:Array(24).fill(null),p:Array(24).fill(null)},
  eq:{u:[{t:0,g:0},null,null,null,null],s:[{t:0,g:0},null,null],p:[null,null,null]},
  vault:{u:Array(16).fill(null),s:Array(16).fill(null),p:Array(16).fill(null)},vaultOpen:{u:6,s:6,p:6},
  stars:{u:[0,0,0,0,0],s:[0,0,0]},
  pk:{auto:false,merge:false,cast:false,time:false,pact:false,quick:false},
  am:{u:false,s:false,p:false},au:false,ac:false,
  ritualEnd:0,skin:0,skins:[0],
  login:{day:0,last:''},
  miss:{date:'',p:{},c:{}},
  wb:{week:'',tries:3,best:0,claimed:0},
  wave:{best:0,ms:0},lvl:1,bl:1,
  col:{u:{},s:{},p:{}},
  set:{vib:true,eco:false},
  last:Date.now(),shopFree:'',pactClaim:false,
  stats:{kills:0},ach:{},road:{},tix:{u:0,s:0,p:0},tut:0};
}
let S;
function loadState(){
 try{const j=localStorage.getItem(SAVE_KEY);if(j){S=Object.assign(newState(),JSON.parse(j));return true;}}catch(e){}
 S=newState();return false;
}
function saveState(){S.last=Date.now();try{localStorage.setItem(SAVE_KEY,JSON.stringify(S));}catch(e){}}
function exportCode(){saveState();return btoa(unescape(encodeURIComponent(JSON.stringify(S))));}
function importCode(c){const o=JSON.parse(decodeURIComponent(escape(atob(c.trim()))));if(!o||o.v!==1)throw 0;S=Object.assign(newState(),o);saveState();}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
function weekInfo(){ // Monday-based week number since epoch
 const d=new Date();const day=(d.getDay()+6)%7;const mon=new Date(d.getFullYear(),d.getMonth(),d.getDate()-day);
 const n=Math.round(mon.getTime()/604800000);const next=new Date(mon.getTime()+7*86400000);
 return {id:mon.toDateString(),n,left:(next-d)/1000};
}
// ---------- Derived multipliers ----------
const ritualOn=()=>Date.now()<S.ritualEnd;
function petBonus(){let m=0,s=0;for(const p of S.eq.p){if(!p)continue;const P=PETS[p.t];m+=P.m*0.3*Math.pow(2.6,p.g);s+=P.s*0.05*(1+p.g*0.8);}return {m,s};}
function globalPow(useUpg){return (useUpg?B.pow(S.lv.p):1)*B.rbUp[0].eff(S.rb.rp)*B.rbUp[3].eff(S.rb.rx)*(S.pk.pact?4:1)*(ritualOn()?4:1);}
function globalSpd(useUpg){return (useUpg?B.spd(S.lv.s):1)*B.rbUp[1].eff(S.rb.rs)*(1+petBonus().s)*(ritualOn()?1.5:1);}
function coinMult(){return B.mon(S.lv.m)*B.rbUp[2].eff(S.rb.rm)*(1+petBonus().m)*(S.pk.pact?4:1)*(ritualOn()?4:1);}
function unitDmg(i,useUpg,bonusT){const u=S.eq.u[i];if(!u)return 0;let d=5*UNDEAD[u.t].dmg*Math.pow(B.gradeMult,u.g)*Math.pow(B.starMult,S.stars.u[i])*globalPow(useUpg);if(bonusT===u.t)d*=10;return d;}
function squadDps(useUpg){let t=0;for(let i=0;i<5;i++){const u=S.eq.u[i];if(u)t+=unitDmg(i,useUpg)/UNDEAD[u.t].iv;}return t*globalSpd(useUpg);}
function spellDmg(i,useUpg,bonusS){const sp=S.eq.s[i];if(!sp)return 0;let d=Math.max(squadDps(useUpg),5)*SPELLS[sp.t].f*Math.pow(B.gradeMult,sp.g)*Math.pow(B.starMult,S.stars.s[i]);if(bonusS===sp.t)d*=10;return d;}
function stageIdx(st,pt){return (st-1)*5+(pt-1);}
function enemyHp(idx){return B.hpBase*Math.pow(B.hpGrow,idx)*Math.exp(B.hpCurve*idx*idx);}
function killCoins(idx){return B.coinBase*Math.pow(B.coinGrow,idx);}
function slotOpen(kind,i){const req=kind==='u'?B.slotUnlock:kind==='s'?B.spellUnlock:B.petUnlock;return S.best>=req[i];}
function record(kind,it){const c=S.col[kind];c[it.t]=Math.max(c[it.t]??-1,it.g);}
function mprog(k,n=1){if(S.miss.date!==today()){S.miss={date:today(),p:{},c:{}};}S.miss.p[k]=(S.miss.p[k]||0)+n;if(k!=='kill')S.stats[k]=(S.stats[k]||0)+n;}

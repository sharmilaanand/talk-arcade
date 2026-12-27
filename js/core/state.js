/* Speech Mantra: saved progress, settings, streaks and cloud save
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* ---------- state ---------- */
const DEF={retries:99,reps:2,name:'',stars:0,days:{},sessions:{},log:[],stickers:[],unlockAll:false,calm:false,big:false,voiceOn:true,rate:0.95,len:5,words:3,lastDay:'',streak:0};
/* ---------- accounts: guest (this device) or signed-in parent with child profiles ---------- */
const ACCT={mode:localStorage.getItem('sm_mode')||'',user:null,cid:'',kids:[]};
let LSKEY='talkarcade';
let ST=Object.assign({},DEF);
try{Object.assign(ST,JSON.parse(localStorage.getItem(LSKEY)||'{}'))}catch(e){}
let saveT=null,cloudDirty=false;
/* the kids' face photos and the log of what he said stay on this device only: the cloud copy leaves them out */
function cloudST(o){const c=Object.assign({},o);delete c.log;if(o.faces&&typeof o.faces==='object'){c.faces={};for(const k in o.faces){const f=Object.assign({},o.faces[k]);delete f.photo;c.faces[k]=f}}return JSON.stringify(c)}
/* after loading a profile, put back this device's photos and answer log, which the cloud copy doesn't have */
function keepLocalOnly(dst,loc){if(!loc)return;if(!(dst.log&&dst.log.length)&&Array.isArray(loc.log))dst.log=loc.log;
 if(loc.faces&&typeof loc.faces==='object'){const fs=Object.assign({},dst.faces);for(const k in loc.faces){const p=loc.faces[k]&&loc.faces[k].photo;if(p)fs[k]=Object.assign({},fs[k],{photo:p})}dst.faces=fs}}
/* Cloud saving, kept to a few writes a session so the free daily write quota goes a long way:
   while a world is being played, the cloud copy is written every CLOUD_EVERY answers, when the world is finished,
   when he leaves the world (any screen change), and when the app is hidden or closed. Outside a world, changes
   (settings, names, theme) still save 1.5 seconds after the last change. This phone's own copy saves on every change. */
const CLOUD_EVERY=5;let cloudN=0;
function cloudSave(now){if(ACCT.mode!=='cloud'||!ACCT.user||!ACCT.cid||!window.FBX)return;cloudDirty=true;clearTimeout(saveT);const go=()=>{cloudDirty=false;cloudN=0;return FBX.saveKid(ACCT.user.uid,ACCT.cid,{name:ST.name||'',st:cloudST(ST)}).then(()=>true,e=>{console.warn('cloud save',e);return false})};if(now)return go();
 if(document.body.classList.contains('playing')){if(++cloudN>=CLOUD_EVERY)return go();return}
 saveT=setTimeout(go,1500)}
function cloudFlush(){if(cloudDirty)return cloudSave(true)}
const save=now=>{try{localStorage.setItem(LSKEY,JSON.stringify(ST))}catch(e){}return cloudSave(now===true)};
addEventListener('pagehide',cloudFlush);document.addEventListener('visibilitychange',()=>{if(document.hidden)cloudFlush()});
function migrate(){if(!ST.faces||typeof ST.faces!=="object"){ST.faces={};if(ST.rioName||ST.rioPhoto)ST.faces.Rio={name:ST.rioName||"",photo:ST.rioPhoto||""}}ST.stickers=(ST.stickers||[]).filter(k=>k!=='stocking');if(ST.faces){delete ST.rioName;delete ST.rioPhoto}
 if(!ST.v2){ST.retries=99;ST.v2=1}if(!ST.v3){ST.reps=2;ST.v3=1}if(!(ST.reps>=1&&ST.reps<=5))ST.reps=2;if(!(ST.words>=1&&ST.words<=5))ST.words=3}
migrate();try{localStorage.setItem(LSKEY,JSON.stringify(ST))}catch(e){}
function applyLook(){document.documentElement.classList.toggle('calm',!!ST.calm);document.documentElement.classList.toggle('big',!!ST.big)}
function bumpDay(){const t=today();if(ST.lastDay===t)return;ST.streak=(ST.lastDay===dayKey(1))?ST.streak+1:1;ST.lastDay=t}
function tier(w){return Math.min(3,1+Math.floor((ST.sessions[w]||0)/3))}
/* a world opens once the world before it has been played to the end UNLOCK_AT times; replaying the same world counts */
const UNLOCK_AT=2;
/* the world whose plays open world i: the nearest earlier one that isn't always open, skipping Pro worlds a free child can't play */
function prevReq(i){const wl=WL();let j=i-1;while(j>=0&&(wl[j].free||proLocked(wl[j])))j--;return j}
function unlocked(i){const wl=WL();if(proLocked(wl[i]))return false;if(ST.unlockAll||wl[i].free)return true;const j=prevReq(i);if(j<0)return true;return (ST.sessions[wl[j].id]||0)>=UNLOCK_AT}
/* the next world after i that this child can play (Pro worlds are skipped without Pro) */
function nextPlayable(i){const wl=WL();let j=i+1;while(j<wl.length&&proLocked(wl[j]))j++;return j}
/* the small line on a world card: how often he has played it, or what is left to do to open it */
function worldNote(i){const wl=WL(),s=ST.sessions[wl[i].id]||0;if(proLocked(wl[i]))return '👑 Pro world';if(unlocked(i))return 'Level '+tier(wl[i].id)+' · '+(s?'played '+s+' time'+(s===1?'':'s'):'not played yet');
 const p=wl[prevReq(i)],done=ST.sessions[p.id]||0,left=UNLOCK_AT-done;return 'Locked: play '+p.name+' '+left+(done?' more':'')+' time'+(left===1?'':'s')}
function rank(){let r=RANKS[0],n=null;for(let i=0;i<RANKS.length;i++)if(ST.stars>=RANKS[i][0]){r=RANKS[i];n=RANKS[i+1]||null}return{r,n}}
function header(){$('hStars').textContent=ST.stars;$('hStreak').textContent=ST.lastDay===today()||ST.lastDay===dayKey(1)?ST.streak:0}


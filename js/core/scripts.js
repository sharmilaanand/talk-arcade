/* Speech Mantra: editable sentence scripts
   Every sentence, question and reply the kids say lives in the theme files as the default.
   A therapist or admin can change any of them from the Sentence editor (Parent corner > Sentences),
   without changing code. Changes are saved as "overrides" { fieldId: newText }:
   - signed in: in the cloud (config/scripts), shared with every device, with a change log (scriptLog)
   - guest: on this device only (localStorage), with a local change log
   This file lists every editable field (the catalog) and applies overrides to the live content.
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */

/* the content lists, by a stable name used in field ids */
const SCRIPT_SRC={STORIES,PREDICT,CHATS,SHSTORIES,SHPREDICT,SHCHATS,PLSTORIES,PLPREDICT,PLCHATS,FASTORIES,FAPREDICT,FACHATS,
 FDSTORIES,FDPREDICT,CHEFSHOW,CHEFNEXT,FDCHATS,FEELCHATS,CUSTCHATS,WAITCHATS,MARKETCHATS,STREETCHATS,FIXES,
 SEASTORIES,SEAPREDICT,SEACHATS,VETCHATS,SEAWHO,SEACLUE,SEACOMPARE,SEADIVE,
 TRAINSTORIES,TRAINPREDICT,TRAINCHATS,TICKETCHATS,LOSTCHATS,TRAINWHO,TRAINCLUE,TRAINCOMPARE,TRAINSAY,
 HEROSTORIES,HEROPREDICT,HEROCHATS,HOTLINECHATS,TEAMCHATS,PRESSCHATS,HEROWHO,HEROCLUE,HEROFEEL,HEROCOPE,HEROCOMPARE,
 SCHDAYS,SCHMUM,ASKCHATS,NEEDCHATS,NEWCHATS,GROUPCHATS,PLAYCHATS,SHOWCHATS,SCHFEEL,SCHCOPE,SCHFIND,SCHTELL,
 CLOTHCHATS,PHARMCHATS,DINECHATS,HAIRCHATS,CLINICCHATS,BANKCHATS,MALLCHATS,RETURNCHATS,
 FENAME,FEPICK,FEWHY,FEME,FESTORIES,FEPREDICT,FEHELP,FENEED,MYFEELCHATS,BREAKCHATS,FRIENDCHATS};
const srcName=a=>Object.keys(SCRIPT_SRC).find(k=>SCRIPT_SRC[k]===a)||'';
/* the 4 sentence-length levels kept for each line: 2, 3, 4 and 5 words (the 1-word level uses the 2-word line) */
const LVLS=[2,3,4,5];
const SCRIPT_FIELD_LABEL={i:'Kids say (intro)',q:'Kids ask',st:'Sentence starter',ch:'Choice hint',m:'Full sentence',l:'Full sentence',ask:'Kids ask him to ask',reply:'Kids answer his question',r:'Kids reply',k:'Words he must say (comma separated)',fact:'Fact'};

/* ---------- the catalog: every editable field, grouped by theme > world > item ---------- */
/* field: {id, label, get(), set(v), def (default text), lvl (target words, for length lines), lenOf (id of the sentence it shortens), kind} */
let SCRIPT_CAT=null,SCRIPT_FIELDS={};
function themeOf(w){return Object.keys(THEMES).find(k=>THEMES[k].worlds.includes(w))||'xmas'}
const BUILD_OF={w6:'tree',w7:'snowman',s1:'duck',f1:'teddy',p1:'map'};
function scriptCatalog(){
 if(SCRIPT_CAT)return SCRIPT_CAT;
 const groups=[],seen=new Set();
 const fld=(id,label,get,set,x)=>{const f=Object.assign({id,label,get,set},x||{});if(!SCRIPT_FIELDS[id]){f.def=get();SCRIPT_FIELDS[id]=f}return SCRIPT_FIELDS[id]};
 const prop=(o,k,id,label,x)=>o&&typeof o[k]==='string'?fld(id,label||SCRIPT_FIELD_LABEL[k],()=>o[k],v=>{o[k]=v},x):null;
 /* the shorter versions of one sentence, kept in LEN under the original sentence */
 const lens=(orig,ofId)=>{const a=LEN[orig];if(!a)return [];return a.map((_,j)=>fld('len:'+orig+'#'+j,LVLS[j]+' words',()=>a[j],v=>{a[j]=v},{lvl:LVLS[j],lenOf:ofId,kind:'len'}))};
 /* a sentence that has shorter versions: changing it keeps its shorter versions (LEN is re-keyed when applied) */
 const sent=(o,k,id,label)=>{const f=prop(o,k,id,label,{kind:'sent',lenKey:o[k]});return f?[f].concat(lens(f.lenKey,id)):[]};
 const reply=(o,id)=>{if(typeof o.r!=='function')return null;const d=o.r('');return fld(id,SCRIPT_FIELD_LABEL.r,()=>o.r(''),v=>{o.r=()=>v},{def:d})};
 for(const w of ALLW){const th=themeOf(w),t=w.t||w.id,items=[],add=(label,fields)=>{fields=fields.filter(Boolean);if(fields.length)items.push({label,fields})};
  /* build worlds: each step's intro, its line in 2-5 words, and the words he must say */
  const b=w.b||BUILD_OF[w.id];
  if(b&&BUILDS[b]){BUILDS[b].steps.forEach((d,i)=>{const L=BUILDLEN[b]&&BUILDLEN[b][d.id],base='step:'+b+'.'+d.id;
   add('Step '+(i+1)+' of '+BUILDS[b].steps.length+' ('+d.id+')',[prop(d,'i',base+'.i'),
    ...(L?L.map((_,j)=>fld(base+'#'+j,LVLS[j]+' words',()=>L[j],v=>{L[j]=v},{lvl:LVLS[j],kind:'len',keysOf:base+'.k'})):[]),
    fld(base+'.k',SCRIPT_FIELD_LABEL.k,()=>d.k.join(', '),v=>{d.k.length=0;d.k.push(...String(v).split(',').map(s=>s.trim().toLowerCase()).filter(Boolean))},{kind:'keys'})])})}
  if(t==='w4'){
   const sto=w.sto||(th==='shelter'?SHSTORIES:th==='places'?PLSTORIES:th==='firstaid'?FASTORIES:STORIES),sn=srcName(sto);
   if(!seen.has(sn)){seen.add(sn);sto.forEach((s,i)=>s.l.forEach((_,j)=>add('Story '+(i+1)+' · '+['First','Then','Last'][j],sent(s.l,j,'story:'+sn+'.'+i+'.'+j,'Full sentence'))))}
   const pre=w.pre||(th==='shelter'?SHPREDICT:th==='places'?PLPREDICT:th==='firstaid'?FAPREDICT:PREDICT),pn=srcName(pre);
   if(!seen.has(pn)){seen.add(pn);pre.forEach((p,i)=>{const id='pre:'+pn+'.'+i+'.';add((pre===SCHMUM?'Mum’s question ':'Guess what happens ')+(i+1),[prop(p,'q',id+'q'),prop(p,'ch',id+'ch'),...sent(p,'m',id+'m')])})}
  }
  if(t==='w5'){
   const chats=w.chats||(th==='shelter'?SHCHATS:th==='places'?PLCHATS:th==='firstaid'?FACHATS:CHATS),cn=srcName(chats);
   if(!seen.has(cn)){seen.add(cn);chats.forEach((c,i)=>c.turns.forEach((tu,j)=>{const id='chat:'+cn+'.'+i+'.'+j+'.';
    if(tu.ask)add(c.t+' · Turn '+(j+1)+' (he asks)',[prop(tu,'ask',id+'ask'),...sent(tu,'st',id+'st','His question'),prop(tu,'reply',id+'reply')]);
    else add(c.t+' · Turn '+(j+1),[prop(tu,'q',id+'q'),prop(tu,'st',id+'st'),prop(tu,'ch',id+'ch'),...sent(tu,'m',id+'m'),reply(tu,id+'r')])}))}
  }
  if(t==='w3'){
   const pics=th==='shelter'?SHELTER:th==='places'?PLACES:th==='firstaid'?FIRSTAID:th==='chef'?FOODS:XMAS.concat(KEYS.filter(k=>!IT[k].x&&!IT[k].p&&!IT[k].f&&!IT[k].fd)).filter((k,i,a)=>a.indexOf(k)===i);
   pics.forEach(k=>{if(!FACTS[k])return;const F=FACTS[k];add((IT[k]?Cap(IT[k].n):k)+': facts',F.map((_,j)=>fld('fact:'+k+'#'+j,'Fact '+(j+1),()=>F[j],v=>{F[j]=v},{kind:'fact'})))})
  }
  if(w.mk===TASTEMK)add('Star rating',lens('I give it five stars!','taste'));
  if(w.mk===FIXMK)FIXES.forEach((x,i)=>{const id='pre:FIXES.'+i+'.';add('Mistake '+(i+1),[prop(x,'q',id+'q'),prop(x,'ch',id+'ch'),...sent(x,'m',id+'m')])});
  /* worlds made from question lists (w.qs): each question, its hint, the sentence in every length, and the kids' reply */
  (w.qs||[]).forEach(list=>{const qn=srcName(list);list.forEach((x,i)=>{const id='qs:'+qn+'.'+i+'.';add(([SEACLUE,TRAINCLUE,HEROCLUE].includes(list)?'His clue: ':list===SCHTELL?'He describes: ':[HEROCOPE,SCHCOPE].includes(list)?'What helps: ':'Question '+(i+1)+': ')+IT[x.a].n,[prop(x,'q',id+'q'),prop(x,'ch',id+'ch'),...sent(x,'m',id+'m'),reply(x,id+'r')])})});
  groups.push({th,w,items,auto:!items.length})}
 /* the warm-up line that opens every chat */
 const warm={m:'Hello! I am ready.'};
 groups.push({th:'all',w:{id:'warm',name:'Every chat: warm-up'},items:[{label:'Hello line',fields:lens(warm.m,'warm')}]});
 return SCRIPT_CAT=groups}

/* ---------- applying overrides ---------- */
let SCRIPT_OV={},SCRIPT_ALIAS=[];
function applyScripts(ov){scriptCatalog();ov=ov&&typeof ov==='object'?ov:{};
 SCRIPT_ALIAS.forEach(k=>delete LEN[k]);SCRIPT_ALIAS=[];
 Object.values(SCRIPT_FIELDS).forEach(f=>{const v=Object.prototype.hasOwnProperty.call(ov,f.id)&&typeof ov[f.id]==='string'?ov[f.id]:f.def;if(f.get()!==v)f.set(v)});
 /* a changed sentence keeps its shorter versions: look them up under the new text too */
 Object.values(SCRIPT_FIELDS).forEach(f=>{if(f.lenKey&&LEN[f.lenKey]){const cur=f.get();if(cur!==f.lenKey&&!LEN[cur]){LEN[cur]=LEN[f.lenKey];SCRIPT_ALIAS.push(cur)}}});
 SCRIPT_OV=Object.assign({},ov);return Object.keys(SCRIPT_OV).filter(id=>SCRIPT_FIELDS[id]).length}
/* where the overrides live: cloud (shared, cached here) or this device only */
const scriptStoreKey=()=>ACCT.mode==='cloud'?'sm_scripts_cloud':'sm_scripts_local';
function cachedScripts(){try{const o=JSON.parse(localStorage.getItem(scriptStoreKey())||'null');return o&&o.ov?o:{ov:{},ver:0}}catch(e){return {ov:{},ver:0}}}
function cacheScripts(o){try{localStorage.setItem(scriptStoreKey(),JSON.stringify(o))}catch(e){}}
let SCRIPT_VER=0,SCRIPT_META={};
function scriptsBoot(){const o=cachedScripts();SCRIPT_VER=o.ver||0;SCRIPT_META=o;applyScripts(o.ov)}
/* signed in: fetch the shared scripts (any signed-in family can read them; only admins can change them) */
async function scriptsFromCloud(){if(ACCT.mode!=='cloud'||!window.FBX||!FBX.getScripts)return false;
 try{const d=await FBX.getScripts();if(!d)return false;let ov={};try{ov=JSON.parse(d.data||'{}')}catch(e){}
  const o={ov,ver:d.ver||0,updated:d.updated||0,by:d.by||''};cacheScripts(o);SCRIPT_VER=o.ver;SCRIPT_META=o;applyScripts(ov);return true}catch(e){DBG&&DBG('scripts: '+(e.code||e.message));return false}}
/* local change log for guest mode (cloud mode keeps it in scriptLog) */
function localLog(){try{return JSON.parse(localStorage.getItem('sm_scriptlog')||'[]')}catch(e){return []}}
/* a short "where" label for a field, for the change log */
function scriptWhere(id){scriptCatalog();for(const g of SCRIPT_CAT)for(const it of g.items)if(it.fields.some(f=>f.id===id)){const f=SCRIPT_FIELDS[id];return (THEMES[g.th]?THEMES[g.th].name+' · ':'')+g.w.name+' · '+it.label+' · '+f.label}return id}

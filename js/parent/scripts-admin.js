/* Speech Mantra: Sentence editor (Parent corner > Sentences)
   A therapist or admin reviews and changes any sentence, question or reply, and every change goes in a change log.
   Signed in: changes are shared with every device (only admins can save). Guest: this device only.
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
const SE={th:'xmas',wid:'',q:'',only:false,tab:'edit',pending:{},acts:{},notes:{},admin:null,log:null,msg:''};
/* per-change "why" notes (from a suggested-changes pack); a change without one uses the note typed in the Save bar */
const seDropPending=id=>{delete SE.pending[id];delete SE.acts[id];delete SE.notes[id]};
const seClear=()=>{SE.pending={};SE.acts={};SE.notes={};SE.note=''};
const seCloud=()=>ACCT.mode==='cloud'&&!!ACCT.user;
const seCan=()=>!seCloud()||SE.admin===true;
const seCur=id=>{const f=SCRIPT_FIELDS[id];return Object.prototype.hasOwnProperty.call(SCRIPT_OV,id)?SCRIPT_OV[id]:f.def};
const seVal=id=>Object.prototype.hasOwnProperty.call(SE.pending,id)?SE.pending[id]:seCur(id);
const seEditor=()=>{try{return localStorage.getItem('sm_editor')||''}catch(e){return ''}};
const seBy=()=>{const n=seEditor();return seCloud()?(n?n+' ('+(ACCT.user.email||'')+')':(ACCT.user.email||'Admin')):(n||'This device')};
const seWhen=t=>{const d=new Date(t);return d.toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})+', '+d.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})};
/* soft checks: the right number of words for a level, and a build line that still has a word he must say */
function seWarn(f,v){if(!v.trim())return 'Can’t be empty.';
 if(f.lvl&&WC(v)!==f.lvl)return WC(v)+' words (this level is '+f.lvl+')';
 if(f.keysOf){const ks=seVal(f.keysOf).split(',').map(s=>s.trim().toLowerCase()).filter(Boolean);if(ks.length&&!ks.some(k=>has(v,[k])))return 'Has none of the words he must say ('+ks.join(', ')+')'}
 return ''}
function seGroups(){const cat=scriptCatalog();return cat.filter(g=>g.items.length)}
function seThemes(){const ths=[...new Set(seGroups().map(g=>g.th))];return ths.map(k=>[k,THEMES[k]?THEMES[k].name:'Every theme'])}
function seRow(f){const v=seVal(f.id),ch=seCur(f.id)!==f.def,pend=Object.prototype.hasOwnProperty.call(SE.pending,f.id),w=seWarn(f,v),dis=seCan()?'':' disabled';
 const long=v.length>48||f.kind==='sent';
 return '<div class="sfield'+(ch?' ch':'')+(pend?' pend':'')+(f.kind==='len'?' len':'')+'" data-id="'+esc(f.id)+'"><label><span class="sl">'+esc(f.label)+(ch?' <i class="sbadge">changed</i>':'')+'</span>'+
  (long?'<textarea rows="2" class="sin"'+dis+'>'+esc(v)+'</textarea>':'<input type="text" class="sin" value="'+esc(v)+'"'+dis+'>')+'</label>'+
  '<div class="smeta"><span class="swarn">'+esc(w)+'</span>'+(pend&&SE.notes[f.id]?'<span class="swhy">Why: '+esc(SE.notes[f.id])+'</span>':'')+(f.lvl&&!w?'<span class="sok">'+f.lvl+' words ✓</span>':'')+
  ((ch||pend)&&v!==f.def?'<span class="sdef">Original: “'+esc(f.def)+'”</span>'+(seCan()?'<button class="link srst" type="button">Use the original</button>':''):'')+'</div></div>'}
function seItems(){const q=SE.q.trim().toLowerCase(),out=[];
 for(const g of seGroups()){if(!q&&((SE.th!=='*'&&g.th!==SE.th)||(SE.wid&&g.w.id!==SE.wid)))continue;
  for(const it of g.items){let fs=it.fields;
   if(SE.only)fs=fs.some(f=>seCur(f.id)!==f.def||SE.pending[f.id]!==undefined)?fs:[];
   if(q&&!fs.some(f=>seVal(f.id).toLowerCase().includes(q)||f.def.toLowerCase().includes(q)))fs=[];
   if(fs.length)out.push({g,it,fs})}}
 return out}
function seList(){const items=seItems(),q=SE.q.trim();
 if(!items.length)return '<p class="note">'+(q?'No sentence has “'+esc(q)+'”.':SE.only?'Nothing changed here yet.':'Nothing to edit here.')+'</p>';
 let html='',last='';
 items.slice(0,400).forEach(({g,it,fs})=>{const head=(THEMES[g.th]?THEMES[g.th].name+' · ':'')+g.w.name;if(head!==last&&(q||!SE.wid)){html+='<h3 class="swh">'+esc(head)+'</h3>';last=head}
  html+='<div class="scard"><h4>'+esc(it.label)+'</h4>'+fs.map(seRow).join('')+'</div>'});
 return html+(items.length>400?'<p class="note">Showing the first 400. Pick a world or search to narrow it down.</p>':'')}
function seWorldOpts(){const ws=scriptCatalog().filter(g=>g.th===SE.th);
 return '<option value="">All worlds</option>'+ws.map(g=>'<option value="'+esc(g.w.id)+'"'+(SE.wid===g.w.id?' selected':'')+(g.auto?' disabled':'')+'>'+esc(g.w.name)+(g.auto?' (made from picture words)':'')+'</option>').join('')}
function seBar(){const n=Object.keys(SE.pending).length;if(!n)return '';
 const bad=Object.keys(SE.pending).some(id=>!SE.pending[id].trim());
 return '<div class="sbar"><b>'+n+' unsaved change'+(n>1?'s':'')+'</b><input type="text" id="seNote" maxlength="300" placeholder="Why? (goes in the change log)" value="'+esc(SE.note||'')+'">'+
  '<button class="go" id="seSave"'+(bad?' disabled':'')+'>Save</button><button class="go alt" id="seDrop">Discard</button></div>'}
function seStatus(){
 if(!seCloud())return '<p class="note" style="margin:0">You are not signed in, so changes are saved <b>on this device only</b>. Sign in to share them with every device.</p>';
 if(SE.admin===null)return '<p class="note" style="margin:0">Checking if this account can edit…</p>';
 if(SE.admin)return '<p class="note" style="margin:0">Signed in as <b>'+esc(ACCT.user.email||'')+'</b>. You can edit. Saved changes reach every device the next time it opens the app.'+(SCRIPT_META.updated?' Last saved '+esc(seWhen(SCRIPT_META.updated))+(SCRIPT_META.by?' by '+esc(SCRIPT_META.by):'')+'.':'')+'</p>';
 return '<p class="note" style="margin:0">You can look, but this account can’t edit yet. To make it an editor, the app owner adds this ID in Firebase console › Firestore › <b>admins</b> (a document with this ID):</p><p class="eid"><code id="seUid">'+esc(ACCT.user.uid)+'</code> <button class="link" id="seCopy" type="button">Copy</button></p>'}
function seLogHTML(){const L=SE.log;
 if(L===null)return '<p class="note">Loading the change log…</p>';
 if(L.err)return '<p class="note">'+esc(L.err)+'</p>';
 if(!L.length)return '<p class="note">No changes yet. Every saved change shows up here: when, who, what it was, what it is now, and why.</p>';
 return '<div class="slog">'+L.map((l,i)=>'<div class="slrow"><small>'+esc(seWhen(l.at))+' · '+esc(l.by||'')+' · '+esc({edit:'Changed',reset:'Back to original',undo:'Undone'}[l.act]||l.act)+'</small><div class="slw">'+esc(l.where||l.id)+'</div>'+
  '<div class="sldiff"><s>'+esc(l.from)+'</s> → <b>'+esc(l.to)+'</b></div>'+(l.note?'<div class="note">“'+esc(l.note)+'”</div>':'')+
  (seCan()&&SCRIPT_FIELDS[l.id]&&seCur(l.id)===l.to&&l.from!==l.to?'<button class="link slundo" data-i="'+i+'" type="button">Undo this</button>':'')+'</div>').join('')+'</div>'}
async function seLoadLog(){SE.log=null;
 if(!seCloud()){SE.log=localLog();return}
 if(!SE.admin){SE.log={err:'Only editors can see the change log.'};return}
 try{SE.log=await FBX.scriptLog(300)}catch(e){SE.log={err:'Couldn’t load the change log: '+(e.code||e.message)}}}
function seCSV(){const rows=[['Theme','World','Item','Field','Target words','Original','Now','Changed']],q=s=>'"'+String(s==null?'':s).replace(/"/g,'""')+'"';
 for(const g of seGroups())for(const it of g.items)for(const f of it.fields)rows.push([THEMES[g.th]?THEMES[g.th].name:'All',g.w.name,it.label,f.label,f.lvl||'',f.def,seCur(f.id),seCur(f.id)!==f.def?'yes':'']);
 const blob=new Blob(['\ufeff'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv'}),a=document.createElement('a');
 if(window.NATIVE){NATIVE.shareFile(blob,'speech-mantra-sentences-'+today()+'.csv');return}
 a.href=URL.createObjectURL(blob);a.download='speech-mantra-sentences-'+today()+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
async function seSave(){const ids=Object.keys(SE.pending);if(!ids.length||!seCan())return;
 const note=($('seNote')&&$('seNote').value.trim().slice(0,300))||'',by=seBy(),at=Date.now(),ov=Object.assign({},SCRIPT_OV),logs=[];
 for(const id of ids){const f=SCRIPT_FIELDS[id],v=SE.pending[id].trim(),from=seCur(id);if(!f||!v||v===from)continue;
  if(v===f.def)delete ov[id];else ov[id]=v;
  logs.push({at,by:by.slice(0,120),uid:seCloud()?ACCT.user.uid:'',id:id.slice(0,600),where:scriptWhere(id).slice(0,400),from:from.slice(0,600),to:v.slice(0,600),note:(SE.notes[id]||note).slice(0,300),act:SE.acts[id]||(v===f.def?'reset':'edit')})}
 if(!logs.length){seClear();scriptEditor();return}
 SE.msg='Saving…';seMsg();
 if(seCloud()){
  try{await FBX.saveScripts(JSON.stringify(ov),SCRIPT_VER+1,by.slice(0,120),logs)}
  catch(e){/* most often someone else saved first: load theirs, keep ours unsaved */
   await scriptsFromCloud();SE.msg='Couldn’t save ('+(e.code||e.message)+'). '+(e.code==='permission-denied'?'Someone may have saved changes at the same time, so the latest sentences were loaded. Check your changes and save again.':'Check the internet and try again.');scriptEditor();return}
  SCRIPT_VER++;SCRIPT_META={ov,ver:SCRIPT_VER,updated:at,by};cacheScripts(SCRIPT_META);
 }else{SCRIPT_VER++;SCRIPT_META={ov,ver:SCRIPT_VER,updated:at,by};cacheScripts(SCRIPT_META);
  try{localStorage.setItem('sm_scriptlog',JSON.stringify(logs.map(l=>Object.assign(l,{ver:SCRIPT_VER})).concat(localLog()).slice(0,2000)))}catch(e){}}
 applyScripts(ov);seClear();SE.msg='Saved '+logs.length+' change'+(logs.length>1?'s':'')+'. They show in the next mission.';
 if(SE.log!==null)await seLoadLog();scriptEditor()}
function seMsg(){const m=$('seMsg');if(m)m.textContent=SE.msg||''}
function scriptEditor(){
 const tabs=[['edit','Edit sentences'],['log','Change log']],ths=seThemes().concat([['*','All themes at once']]);if(!ths.some(t=>t[0]===SE.th))SE.th=ths[0][0];
 const nChanged=Object.keys(SCRIPT_OV).filter(id=>SCRIPT_FIELDS[id]).length;
 $('vParent').innerHTML='<div class="top2"><button class="back" id="seBack">Back to Parent corner</button><h2 style="font-size:30px">Sentence editor</h2></div>'+
  '<div class="panel sehead">'+seStatus()+'<div class="set" style="margin-top:8px"><label>Your name for the change log<input type="text" id="seName" maxlength="40" value="'+esc(seEditor())+'" placeholder="e.g. Speech therapist"></label></div>'+
  '<p class="note" style="margin:6px 0 0">'+nChanged+' sentence'+(nChanged===1?'':'s')+' changed from the original. <button class="link" id="seCsv" type="button">Download all sentences (CSV)</button></p>'+seSugHTML()+'</div>'+
  '<div class="ptabs" role="tablist">'+tabs.map(([k,l])=>'<button class="ptab'+(SE.tab===k?' on':'')+'" data-t="'+k+'" role="tab">'+l+'</button>').join('')+'</div>'+
  '<div class="note semsg" id="seMsg" role="status" aria-live="polite">'+esc(SE.msg||'')+'</div>'+
  (SE.tab==='edit'?'<div class="panel sefilt"><div class="sfrow"><label>Theme<select id="seTh">'+ths.map(([k,l])=>'<option value="'+k+'"'+(SE.th===k?' selected':'')+'>'+esc(l)+'</option>').join('')+'</select></label>'+
   '<label>World<select id="seW">'+seWorldOpts()+'</select></label>'+
   '<label class="grow">Find<input type="search" id="seQ" placeholder="Search every sentence" value="'+esc(SE.q)+'"></label>'+
   '<label class="chk"><input type="checkbox" id="seOnly"'+(SE.only?' checked':'')+'> Only changed</label></div>'+
   '<p class="note" style="margin:6px 0 0">Each line has a version for 2, 3, 4 and 5 words; the child hears the one that matches <b>Target words per sentence</b>. The 1-word level uses the 2-word line. Sentence Builder, picture naming and the taste judge lines are made from picture words, so they aren’t listed here.</p></div>'+
   '<div id="seList">'+seList()+'</div>'+seBar()
  :'<div class="panel">'+seLogHTML()+'</div>');
 bindSE();show('vParent')}
function bindSE(){
 $('seBack').onclick=()=>{const go=()=>{seClear();parent()};const n=Object.keys(SE.pending).length;if(!n)return go();
  modal('<h2>Leave without saving?</h2><p>'+n+' change'+(n>1?'s':'')+' will be lost.</p><div class="small"><button class="go" id="seLY">Leave</button><button class="go alt" id="seLN">Keep editing</button></div>');$('seLN').onclick=closeModal;$('seLY').onclick=()=>{closeModal();go()}};
 $('seName').onchange=e=>{try{localStorage.setItem('sm_editor',e.target.value.trim().slice(0,40))}catch(err){}};
 $('seCsv').onclick=seCSV;
 document.querySelectorAll('.sesug').forEach(b=>b.onclick=()=>seLoadSug(b.dataset.k));
 if($('seCopy'))$('seCopy').onclick=()=>{try{navigator.clipboard.writeText(ACCT.user.uid).then(()=>{SE.msg='Copied.';seMsg()})}catch(e){}};
 document.querySelectorAll('.ptab').forEach(b=>b.onclick=async()=>{SE.tab=b.dataset.t;SE.msg='';if(SE.tab==='log'){SE.log=null;scriptEditor();await seLoadLog()}scriptEditor()});
 document.querySelectorAll('.slundo').forEach(b=>b.onclick=()=>{const l=SE.log[+b.dataset.i];SE.pending[l.id]=l.from;SE.acts[l.id]='undo';SE.note='Undo the change from '+seWhen(l.at);SE.tab='edit';SE.q=l.from;SE.only=false;SE.msg='Undo is ready below. Tap Save to keep it.';scriptEditor()});
 if(SE.tab!=='edit')return;
 $('seTh').onchange=e=>{SE.th=e.target.value;SE.wid='';SE.q='';scriptEditor()};
 $('seW').onchange=e=>{SE.wid=e.target.value;SE.q='';scriptEditor()};
 let qt;$('seQ').oninput=e=>{clearTimeout(qt);qt=setTimeout(()=>{SE.q=e.target.value;$('seList').innerHTML=seList();bindFields()},250)};
 $('seOnly').onchange=e=>{SE.only=e.target.checked;scriptEditor()};
 bindFields();bindBar()}
function bindBar(){if(!$('seSave'))return;$('seSave').onclick=seSave;$('seDrop').onclick=()=>{seClear();SE.msg='';scriptEditor()};$('seNote').oninput=e=>{SE.note=e.target.value}}
function seRefreshBar(){const old=document.querySelector('.sbar'),html=seBar();if(old)old.remove();if(html){$('seList').insertAdjacentHTML('afterend',html);bindBar()}}
function bindFields(){document.querySelectorAll('.sfield').forEach(row=>{const id=row.dataset.id,f=SCRIPT_FIELDS[id],inp=row.querySelector('.sin');
 inp.oninput=()=>{const v=inp.value.replace(/\s+/g,' ');if(v.trim()===seCur(id))seDropPending(id);else SE.pending[id]=v;
  row.classList.toggle('pend',SE.pending[id]!==undefined);const w=seWarn(f,v);row.querySelector('.swarn').textContent=w;const ok=row.querySelector('.sok');if(ok)ok.hidden=!!w;
  /* a key-word change re-checks that step's lines */
  if(f.kind==='keys')document.querySelectorAll('.sfield').forEach(r2=>{const f2=SCRIPT_FIELDS[r2.dataset.id];if(f2.keysOf===id)r2.querySelector('.swarn').textContent=seWarn(f2,seVal(f2.id))});
  seRefreshBar()};
 const r=row.querySelector('.srst');if(r)r.onclick=()=>{if(seCur(id)===f.def)seDropPending(id);else{SE.pending[id]=f.def;delete SE.notes[id]}scriptEditor()}})}
async function openScriptEditor(){SE.tab='edit';SE.msg='';SE.log=null;SE.admin=seCloud()?null:true;scriptEditor();
 if(seCloud()){const [adm]=await Promise.all([FBX.isAdmin(ACCT.user.uid),scriptsFromCloud()]);SE.admin=adm;scriptEditor()}}

/* ---------- suggested changes (js/parent/script-suggestions.js) ---------- */
/* where a suggestion stands: 'ready' (the sentence still has the text it replaces), 'done' (already saved), 'skip' (changed to something else since) */
function seSugState(c){const f=SCRIPT_FIELDS[c.id];if(!f)return 'skip';const cur=seCur(c.id);return cur===c.to?'done':cur===c.from?'ready':'skip'}
function seSugHTML(){if(typeof SCRIPT_SUGGEST==='undefined'||!SCRIPT_SUGGEST.length||!seCan())return '';scriptCatalog();
 return SCRIPT_SUGGEST.map(p=>{const st=p.changes.map(seSugState),ready=st.filter(x=>x==='ready').length,done=st.filter(x=>x==='done').length;
  return '<div class="sesugbox"><p class="note" style="margin:0"><b>Suggested changes: '+esc(p.name)+'</b><br>'+esc(p.about||'')+'</p><p class="note" style="margin:4px 0 0">'+
   (ready?ready+' change'+(ready>1?'s':'')+' ready to review'+(done?', '+done+' already saved':'')+'. <button class="link sesug" type="button" data-k="'+esc(p.key)+'">Load them to review</button>':
    'All '+done+' of these are saved.'+(p.changes.length>done?' '+(p.changes.length-done)+' were skipped because those sentences were changed in another way.':''))+'</p></div>'}).join('')}
function seLoadSug(k){const p=SCRIPT_SUGGEST.find(x=>x.key===k);if(!p||!seCan())return;let n=0,skip=0;
 p.changes.forEach(c=>{const s=seSugState(c);if(s==='ready'){SE.pending[c.id]=c.to;SE.acts[c.id]='edit';SE.notes[c.id]=((p.prefix||'')+c.why).slice(0,300);n++}else if(s==='skip')skip++});
 SE.th='*';SE.wid='';SE.q='';SE.only=true;SE.tab='edit';
 SE.msg='Loaded '+n+' suggested change'+(n===1?'':'s')+' as drafts. Nothing is saved yet: check them below (each shows its original and why), change or undo any, then tap Save.'+(skip?' '+skip+' skipped because those sentences were already changed.':'');
 scriptEditor()}

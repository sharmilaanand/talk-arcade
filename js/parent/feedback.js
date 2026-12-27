/* Speech Mantra: feedback from families (Parent corner > Feedback)
   A parent tells us what their child loves that's missing, a nice-to-have, a complaint or a bug.
   Signed in: it goes to Firestore feedback/{id}; admins (the same admins list as the Sentence editor) read it here and mark it done.
   Guest: they're asked to sign in first, because the database only takes feedback from a signed-in account.
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
const FB_TYPES=[
 ['missing','Something my child loves is missing','For example a favourite animal, gadget, phone model, game or topic.'],
 ['idea','Nice to have','An idea or feature that would make it better.'],
 ['complaint','Complaint','Something that annoys you or doesn’t work the way you want.'],
 ['bug','Bug','Something broke, froze, looked wrong or didn’t hear him.']];
const FB_MAX=1000;
const FB={type:'',text:'',contact:true,sending:false,msg:'',sent:0,admin:null,list:null,show:'new',filter:''};
const fbCloud=()=>ACCT.mode==='cloud'&&!!ACCT.user&&!!window.FBX;
const fbTypeName=k=>(FB_TYPES.find(t=>t[0]===k)||[k,k])[1];
/* what we attach so a bug can be found: app version, theme, words level and the device. No child's name. */
function fbContext(){let v='';try{const s=document.querySelector('script[src*="feedback.js"]');v=((s&&s.getAttribute('src'))||'').split('v=')[1]||''}catch(e){}
 const th=THEMES&&ST.theme&&THEMES[ST.theme]?THEMES[ST.theme].name:(ST.theme||'');
 return ('App '+(v||'?')+' · Theme: '+th+' · Words: '+(ST.words||'?')+' · Screen: '+innerWidth+'×'+innerHeight+' · '+navigator.userAgent).slice(0,500)}
function fbFormHTML(){
 if(FB.sent)return '<div class="panel fbthanks"><h3 class="ph">Thank you! 💜</h3><p style="margin:0 0 12px">We got your feedback and will read it soon.</p><button class="go alt" id="fbMore" type="button">Send more feedback</button></div>';
 const n=FB.text.length,ok=FB.type&&FB.text.trim().length>=3&&!FB.sending&&fbCloud();
 return '<div class="panel"><h3 class="ph">Tell us what you think</h3><p class="note" style="margin:0 0 12px">Is something your child loves missing? Got an idea, a complaint, or a bug? We read every message.</p>'+
  '<fieldset class="fbtypes"><legend class="lbl">What is it about?</legend>'+FB_TYPES.map(([k,l,h])=>'<label class="fbtype'+(FB.type===k?' on':'')+'"><input type="radio" name="fbType" value="'+k+'"'+(FB.type===k?' checked':'')+'><b>'+esc(l)+'</b><small>'+esc(h)+'</small></label>').join('')+'</fieldset>'+
  '<label class="fblbl" for="fbText">'+(FB.type==='missing'?'What does your child love that we should add?':FB.type==='bug'?'What happened? Which world or screen, and what did you tap?':'Your message')+'</label>'+
  '<textarea id="fbText" rows="5" maxlength="'+FB_MAX+'" placeholder="Type here…">'+esc(FB.text)+'</textarea><div class="fbcount note"><span id="fbN">'+n+'</span> / '+FB_MAX+'</div>'+
  (fbCloud()?'<label class="fbchk"><input type="checkbox" id="fbContact"'+(FB.contact?' checked':'')+'><span>You can email me about this at <b>'+esc(ACCT.user.email||'my sign-in email')+'</b></span></label>':'')+
  '<p class="note" style="margin:6px 0 10px">We also send the app version, theme, word level and type of device, to help us find bugs. Never your child’s name.</p>'+
  (fbCloud()?'<button class="go" id="fbSend" type="button"'+(ok?'':' disabled')+'>'+(FB.sending?'Sending…':'Send feedback')+'</button>':
   '<p class="note" style="margin:0 0 8px"><b>Sign in to send feedback.</b> You’re playing without an account, and we can only take feedback from a signed-in grown-up.</p><button class="go" id="fbSignIn" type="button">Sign in</button>')+
  '<div class="msg" id="fbMsg" role="status">'+esc(FB.msg)+'</div></div>'}
function fbWhen(t){const d=new Date(t);return d.toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})+', '+d.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})}
function fbInboxHTML(){if(FB.admin!==true)return '';
 const l=FB.list;let body;
 if(l===null)body='<p class="note">Loading…</p>';
 else if(l.err)body='<p class="msg">'+esc(l.err)+'</p>';
 else{const rows=l.filter(x=>(FB.show==='all'||(x.status||'new')===FB.show)&&(!FB.filter||x.type===FB.filter));
  const cnt=s=>l.filter(x=>(x.status||'new')===s).length;
  body='<div class="fbfilt"><select id="fbShow" aria-label="Show"><option value="new"'+(FB.show==='new'?' selected':'')+'>New ('+cnt('new')+')</option><option value="done"'+(FB.show==='done'?' selected':'')+'>Done ('+cnt('done')+')</option><option value="all"'+(FB.show==='all'?' selected':'')+'>All ('+l.length+')</option></select>'+
   '<select id="fbFilt" aria-label="Type"><option value="">Every type</option>'+FB_TYPES.map(([k,lb])=>'<option value="'+k+'"'+(FB.filter===k?' selected':'')+'>'+esc(lb)+'</option>').join('')+'</select></div>'+
   (rows.length?rows.map(x=>'<div class="fbitem" data-k="'+esc(x.key)+'"><div class="fbhead"><span class="fbtag t-'+esc(x.type)+'">'+esc(fbTypeName(x.type))+'</span><small>'+esc(fbWhen(x.at))+(x.email?' · <a href="mailto:'+esc(x.email)+'">'+esc(x.email)+'</a>':'')+'</small></div>'+
    '<p class="fbtext">'+esc(x.text)+'</p>'+(x.ctx?'<details><summary class="note">Device and app details</summary><p class="note fbctx">'+esc(x.ctx)+'</p></details>':'')+
    '<button class="link fbdone" type="button" data-s="'+((x.status||'new')==='done'?'new':'done')+'">'+((x.status||'new')==='done'?'Mark as new':'Mark as done')+'</button></div>').join(''):'<p class="note">Nothing here.</p>')}
 return '<div class="panel"><h3 class="ph">Feedback from families</h3><p class="note" style="margin:0 0 10px">Only admins see this. Newest first.</p>'+body+'</div>'}
function feedbackTab(){const box=$('fbBox');if(!box)return;box.innerHTML=fbFormHTML()+fbInboxHTML();bindFeedback()}
function fbMsg(t){FB.msg=t;const m=$('fbMsg');if(m)m.textContent=t}
function bindFeedback(){
 if($('fbMore'))$('fbMore').onclick=()=>{FB.sent=0;FB.msg='';feedbackTab()};
 document.querySelectorAll('input[name=fbType]').forEach(r=>r.onchange=()=>{FB.type=r.value;const t=$('fbText'),pos=t?t.selectionStart:0;feedbackTab();const t2=$('fbText');if(t2&&FB.text){t2.focus();t2.setSelectionRange(pos,pos)}});
 const sendOk=()=>{const b=$('fbSend');if(b)b.disabled=!(FB.type&&FB.text.trim().length>=3&&!FB.sending)};
 if($('fbText'))$('fbText').oninput=e=>{FB.text=e.target.value.slice(0,FB_MAX);$('fbN').textContent=FB.text.length;sendOk()};
 if($('fbContact'))$('fbContact').onchange=e=>{FB.contact=e.target.checked};
 if($('fbSignIn'))$('fbSignIn').onclick=()=>{ACCT.mode='';localStorage.removeItem('sm_mode');authView()};
 if($('fbSend'))$('fbSend').onclick=fbSend;
 if($('fbShow'))$('fbShow').onchange=e=>{FB.show=e.target.value;feedbackTab()};
 if($('fbFilt'))$('fbFilt').onchange=e=>{FB.filter=e.target.value;feedbackTab()};
 document.querySelectorAll('.fbdone').forEach(b=>b.onclick=async()=>{const k=b.closest('.fbitem').dataset.k,s=b.dataset.s;b.disabled=true;
  try{await FBX.setFeedbackStatus(k,s);const x=FB.list.find(i=>i.key===k);if(x)x.status=s;feedbackTab()}catch(e){b.disabled=false;b.textContent='Couldn’t save: '+(e.code||e.message)}})}
async function fbSend(){if(!fbCloud()||FB.sending)return;const text=FB.text.trim();if(!FB.type||text.length<3)return;
 FB.sending=true;fbMsg('');const b=$('fbSend');if(b){b.disabled=true;b.textContent='Sending…'}
 const d={type:FB.type,text:text.slice(0,FB_MAX),uid:ACCT.user.uid,ctx:fbContext(),at:Date.now(),status:'new'};
 if(FB.contact&&ACCT.user.email)d.email=String(ACCT.user.email).slice(0,200);
 try{const id=await FBX.sendFeedback(d);FB.sending=false;FB.sent=1;FB.text='';FB.type='';FB.msg='';
  if(FB.admin===true&&Array.isArray(FB.list))FB.list.unshift(Object.assign({key:id},d));feedbackTab()}
 catch(e){FB.sending=false;feedbackTab();if(e.code==='feedback-limit')return fbMsg('We can’t take any more messages from this account today. Please try again tomorrow. Your message is still here.');fbMsg('Couldn’t send: '+(e.code||e.message)+'. Check your internet and try again.')}}
/* called by parent() each time the Parent corner is drawn */
async function feedbackInit(){feedbackTab();
 if(!fbCloud()){FB.admin=false;return}
 if(FB.uid!==ACCT.user.uid){FB.uid=ACCT.user.uid;FB.admin=null;FB.list=null}
 if(FB.admin===null){try{FB.admin=await FBX.isAdmin(ACCT.user.uid)}catch(e){FB.admin=false}}
 if(FB.admin===true){feedbackTab();try{FB.list=await FBX.feedbackList(300)}catch(e){FB.list={err:'Couldn’t load feedback: '+(e.code||e.message)}}feedbackTab()}}

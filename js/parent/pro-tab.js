/* Speech Mantra: the Pro tab in the Parent corner.
   Everyone sees whether Pro is on and what it adds. In the iPhone or Android app a signed-in parent can buy it
   (₹799 a year, through the store) or restore it. Admins also see "Pro access": the list of email addresses
   that get Pro free, where they can add or remove one. Who has Pro is worked out in js/core/pro.js.
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
const PT={busy:false,msg:'',price:'',grants:null,gmsg:'',email:'',note:'',until:''};
const ptCloud=()=>ACCT.mode==='cloud'&&!!ACCT.user&&!!window.FBX;
const ptStore=()=>!!(window.NATIVE&&NATIVE.pro);
const ptDate=t=>new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});
const ptEmailOk=e=>/^[^@\s/]+@[^@\s/]+\.[^@\s/]+$/.test(e)&&e.length<=200;
function proStatusHTML(){
 const why=proWhy();
 if(isPro()){const g=PRO.grant;
  const line=why==='store'?'Your yearly subscription through '+esc(ptStore()?NATIVE.pro.store:'the app store')+'.':
   why==='grant'?'Given free by Speech Mantra'+(g&&g.until?', until '+esc(ptDate(g.until)):'')+'.':
   why==='admin'?'You’re an admin, so Pro is on for you.':'Pro is on.';
  return '<div class="panel"><div class="prohero"><div class="proico">👑</div><div><h3 class="ph" style="margin:0">Pro is on</h3><p class="note" style="margin:2px 0 0">'+line+'</p></div></div>'+
   '<ul class="prolist"><li>All '+ALLW.length+' worlds in every theme, and every new theme</li><li>Up to '+KIDS_PRO+' children on this account</li></ul>'+
   (why==='store'?'<p class="note" style="margin:0">To cancel, open your phone’s subscription settings ('+(ptStore()&&NATIVE.pro.store==='Google Play'?'Play Store › Payments and subscriptions':'Settings › your name › Subscriptions')+').</p>':'')+'</div>'}
 const price=PT.price||PRO_PRICE;
 let act;
 if(!ptCloud())act='<p class="note" style="margin:0 0 8px"><b>Sign in to get Pro.</b> Pro belongs to a grown-up’s account, so it works on every phone and iPad you sign in on.</p><button class="go" id="proSignIn" type="button">Sign in</button>';
 else if(ptStore()&&NATIVE.pro.available)act='<button class="go" id="proBuy" type="button"'+(PT.busy?' disabled':'')+'>'+(PT.busy?'Please wait…':'Get Pro for '+esc(price))+'</button><button class="link" id="proRestore" type="button"'+(PT.busy?' disabled':'')+'>Already bought it? Restore your purchase</button>'+
  '<p class="note" style="margin:6px 0 0">Paid through '+esc(NATIVE.pro.store)+' and renews every year. Cancel any time in your phone’s settings.</p>';
 else if(ptStore())act='<p class="note" style="margin:0">Buying Pro in the app is coming soon.</p>';
 else act='<p class="note" style="margin:0">Get Pro in the Speech Mantra app on iPhone or Android, signed in as <b>'+esc(ACCT.user.email||'this account')+'</b>.</p>';
 return '<div class="panel"><div class="prohero"><div class="proico">👑</div><div><h3 class="ph" style="margin:0">Speech Mantra Pro</h3><p class="note" style="margin:2px 0 0">More worlds to practise longer sentences, stories and real conversations.</p></div></div>'+
  '<ul class="prolist"><li><b>'+proWorldCount()+' more worlds</b>: every Describe, Story and Chat world, more of My Little Chef, School Day, My Town and Feelings, and all of Ocean Explorer, Train Explorer and Hero Academy</li><li><b>Every new theme</b> as soon as it comes out</li><li><b>Up to '+KIDS_PRO+' children</b> on one account (free has 1)</li></ul>'+
  '<p class="note" style="margin:0 0 4px">Always free: the first two worlds of every theme except Ocean Explorer, Train Explorer and Hero Academy, plus Christmas Sentence Builder, First Aid Help Chat, cloud saving and the daily reminder.</p>'+
  '<div class="proprice">'+esc(price)+'</div>'+act+'<div class="msg" id="proMsg" role="status">'+esc(PT.msg)+'</div>'+
  (ptCloud()?'<button class="link" id="proCheck" type="button">Given Pro by Speech Mantra? Check again</button>':'')+'</div>'}
function proAdminHTML(){if(!PRO.admin||!ptCloud())return '';
 const l=PT.grants;let body;
 if(l===null)body='<p class="note">Loading…</p>';
 else if(l.err)body='<p class="msg">'+esc(l.err)+'</p>';
 else body=l.length?l.map(g=>'<div class="grant" data-e="'+esc(g.key)+'"><div><b>'+esc(g.email||g.key)+'</b><small>'+(g.note?esc(g.note)+' · ':'')+(g.until?(g.until>Date.now()?'until ':'ended ')+esc(ptDate(g.until)):'no end date')+(g.by?' · added by '+esc(g.by):'')+'</small></div><button class="go alt grantDel" type="button">Remove</button></div>').join(''):'<p class="note">No one yet.</p>';
 return '<div class="panel"><h3 class="ph">Pro access (admins only)</h3><p class="note" style="margin:0 0 10px">Give Pro free to a therapist, a tester or a family. Type the email they sign in with. Apple can hide a parent’s real email, so for Sign in with Apple ask them for the address shown in the app’s Account tab.</p>'+
  '<div class="grantform set"><label>Email<input type="email" id="gEmail" maxlength="200" autocomplete="off" placeholder="name@example.com" value="'+esc(PT.email)+'"></label>'+
  '<label>Note (optional)<input type="text" id="gNote" maxlength="120" placeholder="e.g. Dr. Priya, SLP" value="'+esc(PT.note)+'"></label>'+
  '<label>Ends on (optional)<input type="date" id="gUntil" value="'+esc(PT.until)+'"></label>'+
  '<div class="small"><button class="go" id="gAdd" type="button">Add</button><span class="msg" id="gMsg" role="status">'+esc(PT.gmsg)+'</span></div></div>'+body+'</div>'}
function proTab(){const box=$('proBox');if(!box)return;box.innerHTML=proStatusHTML()+proAdminHTML();bindProTab()}
function ptSay(t){PT.msg=t;const m=$('proMsg');if(m)m.textContent=t}
async function ptRun(fn){if(PT.busy)return;PT.busy=true;PT.msg='';proTab();
 try{await fn()}catch(e){PT.msg='That didn’t work: '+((e&&(e.message||e.code))||'unknown error')+'. Check the internet and try again.'}
 PT.busy=false;proTab()}
function bindProTab(){
 if($('proSignIn'))$('proSignIn').onclick=()=>{ACCT.mode='';localStorage.removeItem('sm_mode');authView()};
 if($('proBuy'))$('proBuy').onclick=()=>ptRun(async()=>{const on=await NATIVE.pro.buy(ACCT.user.uid);if(on){PRO.store=true;await proRefresh();PT.msg='Thank you! Pro is on. 👑'}else PT.msg='No payment was made.'});
 if($('proRestore'))$('proRestore').onclick=()=>ptRun(async()=>{const on=await NATIVE.pro.restore(ACCT.user.uid);PRO.store=on;await proRefresh();PT.msg=on?'Your purchase is restored. Pro is on. 👑':'We couldn’t find a Pro purchase for this store account.'});
 if($('proCheck'))$('proCheck').onclick=()=>ptRun(async()=>{await proRefresh();PT.msg=isPro()?'Pro is on. 👑':'No Pro found for '+(ACCT.user.email||'this account')+' yet.'});
 if($('gEmail'))$('gEmail').oninput=e=>{PT.email=e.target.value};
 if($('gNote'))$('gNote').oninput=e=>{PT.note=e.target.value};
 if($('gUntil'))$('gUntil').onchange=e=>{PT.until=e.target.value};
 if($('gAdd'))$('gAdd').onclick=grantAdd;
 document.querySelectorAll('.grantDel').forEach(b=>b.onclick=()=>grantDel(b.closest('.grant').dataset.e,b))}
function ptLog(act,email,extra){return Object.assign({at:Date.now(),by:String(ACCT.user.email||'').slice(0,200),uid:ACCT.user.uid,email,act},extra)}
async function grantAdd(){const email=proKey(PT.email),note=PT.note.trim().slice(0,120);
 const until=PT.until?new Date(PT.until+'T23:59:59').getTime():null;
 const say=t=>{PT.gmsg=t;const m=$('gMsg');if(m)m.textContent=t};
 if(!ptEmailOk(email))return say('Please type a full email address.');
 if(until!==null&&!(until>Date.now()))return say('The end date has to be in the future.');
 const g={email,note,until,by:String(ACCT.user.email||'').slice(0,200),at:Date.now()};
 say('Saving…');$('gAdd').disabled=true;
 try{await FBX.setGrant(g,ptLog('add',email,{note,until}));
  if(Array.isArray(PT.grants)){PT.grants=PT.grants.filter(x=>x.key!==email);PT.grants.unshift(Object.assign({key:email},g))}
  PT.email=PT.note=PT.until='';PT.gmsg=email+' now has Pro.';if(email===PRO.email)await proRefresh();proTab()}
 catch(e){$('gAdd').disabled=false;say('Couldn’t save: '+(e.code||e.message))}}
async function grantDel(email,b){b.disabled=true;b.textContent='Removing…';
 try{await FBX.delGrant(email,ptLog('remove',email,{}));PT.grants=PT.grants.filter(x=>x.key!==email);PT.gmsg='Removed '+email+'.';if(email===PRO.email)await proRefresh();proTab()}
 catch(e){b.disabled=false;b.textContent='Couldn’t remove: '+(e.code||e.message)}}
/* called by parent() each time the Parent corner is drawn, after proTab(): the store price and the admin list */
let PT_UID='';
async function proTabLoad(){if(!ptCloud())return;
 if(PT_UID!==ACCT.user.uid){PT_UID=ACCT.user.uid;PT.grants=null;PT.price=''}
 if(ptStore()&&NATIVE.pro.available&&!PT.price&&!isPro())NATIVE.pro.price(ACCT.user.uid).then(p=>{if(p){PT.price=p;proTab()}},()=>{});
 if(PRO.admin&&PT.grants===null){try{PT.grants=await FBX.listGrants()}catch(e){PT.grants={err:'Couldn’t load the list: '+(e.code||e.message)}}proTab()}}

/* Speech Mantra: daily practice reminders for parents.
   Once Speech Mantra is installed (Add to Home Screen on iPhone, Install app on Android or a computer),
   a parent can turn on a daily reminder in Parent corner › Settings. The phone keeps a push token in
   users/{uid}/devices/{id}; a scheduled GitHub Action (scripts/reminders) sends the reminder at the
   chosen time, and skips the day if the app was already opened that day. Nothing here is cached:
   sw.js only shows notifications and opens the app when one is tapped.
   In the iPhone app (js/native.js) there is no server at all: the reminders are booked on the phone itself,
   so they work without an account too. */
const RM={reg:null,inst:null,dev:null,busy:false,msg:'',perm:''};
const RM_NAT=()=>!!(window.NATIVE&&NATIVE.remind);
const rmMsg=()=>{const k=(ST.name||'').trim();return {title:k?'Time to talk with '+k+'! 🗣️':'Time to talk! 🗣️',body:'Five minutes of Speech Mantra together today. Tap to open the app.'}};
const RM_ID=(()=>{let v=localStorage.getItem('sm_devId');if(!v){v=(self.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)).replace(/-/g,'').slice(0,24);localStorage.setItem('sm_devId',v)}return v})();
const RM_IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const rmApp=()=>RM_NAT()||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const rmPushOK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const rmLocal=()=>{try{return JSON.parse(localStorage.getItem('sm_remind')||'null')||{}}catch(e){return{}}};
const rmSetLocal=v=>localStorage.setItem('sm_remind',JSON.stringify(Object.assign(rmLocal(),v)));
const rmCloud=()=>ACCT.mode==='cloud'&&ACCT.user&&window.FBX;
const rmTZ=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'}catch(e){return 'UTC'}};
const rmFmt=t=>{const [h,m]=t.split(':').map(Number);return ((h+11)%12+1)+':'+String(m).padStart(2,'0')+' '+(h<12?'AM':'PM')};
const RM_TIMES=[...Array(31)].map((_,i)=>{const m=6*60+i*30;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')});

if(!RM_NAT()&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').then(r=>{RM.reg=r}).catch(e=>console.warn('service worker',e));
addEventListener('beforeinstallprompt',e=>{e.preventDefault();RM.inst=e;rmRender()});
addEventListener('appinstalled',()=>{RM.inst=null;rmRender()});

async function rmReg(){return RM.reg||(RM.reg=await navigator.serviceWorker.ready)}
async function rmNotify(title,body){try{const r=await rmReg();await r.showNotification(title,{body,icon:'icons/icon-192.png',tag:'daily-practice'})}catch(e){}}

/* What the Settings panel shows, depending on where the app is running */
function rmState(){
 if(RM_NAT())return RM.perm==='denied'?'blocked':'ok';
 if(!rmCloud())return 'signin';
 if(!FBX.pushReady)return 'notready';
 if(!rmPushOK())return RM_IOS&&!rmApp()?'ios-install':'unsupported';
 if(Notification.permission==='denied')return 'blocked';
 return 'ok';
}
function remindHTML(){return '<div class="panel" id="rmBox"></div>'}
function rmRender(){const box=$('rmBox');if(!box)return;
 const st=rmState(),loc=rmLocal(),dev=RM.dev||{},on=st==='ok'&&(RM_NAT()?!!loc.on:!!(dev.on&&dev.token)&&Notification.permission==='granted'),time=(RM_NAT()?loc.time:dev.time||loc.time)||'18:00',kid=esc(ST.name||'your child');
 const inst=RM.inst&&!rmApp()?'<button class="go alt" id="rmInst" type="button">Install the app on this device</button>':'';
 const body={
  signin:'<p class="note" style="margin:0">Sign in to get a daily reminder on your phone. Reminders are linked to your account.</p>',
  notready:'<p class="note" style="margin:0">Reminders are coming soon.</p>',
  'ios-install':'<p style="margin:0 0 6px">On iPhone and iPad, reminders work once Speech Mantra is on your Home Screen:</p><ol class="msteps"><li>In Safari, tap the <b>Share</b> button.</li><li>Tap <b>Add to Home Screen</b>, then <b>Add</b>.</li><li>Open Speech Mantra from the Home Screen icon, sign in, and come back here.</li></ol>',
  unsupported:'<p class="note" style="margin:0">This browser can’t show reminders. Try Chrome on Android, or Safari on iPhone after adding the app to the Home Screen.</p>'+(inst?'<div class="small" style="margin-top:8px">'+inst+'</div>':''),
  blocked:'<p class="note" style="margin:0">Notifications are turned off for Speech Mantra. Turn them on in your phone’s Settings › Notifications, then come back here.</p>',
  ok:'<div class="set"><label>Remind me every day to practise with '+kid+'<input type="checkbox" id="rmOn"'+(on?' checked':'')+(RM.busy?' disabled':'')+'></label>'+
   '<label>Reminder time<select id="rmTime"'+(RM.busy?' disabled':'')+'>'+RM_TIMES.map(t=>'<option value="'+t+'"'+(t===time?' selected':'')+'>'+rmFmt(t)+'</option>').join('')+'</select></label>'+
   '<p class="note" style="margin:-4px 0 0">'+(on?'You’ll get one reminder a day, around '+rmFmt(time)+'. If you’ve already opened the app that day, we skip it.':'One gentle reminder a day. Turning it on asks your phone for permission.')+'</p>'+
   (on?'<div class="small"><button class="go alt" id="rmTest" type="button">Send a test reminder</button></div>':'')+(inst?'<div class="small">'+inst+'</div>':'')+'</div>'
 }[st];
 box.innerHTML='<h3 class="ph">Daily reminder</h3>'+body+'<p class="note" id="rmMsg" style="margin:8px 0 0">'+esc(RM.msg)+'</p>';
 const m=t=>{RM.msg=t;const e=$('rmMsg');if(e)e.textContent=t};
 if($('rmInst'))$('rmInst').onclick=async()=>{const p=RM.inst;RM.inst=null;try{p.prompt();await p.userChoice}catch(e){}rmRender()};
 if($('rmOn'))$('rmOn').onchange=e=>{const want=e.target.checked;(want?remindOn($('rmTime').value):remindOff()).then(()=>m(''),err=>m(err&&err.message||String(err))).finally(()=>{RM.busy=false;rmRender()})};
 if($('rmTime'))$('rmTime').onchange=e=>{const t=e.target.value;rmSetLocal({time:t});if(!on){rmRender();return}
  if(RM_NAT()){NATIVE.remind.schedule(t,rmMsg(),true).then(()=>m('Saved. Next reminder around '+rmFmt(t)+'.'),err=>m('Couldn’t save: '+(err.message||err)));rmRender();return}
  RM.dev=Object.assign({},RM.dev,{time:t});FBX.saveDevice(ACCT.user.uid,RM_ID,{time:t,tz:rmTZ()}).then(()=>m('Saved. Next reminder around '+rmFmt(t)+'.'),err=>m('Couldn’t save: '+(err.code||err.message)));rmRender()};
 if($('rmTest'))$('rmTest').onclick=()=>{(RM_NAT()?NATIVE.remind.now:rmNotify)('Time to talk!','This is how the daily reminder will look. Tap it to open Speech Mantra.');m('Sent. It should pop up in a moment.')};
}
async function remindOn(time){
 RM.busy=true;rmRender();
 if(RM_NAT()){
  if(!(await NATIVE.remind.ask())){RM.perm='denied';throw new Error('Notifications are off. Turn them on in Settings › Apps › Speech Mantra › Notifications, then try again.')}
  RM.perm='granted';await NATIVE.remind.schedule(time,rmMsg(),true);rmSetLocal({on:true,time,seen:dayKey(0)});
  NATIVE.remind.now('Reminders are on','We’ll remind you every day around '+rmFmt(time)+' to practise with '+(ST.name||'your child')+'.');return}
 // ask first, while the tap still counts as the parent's own action (iPhone needs that)
 const perm=await Notification.requestPermission();
 if(perm!=='granted')throw new Error(perm==='denied'?'Notifications are blocked. Turn them on in your phone’s Settings, then try again.':'No permission yet. Tap the switch again and choose Allow.');
 const reg=await rmReg();
 let token;try{token=await FBX.pushToken(reg)}catch(e){throw new Error('Couldn’t set up reminders on this device: '+(e.code||e.message))}
 const data={token,on:true,time,tz:rmTZ(),kid:(ST.name||'').slice(0,40),seen:dayKey(0),plat:RM_IOS?'ios':/Android/.test(navigator.userAgent)?'android':'web'};
 await FBX.saveDevice(ACCT.user.uid,RM_ID,data);
 RM.dev=data;rmSetLocal({on:true,time,uid:ACCT.user.uid,seen:dayKey(0)});
 rmNotify('Reminders are on','We’ll remind you every day around '+rmFmt(time)+' to practise with '+(ST.name||'your child')+'.');
}
async function remindOff(){
 RM.busy=true;rmRender();
 if(RM_NAT()){await NATIVE.remind.cancel();rmSetLocal({on:false});return}
 await FBX.saveDevice(ACCT.user.uid,RM_ID,{on:false});
 RM.dev=Object.assign({},RM.dev,{on:false});rmSetLocal({on:false});
}
/* Parent corner › Settings: draw the panel, then fetch this device's saved setting */
function bindRemind(){rmRender();
 if(RM_NAT()){NATIVE.remind.state().then(p=>{RM.perm=p;rmRender()});return}
 if(rmState()!=='ok')return;
 FBX.getDevice(ACCT.user.uid,RM_ID).then(d=>{RM.dev=d||{};rmSetLocal({on:!!(d&&d.on),time:(d&&d.time)||rmLocal().time});rmRender()},()=>{})}

/* Called from home(): tell the reminder sender the app was opened today (so today's reminder is skipped),
   keep the push token fresh, and invite a parent who opens the installed app to turn reminders on. */
function remindSeen(){
 const loc=rmLocal(),today=dayKey(0);
 if(RM_NAT()){
  if(loc.on&&loc.seen!==today){rmSetLocal({seen:today});NATIVE.remind.schedule(loc.time||'18:00',rmMsg(),true).catch(e=>console.warn('reminder',e))}
  rmInvite(loc);return}
 if(!rmCloud()||!FBX.pushReady||!rmPushOK())return;
 if(loc.on&&loc.uid===ACCT.user.uid&&loc.seen!==today&&Notification.permission==='granted'){
  rmSetLocal({seen:today});
  rmReg().then(r=>FBX.pushToken(r)).then(token=>FBX.saveDevice(ACCT.user.uid,RM_ID,{token,seen:today,tz:rmTZ(),kid:(ST.name||'').slice(0,40)})).catch(e=>console.warn('reminder',e));
 }
 if(Notification.permission==='default')rmInvite(loc);
}
function rmInvite(loc){
 const ask=localStorage.getItem('sm_remindAsk')||'';
 if(rmApp()&&!loc.on&&(!ask||ask<=dayKey(7))&&!$('rmAsk')){
  const d=document.createElement('div');d.className='panel';d.id='rmAsk';
  d.innerHTML='<p style="margin:0 0 8px;font-weight:800">🔔 Grown-ups: want a daily reminder to practise?</p><div class="small"><button class="go" id="rmAskGo" type="button">Set it up</button><button class="go alt" id="rmAskNo" type="button">Not now</button></div>';
  $('vHome').prepend(d);
  $('rmAskNo').onclick=()=>{localStorage.setItem('sm_remindAsk',dayKey(0));d.remove()};
  $('rmAskGo').onclick=()=>{localStorage.setItem('sm_remindAsk',dayKey(0));PTAB='set';parentGate()};
 }
}

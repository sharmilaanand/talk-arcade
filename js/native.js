/* Speech Mantra: what's different inside the iPhone and Android apps. Not loaded by the website: ios-app/scripts/build-www.js adds it
   as the first script of the app's copy of index.html. It gives the rest of the app
   - NATIVE: sign-in with Apple and Google through the phone (ParentSignInPlugin, in ios-app/ios and ios-app/android), sharing a file,
     and buying Pro (NATIVE.pro)
   - SpeechRecognition: a choice of two listening engines behind the browser's usual interface, so speech.js doesn't change
   - NATIVE.remind: the parent's daily practice reminder, as a notification booked on the phone (@capacitor/local-notifications)
   - on Android, speechSynthesis: the web view there has no voice of its own, so it is made from the phone's (KidVoicePlugin.java) */
window.NATIVE=(()=>{
 const P=(window.Capacitor&&window.Capacitor.Plugins)||{},plat=(window.Capacitor&&Capacitor.getPlatform&&Capacitor.getPlatform())||'ios',ANDROID=plat==='android',
  /* the phone's own recognizer (Apple's, or Android's: the same plugin). Android's web view has no engine that works */
  AppleSR=P.SpeechRecognition,WebSR=ANDROID?null:window.SpeechRecognition||window.webkitSpeechRecognition;
 /* Firebase console > Project settings > the iOS app > GoogleService-Info.plist > CLIENT_ID. Not a secret.
    While it is empty, the app shows only Sign in with Apple. */
 const GOOGLE_IOS_CLIENT_ID='25953478202-doq7sr50kaep5mko3r92hoifb3f2aqvd.apps.googleusercontent.com';
 /* Android asks Google with the website's client ID (GCID in accounts.js). Google also wants the app itself registered:
    Firebase console > Project settings > an Android app with the SHA-1 from Play Console (see ios-app/README.md) */
 const GOOGLE_WEB_CLIENT_ID='25953478202-790vl0h35piumb112drt6529mudvll48.apps.googleusercontent.com';

 /* ---------- listening: Safari's engine (what the website uses) or Apple's own recognizer ---------- */
 const EKEY='sm_engine';
 const chosen=()=>{try{return localStorage.getItem(EKEY)||''}catch(e){return ''}};
 const setEngine=v=>{try{localStorage.setItem(EKEY,v)}catch(e){}};
 const engine=()=>!WebSR?'apple':!AppleSR?'web':chosen()==='apple'?'apple':'web';

 /* Apple's recognizer allows one session at a time, so a new one waits until the last has let go of the mic */
 let cur=null,wired=null,idle=Promise.resolve(),freed=()=>{};
 function wire(){return wired||(wired=Promise.all([
  AppleSR.addListener('partialResults',e=>{if(cur)cur._words(e)}),
  AppleSR.addListener('error',e=>{if(cur)cur._error(e)}),
  AppleSR.addListener('listeningState',e=>{if(!cur)return;if(e.status==='started')cur._started();else if(e.status==='stopped')cur._ended()})]))}
 const QUIET=1500; /* the phrase is over after this long with no new words */
 class AppleRecognition{
  /* while Apple's recognizer has the mic, the iPhone plays the kids' voices quietly, so speech.js turns it off before they talk */
  constructor(){this.offToTalk=true;this.lang='en-IN';this.maxAlternatives=1;this._m=[];this._live=false}
  start(){if(this._live)throw new Error('already started');this._live=true;this._m=[];this._halt=this._drop=false;this._go()}
  async _go(){
   await idle;if(this._halt)return this._finish();
   try{await wire();const p=await AppleSR.requestPermissions();if(p.speechRecognition!=='granted'){this._fail('not-allowed');return this._finish()}
    if(this._halt)return this._finish();
    idle=new Promise(r=>{freed=r});cur=this;
    await AppleSR.start({language:this.lang,maxResults:this.maxAlternatives,partialResults:true,popup:false})}
   catch(e){if(this._live){this._fail(/UNAVAILABLE/.test(e&&e.code)?'service-not-allowed':'start-failed');this._ended()}}}
  _started(){if(this._live&&this.onstart)this.onstart({});if(this._halt)this._off().catch(()=>{})}
  _words(e){if(this._drop)return;const m=(e.matches||[]).filter(Boolean);if(!m.length)return;this._m=m;if(!this._halt)this._emit(false);clearTimeout(this._t);if(!this._halt)this._t=setTimeout(()=>this.stop(),QUIET)}
  _emit(final){const r=this._m.map(t=>({transcript:t,confidence:1}));r.isFinal=final;if(this.onresult)this.onresult({resultIndex:0,results:[r]})}
  _fail(error){if(this.onerror)this.onerror({error})}
  /* silence also ends as an error from Apple: that's "no-speech" to the app, which simply listens again */
  _error(e){if(/PERMISSION/.test(e.code))this._fail('not-allowed');else if(/UNAVAILABLE|UNSUPPORTED/.test(e.code))this._fail('service-not-allowed');else if(/^AUDIO$|AUDIO_/.test(e.code))this._fail('audio-capture');else this._fail('no-speech')}
  _ended(){if(cur===this){cur=null;freed()}this._finish()}
  _finish(){if(!this._live)return;this._live=false;clearTimeout(this._t);if(this._m.length)this._emit(true);if(this.onend)this.onend({})}
  stop(){if(!this._live||this._halt)return;this._halt=true;clearTimeout(this._t);if(cur===this)this._off().catch(()=>this._ended())}
  /* stop waits up to 2 seconds for Apple's last words; after abort they aren't wanted, so forceStop frees the mic at once */
  _off(){return this._drop?AppleSR.forceStop():AppleSR.stop()}
  abort(){if(!this._live)return;this._drop=true;this._m=[];clearTimeout(this._t);if(!this._halt)this.stop();else if(cur===this)this._off().catch(()=>this._ended())}
 }
 function Listener(){
  if(engine()==='apple')return new AppleRecognition();
  const r=new WebSR();
  /* if this iPhone won't let Safari's engine run inside an app, use Apple's from the next tap on */
  if(AppleSR)r.addEventListener('error',e=>{if(e.error==='service-not-allowed'&&!chosen())setEngine('apple')});
  return r}
 if(AppleSR||WebSR)window.SpeechRecognition=Listener;

 /* ---------- sign-in: get a token from Apple or Google, then reload; accounts.js signs in with it on start-up,
    the same way it does when the website comes back from Google ---------- */
 const TKEY='sm_ntok';
 const token=async p=>p==='apple'?P.ParentSignIn.apple():P.ParentSignIn.google({clientId:ANDROID?GOOGLE_WEB_CLIENT_ID:GOOGLE_IOS_CLIENT_ID});
 async function signIn(p,say){if(ANDROID&&!await grownUp()){say('Please ask a grown-up to sign in. You can play without an account.');return}
  say(p==='apple'?'Opening Sign in with Apple…':'Opening Google…');
  try{const t=await token(p);sessionStorage.setItem(TKEY,JSON.stringify({p,tok:t.idToken,nonce:t.nonce||''}));location.reload()}
  catch(e){say(e&&e.code==='cancelled'?'Sign-in was cancelled. Tap the button to try again.':'Sign-in didn’t work: '+((e&&e.message)||'unknown error'))}}
 function takeToken(){try{const t=JSON.parse(sessionStorage.getItem(TKEY)||'null');sessionStorage.removeItem(TKEY);return t}catch(e){return null}}

 /* ---------- daily practice reminder: scheduled on the phone itself, so no server and no account are needed.
    The next 30 days are booked; every visit books them again, skipping today because the app was opened. ---------- */
 const LN=P.LocalNotifications,RIDS=[...Array(30)].map((_,i)=>9100+i);
 const remind=LN?{
  state:async()=>{try{return (await LN.checkPermissions()).display}catch(e){return 'prompt'}},
  ask:async()=>{let p=await LN.checkPermissions();if(p.display!=='granted')p=await LN.requestPermissions();return p.display==='granted'},
  cancel:()=>LN.cancel({notifications:RIDS.map(id=>({id}))}).catch(()=>{}),
  schedule:async(time,msg,openedToday)=>{await remind.cancel();const [h,m]=time.split(':').map(Number),now=new Date(),list=[];
   for(let i=0;i<=30&&list.length<RIDS.length;i++){const at=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i,h,m);
    if(at<=now||(i===0&&openedToday))continue;list.push({id:RIDS[list.length],title:msg.title,body:msg.body,schedule:{at,allowWhileIdle:true}})}
   if(list.length)await LN.schedule({notifications:list});return list.length},
  now:(title,body)=>LN.schedule({notifications:[{id:9099,title,body,schedule:{at:new Date(Date.now()+2000)}}]}).catch(()=>{})
 }:null;
 /* Google Play: a children's app may offer Google sign-in only to grown-ups, so Android asks for a birth year first.
    It doesn't say which answer is needed, and the year is not kept. */
 const grownUp=()=>new Promise(done=>{const end=ok=>{closeModal();done(ok)};
  modal('<h2>What year were you born?</h2><div class="set"><input type="text" inputmode="numeric" id="guYear" maxlength="4" autocomplete="off" aria-label="Year you were born"></div><button class="go" id="guGo" type="button">Next</button><button class="link" id="guNo" type="button">Cancel</button>');
  $('guGo').onclick=()=>{const y=+$('guYear').value,now=new Date().getFullYear();if(y>=1900&&y<=now)end(now-y>18)};
  $('guNo').onclick=()=>end(false);$('guYear').focus()});

 /* ---------- Pro: the ₹799 yearly subscription, bought through the App Store (or Google Play) with RevenueCat.
    RevenueCat > Project settings > API keys: the public app-specific key (appl_… for Apple, goog_… for Google). Not a secret.
    While a key is empty, the Pro tab says buying in the app is coming soon. The RevenueCat user is the Firebase account,
    so Pro follows the parent's sign-in to any phone or iPad. The entitlement is called "pro". ---------- */
 const RC_KEY={ios:'',android:''};
 const Purch=P.Purchases,rcKey=RC_KEY[plat]||'';
 const ENT='pro',hasPro=ci=>!!(ci&&ci.entitlements&&ci.entitlements.active&&ci.entitlements.active[ENT]);
 let rcCfg=null,rcUid='';
 async function rc(uid){if(!Purch||!rcKey)throw new Error('Buying in the app isn’t set up yet.');
  if(!rcCfg)rcCfg=Purch.configure({apiKey:rcKey,appUserID:uid}).then(()=>{rcUid=uid},e=>{rcCfg=null;throw e});
  await rcCfg;if(uid&&uid!==rcUid){await Purch.logIn({appUserID:uid});rcUid=uid}}
 async function yearly(uid){await rc(uid);const o=await Purch.getOfferings(),c=o&&o.current;return c&&(c.annual||(c.availablePackages||[])[0])||null}
 const cancelled=e=>!!e&&(e.userCancelled===true||String(e.code)==='1'||/cancel/i.test(e.message||''));
 const pro={available:!!(Purch&&rcKey),store:ANDROID?'Google Play':'the App Store',
  check:async uid=>{await rc(uid);return hasPro((await Purch.getCustomerInfo()).customerInfo)},
  price:async uid=>{const p=await yearly(uid);return p&&p.product?p.product.priceString:''},
  /* true: Pro is on. false: cancelled. Throws on any other problem */
  buy:async uid=>{const p=await yearly(uid);if(!p)throw new Error('The yearly plan isn’t available right now.');
   try{return hasPro((await Purch.purchasePackage({aPackage:p})).customerInfo)}catch(e){if(cancelled(e))return false;throw e}},
  restore:async uid=>{await rc(uid);return hasPro((await Purch.restorePurchases()).customerInfo)},
  signOut:async()=>{if(rcCfg&&rcUid){try{await Purch.logOut()}catch(e){}rcUid=''}}};

 async function shareFile(blob,name){if(ANDROID){try{await P.ParentTools.shareText({name,type:blob.type.split(';')[0]||'text/plain',text:await blob.text()})}catch(e){}return}
  const f=new File([blob],name,{type:blob.type});try{await navigator.share({files:[f]})}catch(e){}}
 /* ---------- Android: the kids' voices, behind the browser's usual speechSynthesis ---------- */
 if(ANDROID&&P.KidVoice){
  /* Google's voices have code names. The app picks a boy's or girl's voice by name, so say which is which */
  const GIRL=/-x-(ahp|cxx|ena|enc|sfg|iob|iog|tpc|tpf|gba|gbc|gbg|fis|aua|auc|afh)/,BOY=/-x-(end|ene|iol|iom|tpd|rjs|gbb|gbd|aub|aud)/;
  let voices=[],line=[];
  const load=()=>P.KidVoice.voices().then(r=>{voices=(r.voices||[]).filter(v=>v.local).map(v=>({voiceURI:v.name,lang:v.lang,localService:true,default:false,
   name:v.name+(GIRL.test(v.name)?' female':BOY.test(v.name)?' male':'')+(v.quality>=400?' enhanced':'')}))},()=>{});
  load();
  const ss={get speaking(){return line.length>0},get pending(){return line.length>1},paused:false,getVoices:()=>voices,
   speak(u){line.push(u);const over=()=>{const i=line.indexOf(u);if(i<0)return;line.splice(i,1);if(u.onend)u.onend({})};if(!voices.length)load();
    P.KidVoice.speak({text:u.text,lang:u.lang||'en-IN',voice:u.voice?u.voice.voiceURI:'',rate:u.rate,pitch:u.pitch}).then(over,over)},
   cancel(){const was=line;line=[];if(!was.length)return;P.KidVoice.stop().catch(()=>{});was.forEach(u=>u.onend&&u.onend({}))},
   pause(){},resume(){},addEventListener(){},removeEventListener(){}};
  Object.defineProperty(window,'speechSynthesis',{value:ss,configurable:true});
  window.SpeechSynthesisUtterance=class{constructor(t){this.text=t||'';this.lang='';this.rate=1;this.pitch=1;this.volume=1;this.voice=null}}}
 /* white clock and battery signs on the purple bar at the top */
 if(ANDROID&&P.SystemBars)P.SystemBars.setStyle({style:'DARK'}).catch(()=>{});

 return {remind,android:ANDROID,hasGoogle:!!GOOGLE_IOS_CLIENT_ID,hasBoth:!!(AppleSR&&WebSR),engine,setEngine,signIn,token,takeToken,shareFile,pro};
})();

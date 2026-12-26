/* Speech Mantra: what's different inside the iPhone app. Not loaded by the website: ios-app/scripts/build-www.js adds it
   as the first script of the app's copy of index.html. It gives the rest of the app
   - NATIVE: sign-in with Apple and Google through the iPhone (ios-app/ios/App/App/ParentSignInPlugin.swift), sharing a file,
     and buying Pro (NATIVE.pro)
   - NATIVE.remind: the parent's daily practice reminder, as a notification booked on the phone (@capacitor/local-notifications)
   - SpeechRecognition: a choice of two listening engines behind the browser's usual interface, so speech.js doesn't change */
window.NATIVE=(()=>{
 const P=(window.Capacitor&&window.Capacitor.Plugins)||{},AppleSR=P.SpeechRecognition,WebSR=window.SpeechRecognition||window.webkitSpeechRecognition;
 /* Firebase console > Project settings > the iOS app > GoogleService-Info.plist > CLIENT_ID. Not a secret.
    While it is empty, the app shows only Sign in with Apple. */
 const GOOGLE_IOS_CLIENT_ID='25953478202-doq7sr50kaep5mko3r92hoifb3f2aqvd.apps.googleusercontent.com';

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
   catch(e){if(this._live){this._fail('start-failed');this._ended()}}}
  _started(){if(this._live&&this.onstart)this.onstart({});if(this._halt)this._off().catch(()=>{})}
  _words(e){if(this._drop)return;const m=(e.matches||[]).filter(Boolean);if(!m.length)return;this._m=m;if(!this._halt)this._emit(false);clearTimeout(this._t);if(!this._halt)this._t=setTimeout(()=>this.stop(),QUIET)}
  _emit(final){const r=this._m.map(t=>({transcript:t,confidence:1}));r.isFinal=final;if(this.onresult)this.onresult({resultIndex:0,results:[r]})}
  _fail(error){if(this.onerror)this.onerror({error})}
  /* silence also ends as an error from Apple: that's "no-speech" to the app, which simply listens again */
  _error(e){if(/MICROPHONE_PERMISSION/.test(e.code))this._fail('not-allowed');else if(/UNAVAILABLE|UNSUPPORTED/.test(e.code))this._fail('service-not-allowed');else if(/AUDIO_/.test(e.code))this._fail('audio-capture');else this._fail('no-speech')}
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
 const token=async p=>p==='apple'?P.ParentSignIn.apple():P.ParentSignIn.google({clientId:GOOGLE_IOS_CLIENT_ID});
 async function signIn(p,say){say(p==='apple'?'Opening Sign in with Apple…':'Opening Google…');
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

 /* ---------- Pro: the ₹799 yearly subscription, bought through the App Store (or Google Play) with RevenueCat.
    RevenueCat > Project settings > API keys: the public app-specific key (appl_… for Apple, goog_… for Google). Not a secret.
    While a key is empty, the Pro tab says buying in the app is coming soon. The RevenueCat user is the Firebase account,
    so Pro follows the parent's sign-in to any phone or iPad. The entitlement is called "pro". ---------- */
 const RC_KEY={ios:'',android:''};
 const Purch=P.Purchases,plat=(window.Capacitor&&Capacitor.getPlatform&&Capacitor.getPlatform())||'ios',rcKey=RC_KEY[plat]||'';
 const ENT='pro',hasPro=ci=>!!(ci&&ci.entitlements&&ci.entitlements.active&&ci.entitlements.active[ENT]);
 let rcCfg=null,rcUid='';
 async function rc(uid){if(!Purch||!rcKey)throw new Error('Buying in the app isn’t set up yet.');
  if(!rcCfg)rcCfg=Purch.configure({apiKey:rcKey,appUserID:uid}).then(()=>{rcUid=uid},e=>{rcCfg=null;throw e});
  await rcCfg;if(uid&&uid!==rcUid){await Purch.logIn({appUserID:uid});rcUid=uid}}
 async function yearly(uid){await rc(uid);const o=await Purch.getOfferings(),c=o&&o.current;return c&&(c.annual||(c.availablePackages||[])[0])||null}
 const cancelled=e=>!!e&&(e.userCancelled===true||String(e.code)==='1'||/cancel/i.test(e.message||''));
 const pro={available:!!(Purch&&rcKey),store:plat==='android'?'Google Play':'the App Store',
  check:async uid=>{await rc(uid);return hasPro((await Purch.getCustomerInfo()).customerInfo)},
  price:async uid=>{const p=await yearly(uid);return p&&p.product?p.product.priceString:''},
  /* true: Pro is on. false: cancelled. Throws on any other problem */
  buy:async uid=>{const p=await yearly(uid);if(!p)throw new Error('The yearly plan isn’t available right now.');
   try{return hasPro((await Purch.purchasePackage({aPackage:p})).customerInfo)}catch(e){if(cancelled(e))return false;throw e}},
  restore:async uid=>{await rc(uid);return hasPro((await Purch.restorePurchases()).customerInfo)},
  signOut:async()=>{if(rcCfg&&rcUid){try{await Purch.logOut()}catch(e){}rcUid=''}}};

 async function shareFile(blob,name){const f=new File([blob],name,{type:blob.type});try{await navigator.share({files:[f]})}catch(e){}}
 return {remind,hasGoogle:!!GOOGLE_IOS_CLIENT_ID,hasBoth:!!(AppleSR&&WebSR),engine,setEngine,signIn,token,takeToken,shareFile,pro};
})();

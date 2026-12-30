/* Speech Mantra: Firebase sign-in and cloud save (an ES module, loaded after the app scripts) */
const cfg={apiKey:"AIzaSyAkW7gYJSs-LSkTUM6p6rHC4HnaQQDi_vM",authDomain:"speech-mantra.firebaseapp.com",projectId:"speech-mantra",storageBucket:"speech-mantra.firebasestorage.app",messagingSenderId:"25953478202",appId:"1:25953478202:web:449f622fc29294a102b703"};
/* Web push key: Firebase console > Project settings > Cloud Messaging > Web Push certificates > Key pair.
   It is a public key, safe to keep here. Empty means daily reminders aren't set up yet. */
const VAPID='';
const V='13.5.1',B='https://www.gstatic.com/firebasejs/'+V+'/';
try{
 const {initializeApp}=await import(B+'firebase-app.js');
 const A=await import(B+'firebase-auth.js');
 const F=await import(B+'firebase-firestore.js');
 const app=initializeApp(cfg),auth=A.initializeAuth(app,{persistence:A.browserLocalPersistence});
 let db;try{db=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})})}catch(e){db=F.getFirestore(app)}
 const prov=new A.GoogleAuthProvider();prov.setCustomParameters({prompt:'select_account'});
 /* a Google token, or with a nonce, an Apple one (iPhone app) */
 const cred=(t,nonce)=>nonce===undefined?A.GoogleAuthProvider.credential(t):new A.OAuthProvider('apple.com').credential({idToken:t,rawNonce:nonce});
 const reauth=async u=>{if(!window.NATIVE)return A.reauthenticateWithPopup(u,prov,A.browserPopupRedirectResolver);
  const p=hasApple(u)&&!NATIVE.android?'apple':'google',t=await NATIVE.token(p);return A.reauthenticateWithCredential(u,cred(t.idToken,p==='apple'?t.nonce:undefined))};
 const kidsCol=uid=>F.collection(db,'users',uid,'children'),slotsCol=uid=>F.collection(db,'users',uid,'slots');
 const denied=e=>!!e&&e.code==='permission-denied';
 /* limits the database keeps (firestore.rules): 10 children an account, 5 feedback messages a day */
 const KID_SLOTS=10,FB_A_DAY=5;
 const hasApple=u=>u.providerData.some(d=>d.providerId==='apple.com');
 /* ends the Sign in with Apple link, with the one-time code from a fresh Apple sign-in. True when Apple's side is done.
    Needs the Services ID, Team ID and key filled in under Firebase > Authentication > Sign-in method > Apple. */
 const revokeApple=async(u,code)=>{if(!code)return false;
  try{const r=await fetch('https://identitytoolkit.googleapis.com/v2/accounts:revokeToken?key='+cfg.apiKey,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({providerId:'apple.com',tokenType:'CODE',token:code,idToken:await u.getIdToken()})});
   if(!r.ok)console.warn('Apple link not ended',r.status);return r.ok}catch(e){console.warn('Apple link not ended',e);return false}};
 window.FBX={
  onUser:cb=>A.onAuthStateChanged(auth,cb),
  signIn:async()=>{try{return await A.signInWithPopup(auth,prov,A.browserPopupRedirectResolver)}catch(e){if(e&&(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment'))return A.signInWithRedirect(auth,prov,A.browserPopupRedirectResolver);throw e}},
  signInWithToken:(t,nonce)=>A.signInWithCredential(auth,cred(t,nonce)),
  signOut:()=>A.signOut(auth),
  listKids:async uid=>{const q=await F.getDocs(kidsCol(uid));return q.docs.map(d=>Object.assign({id:d.id},d.data())).sort((a,b)=>(a.created||0)-(b.created||0))},
  /* a new child takes a free place (users/{uid}/slots/1 to 10), written together with the profile.
     If the newer rules aren't published yet, places are refused, so it's saved the older way. */
  addKid:async(uid,data)=>{const ref=F.doc(kidsCol(uid)),v=Object.assign({},data,{created:Date.now(),updated:Date.now()});
   try{const [kids,slots]=await Promise.all([F.getDocs(kidsCol(uid)),F.getDocs(slotsCol(uid))]),ids=new Set(kids.docs.map(d=>d.id)),used=new Set(slots.docs.filter(d=>ids.has(d.data().cid)).map(d=>d.id));
    let n=1;while(n<=KID_SLOTS&&used.has(String(n)))n++;
    if(n>KID_SLOTS)throw new Error('this account already has the most children it can have');
    const b=F.writeBatch(db);b.set(F.doc(slotsCol(uid),String(n)),{cid:ref.id});b.set(ref,Object.assign({slot:n},v));await b.commit()}
   catch(e){if(!denied(e))throw e;await F.setDoc(ref,v)}
   return Object.assign({id:ref.id},v)},
  saveKid:(uid,cid,data)=>F.setDoc(F.doc(db,'users',uid,'children',cid),Object.assign({},data,{updated:Date.now()}),{merge:true}),
  deleteKid:(uid,cid)=>F.deleteDoc(F.doc(db,'users',uid,'children',cid)),
  getMeta:async uid=>{const d=await F.getDoc(F.doc(db,'users',uid));return d.exists()?d.data():null},
  setMeta:(uid,data)=>F.setDoc(F.doc(db,'users',uid),data,{merge:true}),
  /* sentence scripts: one shared document, an admins list and an append-only change log */
  getScripts:async()=>{const d=await F.getDoc(F.doc(db,'config','scripts'));return d.exists()?d.data():null},
  isAdmin:async uid=>{try{return (await F.getDoc(F.doc(db,'admins',uid))).exists()}catch(e){return false}},
  saveScripts:async(data,ver,by,logs)=>{const b=F.writeBatch(db);b.set(F.doc(db,'config','scripts'),{data,ver,by,updated:Date.now()});
   logs.forEach(l=>b.set(F.doc(F.collection(db,'scriptLog')),Object.assign({},l,{ver})));await b.commit()},
  scriptLog:async n=>{const q=await F.getDocs(F.query(F.collection(db,'scriptLog'),F.orderBy('at','desc'),F.limit(n||200)));return q.docs.map(d=>Object.assign({key:d.id},d.data()))},
  /* daily practice reminders: one document per phone or browser, under the parent's own record */
  pushReady:!!VAPID,
  pushToken:async reg=>{const M=await import(B+'firebase-messaging.js');if(!(await M.isSupported()))throw new Error('unsupported');return M.getToken(M.getMessaging(app),{vapidKey:VAPID,serviceWorkerRegistration:reg})},
  pushOff:async()=>{try{const M=await import(B+'firebase-messaging.js');if(await M.isSupported())await M.deleteToken(M.getMessaging(app))}catch(e){}},
  getDevice:async(uid,id)=>{const d=await F.getDoc(F.doc(db,'users',uid,'devices',id));return d.exists()?d.data():null},
  saveDevice:(uid,id,data)=>F.setDoc(F.doc(db,'users',uid,'devices',id),Object.assign({},data,{updated:Date.now()}),{merge:true}),
  deleteDevice:(uid,id)=>F.deleteDoc(F.doc(db,'users',uid,'devices',id)),
  /* feedback from families: anyone signed in can send; admins read it and mark it done */
  /* the message's id holds the day and a number from 1 to 5; a number already used today is refused, so try the next */
  sendFeedback:async d=>{const day=Math.floor(Date.now()/864e5);
   for(let n=1;n<=FB_A_DAY;n++){const id=d.uid+'_'+day+'_'+n;try{await F.setDoc(F.doc(db,'feedback',id),d);return id}catch(e){if(!denied(e))throw e}}
   throw Object.assign(new Error('daily feedback limit'),{code:'feedback-limit'})},
  feedbackList:async n=>{const q=await F.getDocs(F.query(F.collection(db,'feedback'),F.orderBy('at','desc'),F.limit(n||300)));return q.docs.map(d=>Object.assign({key:d.id},d.data()))},
  setFeedbackStatus:(id,status)=>F.updateDoc(F.doc(db,'feedback',id),{status}),
  /* Pro access: admins give Pro free to an email address; each parent can read only the entry for their own email */
  getGrant:async email=>{const d=await F.getDoc(F.doc(db,'proGrants',email));return d.exists()?d.data():null},
  listGrants:async()=>{const q=await F.getDocs(F.query(F.collection(db,'proGrants'),F.orderBy('at','desc'),F.limit(500)));return q.docs.map(d=>Object.assign({key:d.id},d.data()))},
  setGrant:async(g,log)=>{const b=F.writeBatch(db);b.set(F.doc(db,'proGrants',g.email),g);b.set(F.doc(F.collection(db,'proLog')),log);await b.commit()},
  delGrant:async(email,log)=>{const b=F.writeBatch(db);b.delete(F.doc(db,'proGrants',email));b.set(F.doc(F.collection(db,'proLog')),log);await b.commit()},
  /* Apple accounts: the parent confirms with Apple first (cancelling deletes nothing), and the Apple link is ended.
     Gives back {appleLeft:true} when the link couldn't be ended, so the parent can be told how to do it. */
  deleteAll:async uid=>{const u=auth.currentUser;let appleLeft=false;
   if(hasApple(u)){appleLeft=true;
    if(window.NATIVE&&!NATIVE.android){const t=await NATIVE.token('apple');await A.reauthenticateWithCredential(u,cred(t.idToken,t.nonce));appleLeft=!await revokeApple(u,t.code)}}
   const q=await F.getDocs(kidsCol(uid));for(const d of q.docs)await F.deleteDoc(d.ref);
   try{const s=await F.getDocs(slotsCol(uid));for(const d of s.docs)await F.deleteDoc(d.ref)}catch(e){if(!denied(e))throw e}
   const dv=await F.getDocs(F.collection(db,'users',uid,'devices'));for(const d of dv.docs)await F.deleteDoc(d.ref);
   await F.deleteDoc(F.doc(db,'users',uid));
   try{await A.deleteUser(u)}catch(e){if(e&&e.code==='auth/requires-recent-login'){await reauth(u);await A.deleteUser(u)}else throw e}
   return {appleLeft}}
 };
  dispatchEvent(new Event('fbx-ready'));
}catch(e){console.warn('Firebase failed to load',e)}

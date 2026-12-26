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
  const p=u.providerData.some(d=>d.providerId==='apple.com')?'apple':'google',t=await NATIVE.token(p);return A.reauthenticateWithCredential(u,cred(t.idToken,p==='apple'?t.nonce:undefined))};
 const kidsCol=uid=>F.collection(db,'users',uid,'children');
 window.FBX={
  onUser:cb=>A.onAuthStateChanged(auth,cb),
  signIn:async()=>{try{return await A.signInWithPopup(auth,prov,A.browserPopupRedirectResolver)}catch(e){if(e&&(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment'))return A.signInWithRedirect(auth,prov,A.browserPopupRedirectResolver);throw e}},
  signInWithToken:(t,nonce)=>A.signInWithCredential(auth,cred(t,nonce)),
  signOut:()=>A.signOut(auth),
  listKids:async uid=>{const q=await F.getDocs(kidsCol(uid));return q.docs.map(d=>Object.assign({id:d.id},d.data())).sort((a,b)=>(a.created||0)-(b.created||0))},
  addKid:async(uid,data)=>{const ref=F.doc(kidsCol(uid));const v=Object.assign({},data,{created:Date.now(),updated:Date.now()});await F.setDoc(ref,v);return Object.assign({id:ref.id},v)},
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
  sendFeedback:async d=>(await F.addDoc(F.collection(db,'feedback'),d)).id,
  feedbackList:async n=>{const q=await F.getDocs(F.query(F.collection(db,'feedback'),F.orderBy('at','desc'),F.limit(n||300)));return q.docs.map(d=>Object.assign({key:d.id},d.data()))},
  setFeedbackStatus:(id,status)=>F.updateDoc(F.doc(db,'feedback',id),{status}),
  /* Pro access: admins give Pro free to an email address; each parent can read only the entry for their own email */
  getGrant:async email=>{const d=await F.getDoc(F.doc(db,'proGrants',email));return d.exists()?d.data():null},
  listGrants:async()=>{const q=await F.getDocs(F.query(F.collection(db,'proGrants'),F.orderBy('at','desc'),F.limit(500)));return q.docs.map(d=>Object.assign({key:d.id},d.data()))},
  setGrant:async(g,log)=>{const b=F.writeBatch(db);b.set(F.doc(db,'proGrants',g.email),g);b.set(F.doc(F.collection(db,'proLog')),log);await b.commit()},
  delGrant:async(email,log)=>{const b=F.writeBatch(db);b.delete(F.doc(db,'proGrants',email));b.set(F.doc(F.collection(db,'proLog')),log);await b.commit()},
  deleteAll:async uid=>{const q=await F.getDocs(kidsCol(uid));for(const d of q.docs)await F.deleteDoc(d.ref);
   const dv=await F.getDocs(F.collection(db,'users',uid,'devices'));for(const d of dv.docs)await F.deleteDoc(d.ref);await F.deleteDoc(F.doc(db,'users',uid));
   try{await A.deleteUser(auth.currentUser)}catch(e){if(e&&e.code==='auth/requires-recent-login'){await reauth(auth.currentUser);await A.deleteUser(auth.currentUser)}else throw e}}
 };
  dispatchEvent(new Event('fbx-ready'));
}catch(e){console.warn('Firebase failed to load',e)}

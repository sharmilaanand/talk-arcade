/* Speech Mantra Pro: which worlds are free, who has Pro, and how many children a family can keep.
   Free: the first two worlds of every theme except Ocean Explorer, Train Explorer and Hero Academy (all Pro), plus Christmas Sentence Builder and First Aid Help Chat (safety words),
   and 1 child. Pro (₹799 a year): every other world, every new theme, and up to 4 children.
   A family has Pro when any of these is true:
   - the App Store or Google Play subscription is active (js/native.js, through RevenueCat, inside the phone apps)
   - an admin added their sign-in email on the Pro access list (Firestore proGrants/{email})
   - they are an admin themselves
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* a world not on this list is a Pro world, so every new theme starts as Pro */
const FREE_WORLDS=new Set(['w6','w7','w2','s1','s2','p1','p2','f1','f2','f5','c1','c2','d1','d2','m1','m2','e1','e2']);
const KIDS_FREE=1,KIDS_PRO=4,PRO_PRICE='₹799 a year';
const PRO={uid:'',email:'',admin:false,grant:null,store:false,checked:false};
const proKey=e=>String(e||'').trim().toLowerCase();
function grantLive(g){return !!g&&(!g.until||g.until>Date.now())}
/* window.__proForce is a switch for the automated tests only */
function isPro(){return window.__proForce===true||PRO.store||PRO.admin||grantLive(PRO.grant)}
function proWhy(){return PRO.store?'store':grantLive(PRO.grant)?'grant':PRO.admin?'admin':window.__proForce===true?'test':''}
function proLocked(w){return !!w&&!FREE_WORLDS.has(w.id)&&!isPro()}
function kidLimit(){return isPro()?KIDS_PRO:KIDS_FREE}
function proWorldCount(){return ALLW.filter(w=>!FREE_WORLDS.has(w.id)).length}
/* the last answer is kept on this phone, so Pro worlds stay open offline and don't flash locked while the check runs */
const proCacheKey=uid=>'sm_pro_'+uid;
function proLoad(uid){Object.assign(PRO,{uid,email:'',admin:false,grant:null,store:false,checked:false});
 try{const c=JSON.parse(localStorage.getItem(proCacheKey(uid))||'null');if(c)Object.assign(PRO,{admin:!!c.admin,grant:c.grant||null,store:!!c.store})}catch(e){}}
function proClear(){Object.assign(PRO,{uid:'',email:'',admin:false,grant:null,store:false,checked:false})}
/* ask the database (and the store, in the phone apps) again; redraws the screen if the answer changed */
async function proRefresh(){
 if(ACCT.mode!=='cloud'||!ACCT.user||!window.FBX){proClear();return}
 const u=ACCT.user,before=isPro();PRO.uid=u.uid;PRO.email=proKey(u.email);
 const st=window.NATIVE&&NATIVE.pro&&NATIVE.pro.available?NATIVE.pro.check(u.uid).catch(()=>null):Promise.resolve(false);
 const ask=(fn,arg,fail)=>typeof fn==='function'?Promise.resolve().then(()=>fn(arg)).catch(()=>fail):Promise.resolve(fail);
 const [adm,g,s]=await Promise.all([ask(FBX.isAdmin,u.uid,false),PRO.email?ask(FBX.getGrant,PRO.email,undefined):null,st]);
 if(ACCT.user!==u)return;
 PRO.admin=!!adm;if(g!==undefined)PRO.grant=g||null;if(s!==null)PRO.store=!!s;PRO.checked=true;
 try{localStorage.setItem(proCacheKey(u.uid),JSON.stringify({admin:PRO.admin,grant:PRO.grant,store:PRO.store,at:Date.now()}))}catch(e){}
 if(isPro()!==before)proChanged()}
function proChanged(){if(!$('vHome').hidden)home();else if(!$('vParent').hidden&&typeof proTab==='function'){proTab();proTabLoad()}}
/* what a child sees on tapping a Pro world: no prices or buy buttons here, only a pointer to a grown-up */
function proWorldTap(w){modal('<div class="proask"><div class="proico">👑</div><h2>'+esc(w.name)+' is a Pro world</h2><p>Ask a grown-up to open it. They can get Speech Mantra Pro in the Parent corner.</p><div class="small"><button class="go" id="paOk">OK</button><button class="go alt" id="paPar">Grown-ups: Parent corner</button></div></div>');
 $('paOk').onclick=closeModal;$('paPar').onclick=()=>{closeModal();PTAB='pro';$('parentBtn').click()}}

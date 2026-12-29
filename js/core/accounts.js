/* Speech Mantra: sign-in, child profiles, first-time setup, splash and start-up
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* ---------- sign-in, child profiles ---------- */
const GICON='<svg viewBox="0 0 48 48" width="24" height="24" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const AICON='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M17.05 12.54c-.03-2.6 2.12-3.85 2.22-3.91-1.21-1.77-3.09-2.01-3.76-2.04-1.6-.16-3.12.94-3.93.94-.81 0-2.06-.92-3.39-.89-1.74.03-3.35 1.01-4.25 2.57-1.81 3.14-.46 7.8 1.3 10.35.86 1.25 1.89 2.65 3.24 2.6 1.3-.05 1.79-.84 3.36-.84 1.57 0 2.01.84 3.39.81 1.4-.02 2.29-1.27 3.14-2.53.99-1.45 1.4-2.85 1.42-2.93-.03-.01-2.72-1.04-2.74-4.13zM14.46 4.92c.72-.87 1.2-2.08 1.07-3.28-1.03.04-2.28.69-3.02 1.55-.66.77-1.24 2-1.09 3.17 1.15.09 2.33-.58 3.04-1.44z"/></svg>';
function authView(msg){show('vAuth');hush();
 $('vAuth').innerHTML='<div class="panel authbox"><div class="authwar">'+veerFull('va')+'</div><h2>Welcome to Speech Mantra</h2><p>A grown-up signs in once. Each child gets their own profile, and progress is saved safely to your account.</p>'+
  (window.NATIVE&&NATIVE.hasApple?'<button class="go abtn" id="aplIn">'+AICON+'<span>Sign in with Apple</span></button>':'')+
  (!window.NATIVE||NATIVE.hasGoogle?'<button class="go gbtn" id="gIn">'+GICON+'<span>Continue with Google</span></button>':'')+
  '<div class="msg" id="authMsg">'+(msg||'')+'</div>'+
  '<button class="link" id="guestBtn">Try without an account (saves on this device only)</button><a class="link" href="privacy.html">Privacy policy</a></div>';
 const say=t=>{if($('authMsg'))$('authMsg').textContent=t};
 if($('aplIn'))$('aplIn').onclick=()=>NATIVE.signIn('apple',say);
 if($('gIn'))$('gIn').onclick=window.NATIVE?()=>NATIVE.signIn('google',say):googleGo;
 $('guestBtn').onclick=()=>{ACCT.mode='guest';localStorage.setItem('sm_mode','guest');let o={};try{o=JSON.parse(localStorage.getItem('talkarcade')||'{}')}catch(e){}const fresh=!localStorage.getItem('sm_setup')&&!o.name&&!o.stars;NOINTRO=fresh;useGuest();if(fresh)wizard(1)};
}
/* loading screen while signing in: Veer, a progress bar and the step we're on (replaces the Welcome page, which looked like a loop) */
const LOADSTEPS=['Signing you in','Loading your profiles','Opening your worlds'];
function loadingView(step){show('vAuth');hush();const n=LOADSTEPS.length,pct=Math.round((step+.5)/n*100);
 $('vAuth').innerHTML='<div class="panel authbox loadbox" role="status" aria-live="polite"><div class="authwar">'+veerFull('vl')+'</div><h2>'+LOADSTEPS[step]+'…</h2>'+
  '<div class="lbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><i style="width:'+pct+'%"></i></div>'+
  '<ol class="lsteps">'+LOADSTEPS.map((t,i)=>'<li class="'+(i<step?'done':i===step?'now':'')+'">'+t+'</li>').join('')+'</ol>'+
  '<div class="msg" id="authMsg"></div><button class="link" id="loadBack" hidden>Back to the sign-in page</button></div>';
 $('loadBack').onclick=()=>authView('');
 /* when a step is slow, the message shows with a way back */
 new MutationObserver(()=>{const b=$('loadBack');if(b&&$('authMsg').textContent)b.hidden=false}).observe($('authMsg'),{childList:true,characterData:true,subtree:true})}
/* Google sign-in as a full-page visit to Google and back (no pop-ups, works in iPhone Safari) */
const GCID='25953478202-790vl0h35piumb112drt6529mudvll48.apps.googleusercontent.com';
const BACKURL=location.origin+location.pathname.replace(/index\.html$/,'');
function rnd(){const a=new Uint8Array(16);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,'0')).join('')}
function googleGo(){const st=rnd(),nonce=rnd();try{sessionStorage.setItem('sm_gstate',st)}catch(e){}
 if($('authMsg'))$('authMsg').textContent='Opening Google…';
 location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:GCID,redirect_uri:BACKURL,response_type:'id_token',scope:'openid email profile',nonce,state:st,prompt:'select_account'})}
/* coming back from Google: the token is in the address after #. In the phone apps, js/native.js left it for us */
const GBACK=(()=>{if(window.NATIVE)return NATIVE.takeToken();if(!/id_token=|error=/.test(location.hash))return null;const h=new URLSearchParams(location.hash.slice(1));
 history.replaceState(null,'',location.pathname+location.search);let ok=false;try{ok=h.get('state')&&h.get('state')===sessionStorage.getItem('sm_gstate');sessionStorage.removeItem('sm_gstate')}catch(e){}
 if(h.get('error'))return {err:h.get('error')==='access_denied'?'Sign-in was cancelled. Tap the button to try again.':'Google said: '+h.get('error')};
 return ok?{tok:h.get('id_token')}:{err:'Sign-in expired. Please tap the button again.'}})();
function useGuest(){proClear();LSKEY='talkarcade';scriptsBoot();ST=Object.assign({},DEF);try{Object.assign(ST,JSON.parse(localStorage.getItem(LSKEY)||'{}'))}catch(e){}migrate();buildCast();applyLook();header();themesPage();introOnce()}
function useKid(k){ACCT.cid=k.id;scriptsBoot();scriptsFromCloud();LSKEY='sm_'+ACCT.user.uid+'_'+k.id;ST=Object.assign({},DEF);
 let st=null;try{st=JSON.parse(k.st||'{}')}catch(e){}
 let loc=null;try{loc=JSON.parse(localStorage.getItem(LSKEY)||'null')}catch(e){}
 /* use whichever copy has more practice in it (covers saves that hadn't reached the cloud yet) */
 const score=o=>o?((o.stars||0)*1000+Object.values(o.sessions||{}).reduce((a,b)=>a+(+b||0),0)):-1;Object.assign(ST,score(loc)>score(st)?loc:st||{});keepLocalOnly(ST,loc);
 migrate();try{localStorage.setItem(LSKEY,JSON.stringify(ST))}catch(e){}
 FBX.setMeta(ACCT.user.uid,{lastKid:k.id}).catch(()=>{});
 buildCast();applyLook();header();themesPage();introOnce()}
function kidCard(k){let o={};try{o=JSON.parse(k.st||'{}')}catch(e){}return '<button class="kidpick" data-k="'+esc(k.id)+'"><svg viewBox="0 0 200 200" aria-hidden="true">'+veerBust('k'+String(k.id).replace(/\W/g,''))+'</svg>'+'<b>'+esc(k.name||'Player')+'</b><small>'+(o.stars||0)+' stars</small></button>'}
function facesHTML(){return ('<div class="faces">'+ROLES.map(r=>'<div class="rioset" data-r="'+r.id+'"><div class="rioprev">'+CAST[dispName(r.id)].svg+'</div><div class="set" style="flex:1;gap:6px"><label>Name<input type="text" class="fName" value="'+esc(dispName(r.id))+'" maxlength="14"></label><div class="small"><button class="go alt fUp" type="button">Upload photo</button><button class="go alt fDel" type="button"'+(face(r.id).photo?'':' hidden')+'>Use the drawing</button><input type="file" class="fFile" accept="image/*" hidden><span class="note fMsg"></span></div></div></div>').join('')+'</div><p class="note" style="margin:0">Pick a photo, then crop just the head. With a photo, the kid wears a Santa or elf suit and hat. '+(ACCT.mode==='cloud'?'Photos stay on this device. They aren’t saved to your account, so add them again on a new phone or iPad.':'Photos are saved only in this browser on this device.')+'</p>')}
function bindFaces(){
 document.querySelectorAll('.faces .rioset').forEach(box=>{const id=box.dataset.r,q=c=>box.querySelector(c);
  const refresh=()=>{buildCast();document.querySelectorAll('.faces .rioset').forEach(b2=>{b2.querySelector('.rioprev').innerHTML=CAST[dispName(b2.dataset.r)].svg;b2.querySelector('.fDel').hidden=!face(b2.dataset.r).photo})};
  q('.fName').oninput=e=>{face(id).name=e.target.value.trim().slice(0,14);save();refresh()};
  q('.fUp').onclick=()=>q('.fFile').click();
  q('.fDel').onclick=()=>{face(id).photo='';save();refresh()};
  q('.fFile').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const fr=new FileReader();fr.onload=()=>cropper(fr.result,url=>{face(id).photo=url;try{localStorage.setItem(LSKEY,JSON.stringify(ST));cloudSave();q('.fMsg').textContent='Photo saved.'}catch(err){face(id).photo='';q('.fMsg').textContent='That photo could not be saved here.'}refresh()},()=>{q('.fMsg').textContent='That file is not a picture I can read.'},dispName(id));fr.readAsDataURL(f);e.target.value=''};
 });
}

function wizard(step,ctx){ctx=ctx||{};show('vAuth');hush();try{stopMic()}catch(e){}
 const dots='<div class="wzsteps">'+['Parent PIN','Your child','Model kids'].map((l,i)=>'<span class="'+(i+1<step?'done':i+1===step?'on':'')+'"><b>'+(i+1<step?'✓':(i+1))+'</b>'+l+'</span>').join('')+'</div>';
 const later='<button class="link" id="wzLater">Set up later</button>',B=$('vAuth');
 if(step===1){
  B.innerHTML='<div class="panel authbox wz">'+dots+'<div class="wzico">🔒</div><h2>Create a parent PIN</h2><p>The parent corner holds settings and progress. A 4-number PIN keeps it for grown-ups only.</p>'+(getPin()?'<p class="note" style="margin:0">A PIN is already set for your account. You can keep it or make a new one.</p><button class="go" id="wzKeep">Keep my PIN</button><button class="go alt" id="wzGo">Make a new PIN</button>':'<button class="go" id="wzGo">Create PIN</button>'+later)+'</div>';
  $('wzGo').onclick=()=>newPin(()=>wizard(2,ctx));if($('wzLater'))$('wzLater').onclick=()=>wizard(2,ctx);if($('wzKeep'))$('wzKeep').onclick=()=>wizard(2,ctx);return}
 if(step===2){
  const cur=ctx.cloudNew?(ctx.name||''):(ST.name||''),lang=(ctx.cloudNew?'':ST.lang)||'en-IN',reps=(ctx.cloudNew?0:ST.reps)||2,words=(ctx.cloudNew?0:ST.words)||3;
  B.innerHTML='<div class="panel authbox wz">'+dots+'<div class="pav" style="margin:0 auto"><svg viewBox="0 0 200 200" aria-hidden="true">'+veerBust('wz')+'</svg></div><h2>About your child</h2>'+
   '<div class="set" style="width:100%;text-align:left"><label>First name or nickname<input type="text" id="wzName" maxlength="20" value="'+esc(cur)+'" autocomplete="off" placeholder="e.g. Arjun"></label>'+
   '<label>Language and accent<select id="wzLang">'+LANGS.map(([v,l])=>'<option value="'+v+'"'+(lang===v?' selected':'')+'>'+l+'</option>').join('')+'</select></label>'+
   '<label>Times to say each sentence<select id="wzReps">'+[1,2,3,4,5].map(v=>'<option'+(reps===v?' selected':'')+'>'+v+'</option>').join('')+'</select></label>'+wordsSel('wzWords',words)+'</div>'+
   (ctx.bringOK?'<label class="chk"><input type="checkbox" id="wzBring" checked> Bring over the '+(ctx.local.stars||0)+' stars, stickers and faces already on this device</label>':'')+
   '<button class="go" id="wzGo">Next</button>'+later+'<div class="msg" id="wzMsg"></div></div>';
  const fin=async skip=>{const name=skip?'':$('wzName').value.trim().slice(0,20),lg=skip?'en-IN':$('wzLang').value,rp=skip?2:+$('wzReps').value,wd=skip?3:+$('wzWords').value;
   if(ctx.cloudNew){$('wzMsg').textContent='Saving…';const base=(ctx.bringOK&&$('wzBring')&&$('wzBring').checked)?ctx.local:{};const st=Object.assign({},DEF,base,{name,lang:lg,reps:rp,words:wd});
    try{const k=await FBX.addKid(ACCT.user.uid,{name:name||'Player',st:cloudST(st)});try{localStorage.setItem('sm_'+ACCT.user.uid+'_'+k.id,JSON.stringify(st))}catch(e){}ACCT.kids.push(k);NOINTRO=true;useKid(k);ctx.cloudNew=false;wizard(3,ctx)}catch(e){$('wzMsg').textContent='Couldn’t save: '+((e&&(e.code||e.message))||'error')}}
   else{if(name)ST.name=name;ST.lang=lg;ST.reps=rp;ST.words=wd;save();header();wizard(3,ctx)}};
  $('wzGo').onclick=()=>fin(false);$('wzLater').onclick=()=>fin(true);return}
 B.innerHTML='<div class="panel authbox wz">'+dots+'<h2>Meet the model kids</h2><p>These kids say each sentence first, so '+(ST.name?esc(ST.name):'your child')+' can copy them. Rename them, or add photos of friends, cousins or siblings. You can change this later in the parent corner.</p><div style="width:100%;text-align:left">'+facesHTML()+'</div><button class="go" id="wzGo">Finish and start</button>'+later+'</div>';
 bindFaces();scrollTo(0,0);
 const done=()=>{FIRSTSET=false;try{localStorage.setItem('sm_setup','1')}catch(e){}home();NOINTRO=false;SPLASHED=false;introOnce()};
 $('wzGo').onclick=done;$('wzLater').onclick=done}
/* free accounts keep 1 child and Pro up to 4; a family already over the limit keeps every child it has */
const kidRoom=()=>ACCT.kids.length<kidLimit();
function kidLimitMsg(){return isPro()?'You have '+KIDS_PRO+' children, the most an account can have.':'The free version has 1 child. With Pro you can add up to '+KIDS_PRO+'. A grown-up can get Pro in the Parent corner.'}
function pickKid(){show('vAuth');hush();stopMic();
 $('vAuth').innerHTML='<div class="panel authbox"><h2>Who’s playing?</h2><div class="kidgrid">'+ACCT.kids.map(kidCard).join('')+'</div><button class="go alt" id="addKid">+ Add a child'+(kidRoom()||isPro()?'':' 👑')+'</button><div class="msg" id="kidMsg"></div><p class="note">Signed in as '+esc(ACCT.user.email||ACCT.user.displayName||'')+'</p></div>';
 document.querySelectorAll('.kidpick').forEach(b=>b.onclick=()=>useKid(ACCT.kids.find(k=>k.id===b.dataset.k)));
 $('addKid').onclick=()=>{if(kidRoom())newKid(false);else $('kidMsg').textContent=kidLimitMsg()};
}
function newKid(first){if(!first&&!kidRoom()){pickKid();$('kidMsg').textContent=kidLimitMsg();return}show('vAuth');
 let local=null;try{local=JSON.parse(localStorage.getItem('talkarcade')||'null')}catch(e){}
 const has=first&&local&&((local.stars||0)>0||(local.log||[]).length);
 $('vAuth').innerHTML='<div class="panel authbox"><h2>'+(first?'Add your child':'Add another child')+'</h2><label class="set">Child’s first name or nickname<input type="text" id="kName" maxlength="20" value="'+esc(first&&local&&local.name||'')+'" autocomplete="off"></label><div class="set" style="width:100%;text-align:left">'+wordsSel('kWords',first&&local&&local.words||3)+'</div>'+
  (has?'<label class="chk"><input type="checkbox" id="kBring" checked> Bring over the '+(local.stars||0)+' stars, stickers and faces already on this device</label>':'')+
  '<button class="go" id="kSave">Save and start</button>'+(first?'':'<button class="link" id="kBack">Back</button>')+'<div class="msg" id="kMsg"></div></div>';
 if($('kBack'))$('kBack').onclick=pickKid;
 $('kSave').onclick=async()=>{const name=$('kName').value.trim().slice(0,20);if(!name){$('kMsg').textContent='Please type a name.';return}
  const base=(has&&$('kBring')&&$('kBring').checked)?local:{};const st=Object.assign({},DEF,base,{name,words:+$('kWords').value||3});
  $('kMsg').textContent='Saving…';try{const k=await FBX.addKid(ACCT.user.uid,{name,st:cloudST(st)});try{localStorage.setItem('sm_'+ACCT.user.uid+'_'+k.id,JSON.stringify(st))}catch(e){}ACCT.kids.push(k);NOINTRO=true;useKid(k);wizard(3)}catch(e){$('kMsg').textContent='Couldn’t save: '+((e&&(e.code||e.message))||'error')}};
}
async function signedIn(u){ACCT.user=u;ACCT.mode='cloud';localStorage.setItem('sm_mode','cloud');
 proLoad(u.uid);proRefresh();
 loadingView(1);
 try{ACCT.kids=await FBX.listKids(u.uid);const meta=await FBX.getMeta(u.uid);if(meta&&meta.pinH)localStorage.setItem('sm_pinH',meta.pinH);else localStorage.removeItem('sm_pinH');
  if(!ACCT.kids.length){let local=null;try{local=JSON.parse(localStorage.getItem('talkarcade')||'null')}catch(e){}return wizard(1,{cloudNew:true,local,name:local&&local.name||'',bringOK:!!(local&&((local.stars||0)>0||(local.log||[]).length))})}
  const last=ACCT.kids.find(k=>k.id===(meta&&meta.lastKid));
  if(ACCT.kids.length===1)useKid(ACCT.kids[0]);else if(last&&ACCT.cid!==last.id&&!ACCT.picked)useKid(last);else pickKid();
 }catch(e){authView('Couldn’t load your profiles: '+((e&&(e.code||e.message))||'error')+'. Check the internet and try again.')}}
function boot(){applyLook();
 if(GBACK&&GBACK.tok&&ACCT.mode==='guest'){ACCT.mode='';localStorage.removeItem('sm_mode')}
 if(ACCT.mode==='guest'){useGuest();return}
 if(GBACK&&GBACK.err)authView(GBACK.err);else if((GBACK&&GBACK.tok)||ACCT.mode==='cloud')loadingView(0);else authView('');
 let pend=GBACK&&GBACK.tok?GBACK:null;
 const go=()=>FBX.onUser(u=>{if(u)signedIn(u);else if(pend){const t=pend;pend=null;const tw=setTimeout(()=>{if($('vAuth').querySelector('.loadbox'))$('authMsg').textContent='Still waiting for Firebase to sign you in. Check the internet, then reload the page.'},15000);FBX.signInWithToken(t.tok,t.p==='apple'?t.nonce:undefined).then(()=>clearTimeout(tw)).catch(e=>authView('Sign-in didn’t work: '+((e&&(e.code||e.message))||'unknown error')))}else{ACCT.user=null;if(ACCT.mode==='cloud'){ACCT.mode='';localStorage.removeItem('sm_mode')}authView(GBACK&&GBACK.err||'')}});
 setTimeout(()=>{if(!ACCT.user&&$('vAuth').querySelector('.loadbox'))$('authMsg').textContent='Sign-in is taking too long (step: '+(window.FBX?'auth':'loading')+'). Reload the page to try again.'},20000);
 if(window.FBX)go();else{addEventListener('fbx-ready',go,{once:true});setTimeout(()=>{if(!window.FBX&&$('authMsg'))$('authMsg').textContent='Can’t reach the sign-in service right now. You can still try without an account.'},8000)}}
let SPLASHED=false,NOINTRO=false;function introOnce(){if(SPLASHED||NOINTRO)return;SPLASHED=true;showSplash(ST.name||'')}
function showSplash(nm0){let nm='';try{nm=JSON.parse(localStorage.getItem('talkarcade')||'{}').name||''}catch(e){}if(nm0!==undefined)nm=nm0;
 const d=document.createElement('div');d.className='splash';d.id='splash';const bst=Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,r=i%2?60:90;return '<path style="--dx:'+(Math.cos(a)*r).toFixed(1)+'px;--dy:'+(Math.sin(a)*r).toFixed(1)+'px;animation-delay:'+(1.85+(i%3)*.06)+'s" d="M152.5 16l2.4 5.6 5.6 2.4-5.6 2.4-2.4 5.6-2.4-5.6-5.6-2.4 5.6-2.4z" fill="'+['#fde047','#67e8f9','#f0abfc','#fff'][i%4]+'"/>'}).join('');
 d.innerHTML='<div class="spin">'+veerFull('sp').replace(/<\/svg>$/,'<g class="sburst"><circle class="sring" cx="152.5" cy="24" r="10" fill="none" stroke="#a5f3fc" stroke-width="3"/>'+bst+'</g></svg>')+'<div class="sbub"><b>Veer says</b>Hi'+(nm&&(nm0!==undefined||localStorage.getItem('sm_mode')==='guest')?' '+esc(nm):'')+'! I’m <b>Veer</b>, the word warrior. Your voice is my magic!</div><div class="sname">Speech Mantra</div><div class="sload"><i></i><i></i><i></i></div><div class="stap">Tap to start</div></div>';
 document.body.appendChild(d);let gone=false,played=false,tm=0;const go=()=>{if(gone)return;gone=true;clearTimeout(tm);d.classList.add('out');setTimeout(()=>d.remove(),450)};
 const play=()=>{if(played)return true;const c=fxCtx();if(!c||c.state!=='running')return false;played=true;introTune(c);return true};
 const st=d.querySelector('.stap');
 if(!IOS&&play()){d.classList.add('cast');tm=setTimeout(go,4000);d.onclick=go}
 else{st.textContent='Tap to start the magic ✨';st.classList.add('pulse');tm=setTimeout(go,12000);
  d.onclick=()=>{const c=fxCtx();const fin=()=>{if(play()){st.style.visibility='hidden';d.classList.add('cast');clearTimeout(tm);tm=setTimeout(go,3400);d.onclick=go}else go()};if(c&&c.state!=='running')c.resume().then(fin,go);else fin()}}}
boot();

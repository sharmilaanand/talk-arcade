/* Speech Mantra: parent corner, PIN, photo cropper
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* ---------- parent corner ---------- */
function modal(html){$('modalBox').innerHTML=html;$('modal').hidden=false;document.body.classList.add('mopen')}
function closeModal(){$('modal').hidden=true;document.body.classList.remove('mopen')}
$('modal').onclick=e=>{if(e.target.id==='modal')closeModal()};
/* ---------- parent PIN ---------- */
async function pinHash(x){const t='speechmantra:'+x;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,'0')).join('')}catch(e){let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))|0;return 'h'+h}}
const getPin=()=>localStorage.getItem('sm_pinH')||'';
async function setPin(pin){const h=await pinHash(pin);localStorage.setItem('sm_pinH',h);if(ACCT.mode==='cloud'&&ACCT.user&&window.FBX)FBX.setMeta(ACCT.user.uid,{pinH:h}).catch(()=>{})}
function pinPad(title,sub,onPin,extra){let v='';
 modal('<h2>'+title+'</h2><p class="note" style="margin:0" id="pinSub">'+sub+'</p><div class="pindots" id="pinDots">'+'<i></i>'.repeat(4)+'</div><div class="pinpad">'+[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<span></span>':'<button class="pk" data-k="'+k+'" aria-label="'+(k==='⌫'?'Delete':k)+'">'+k+'</button>').join('')+'</div><div class="small" style="justify-content:center">'+(extra||'')+'<button class="link" id="pinX">Cancel</button></div>');
 const dots=()=>$('pinDots').querySelectorAll('i').forEach((d,i)=>d.classList.toggle('on',i<v.length));
 $('modalBox').querySelectorAll('.pk').forEach(b=>b.onpointerdown=e=>{e.preventDefault();b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),140);const k=b.dataset.k;if(k==='⌫')v=v.slice(0,-1);else if(v.length<4)v+=k;dots();if(v.length===4){const got=v;setTimeout(()=>{v='';dots();onPin(got)},120)}});
 $('pinX').onclick=closeModal}
function pinShake(msg){const d=$('pinDots');if(d){d.classList.remove('shake');void d.offsetWidth;d.classList.add('shake')}const s2=$('pinSub');if(s2)s2.textContent=msg}
function newPin(then){pinPad('Create a parent PIN','Pick 4 numbers that only grown-ups know.',p1=>{pinPad('Type it again','Type the same 4 numbers to check.',async p2=>{if(p2!==p1){newPin(then);pinShake('Those didn’t match. Let’s try again.');return}await setPin(p1);closeModal();then&&then()})})}
function forgotPin(){const a=6+Math.floor(Math.random()*4),b=6+Math.floor(Math.random()*4);
 modal('<h2>Forgot the PIN?</h2><p>Grown-up check: what is '+a+' × '+b+'?</p><label class="set">Answer<input type="text" inputmode="numeric" id="fpA" autocomplete="off"></label><div class="small"><button class="go" id="fpOk">Check</button><button class="link" id="fpX">Cancel</button></div><p class="note" id="fpM"></p>');
 $('fpX').onclick=closeModal;$('fpOk').onclick=()=>{if(+$('fpA').value.trim()===a*b){localStorage.removeItem('sm_pinH');newPin(parent)}else $('fpM').textContent='Not quite. Try again.'}}
function parentGate(){hush();try{stopMic()}catch(e){}
 if(!getPin()){newPin(parent);return}
 pinPad('Parent corner','Grown-ups only. Type your 4-number PIN.',async pin=>{if(await pinHash(pin)===getPin()){closeModal();parent()}else pinShake('That PIN isn’t right. Try again.')},'<button class="link" id="pinF">Forgot PIN?</button>');
 $('pinF').onclick=forgotPin}
$('parentBtn').onclick=()=>{if(ACCT.mode==='guest'||(ACCT.mode==='cloud'&&ACCT.cid))parentGate()};
function cropper(src,done,fail,who){
 const im=new Image();
 im.onerror=()=>fail&&fail();
 im.onload=()=>{
  modal('<h2>Crop '+esc(who||'the')+'’s face</h2><p class="note" style="margin:0">Drag the photo so just the head fits in the circle. Use the slider to zoom in. The body will be a Christmas suit.</p><canvas id="cropCv" width="600" height="600" style="width:min(300px,76vw);aspect-ratio:1;touch-action:none;border-radius:16px;background:#222;cursor:grab;justify-self:center"></canvas><label style="display:flex;gap:10px;align-items:center;font-weight:700">Zoom<input type="range" id="cropZ" min="1" max="5" step="0.01" value="1.4" style="flex:1;min-height:44px"></label><div class="small"><button class="go" id="cropOk">Use this face</button><button class="go alt" id="cropNo">Cancel</button></div>');
  const cv=$('cropCv'),cx=cv.getContext('2d'),S=600,R0=230,base=S/Math.min(im.width,im.height);let z=1.4,ox=0,oy=-S*.08,drag=null;
  const geo=()=>{const sc=base*z,dw=im.width*sc,dh=im.height*sc;const mx=Math.max(0,dw/2-R0),my=Math.max(0,dh/2-R0);ox=Math.max(-mx,Math.min(mx,ox));oy=Math.max(-my,Math.min(my,oy));return{dw,dh,x:S/2-dw/2+ox,y:S/2-dh/2+oy}};
  const draw=()=>{const g=geo();cx.clearRect(0,0,S,S);cx.drawImage(im,g.x,g.y,g.dw,g.dh);cx.save();cx.fillStyle='rgba(0,0,0,.6)';cx.beginPath();cx.rect(0,0,S,S);cx.arc(S/2,S/2,R0,0,Math.PI*2,true);cx.fill('evenodd');cx.lineWidth=6;cx.strokeStyle='#f5c542';cx.beginPath();cx.arc(S/2,S/2,R0,0,Math.PI*2);cx.stroke();cx.restore()};
  const pt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*S/r.width,y:(e.clientY-r.top)*S/r.height}};
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);const p=pt(e);drag={x:p.x,y:p.y,ox,oy};cv.style.cursor='grabbing'});
  cv.addEventListener('pointermove',e=>{if(!drag)return;const p=pt(e);ox=drag.ox+(p.x-drag.x);oy=drag.oy+(p.y-drag.y);draw()});
  const up=()=>{drag=null;cv.style.cursor='grab'};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();z=Math.max(1,Math.min(5,z*(e.deltaY<0?1.06:.94)));$('cropZ').value=z;draw()},{passive:false});
  $('cropZ').oninput=e=>{z=+e.target.value;draw()};
  $('cropNo').onclick=closeModal;
  $('cropOk').onclick=()=>{const g=geo(),o=document.createElement('canvas'),k=256/(R0*2);o.width=o.height=256;const c2=o.getContext('2d');c2.fillStyle='#fff';c2.fillRect(0,0,256,256);c2.drawImage(im,(g.x-(S/2-R0))*k,(g.y-(S/2-R0))*k,g.dw*k,g.dh*k);closeModal();done(o.toDataURL('image/jpeg',.88))};
  draw();
 };
 im.src=src;
}
function avgWords(days){let w=0,h=0;days.forEach(k=>{const d=ST.days[k];if(d){w+=d.words;h+=d.heard}});return h?(w/h):0}
let PTAB='dash';
const LANGS=[['en-IN','Indian English'],['en-US','US English'],['en-GB','British English'],['en-AU','Australian English']];
function parent(){
 if(SES&&listening)stopMic();
 const last14=[...Array(14)].map((_,i)=>dayKey(13-i));
 const maxT=Math.max(1,...last14.map(k=>(ST.days[k]||{}).tries||0));
 const tot=Object.values(ST.days).reduce((a,d)=>a+d.tries,0);
 const practiced=Object.keys(ST.days).length;
 const thisWk=avgWords(last14.slice(7)),lastWk=avgWords(last14.slice(0,7));
 const longest=ST.log.filter(l=>l.n).sort((a,b)=>b.n-a.n)[0];
 const wt={};ST.log.forEach(l=>wt[l.w]=(wt[l.w]||0)+1);const maxW=Math.max(1,...Object.values(wt));
 if(FIRSTSET)PTAB='prof';
 const rk=rank(),stk=(ST.stickers||[]).length,nm=ST.name||'';
 const TABS=[['dash','Dashboard'],['prof','Profile'],['models','Model kids'],['set','Settings'],['scripts','Sentences'],['pro','Pro 👑'],['acct','Account'],['fb','Feedback'],['help','How to use']];
 const profCard=px=>'<div class="profcard"><div class="pav"><svg viewBox="0 0 200 200" aria-hidden="true">'+veerBust(px)+'</svg></div><div class="pinfo"><div class="pname pName">'+(nm?esc(nm):'Add your child’s name')+'</div><div class="prank">'+rk.r[1]+' · '+ST.stars+' stars'+(rk.n?' · '+(rk.n[0]-ST.stars)+' to '+rk.n[1]:'')+'</div><div class="pchips"><span>🔥 '+ST.streak+' day streak</span><span>🎁 '+stk+' of '+STICKERS.length+' stickers</span><span>🗣️ '+tot+' tries</span></div></div></div>';
 $('vParent').innerHTML=
 '<div class="top2"><button class="back" id="pBack">Back to the app</button><h2 style="font-size:30px">Parent corner</h2></div>'+
 '<div class="ptabs" role="tablist">'+TABS.map(([k,l])=>'<button class="ptab'+(PTAB===k?' on':'')+'" data-t="'+k+'" role="tab">'+l+'</button>').join('')+'</div>'+
 '<section class="pt" data-t="dash"><div class="panel">'+profCard('pq')+'</div>'+('<div class="panel"><h3 style="font-size:22px;margin-bottom:10px">Progress</h3><div class="kpis">'+
  '<div class="kpi"><b>'+ST.streak+'</b><span>day streak</span></div>'+
  '<div class="kpi"><b>'+practiced+'</b><span>days practised</span></div>'+
  '<div class="kpi"><b>'+tot+'</b><span>talking tries</span></div>'+
  '<div class="kpi"><b>'+(thisWk?thisWk.toFixed(1):'–')+'</b><span>words per answer, last 7 days'+(lastWk?' (was '+lastWk.toFixed(1)+')':'')+'</span></div>'+
 '</div>'+
 '<p class="lbl" style="margin-top:14px">Tries per day, last 14 days</p><div class="cal">'+last14.map(k=>{const v=(ST.days[k]||{}).tries||0;return '<i class="'+(v?'':'z')+'" style="height:'+Math.max(4,v/maxT*100)+'%" title="'+k+': '+v+'"></i>'}).join('')+'</div>'+
 '<p class="lbl" style="margin-top:14px">Practice by world</p>'+ALLW.map(w=>'<div class="wb"><span>'+w.name+'</span><span class="tr"><i style="width:'+((wt[w.id]||0)/maxW*100)+'%;background:var('+w.col+')"></i></span><span>'+(wt[w.id]||0)+'</span></div>').join('')+
 (longest?'<p class="lbl" style="margin-top:14px">Longest answer heard ('+longest.n+' words)</p><p style="margin:0;font-weight:800">“'+esc(longest.a)+'”</p>':'')+
 '</div>')+('<div class="panel"><h3 style="font-size:22px;margin-bottom:8px">What he said recently</h3><div class="log">'+(ST.log.slice(0,30).map(l=>'<div><small>'+esc(l.d)+' · '+esc((ALLW.find(w=>w.id===l.w)||{}).name||'')+' · '+esc(l.q)+'</small><br>“'+esc(l.a)+'”'+(l.ok===1?' ✓':l.ok===0?' <small>(not matched)</small>':'')+'</div>').join('')||'<p class="note">Nothing yet. Answers show up here after his first mission.</p>')+'</div></div>')+'</section>'+
 '<section class="pt" data-t="prof"><div class="panel">'+profCard('pp')+'<div class="set" style="margin-top:14px">'+('<label>Child’s name<input type="text" id="sName" value="'+esc(ST.name)+'" maxlength="20"></label>')+'<p class="note" style="margin:-4px 0 0">The kids use this name to cheer him on.</p>'+wordsSel('sWords',ST.words)+'</div>'+
  '<p class="lbl" style="margin-top:14px">Stickers collected</p><div class="pstk">'+(stk?ST.stickers.map(k=>'<span title="'+esc((IT[k]||{}).n||k)+'">'+svg(k)+'</span>').join(''):'<p class="note" style="margin:0">None yet. He earns one at the end of each mission.</p>')+'</div></div></section>'+
 '<section class="pt" data-t="models"><div class="panel"><h3 class="ph">Model kids</h3><p class="note" style="margin:0 0 10px">These kids say each sentence first, so he can copy them. You can rename them and use real photos of friends, cousins or siblings.</p>'+
  '<ol class="msteps"><li>Type a new name in the <b>Name</b> box.</li><li>Tap <b>Upload photo</b> and pick a clear, front-facing photo.</li><li>Drag and zoom so only the head fits in the circle, then save.</li><li>Tap <b>Use the drawing</b> any time to go back to the cartoon face.</li></ol>'+facesHTML()+'</div></section>'+
 '<section class="pt" data-t="set">'+remindHTML()+('<div class="panel"><h3 class="ph">Speech and listening</h3><div class="set">'+
  '<label>Language and accent<select id="sLang">'+LANGS.map(([v,l])=>'<option value="'+v+'"'+((ST.lang||'en-IN')===v?' selected':'')+'>'+l+'</option>').join('')+'</select></label><p class="note" style="margin:-4px 0 0">Used for the mic and the kids’ voices. Indian English is the default.</p>'+
  (window.NATIVE&&NATIVE.hasBoth?'<label>How the phone listens<select id="sEng">'+[['web','Safari speech (like the website)'],['apple','Apple speech recognizer']].map(([v,l])=>'<option value="'+v+'"'+(NATIVE.engine()===v?' selected':'')+'>'+l+'</option>').join('')+'</select></label><p class="note" style="margin:-4px 0 0">If it misses his words, try the other one, then test the microphone below.</p>':'')+
  '<label>How close his words must be<select id="sStrict">'+[['gentle','Gentle (best for Indian English)'],['normal','Normal'],['strict','Strict']].map(([v,l])=>'<option value="'+v+'"'+((ST.strict||'gentle')===v?' selected':'')+'>'+l+'</option>').join('')+'</select></label>'+
  '<label>Extra tries per sentence<select id="sRet">'+[0,1,2,3,99].map(v=>'<option value="'+v+'"'+(ST.retries===v?' selected':'')+'>'+(v===99?'Until he says it':v)+'</option>').join('')+'</select></label>'+
  '<label>Times to say each sentence<select id="sReps">'+[1,2,3,4,5].map(v=>'<option'+(ST.reps===v?' selected':'')+'>'+v+'</option>').join('')+'</select></label>'+
  '<label>Turns per mission<select id="sLen">'+[3,5,8].map(v=>'<option'+(ST.len===v?' selected':'')+'>'+v+'</option>').join('')+'</select></label>'+
  '<label>Hands-free listening (mic starts with each mission)<input type="checkbox" id="sHF"'+(ST.handsFree!==false?' checked':'')+'></label>'+
  '<label>Show the “I said it” button<input type="checkbox" id="sSaid"'+(ST.saidBtn!==false?' checked':'')+'></label><p class="note" style="margin:-4px 0 0">Turn it off so he has to say the sentence instead of tapping past it. It still appears if the microphone isn’t working.</p>'+
  '<div class="mictest"><button class="go alt" id="micTestBtn" type="button">Test the microphone</button><div class="note" id="micTestOut">Mic: '+esc(micEngine())+'. Tap the button and say “hello”.</div></div>'+
  '</div></div><div class="panel"><h3 class="ph">Sound and look</h3><div class="set">'+
  '<label>Cheering sounds when he gets it<input type="checkbox" id="sSfx"'+(ST.sfx!==false?' checked':'')+'></label>'+
  '<label>Kitchen sounds in My Little Chef (sizzle, chop, blend)<input type="checkbox" id="sKsnd"'+(ST.ksnd!==false?' checked':'')+'></label>'+
  '<label>Soft background music<input type="checkbox" id="sMus"'+(ST.music!==false?' checked':'')+'></label>'+
  '<label>Characters talk out loud<input type="checkbox" id="sVoice"'+(ST.voiceOn?' checked':'')+'></label>'+
  '<label>Voice speed<select id="sRate">'+[['0.8','Slow'],['0.95','Normal'],['1.1','A bit faster']].map(([v,l])=>'<option value="'+v+'"'+(String(ST.rate)===v?' selected':'')+'>'+l+'</option>').join('')+'</select></label>'+
  '<label>Calm mode (softer colours, no animation)<input type="checkbox" id="sCalm"'+(ST.calm?' checked':'')+'></label>'+
  '<label>Bigger text<input type="checkbox" id="sBig"'+(ST.big?' checked':'')+'></label>'+
  '</div></div><div class="panel"><h3 class="ph">Progress tools</h3><div class="set">'+
  '<label>Open all worlds<input type="checkbox" id="sAll"'+(ST.unlockAll?' checked':'')+'></label>'+(isPro()?'':'<p class="note" style="margin:-4px 0 0">Without Pro this opens the free worlds only. Pro worlds have a 👑.</p>')+
  '<div class="small"><button class="go alt" id="sCopy">Copy progress</button><button class="go alt" id="sReset">Reset progress</button><span class="note" id="sMsg"></span></div>'+
 '</div></div>')+'</section>'+
 '<section class="pt" data-t="scripts"><div class="panel"><h3 class="ph">Sentences</h3><p class="note" style="margin:0 0 10px">For his speech therapist or an admin: review and change any sentence, question or reply the kids say, in every theme and every length (2 to 5 words). No code changes needed. Every change goes in a change log with who, when and why, and can be undone.</p>'+
  '<p class="note" style="margin:0 0 10px">'+(()=>{const n=Object.keys(SCRIPT_OV).filter(id=>SCRIPT_FIELDS[id]).length;return n?'<b>'+n+'</b> sentence'+(n>1?'s are':' is')+' changed from the original.':'All sentences are the original ones.'})()+'</p><button class="go" id="seOpen">Open the sentence editor</button></div></section>'+
 '<section class="pt" data-t="acct">'+('<div class="panel"><h3 style="font-size:22px;margin-bottom:8px">Parent PIN</h3><p class="note" style="margin:0 0 8px">The parent corner opens only with this PIN.</p><button class="go alt" id="pinChg">'+(getPin()?'Change PIN':'Set a PIN')+'</button></div>')+('<div class="panel"><h3 style="font-size:22px;margin-bottom:8px">Account</h3>'+(ACCT.mode==='cloud'&&ACCT.user?'<p>Signed in as <b>'+esc(ACCT.user.email||'')+'</b>. Playing as <b>'+esc(ST.name||'Player')+'</b>. Progress saves to your account.</p><div class="small"><button class="go alt" id="aSwitch">Switch or add child</button><button class="go alt" id="aOut">Sign out</button><button class="go alt" id="aDelKid">Delete this child’s profile</button><button class="go alt" id="aDel">Delete account and all data</button></div>':'<p>Not signed in. Progress is saved on this device only.</p><div class="small"><button class="go" id="aIn">Sign in to save to the cloud</button></div>')+'<div class="msg" id="aMsg"></div></div>')+'</section>'+
 '<section class="pt" data-t="pro"><div id="proBox"></div></section>'+
 '<section class="pt" data-t="fb"><div id="fbBox" class="fbbox"></div></section>'+
 '<section class="pt" data-t="help">'+('<div class="panel"><h3 style="font-size:22px;margin-bottom:8px">How to use it</h3><ul style="margin:0;padding-left:20px">'+
  '<li>Aim for one mission a day, about 5 to 10 minutes. Stop while it’s still fun.</li>'+
  '<li>Sit beside him. After the kids ask, wait at least 5 seconds before helping.</li>'+
  '<li>Describe It goes one sentence at a time: each picture gets 2 or 3 short sentences (what it is like, what it has, what it can do), each modeled by two kids, and he says just that one sentence.</li><li>Each new scene changes the backdrop and how the picture appears (its stand, angle, size and entrance). Picture colours stay the same so the sentences still match.</li><li>Each turn plays like a short video. Kid characters walk in and talk with subtitles. In Sentence Builder (and Level 1 of Describe It and Story Maker) one kid models the full sentence first, then says “Your turn!”. After two kids say the sentence, one asks “Can you say …?” and the mic listens. If his words match the sentence (small mistakes are allowed) they praise him and move on by themselves. If not, both kids model it again, until he says it (you can limit the extra tries below). Each sentence is said 5 times by default (3 to 10, set below), with new kids and a slightly changed scene each time. If he says nothing for 8 seconds, the kids ask again. Soft music plays and gets quieter while the kids talk and while he answers; the note button turns it off.</li><li>Help goes in steps: a choice question first, then a sentence starter, then a kid models the full sentence to copy.</li>'+
  '<li>Every try earns a star. The kids say his idea back a little longer, and he can copy it once if he wants. Never insist.</li>'+
  '<li>Sentence length follows <b>Target words per sentence</b> in the Profile tab (2 to 5 words, 3 to start). Every world adapts to it. The next world opens after he plays the one before it to the end 2 times (the same world twice is fine). To open them all now, turn on <b>Open all worlds</b> in Settings.</li><li>At the end of each mission he says “open the surprise gift” to unwrap a sticker. After 2 tries it opens anyway.</li>'+
  '<li>Hands-free: tapping a world turns the mic on, and it stays on for the whole mission. The app listens after he finishes talking. He can say “help”, “again” or “next” instead of tapping. Tap the mic button to pause listening.</li><li>If the mic can’t hear him, tap “I said it” or type what he said, so his practice still counts. You can hide “I said it” in the Settings tab.</li>'+
  (ACCT.mode==='cloud'?'<li>Progress saves to your account, so it follows him to any device you sign in on.</li>':'<li>Progress is saved only on this device and browser. Sign in to keep it safe in the cloud.</li>')+
 '</ul><p class="note">This is a practice tool, not therapy. Share the “words per answer” trend with his speech therapist.</p><p class="note"><a href="privacy.html">Privacy policy</a></p></div>')+'</section>';
 const tabGo=k=>{PTAB=k;document.querySelectorAll('.ptab').forEach(b=>{b.classList.toggle('on',b.dataset.t===k);if(b.dataset.t===k){const st=b.parentNode;st.scrollLeft=b.offsetLeft-(st.clientWidth-b.offsetWidth)/2}});document.querySelectorAll('.pt').forEach(x=>x.hidden=x.dataset.t!==k)};
 document.querySelectorAll('.ptab').forEach(b=>b.onclick=()=>{tabGo(b.dataset.t);scrollTo(0,0)});tabGo(PTAB);
 $('pBack').onclick=home;
 $('seOpen').onclick=openScriptEditor;
 feedbackInit();proTab();proTabLoad();
 const bind=(id,fn)=>{$(id).onchange=fn};
 bindFaces();
 bindRemind();
 $('sName').oninput=e=>{ST.name=e.target.value.trim().slice(0,20);save();document.querySelectorAll('.pName').forEach(n=>n.textContent=ST.name||'Add your child’s name')};
 bind('sLang',e=>{ST.lang=e.target.value;SRLANG=ST.lang;save()});
 if($('sEng'))bind('sEng',e=>{stopMic();NATIVE.setEngine(e.target.value);$('micTestOut').textContent='Mic: '+micEngine()+'. Tap the button and say “hello”.'});
 bind('sStrict',e=>{ST.strict=e.target.value;save()});
 bind('sRet',e=>{ST.retries=+e.target.value;save()});
 bind('sReps',e=>{ST.reps=+e.target.value;save()});
 bind('sWords',e=>{ST.words=+e.target.value;save()});
 bind('sLen',e=>{ST.len=+e.target.value;save()});
 bind('sSfx',e=>{ST.sfx=e.target.checked;save();if(ST.sfx)cheer()});
 bind('sMus',e=>{ST.music=e.target.checked;save()});
 bind('sKsnd',e=>{ST.ksnd=e.target.checked;save();if(ST.ksnd)kitchenSnd('sizzle')});
 bind('sHF',e=>{ST.handsFree=e.target.checked;save()});
 bind('sSaid',e=>{ST.saidBtn=e.target.checked;save()});
 $('micTestBtn').onclick=()=>{const o=$('micTestOut'),prev=onHeard;if(micOn){const got=(heardText+' '+partial).trim();stopMic();onHeard=prev;o.innerHTML=got?'✓ It works! I heard: “'+esc(got)+'”':'Stopped.';$('micTestBtn').textContent='Test the microphone';return}
  DBG('mic test: lang '+SRLANG);onHeard=t=>{stopMic();onHeard=prev;o.innerHTML='✓ It works! I heard: “'+esc(t)+'”';$('micTestBtn').textContent='Test the microphone'};o.textContent='Listening… say “hello”. (Mic: '+micEngine()+')';$('micTestBtn').textContent='Stop test';micDenied=false;startMic()};
 bind('sVoice',e=>{ST.voiceOn=e.target.checked;save()});
 bind('sRate',e=>{ST.rate=+e.target.value;save()});
 bind('sCalm',e=>{ST.calm=e.target.checked;save();applyLook()});
 bind('sBig',e=>{ST.big=e.target.checked;save();applyLook()});
 bind('sAll',e=>{ST.unlockAll=e.target.checked;save()});
 const am=t=>{$('aMsg').textContent=t};
 if($('aIn'))$('aIn').onclick=()=>{ACCT.mode='';localStorage.removeItem('sm_mode');authView()};
 if($('pinChg'))$('pinChg').onclick=()=>newPin(parent);
 if($('aSwitch'))$('aSwitch').onclick=()=>{cloudSave(true);ACCT.picked=true;FBX.listKids(ACCT.user.uid).then(k=>{ACCT.kids=k;pickKid()}).catch(e=>am('Couldn’t load profiles: '+(e.code||e.message)))};
 if($('aOut'))$('aOut').onclick=async()=>{proClear();if(window.NATIVE&&NATIVE.pro)NATIVE.pro.signOut();let ok=false;try{ok=await cloudSave(true)}catch(e){}const uid=ACCT.user&&ACCT.user.uid;try{await FBX.signOut()}catch(e){}try{localStorage.removeItem('sm_pinH');if(uid&&ok)Object.keys(localStorage).filter(k=>k.startsWith('sm_'+uid)).forEach(k=>localStorage.removeItem(k))}catch(e){}ACCT.cid='';ACCT.kids=[]};
 if($('aDelKid'))$('aDelKid').onclick=()=>{modal('<h2>Delete '+esc(ST.name||'this child')+'’s profile?</h2><p>Their stars, stickers, faces and answer log will be removed from your account. This can’t be undone.</p><div class="small"><button class="go" id="dkY">Yes, delete</button><button class="go alt" id="dkN">Keep it</button></div>');$('dkN').onclick=closeModal;
  $('dkY').onclick=async()=>{closeModal();try{clearTimeout(saveT);cloudDirty=false;await FBX.deleteKid(ACCT.user.uid,ACCT.cid);localStorage.removeItem(LSKEY);ACCT.kids=ACCT.kids.filter(k=>k.id!==ACCT.cid);ACCT.cid='';if(ACCT.kids.length)pickKid();else newKid(false)}catch(e){am('Couldn’t delete: '+(e.code||e.message))}}};
 if($('aDel'))$('aDel').onclick=()=>{modal('<h2>Delete your account?</h2><p>This removes your sign-in and every child profile, with all stars, stickers, faces and answer logs. This can’t be undone.</p>'+(PRO.store?'<p>It doesn’t cancel your Pro subscription. Cancel that in your phone’s subscription settings first.</p>':'')+'<div class="small"><button class="go" id="daY">Yes, delete everything</button><button class="go alt" id="daN">Cancel</button></div>');$('daN').onclick=closeModal;
  $('daY').onclick=async()=>{closeModal();am('Deleting…');try{clearTimeout(saveT);cloudDirty=false;const uid=ACCT.user.uid;const gone=await FBX.deleteAll(uid);Object.keys(localStorage).filter(k=>k.startsWith('sm_'+uid)).forEach(k=>localStorage.removeItem(k));localStorage.removeItem('sm_pinH');ACCT.cid='';ACCT.kids=[];
   if(gone&&gone.appleLeft){modal('<h2>Your account is deleted</h2><p>One last step: on your iPhone, open Settings › your name › Sign in with Apple, pick Speech Mantra and stop using it there.</p><button class="go" id="alOk">OK</button>');$('alOk').onclick=closeModal}}catch(e){if(e&&e.code==='cancelled')return am('Nothing was deleted, because the Apple sign-in was cancelled.');am('Couldn’t delete: '+(e.code||e.message)+'. Sign out, sign in again, and retry.')}}};
 $('sCopy').onclick=()=>{try{navigator.clipboard.writeText(JSON.stringify(ST,null,1)).then(()=>$('sMsg').textContent='Copied.',()=>$('sMsg').textContent='Copy was blocked here.')}catch(e){$('sMsg').textContent='Copy was blocked here.'}};
 $('sReset').onclick=()=>{modal('<h2>Reset all progress?</h2><p>Stars, stickers, streak and the answer log will be cleared on this device. Settings stay.</p><div class="small"><button class="go" id="rY">Yes, reset</button><button class="go alt" id="rN">Keep progress</button></div>');$('rN').onclick=closeModal;$('rY').onclick=()=>{const keep={};['v2','v3','reps','words','retries','name','calm','big','voiceOn','rate','len','faces','theme','strict','sfx','music','handsFree','saidBtn','unlockAll','lang'].forEach(k=>{if(ST[k]!==undefined)keep[k]=ST[k]});ST=Object.assign({},DEF,keep,{days:{},sessions:{},log:[],stickers:[],stars:0,streak:0,lastDay:''});migrate();buildCast();save();closeModal();parent();header()}};
 if(FIRSTSET){FIRSTSET=false;const d=document.createElement('div');d.className='panel welcomeSet';d.innerHTML='<h3>Welcome! Let’s set things up'+(ST.name?' for '+esc(ST.name):'')+'</h3><p>Here you can add photos of faces for the kids, rename them, pick how many times each sentence repeats, and turn the voice and calm mode on or off. You can change all of this later. Next, you’ll pick a 4-number parent PIN, so only grown-ups can open this corner from the gear button.</p><button class="go" id="wsGo">I’m done, start playing</button>';$('vParent').prepend(d);$('wsGo').onclick=()=>{if(!getPin())newPin(home);else home()};scrollTo(0,0)}
 show('vParent');
}

$('homeBtn').onclick=()=>{if(ACCT.mode)themesPage()};
const LOGO=veerBust('lg');
(function(){let l=document.querySelector('link[rel=icon]');if(!l){l=document.createElement('link');l.rel='icon';document.head.appendChild(l)}l.type='image/svg+xml';l.href='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">'+veerBust('fv')+'</svg>')})();
$('logoSvg').innerHTML=LOGO;

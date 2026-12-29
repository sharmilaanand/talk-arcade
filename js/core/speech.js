/* Speech Mantra: voice out (text to speech) and voice in (listening)
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* ---------- voice out ---------- */
let TTS=null,DICT=null;
try{window.claude&&window.claude.use&&window.claude.use('tts').then(t=>{TTS=t}).catch(()=>{})}catch(e){}
try{window.claude&&window.claude.use&&window.claude.use('dictation').then(d=>{if(d){DICT=d;wireDict()}}).catch(()=>{})}catch(e){}
const sysVoices=()=>{try{return speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang))}catch(e){return[]}};
const rankV=v=>(new RegExp((ST.lang||'en-IN').replace('-','[-_]'),'i').test(v.lang)?50:/en[-_]IN/i.test(v.lang)?20:0)+(/enhanced|premium|natural|neural/i.test(v.name)?30:0);
function sysSay(t,pitch,g,rm){return new Promise(r=>{const done=()=>{clearTimeout(cap);if(TTSU===u)TTSU=null;r()},cap=setTimeout(done,2500+t.split(/\s+/).length*500);let u=null;try{const ss=speechSynthesis,u0=new SpeechSynthesisUtterance(t);u=u0;window._u=u;u.rate=ST.rate;u.pitch=pitch||1;u.lang=ST.lang||'en-IN';const v=g?kidVoice(g):sysVoices().sort((a,b)=>rankV(b)-rankV(a))[0];u.rate=g?Math.min(1.4,ST.rate*(rm||1.05)):ST.rate;if(v){u.voice=v;u.lang=v.lang}u.onend=done;u.onerror=done;ttsStop();TTSU=u;ss.speak(u)}catch(e){done()}})}
let speakId=0;
let talking=false,quietUntil=0,lastSpoken='';
async function say(t,o){o=o||{};if(!ST.voiceOn||!t||$('vPlay').hidden)return;const id=++speakId;DBG('say: '+t.slice(0,30));talking=true;lastSpoken=t;clearTimeout(turnT);staleMic();dropInput();setMicUI();
 try{let done=false;if(TTS&&!listening&&(!o.kid||!('speechSynthesis' in window))){try{await TTS.speak(t,Object.assign({rate:Math.max(.7,Math.min(1.5,ST.rate)),language:'en'},o.voice?{voice:o.voice}:{}));done=true}catch(e){if(id!==speakId||(e&&e.code==='viewer_stopped'))done=true}}
  /* iPhone: the last line is left to finish (see ttsStop), so wait for it; a line that went stale meanwhile is not said */
  if(!done&&IOS){const t1=Date.now();while(ttsBusy()&&id===speakId&&Date.now()-t1<6000)await new Promise(r=>setTimeout(r,100));if(id!==speakId)done=true}
  if(!done){await micOffToTalk();if(id!==speakId)done=true}
  if(!done)await sysSay(t,o.pitch,o.kid,o.rate)}
 finally{DBG('say done '+(id===speakId));if(id===speakId){talking=false;dropInput();yourTurn(o.ask?300:1700)}}}
/* Whose turn it is. The mic hears the phone's own speaker, and a listening session keeps (and sends late) everything
   it has heard, so words from a session that was on while a kid on screen talked can't be told apart from the child's answer.
   say() marks that session stale and its words are dropped. When the kids have finished asking, yourTurn() swaps it
   for a new session, which can only hear the child. */
let turnT=null;
function staleMic(){if(rec)rec._stale=true}
/* end a session and drop its words; its onend starts the next one once the kids are quiet */
function endSession(r){r._bye=true;try{r.abort()}catch(e){}}
/* the iPhone app's Apple recognizer: wait (1.5 seconds at most) until it has let go of the mic, so the voice plays at full volume */
async function micOffToTalk(){const r=rec;if(!r||!r.offToTalk||r._over)return;if(!r._bye)endSession(r);const t1=Date.now();while(!r._over&&Date.now()-t1<1500)await new Promise(q=>setTimeout(q,30))}
function yourTurn(ms){quietUntil=Date.now()+ms;clearTimeout(turnT);turnT=setTimeout(freshMic,ms);setMicUI()}
function freshMic(){if(talking||ttsBusy()){clearTimeout(turnT);turnT=setTimeout(freshMic,100);return}
 const r=rec;if(micOn&&!DICT&&r&&r._stale&&!r._over&&!r._bye){DBG('new mic session');endSession(r);
  /* normally onend starts the new session; if the old one never says it ended, start anyway */
  setTimeout(()=>{if(rec===r&&!r._over&&micOn){r._over=true;listening=false;startSR()}},2500)}
 setMicUI()}
/* Stop the voice. On iPhone and iPad, stopping Safari's voice in the middle of a line can freeze the whole page
   (tapping Next while the kids talk locked the screen), so there the line is left to finish and the next one queues after it. */
/* our own line still playing (Safari's speaking flag can stay stuck on true, so it is not trusted alone) */
let TTSU=null;const ttsBusy=()=>{try{return !!TTSU&&(speechSynthesis.speaking||speechSynthesis.pending)}catch(e){return false}};
function ttsStop(){try{if(IOS&&ttsBusy())return;speechSynthesis.cancel()}catch(e){}}
/* on iPhone, run an audio change (music on, mic on or off) only once the kids' current line has finished:
   switching Safari's audio while it is speaking can stall or freeze the page */
function whenQuiet(fn){if(!IOS||!ttsBusy())return fn();const t1=Date.now(),w=()=>{if(ttsBusy()&&Date.now()-t1<8000)return setTimeout(w,100);fn()};setTimeout(w,100)}
function hush(){speakId++;talking=false;yourTurn(1700);try{TTS&&TTS.stop()}catch(e){}ttsStop();setTimeout(()=>{if($('vPlay').hidden)ttsStop()},120)}

/* ---------- voice in (hands-free) ---------- */
let DBGON=/debug/.test(location.search+location.hash);let DBGL=[];function DBG(m){if(!DBGON)return;const t=new Date();DBGL.push(t.toTimeString().slice(3,8)+'.'+String(t.getMilliseconds()).padStart(3,'0').slice(0,1)+' '+m);DBGL=DBGL.slice(-14);let d=document.getElementById('dbgBox');if(!d){d=document.createElement('div');d.id='dbgBox';d.style.cssText='position:fixed;left:4px;right:4px;top:4px;z-index:99;background:#000c;color:#7f7;font:11px/1.35 monospace;padding:6px;border-radius:8px;pointer-events:none;white-space:pre-wrap;max-height:40vh;overflow:hidden';document.body.appendChild(d)}d.textContent=DBGL.join('\n')}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);if(IOS)document.documentElement.classList.add('ios');
let lastTap=0,micErr='';document.addEventListener('pointerdown',()=>{lastTap=Date.now()},true);document.addEventListener('touchend',()=>{lastTap=Date.now()},true);
const micEngine=()=>window.NATIVE?(NATIVE.android?'Android speech recognizer':NATIVE.engine()==='apple'?'Apple speech recognizer':'Safari speech'):DICT?'Claude dictation':SR?(IOS?'Safari speech (iPhone mode)':'Browser speech'):'none';
let SRLANG='en-IN',NORES=0,micDenied=false,micOn=false,listening=false,heardText='',partial='',rec=null,silence=null,onHeard=null,restartT=null;
function micAvailable(){return !!(DICT||SR)}
function dropInput(){heardText='';partial='';clearTimeout(silence)}
function setMicUI(){musDuck();const wait=ignoring()||!!(rec&&rec._stale&&!DICT);document.body.classList.toggle('lis',!!(micOn&&!wait));const b=$('micBtn');if(!b)return;const on=micOn&&listening;b.classList.toggle('on',on&&!wait);b.querySelector('span').textContent=!micOn?'Talk':wait?'Listen…':listening?'Listening':'Tap to listen'}
function heardMsg(html){const mt=$('micTestOut');if(mt)mt.innerHTML=html;const h=$('heardBox');if(!h)return;h.dataset.k='msg';h.innerHTML=html}
function showHeard(){const t0=(heardText+' '+partial).trim(),mt=$('micTestOut');if(mt&&t0)mt.innerHTML='I heard: “'+esc(t0)+'”';const h=$('heardBox');if(!h)return;const t=t0;if(t){h.dataset.k='msg';h.innerHTML='<div class="lbl">I heard</div><span class="t">“'+esc(t)+'”</span>'}}
function ignoring(){return talking||ttsBusy()||Date.now()<quietUntil}
function isEcho(t){if(Date.now()>quietUntil+3000)return false;const a=W(t),b=W(lastSpoken);if(a.length<b.length-1)return false;const bs=new Set(b);return a.filter(x=>bs.has(x)).length/a.length>.8}
function armSilence(ms){clearTimeout(silence);silence=setTimeout(commit,ms||3000)}
function commit(){clearTimeout(silence);const t=(heardText+' '+partial).trim();DBG('commit "'+t+'" ign='+ignoring()+' echo='+(t&&isEcho(t))+' cb='+!!onHeard);dropInput();if(!t||ignoring()||isEcho(t))return;if(onHeard)onHeard(t,false)}
function gotPartial(t){micBroke=false;if(ignoring()){dropInput();return}partial=t||'';showHeard();armSilence()}
function gotFinal(t){micBroke=false;if(ignoring()){dropInput();return}heardText=(heardText+' '+(t||'')).trim();partial='';showHeard();armSilence(1800)}
function wireDict(){
 DICT.onPartial(({text})=>gotPartial(text));
 DICT.onFinal(({text})=>gotFinal(text));
 DICT.onState(({state,reason})=>{listening=state==='listening';if(!listening&&micOn&&reason==='viewer_stopped')micOn=false;setMicUI()});
 refreshMicNote();
}
function startSR(){try{const r=rec=new SR();r._stale=talking||ttsBusy();rec.lang=SRLANG;rec.interimResults=true;rec.continuous=!IOS;rec.maxAlternatives=4;
  rec.onresult=e=>{if(r!==rec||r._stale){DBG('result dropped (kids were talking)');return}r._got=1;NORES=0;DBG('result '+[...e.results].slice(e.resultIndex).map(x=>(x.isFinal?'F:':'p:')+x[0].transcript).join('|')+(ignoring()?' [IGNORED talking='+talking+']':''));let f='',p='';for(let i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal){f+=e.results[i][0].transcript;if(SES&&!ignoring())SES.alts=((SES.alts||'')+' '+[...e.results[i]].slice(1).map(a=>a.transcript).join(' ')).trim()}else p+=e.results[i][0].transcript}if(f)gotFinal(f.trim());else gotPartial(p)};
  rec.onerror=e=>{if(r!==rec||r._bye)return;micErr=e.error||'';DBG('error '+micErr);if(micErr&&!/no-speech|aborted|not-allowed|service-not-allowed|audio-capture/.test(micErr)&&!ignoring())heardMsg('<span class="note">Mic hiccup ('+esc(micErr)+'), still listening…</span>');if(e.error==='not-allowed'||e.error==='service-not-allowed'||e.error==='audio-capture'){micOn=false;listening=false;clearTimeout(restartT);if(e.error==='not-allowed'&&Date.now()-lastTap>1500&&!micDenied){heardMsg('<span class="t">Tap <b>Talk</b> to keep listening.</span><div class="note">iPhone needs a tap to turn the mic back on.</div>');setMicUI()}else{if(e.error==='not-allowed')micDenied=true;micFail(e.error)}}};
  rec.onstart=()=>{if(r!==rec)return;DBG('start');listening=true;setMicUI()};
  rec.onend=()=>{if(r!==rec||r._over)return;r._over=true;DBG('end micOn='+micOn+(r._got?'':' (no words)'));if(!r._got&&!r._stale&&++NORES>=3){NORES=0;const L0=ST.lang||'en-IN';SRLANG=SRLANG===L0?(L0==='en-US'?'en-IN':'en-US'):L0;DBG('switch lang '+SRLANG)}listening=false;setMicUI();clearTimeout(restartT);if(micOn)restartT=setTimeout(function again(){if(!micOn||listening)return;/* never switch the mic on until the kids have finished (on iPhone that can also freeze the page) */if(ignoring()){restartT=setTimeout(again,150);return}startSR()},IOS?150:300)};
  DBG('rec.start()');rec.start()}catch(e){DBG('start threw '+(e&&e.name));micErr=(e&&e.name)||'start-failed';micFail(micErr)}}
function startMic(){
 if(!micAvailable()){micFail();return}
 SRLANG=ST.lang||'en-IN';NORES=0;
 micOn=true;dropInput();clearTimeout(restartT);
 if(DICT){DICT.start().then(()=>{listening=true;setMicUI()}).catch(e=>{micErr='dictation: '+((e&&(e.code||e.message))||'failed');listening=false;micOn=false;setMicUI();micFail(e&&e.code==='not_granted'?'not_granted':micErr)});setMicUI();return}
 startSR();setMicUI();
}
function stopMic(){micOn=false;clearTimeout(silence);clearTimeout(restartT);const r0=rec;whenQuiet(()=>{if(micOn)return;if(DICT){DICT.stop().catch(()=>{})}else if(r0){try{r0.stop()}catch(e){}}});listening=false;setMicUI()}
function micTap(){DBG('tap mic');if(micOn&&listening)stopMic();else{micDenied=false;whenQuiet(startMic)}}
const ANDROIDTIP={mic:'Microphone permission is off. On your phone: Settings › Apps › Speech Mantra › Permissions › Microphone › Allow. ',sr:'This phone has no speech recognition switched on. Install or update the Google app from the Play Store, then open Speech Mantra again. '};
function micFail(code){micBroke=true;saidUI();const and=window.NATIVE&&NATIVE.android,tip=and&&/not.granted|^not-allowed/.test(code||'')?ANDROIDTIP.mic:and&&code==='service-not-allowed'?ANDROIDTIP.sr:code==='not_granted'||code==='not-allowed'?(window.NATIVE?'Microphone permission is off. On iPhone: Settings › Apps › Speech Mantra › turn on Microphone and Speech Recognition. ':'Microphone permission is off. On iPhone: Settings › Apps › Safari › Microphone › Allow, then reload. '):code==='service-not-allowed'?'Speech recognition is off. On iPhone: Settings › General › Keyboard › turn on Enable Dictation (and allow Siri & Dictation in Screen Time). ':code==='audio-capture'?'Another app may be using the microphone. Close it and tap Talk. ':'';
 heardMsg('<span class="t">The microphone isn’t working here.</span><div class="note">'+tip+'Say it out loud anyway, then tap “I said it”.<br><small>Mic: '+esc(micEngine())+(code?' · '+esc(String(code)):'')+'</small></div>')}
function refreshMicNote(){const n=$('micNote');if(n)n.hidden=micAvailable();saidUI()}
/* "I said it" can be turned off in the parent corner. It still shows while the mic can't be used, so he is never stuck
   (the surprise gift has no Next button); once the mic hears him again it goes away on the next card. */
let micBroke=false;
const saidOff=()=>ST.saidBtn===false&&micAvailable()&&!micBroke;
function saidUI(){const b=$('saidBtn');if(b)b.hidden=saidOff()}
const CMD=(t,re)=>W(t).length<=4&&re.test(' '+W(t).join(' ')+' ');


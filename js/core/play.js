/* Speech Mantra: playing a world: kids talking, listening, scoring, gift
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* ---------- voices ---------- */
const FEM=/female|woman|zira|samantha|heera|neerja|veena|kalpana|swara|aria|jenny|karen|moira|tessa|susan|victoria|fiona|serena|libby|sonia|natasha|emma|ava|allison/i;
const MAL=/\bmale\b|ravi|rishi|prabhat|hemant|david|daniel|mark|guy|alex|fred|ryan|george|arthur|oliver|thomas|aaron|tom/i;
function kidVoice(g){const vs=sysVoices().sort((a,b)=>rankV(b)-rankV(a));const f=v=>FEM.test(v.name);const m=v=>!f(v)&&MAL.test(v.name);return vs.find(g==='f'?f:m)||vs.find(g==='f'?v=>!m(v):v=>!f(v))||vs[0]||null}

/* ---------- scene ---------- */
let LEFT='Rio',RIGHT='Maya';
const PHONE=()=>window.matchMedia&&matchMedia('(max-width:700px)').matches;
function sceneHTML(inner,opts){
 opts=opts||{};const below=false;
 return '<div class="stage'+(ST.calm?' calm':'')+(opts.v?' v'+opts.v:'')+(opts.tree?' treeSt':'')+(opts.map?' mapSt':'')+(opts.cue?' '+opts.cue:'')+'" id="stage">'+(opts.bg||BG)+
  '<div class="prop" id="prop">'+inner+'</div>'+
  (opts.clue?'<div class="cuex">'+opts.clue+'</div>':'')+
  '<div class="choices" id="choices" hidden></div>'+
  '<div class="kid L" id="kidL"></div><div class="kid R" id="kidR"></div>'+
  '<div class="hud top"><button class="hb" id="quit" aria-label="Home">'+ICON.home+'</button><span class="ttl">'+esc(opts.title||'')+'</span>'+(opts.dots||'')+'</div>'+
  '<div class="cap" id="cap" hidden></div>'+
  (below?'':'<div class="you" id="heardBox"></div>')+
  '<div class="fx" id="fx"></div>'+
  '<div class="hud bot"><button class="mic" id="micBtn">'+ICON.mic+'<span>Talk</span></button><button class="hb mus" id="musBtn" aria-label="Music">'+ICON.music+'</button><span class="sp"></span>'+(opts.buttons||'')+'</div>'+
 '</div>'+(below?'<div class="you below" id="heardBox"></div>':'')+
 '<div class="small under" id="altRow"><button class="link" id="saidBtn"'+(saidOff()?' hidden':'')+'>I said it</button>'+(opts.noType?'':'<button class="link" id="typeBtn">Type what he said</button>')+'<span class="note" id="micNote"'+(micAvailable()?' hidden':'')+'>Microphone not available here, so use “I said it”.</span></div>'+
 (opts.noType?'':'<form class="typed" id="typeForm" hidden><input id="typeIn" type="text" autocomplete="off" placeholder="What did he say?"><button class="go">Add</button></form>');
}
function castIn(l,r){LEFT=l;RIGHT=r;const L=$('kidL'),R=$('kidR');L.innerHTML=CAST[l].svg+'<b class="tag">'+l+'</b>';R.innerHTML=CAST[r].svg+'<b class="tag">'+r+'</b>';L.dataset.n=l;R.dataset.n=r;L.classList.toggle('photo',!!CAST[l].photo);R.classList.toggle('photo',!!CAST[r].photo);requestAnimationFrame(()=>requestAnimationFrame(()=>{L.classList.add('in');R.classList.add('in')}))}
function kidEl(n){return $('kidL')&&$('kidL').dataset.n===n?$('kidL'):$('kidR')}
/* ---------- speech bubbles, in every chat world ----------
   What is said shows in a bubble that points at whoever says it. His own bubble (the picture clue) sits above the Talk button:
   faded while somebody else talks, and marked "Your turn" when it is his turn.
   In most chats a kid is the one he talks to. In these pictures the person in the picture is: they talk, and the two kids only help.
   A chat can name one that is not its own picture, with who:'newkid'. */
const TALKERS={newkid:['New kid','the new kid'],teacher:['Teacher','the teacher'],barber:['Barber','the barber'],doctor:['Doctor','the doctor'],schoolmum:['Mum','Mum'],classmates:['Friend','your friend']};
/* Feelings: the child in the picture says how they feel (angryboy and kidloud show him, so there a kid talks) */
for(const k of ['happyboy','sadgirl','worriedboy','sadboy','angrygirl','excitedboy'])TALKERS[k]=TALKERS.classmates;
const talker=c=>c.kind==='chat'&&!c.warm&&TALKERS[c.pic]||null;
function sayFrom(n){const st=$('stage');if(!st)return;st.classList.remove('myTurn');st.dataset.say=!CAST[n]?'who':n===LEFT?'L':'R'}
function myTurn(on){const st=$('stage');if(st&&st.matches('.chatSt'))st.classList.toggle('myTurn',on)}
async function kid(n,t,o){
 o=o||{};const st=$('stage');if(!st||$('vPlay').hidden)return;
 const who=!CAST[n],el=who?$('prop'):kidEl(n),cap=$('cap'),vo=CAST[who?LEFT:n];if(!el||!cap)return;
 sayFrom(n);
 const cd=SES&&!SES.fin&&!SES.fb&&SES.cards[SES.i];if(cd&&cd.m&&(t===cd.m||cd.ask&&t.endsWith(cd.m)))cueOpen();
 const ws=t.split(/\s+/);cap.hidden=false;cap.innerHTML='<b>'+esc(n)+'</b> '+ws.map(w=>'<span>'+esc(w)+'</span>').join(' ');
 const sp=[...cap.querySelectorAll('span')];let i=0;
 document.querySelectorAll('.kid').forEach(k=>k.classList.toggle('talk',k===el));st.classList.add('speak');
 const per=Math.max(260,400/ST.rate);const iv=o.lit===false?null:setInterval(()=>{sp.forEach((x,j)=>x.classList.toggle('lit',j===i));i++;if(i>sp.length){clearInterval(iv);sp.forEach(x=>x.classList.remove('lit'))}},per);
 const t0=Date.now();
 if(ST.voiceOn)await say(t,{kid:vo.g,pitch:vo.pitch,rate:vo.rate,ask:o.ask});
 const rest=(o.lit===false?600:sp.length*per)-(Date.now()-t0);if(rest>0)await new Promise(r=>setTimeout(r,Math.min(rest,4000)));
 if(iv)clearInterval(iv);sp.forEach(x=>x.classList.remove('lit'));el.classList.remove('talk');st.classList.remove('speak');
}
function stars(n){const fx=$('fx');if(!fx)return;fx.innerHTML='<div class="burstS">'+'★'.repeat(n)+'</div>';setTimeout(()=>{if(fx)fx.innerHTML=''},2600)}
const STANDS=[
 '<svg class="stand" viewBox="0 0 400 120" aria-hidden="true"><ellipse cx="200" cy="40" rx="170" ry="32" fill="#8a5a35"/><ellipse cx="200" cy="34" rx="170" ry="30" fill="#b07a4a"/><rect x="185" y="60" width="30" height="60" fill="#7a4c2b"/></svg>',
 '<svg class="stand" viewBox="0 0 400 120" aria-hidden="true"><ellipse cx="200" cy="60" rx="180" ry="46" fill="#a01d2b"/><ellipse cx="200" cy="50" rx="170" ry="38" fill="#d62839"/><g fill="#f5c542">'+[60,120,180,240,300,340].map(x=>'<circle cx="'+x+'" cy="'+(70+(x%3)*4)+'" r="6"/>').join('')+'</g></svg>',
 '<svg class="stand" viewBox="0 0 400 120" aria-hidden="true"><path d="M20 110q40-90 180-96 140 6 180 96z" fill="#fff"/><path d="M60 100q30-50 90-60" stroke="#dbe8f4" stroke-width="10" fill="none" stroke-linecap="round"/></svg>',
 '<svg class="stand" viewBox="0 0 400 120" aria-hidden="true"><ellipse cx="200" cy="60" rx="190" ry="40" fill="#fff6a8" opacity=".7"/><ellipse cx="200" cy="60" rx="120" ry="24" fill="#fff" opacity=".8"/></svg>',
 '<svg class="stand" viewBox="0 0 400 120" aria-hidden="true"><rect x="70" y="20" width="260" height="90" rx="10" fill="#2f6fd6"/><rect x="185" y="20" width="30" height="90" fill="#f5c542"/><rect x="70" y="50" width="260" height="22" fill="#f5c542"/></svg>'
];
const ENTER=['enPop','enDrop','enSlide','enSpin','enGrow'];
function propHTML(c,look){
 look=look||{st:0,en:0,tilt:0,sc:1};
 if(c.kind==='tree'){const Bd=BUILDS[c.b],id=Bd.steps[c.step].id,done=(SES.deco||0)>c.step;return cueHTML(Bd,id,done)}
 if(c.kind==='pic'||c.kind==='chat')return '<div class="one look '+ENTER[look.en]+'" style="--tilt:'+look.tilt+'deg;--sc:'+look.sc+'"><div class="obj">'+svg(c.pic)+'</div>'+(SES&&SES.th==='ocean'?OCEANSTAND:SES&&SES.th==='train'?TRAINSTAND:SES&&SES.th==='hero'?HEROSTAND:SES&&SES.th==='school'?SCHOOLSTAND:SES&&SES.th==='town'?TOWNSTAND:SES&&SES.th==='feelings'?FEELSTAND:STANDS[look.st])+'<i class="glow"></i></div>';
 if(c.kind==='multi')return '<div class="two look">'+c.pics.map(k=>'<div>'+svg(k)+'</div>').join('')+'</div>';
 if(c.kind==='story')return '<div class="board">'+c.sto.s.map((p,i)=>'<div class="pan'+(c.hl===i?' hl':c.hl>=0&&i>c.hl?' dim':'')+'"><b>'+(i+1)+'</b><div class="row">'+p[0].map(svg).join('')+msvg(p[1])+'</div></div>').join('')+'</div>';
 return '';
}
/* ---------- picture clues, in every world (the pictures come from js/core/cues.js) ----------
   Build worlds: a thought bubble shows why something is needed, and a card holds the answer as a dark "?" shape.
   The shape turns into the picture when the kids first say the sentence (cueOpen), and a faint picture shows where it will go. When he says it,
   the picture flies there (cueFly).
   Other worlds: the main picture starts as a "?" shape, and the bubble holds his sentence in small pictures. They show when the kids say it;
   if he has to think of his own answer, he gets a few seconds first (CUE_WAIT).
   Everywhere: he gets a tick, and what comes next pops up as a "?" shape while he is praised (cueNext). The top row shows done, now and still to come.
   All of it shows and hides through classes on the stage: mys, cueOpen, cueYum. */
const CUE_WAIT=4000;
/* in the Feelings worlds the row is plain dots, so faces he has already done don't stay on the screen */
const cueRow=(pics,n)=>'<div class="cstrip'+(SES.th==='feelings'?' plain':'')+'" role="img" aria-label="Turn '+Math.min(n+1,pics.length)+' of '+pics.length+'">'+pics.map((p,i)=>'<span class="'+(i<n?'done':i===n?'now':'later')+'">'+(SES.th==='feelings'?'':p)+'</span>').join('')+'</div>';
const buildPics=Bd=>Bd.steps.map(d=>Bd.cue.pic(d.id)),talkPics=()=>SES.cards.map((c,i)=>cuePic(slotPic(c,SES.cards[i-1])));
const cueCard=(pic,cls)=>'<div class="nextdeco cuepic'+(cls||'')+'" id="nextDeco"><div class="cp">'+pic+'</div><b class="q">?</b></div>';
const cueWhy=inner=>'<div class="cuewhy" id="cueWhy">'+inner+'<b class="q">?</b></div>';
function cueHTML(Bd,id,done){return '<div class="treewrap cuewrap">'+cueWhy(Bd.cue.why(id))+Bd.svg(SES.deco||0,done?'':id)+cueCard(Bd.cue.pic(id),done?' used':'')+'</div>'}
function cueOpen(){const s=$('stage'),c=SES&&SES.cards&&SES.cards[SES.i];if(!s||!c||s.classList.contains('cueOpen')||!s.matches('.cueSt,.cueTalk'))return;s.classList.add('cueOpen');s.classList.remove('mys');
 if(c.kind==='tree'){const g=s.querySelector('.xtree .dg[data-d="'+BUILDS[c.b].steps[c.step].id+'"]');g&&!g.classList.contains('on')&&g.classList.add('hint')}}
/* returns how long the flight takes */
function cueFly(nd,g){cueOpen();const a=nd&&nd.getBoundingClientRect(),b=g&&g.getBoundingClientRect();if(!nd)return 0;
 nd.classList.add('cfly');if(ST.calm||!b||!b.width)return ST.calm?0:300;
 nd.style.transform='translate('+(b.left+b.width/2-a.left-a.width/2)+'px,'+(b.top+b.height/2-a.top-a.height/2)+'px) scale('+Math.min(1,b.width/a.width)+')';return 600}
/* he said it: tick (when ok), then what comes next; more = this same card comes again, so nothing new pops up yet */
function cueNext(c,ok,more){const st=$('stage'),i=SES.i,why=$('cueWhy'),row=st&&st.querySelector('.cstrip'),tree=c.kind==='tree',nx=SES.cards[i+1];if(!row||!why)return;
 cueOpen();st.classList.add('cueYum');if(ok){why.classList.add('ok');why.insertAdjacentHTML('beforeend','<b class="tk">✓</b>');const r=rightPic(c),two=st.querySelectorAll('.prop .two>div');if(r>=0&&two[r])two[r].classList.add('right')}
 if(more)return;row.children[i].className='done';
 if(!nx)return;
 setTimeout(()=>{if(!SES||SES.fin||SES.i!==i||$('stage')!==st)return;
  if(!tree){st.querySelector('.cuex').insertAdjacentHTML('beforeend',cueCard(cuePic(slotPic(nx,c)),' new'));row.children[i+1].className='now';return}
  const Bd=BUILDS[c.b],id=Bd.steps[c.step+1].id;st.classList.remove('cueOpen','cueYum');row.children[i+1].className='now';why.outerHTML=cueWhy(Bd.cue.why(id)).replace('cuewhy','cuewhy new');$('nextDeco').outerHTML=cueCard(Bd.cue.pic(id),' new')},1500)}
/* who says what, per card */
/* two kids model each sentence, then ask "Can you say it?" */
function modelLines(m,first){const A=LEFT,B=RIGHT,x=first||A,y=x===A?B:A;return[[x,m],[y,m]]}
function canSay(c){const short=W(c.m).length<=10;return short?'Can you say: '+c.m.replace(/[.!?]$/,'')+'?':'Can you say it too?'}
function script(c){
 const A=LEFT,B=RIGHT,t=tier(SES.w);
 if(c.kind==='chat'){
  const tk=talker(c),P=tk?tk[0]:A,to=tk?tk[1]:A;
  if(c.warm)return{L:[[A,'Hi! I’m '+A+'. '+c.q.replace('Say hello to start!','')],[B,'Hello! I’m '+B+'.'],[A,'Can you say hello?']],ask:[A,'Can you say hello?']};
  if(c.ask){const p=[B,'Can you ask '+to+': '+c.m];return{L:[[B,'Let’s ask '+to+' a question.'],[B,c.m],[P,'Yes, ask me: '+c.m],p],ask:p,model:1}}
  return{L:[[P,c.q]],ask:[P,c.q]};
 }
 const dbl=c.peer||(t===1&&(c.kind==='pic'||(c.kind==='story'&&c.hl>=0)));
 if(dbl){const intro=SES.rep?[[A,pick(['Let’s say it again!','One more time!','Again, together!','Say it with us again!'])]]:c.peer?[[A,c.intro]]:c.kind==='pic'?[[A,'Look at this '+IT[c.pic].n+'!']]:[[A,c.q]];const p=[A,canSay(c)];return{L:intro.concat(modelLines(c.m,B===RIGHT?A:B),[p]),ask:p,model:1}}
 return{L:[[A,c.q]],ask:[A,c.q]};
}
function holdCap(line){const cap=$('cap');if(!cap||!line)return;sayFrom(line[0]);myTurn(true);cap.hidden=false;cap.innerHTML='<b>'+esc(line[0])+'</b> '+esc(line[1]);armNudge()}
/* if he says nothing for 8 seconds, the kids ask again */
let NUDGE=null;
function armNudge(){clearTimeout(NUDGE);if(!SES||SES.fin)return;const tok=SES.tok;NUDGE=setTimeout(()=>{if(!SES||SES.fin||SES.tok!==tok||!$('stage'))return;if(!micOn||ignoring()||heardText||partial||(SES.fb&&!SES.canRetry)){armNudge();return}nudge()},8000)}
function nudge(){const tok=SES.tok=(SES.tok||0)+1;(async()=>{await kid(RIGHT,pick(['I can’t hear you yet.','Your turn!','Try it with us!']));if(SES&&SES.tok===tok)replay()})()}
function card(){
 const c=SES.cards[SES.i];SES.help=0;SES.retry=false;SES.fb=false;SES.att=0;onHeard=route;
 const w=SES.wl[SES.wi];
 const tree=c.kind==='tree',prev=SES.cards[SES.i-1],again=SES.rep>0;
 const dots=cueRow(tree?buildPics(BUILDS[c.b]):talkPics(),SES.i);
 /* the main picture starts as a "?" shape the first time it comes; clues he doesn't have to wait for are open from the start */
 const chat=c.kind==='chat',mys=!tree&&!again&&(c.kind==='pic'||c.warm)&&!(prev&&prev.pic===c.pic),open=!tree&&(again||c.warm||rightPic(c)>=0);
 const cue=tree?'cueSt':'cueTalk'+(mys?' mys':'')+(open?' cueOpen':'')+(chat?' chatSt'+(talker(c)?' whoSt':''):''),clue=tree?'':cueWhy((chat?'<b class="yt">Your turn</b>':'')+cuePics(cardPics(c)));
 if(SES.look0===undefined)SES.look0=Math.floor(Math.random()*60);
 const lk=SES.look0+SES.i*2+(SES.rep||0),look={st:lk%STANDS.length,en:(lk*3)%ENTER.length,tilt:[-6,0,5,-3,3][lk%5],sc:[1,.9,1.08][lk%3]};
 $('vPlay').innerHTML=sceneHTML(propHTML(c,look),{title:w.name,v:c.kind==='tree'?0:(SES.rep||0)%4,bg:c.kind==='tree'?BUILDS[c.b].bg():sceneFor(c,(SES.rep||0)+SES.i),tree:c.kind==='tree',cue,clue,map:c.b==='map'||c.b==='duck'||c.b==='teddy'||!!(BUILDS[c.b]&&BUILDS[c.b].wide),dots:'<span class="rc" id="repC" hidden></span>'+dots,buttons:'<button class="hb" id="hearBtn" aria-label="Hear it again">'+ICON.replay+'</button><button class="hb" id="helpBtn" aria-label="Help">'+ICON.help+'</button><button class="hb" id="skipBtn" aria-label="Next">'+ICON.skip+'</button>'});
 if(!SES.cast||SES.rep>0){let p;do{p=shuffle(NAMES).slice(0,2)}while(SES.cast&&p.join()===SES.cast.join());SES.cast=p}
 castIn(SES.cast[0],SES.cast[1]);
 const sc0=script(c);if(sc0.model&&!c.ask&&!c.warm&&c.kind!=='tree'&&!oneWord()){const rc=$('repC');rc.hidden=false;rc.textContent='Try '+((SES.rep||0)+1)+' of '+ST.reps}
 $('quit').onclick=()=>{DBG('tap close');home()};$('musBtn').onclick=musTap;musUI();
 $('hearBtn').onclick=()=>{DBG('tap hear again');afterLine('hearBtn',replay)};
 $('micBtn').onclick=micTap;
 $('helpBtn').onclick=()=>{DBG('tap help');afterLine('helpBtn',help)};
 $('skipBtn').onclick=()=>{DBG('tap next');tryNext()};nextUI();
 $('saidBtn').onclick=()=>{DBG('tap I said it');route('',true)};
 $('typeBtn').onclick=()=>{$('typeForm').hidden=!$('typeForm').hidden;if(!$('typeForm').hidden)$('typeIn').focus()};
 $('typeForm').onsubmit=e=>{e.preventDefault();const v=$('typeIn').value.trim();if(v){$('typeIn').value='';route(v,true)}};
 show('vPlay');setMicUI();
 play(c);
}
async function play(c){
 const tok=SES.tok=(SES.tok||0)+1;const ok=()=>SES&&SES.tok===tok&&!SES.fb;
 const sc=script(c);SES.sc=sc;
 await new Promise(r=>setTimeout(r,ST.calm?100:650));
 for(const [n,t] of sc.L){if(!ok())return;await kid(n,t,{ask:t===sc.ask[1]&&n===sc.ask[0]});const s=$('stage');s&&ok()&&s.classList.remove('mys')}
 if(ok()){holdCap(sc.ask);setTimeout(()=>{if(ok())cueOpen()},CUE_WAIT)}
}
async function replay(){const c=SES.cards[SES.i];const tok=SES.tok=(SES.tok||0)+1;const sc=SES.sc||script(c);
 const lines=sc.model?modelLines(c.m).concat([sc.ask]):sc.L;
 for(const [n,t] of lines){if(SES.tok!==tok)return;await kid(n,t,{ask:t===sc.ask[1]&&n===sc.ask[0]})}if(SES.tok===tok)holdCap(sc.ask)}
function showChoices(c){const b=$('choices');if(!b)return;b.hidden=false;b.innerHTML=c.cp.map(k=>'<button class="pc" data-k="'+k+'">'+svg(k)+'<span>'+esc(IT[k].n)+'</span></button>').join('');b.querySelectorAll('.pc').forEach(x=>x.onclick=()=>kid(RIGHT,IT[x.dataset.k].n,{ask:1}))}
function route(t,manual){
 if(!SES)return;const c=SES.cards[SES.i];
 /* a short line he was asked to say (like "What do you eat?") is an answer, not a command */
 if(!manual&&!(c&&c.m&&matchScore(t,c.m)>=.7)){
  if(CMD(t,/ (next|skip|done|go on) /)){tryNext();return}
  if(CMD(t,/ (again|repeat|what) /)&&!SES.fb){replay();return}
  if(CMD(t,/ (help|help me|i don'?t know|dunno) /)&&!SES.fb){help();return}
 }
 if(SES.fb){
  if(!manual&&CMD(t,/ (ok|okay|yes|yeah|cool|no|nope|fine) /)){next();return}
  if(SES.canRetry&&(t||manual)){SES.retry=true;SES.fb=false;answer(t,manual);return}
  next();return;
 }
 answer(t,manual);
}
function help(){
 const c=SES.cards[SES.i];const tok=SES.tok=(SES.tok||0)+1;
 const steps=[c.ch?'ch':'','model'].filter(Boolean);
 const s=steps[Math.min(SES.help,steps.length-1)];
 if(SES.help===0&&c.cp)showChoices(c);SES.help++;nextUI();cueOpen();
 (async()=>{
  let ask;
  if(s==='ch'){ask=[RIGHT,c.ch];await kid(RIGHT,c.ch,{ask:1})}
  else{await kid(RIGHT,c.ask?'Let’s say it together.':'Listen to us.');for(const [n,t] of modelLines(c.m,RIGHT)){if(SES.tok!==tok)return;await kid(n,t)}ask=[LEFT,c.ask?'Can you ask it?':canSay(c)];if(SES.tok===tok)await kid(ask[0],ask[1],{ask:1})}
  if(SES.tok===tok)holdCap(ask);
 })();
}
const STOPW=new Set(['a','an','the','is','it','its','it\'s','to','and','of','um','uh']);
function lev(a,b){const m=a.length,n=b.length;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const q=[i];for(let j=1;j<=n;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[n]}
/* sound-alike key that forgives common Indian English differences (v/w, th/t/d, z/j, sh/s, ph/f, vowel changes, doubled letters) */
function pkey(w){w=w.toLowerCase().replace(/[^a-z]/g,'');
 w=w.replace(/^kn/,'n').replace(/^wr/,'r').replace(/ph/g,'f').replace(/[td]h/g,'t').replace(/ck/g,'k').replace(/c(?=[eiy])/g,'s').replace(/c/g,'k').replace(/q/g,'k').replace(/x/g,'ks')
  .replace(/sh|ch/g,'s').replace(/z/g,'j').replace(/w/g,'v').replace(/g(?=[eiy])/g,'j').replace(/d/g,'t').replace(/b/g,'p').replace(/gh/g,'').replace(/([a-z])h/g,'$1')
  .replace(/[aeiouy]+/g,'a').replace(/(.)\1+/g,'$1');
 return w.replace(/a$/,'')||w}
/* the microphone may write a number he says as a digit: "platform 2" is "platform two" */
const DIGITW=['zero','one','two','three','four','five','six','seven','eight','nine','ten'],numW=w=>/^\d+$/.test(w)&&DIGITW[w]||w;
function closeW(x,w){x=numW(x);w=numW(w);if(x===w)return true;if((w.length>=3&&x.startsWith(w))||(x.length>=4&&w.startsWith(x)))return true;if(x.replace(/s$/,'')===w.replace(/s$/,''))return true;
 const a=pkey(x),b=pkey(w);if(a===b)return true;if(a.replace(/s$/,'')===b.replace(/s$/,''))return true;
 if(b.length<3||a.length<2)return false;return lev(a,b)<=(b.length>5?2:1)||(w.length>=4&&lev(x,w)<=(w.length>6?2:1))}
function matchScore(said,target){const tw=W(target).filter(w=>!STOPW.has(w)),sw=W(said);if(!tw.length)return sw.length?1:0;
 const pool=sw.concat(sw.slice(1).map((x,i)=>sw[i]+x));let hit=0;tw.forEach(w=>{if(pool.some(x=>closeW(x,w)))hit++});return hit/tw.length}
/* 1-word level: the word from the target line he said (first match), or '' */
function hitWord(said,target){const sw=W(said),pool=sw.concat(sw.slice(1).map((x,i)=>sw[i]+x));return W(target).filter(w=>!STOPW.has(w)).find(w=>pool.some(x=>closeW(x,w)))||''}
function keyHit(said,keys){const sw=W(said),pool=sw.concat(sw.slice(1).map((x,i)=>sw[i]+x));return keys.some(k=>W(k).every(kw=>pool.some(x=>closeW(x,kw))))}
function scoreAnswer(c,t,manual){
 const words=W(t),n=words.length;
 let stars=1,hit=false,used=0;
 if(c.keys&&c.keys.length){c.keys.forEach(k=>{if(has(t,[k]))used++});hit=used>0}
 if(c.need&&c.kind==='pic'){hit=used>=Math.min(c.need,2)}
 if(c.need&&c.kind==='multi'){hit=used>=2}
 if(hit)stars++;
 if(n>=c.goalWords&&n>0)stars++;
 if(manual&&!t)stars=1;
 return{stars,n,hit,words}
}
function answer(t,manual){
 if(!SES)return;
 const c=SES.cards[SES.i];
 if(!t&&!manual){heardMsg('<b>You</b> …');return}
 const sc=scoreAnswer(c,t,manual);
 const bonus=SES.retry;SES.att=(SES.att||0)+1;
 const modelCard=!!(SES.sc&&SES.sc.model)&&!c.ask&&!c.warm;
 const said=(t+' '+(SES.alts||'')).trim();SES.alts='';const ms=t&&c.m?matchScore(said,c.m):0;const thr={gentle:.5,normal:.7,strict:.9}[ST.strict||'gentle']||.5;const kOk=!(c.keys&&c.keys.length&&(c.kind==='pic'||c.kind==='tree'))||keyHit(said,c.keys);const one=oneWord(),ok=modelCard?(manual&&!t)||((one?ms>0:ms>=thr)&&kOk):true;
 if(bonus)sc.stars=1;if(modelCard&&t&&ok)sc.stars=Math.max(sc.stars,bonus?2:3);
 if(modelCard&&t&&!ok&&SES.att<=ST.retries)sc.stars=0;
 SES.stars+=sc.stars;SES.tries++;ST.stars+=sc.stars;
 bumpDay();const d=today();const dd=ST.days[d]||(ST.days[d]={tries:0,words:0,heard:0,stars:0});dd.tries++;dd.stars+=sc.stars;if(t){dd.words+=sc.n;dd.heard++}
 ST.log.unshift({d,w:SES.w,q:c.m&&modelCard?c.m:c.q,a:t||'(said it)',n:t?sc.n:0,ok:modelCard?(ok?1:0):undefined});ST.log=ST.log.slice(0,200);
 save();header();
 const A=LEFT,B=RIGHT,tk=talker(c),P=tk?tk[0]:A;myTurn(false);
 let first=[A,modelCard&&ok&&t?pick(['Yay! You said it!','Yes! You said it!','Woohoo! Perfect!','Yay! That’s it!']):pick(PRAISE)];
 if(c.ask)first=[P,'Great question! '+c.reply];
 else if(c.warm)first=[A,'Hello! I’m happy to chat with you.'];
 else if(c.kind==='chat'||c.r)first=[P,(c.r?c.r(t):'Nice!')];
 const longer=c.m&&(!t||sc.n<W(c.m).length-1);
 const left=SES.att<=ST.retries;
 const model=(left&&!c.ask&&!c.warm&&(modelCard?!ok:(!bonus&&longer)))?c.m:'';
 if(!model&&modelCard&&!ok&&!left)first=[A,pick(['Good trying!','Nice effort!','Great practice!'])];
 const nope=!!(model&&modelCard&&!ok&&t);
 /* 1-word level: after a short answer, a kid adds one word back, like "Star! Red star!" */
 const hw=one&&t&&c.m?hitWord(said,c.m):'';
 const expand=(one&&t&&!c.ask&&!c.warm&&!model&&(!modelCard||ok)&&sc.n<W(c.m||'').length)?[B,(hw?CapA(hw)+'! ':'')+c.m.replace(/\.$/,'!')]:null;
 if(nope)first=[A,'Uh-uh! '+pick(['Almost!','Not quite.','So close!'])+' Let’s try again.'];
 SES.fb=true;SES.canRetry=!!model;nextUI();
 const addDeco=c.kind==='tree'&&!model&&(SES.deco||0)<=c.step;
 const tok=SES.tok=(SES.tok||0)+1;
 if(t)heardMsg('<b>You</b> “'+esc(t)+'”'+(modelCard?(ok?' <span class="ok">✓</span>':''):''));
 if(!nope&&!addDeco)stars(sc.stars);
 $('choices').hidden=true;$('helpBtn').hidden=true;$('hearBtn').hidden=true;$('altRow').hidden=true;if($('typeForm'))$('typeForm').hidden=true;
 (async()=>{
  if(nope){kidEl(A).classList.add('nope');heardMsg('<b>You</b> “'+esc(t)+'” <span class="no">?</span>')}
  if(addDeco){talking=true;dropInput();setMicUI();await decorate(c.step);if(BUILDS[c.b].wide&&BUILDS[c.b].steps[c.step].s)kitchenSnd(BUILDS[c.b].steps[c.step].s);if(c.b==='duck')await duckEat(DUCKSTEPS[c.step].id);cueNext(c,true);stars(sc.stars);talking=false;quietUntil=Date.now()+500;setMicUI()}
  if(!model&&c.kind!=='tree')cueNext(c,ok,modelCard&&ok&&!one&&(SES.rep||0)+1<ST.reps);
  if(!nope&&(ok||!model)&&ST.sfx!==false){cheer();talking=true;dropInput();setMicUI();await new Promise(r=>setTimeout(r,1200));talking=false;quietUntil=Date.now()+500}
  await kid(first[0],first[1]);
  if(expand&&SES.tok===tok)await kid(expand[0],expand[1]);
  kidEl(A)&&kidEl(A).classList.remove('nope');
  if(model&&SES.tok===tok){
   for(const [n,tx] of modelLines(model,B)){if(SES.tok!==tok)return;await kid(n,tx)}
   const p=[A,canSay(c).replace('Can you say it too?','Can you say it like us?')];
   if(SES.tok===tok){await kid(p[0],p[1],{ask:1});holdCap(p);['helpBtn','hearBtn','altRow'].forEach(x=>{if($(x))$(x).hidden=false})}
   return;
  }
  if(SES.tok!==tok)return;
  await new Promise(r=>setTimeout(r,900));
  if(c.kind==='tree'&&c.step===BUILDS[c.b].steps.length-1&&SES.tok===tok){const st=$('stage'),dn=BUILDS[c.b].done;st&&st.classList.add('treedone');await kid(B,pick(dn[0]));await kid(A,dn[1])}
  if(SES.tok===tok){if(modelCard&&ok&&!one&&c.kind!=='tree'&&(SES.rep||0)+1<ST.reps){SES.rep=(SES.rep||0)+1;card()}else next()}
 })();
}

function nom(i){if(ST.sfx===false)return;const c=fxCtx();if(!c)return;const t=c.currentTime+.01,o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(520+i*60,t);o.frequency.exponentialRampToValueAtTime(260,t+.12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.2)}
function duckEat(id){const g=document.querySelector('.xtree .dg[data-d="'+id+'"]'),dk=document.querySelector('.xtree .dkDuck'),hd=document.querySelector('.xtree .dkHead');
 if(!g||!dk||id==='babies')return Promise.resolve();
 const bits=[...g.children];const W=ms=>new Promise(r=>setTimeout(r,ms));
 if(ST.calm){bits.forEach(b=>b.classList.add('gone'));return W(400)}
 let bb;try{bb=g.getBBox()}catch(e){bb={x:200,y:220,width:0,height:0}}
 const fx=bb.x+bb.width/2,fy=bb.y+bb.height/2,flip=fx<205,dx=Math.max(-170,Math.min(170,flip?fx-124:fx-296)),dy=Math.max(-10,Math.min(55,fy-192));
 const F=flip?' scale(-1,1)':' scale(1,1)';const T=(x,y,f,ms)=>{dk.style.transition='transform '+ms+'ms cubic-bezier(.4,0,.3,1)';dk.style.transform='translate('+x+'px,'+y+'px)'+f};
 return (async()=>{dk.classList.add('swim');if(flip){T(0,0,F,260);await W(280)}T(dx,dy,F,900);await W(950);
  const n=Math.max(3,Math.min(5,bits.length));for(let k=0;k<n;k++){hd.classList.remove('peck');void hd.getBBox;hd.getBoundingClientRect();hd.classList.add('peck');await W(180);const per=Math.ceil(bits.length/n);bits.slice(k*per,(k+1)*per).forEach(b=>b.classList.add('gone'));nom(k);await W(240)}
  hd.classList.remove('peck');dk.classList.add('yum');await W(500);dk.classList.remove('yum');T(0,0,F,800);await W(820);if(flip){T(0,0,' scale(1,1)',260);await W(280)}dk.style.transition='';dk.style.transform='';dk.classList.remove('swim')})()}
function decorate(i){SES.deco=i+1;const g=document.querySelector('.xtree .dg[data-d="'+BUILDS[SES.cards[SES.i].b].steps[i].id+'"]');const wait=Math.max(350,cueFly($('nextDeco'),g));
 if(!g)return Promise.resolve();const kids=[...g.children],slow=!ST.calm,gap=slow?Math.max(230,Math.min(650,3600/kids.length)):60;
 g.classList.remove('hint');g.classList.add('seq','on');
 return new Promise(res=>{let k=0;const step=()=>{if(k>=kids.length){const gh=document.querySelector('.xtree .ghost');gh&&gh.remove();setTimeout(()=>{doneSound();g.classList.remove('seq');kids.forEach(x=>x.classList.remove('pin'));setTimeout(res,slow?700:100)},250);return}
   if(k===kids.length-1){const gh=document.querySelector('.xtree .ghost');gh&&gh.remove()}
   kids[k].classList.add('pin');if(kids[k].tagName!=='path'||kids.length<=2)ding(k);k++;setTimeout(step,gap)};setTimeout(step,wait)})}
/* Next stays locked until he finishes the sentence (any answer that is accepted, or "I said it").
   Safety valve: it unlocks after 2 taps on Help or 2 tries, so he is never stuck. */
const nextOpen=()=>!SES||!!(SES.fb&&!SES.canRetry)||(SES.help||0)>=2||(SES.att||0)>=2;
function nextUI(){const b=$('skipBtn');if(!b)return;const lk=!nextOpen();b.classList.toggle('locked',lk);b.setAttribute('aria-label',lk?'Next (say the sentence first)':'Next')}
function tryNext(){if(nextOpen())return next();const b=$('skipBtn');if(b){b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope')}
 const c=SES.cards[SES.i]||{};heardMsg('<span class="t">'+(SES.sc&&SES.sc.model&&!c.ask?'Say the sentence first 🙂':'Have a go first 🙂')+'</span><div class="note">Or tap 💡 Help. After 2 helps or 2 tries, Next opens.</div>')}
/* Help and Hear again on iPhone: if a kid is mid-sentence, stop the lines that would come next, let this one finish,
   then run the button (it pulses while it waits). Nothing new is said over or cuts into a line Safari is still saying. */
function afterLine(id,fn){if(!IOS||!ttsBusy())return fn();if(SES)SES.tok=(SES.tok||0)+1;const b=$(id),card0=SES&&SES.i;if(b)b.classList.add('wait');DBG('wait for line: '+id);
 whenQuiet(()=>{if(b)b.classList.remove('wait');if(SES&&!SES.fin&&SES.i===card0&&!$('vPlay').hidden){DBG('run '+id);fn()}})}
function next(){hush();dropInput();clearTimeout(NUDGE);SES.rep=0;if(SES.i<SES.cards.length-1){SES.i++;card()}else finish()}
function finish(){
 SES.fin=true;clearTimeout(NUDGE);const w=SES.w;ST.sessions[w]=(ST.sessions[w]||0)+1;
 const left=STICKERS.filter(k=>!ST.stickers.includes(k));const got=left.length?pick(left):pick(STICKERS);
 if(left.length)ST.stickers.push(got);
 ST.stars+=3;bumpDay();const dd=ST.days[today()]||(ST.days[today()]={tries:0,words:0,heard:0,stars:0});dd.stars+=3;dd.sessions=(dd.sessions||0)+1;
 save(true);header();
 const nextI=nextPlayable(SES.wi);const justUnlocked=nextI<SES.wl.length&&!ST.unlockAll&&ST.sessions[w]===UNLOCK_AT;
 const earned=SES.stars+3,wi=SES.wi;let tries=0;
 $('vPlay').innerHTML=sceneHTML('<div class="one gift'+(ST.calm?'':' wiggle')+'">'+svg('gift')+'</div>',{title:'Surprise gift',noType:true,bg:SES.th==='shelter'?SCN.shelter:SES.th==='places'?SCN.world:SES.th==='firstaid'?SCN.firstaid:SES.th==='chef'?chefScene('party'):SES.th==='ocean'?oceanScene('reef'):SES.th==='train'?trainScene('platform'):SES.th==='hero'?heroScene('city'):SES.th==='school'?schoolScene('class'):SES.th==='town'?townScene('mall'):SES.th==='feelings'?feelScene('garden'):BG,buttons:'<button class="hb" id="hearBtn" aria-label="Hear it again">'+ICON.replay+'</button>'});
 const [A,B]=SES.cast||['Rio','Maya'];castIn(A,B);
 const tok=SES.tok=(SES.tok||0)+1;
 const ask=async()=>{await kid(B,'Can you say: open the surprise gift?',{ask:1});if(SES.tok===tok)holdCap([B,'Can you say: open the surprise gift?'])};
 (async()=>{await new Promise(r=>setTimeout(r,ST.calm?100:650));await kid(A,'Mission complete! You won a surprise gift!');if(SES.tok===tok)await ask()})();
 const open=async(t)=>{
  onHeard=null;SES.tok++;
  const d=today();const dd=ST.days[d];dd.tries++;if(t){dd.words+=W(t).length;dd.heard++}ST.stars+=1;dd.stars+=1;
  ST.log.unshift({d,w:SES.w,q:'Open the surprise gift',a:t||'(said it)',n:t?W(t).length:0});ST.log=ST.log.slice(0,200);save();header();
  if(t)heardMsg('<b>You</b> “'+esc(t)+'”');
  $('prop').innerHTML='<div class="two'+(ST.calm?'':' burst')+'"><div>'+svg('giftopen')+'</div><div>'+svg(got)+'</div></div>';
  $('altRow').hidden=true;stars(Math.min(5,earned));
  if(ST.sfx!==false){cheer(true);talking=true;dropInput();setMicUI();await new Promise(r=>setTimeout(r,1300));talking=false;quietUntil=Date.now()+500}
  await kid(A,'Wow! It’s '+IT[got].a+'!');
  await kid(B,'You earned '+(earned+1)+' stars!'+(justUnlocked?' And you unlocked '+SES.wl[nextI].name+'!':''));
  await kid(A,'Can you say: play again?',{ask:1});
  const cap=$('cap');if(!cap)return;
  cap.innerHTML='<b>'+esc(A)+'</b> Can you say “play again”?'+'<span class="cb"><button class="go" id="again">Play again</button><button class="go alt" id="hm">Home</button></span>';
  $('again').onclick=()=>startWorld(wi);$('hm').onclick=home;
  onHeard=t=>{if(CMD(t,/ (again|play|yes|more|another) /))startWorld(wi);else if(CMD(t,/ (home|stop|bye|finish|no) /))home()};
 };
 onHeard=(t)=>{
  tries++;
  if(!t)return;
  heardMsg('<b>You</b> “'+esc(t)+'”');
  if(has(t,['open'])&&has(t,['gift','present','surprise'])||tries>=2){open(t);return}
  (async()=>{await kid(B,has(t,['open'])?'So close!':'Nice try!');await kid(A,'Open the surprise gift!');await kid(B,'Open the surprise gift!');await kid(A,'Can you say: open the surprise gift?',{ask:1});holdCap([A,'Can you say: open the surprise gift?'])})();
 };
 $('quit').onclick=()=>{DBG('tap close');home()};$('musBtn').onclick=musTap;musUI();
 $('hearBtn').onclick=async()=>{await kid(A,'Open the surprise gift!');await kid(B,'Open the surprise gift!',{ask:1});holdCap([B,'Can you say: open the surprise gift?'])};
 $('micBtn').onclick=micTap;
 $('saidBtn').onclick=()=>open('');
 setMicUI();
}



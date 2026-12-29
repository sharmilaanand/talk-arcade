/* Speech Mantra: views, Veer, home screen, cast of kids and backgrounds
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* ---------- views ---------- */
function show(v){if(v!=='vPlay'&&document.body.classList.contains('playing'))cloudFlush();['vAuth','vHome','vPlay','vParent'].forEach(x=>$(x).hidden=x!==v);document.body.classList.toggle('playing',v==='vPlay');window.scrollTo(0,0)}
/* the home view has two pages: the themes (openTh is null) and the worlds of the theme he picked */
let openTh=null;
let themesX=0,shelfX=0;/* how far the theme rows and the gift shelf are scrolled, so redrawing or coming back keeps the same spot */
function themesPage(){openTh=null;home()}
function veerDefs(p){return '<defs>'+
 '<radialGradient id="'+p+'Skin" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffe0bd"/><stop offset=".6" stop-color="#f2b98a"/><stop offset="1" stop-color="#d48f5e"/></radialGradient>'+
 '<linearGradient id="'+p+'Hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a3326"/><stop offset=".5" stop-color="#22160f"/><stop offset="1" stop-color="#0d0805"/></linearGradient>'+
 '<linearGradient id="'+p+'Jak" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4b23a8"/><stop offset=".45" stop-color="#7c4cf0"/><stop offset="1" stop-color="#3a1a86"/></linearGradient>'+
 '<linearGradient id="'+p+'Cape" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d1670"/><stop offset="1" stop-color="#5b2bb5"/></linearGradient>'+
 '<linearGradient id="'+p+'Pant" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1d2140"/><stop offset=".5" stop-color="#363d6e"/><stop offset="1" stop-color="#171a33"/></linearGradient>'+
 '<linearGradient id="'+p+'Shoe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd6ea"/></linearGradient>'+
 '<linearGradient id="'+p+'Gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b0"/><stop offset=".5" stop-color="#f5c542"/><stop offset="1" stop-color="#b9831a"/></linearGradient>'+
 '<linearGradient id="'+p+'Staff" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a2a6a"/><stop offset=".5" stop-color="#8a76d6"/><stop offset="1" stop-color="#2a1d52"/></linearGradient>'+
 '<radialGradient id="'+p+'Orb" cx="40%" cy="35%" r="65%"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#8ff7ff"/><stop offset="1" stop-color="#1792c9"/></radialGradient>'+
 '<radialGradient id="'+p+'Halo"><stop offset="0" stop-color="#9ff8ff" stop-opacity=".8"/><stop offset="1" stop-color="#9ff8ff" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="'+p+'Iris" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#a86a3a"/><stop offset="1" stop-color="#3b200e"/></radialGradient>'+
 '</defs>'}
function veerHead(p){return ''+
 '<path d="M74 100q26-12 52 0q-4 10-26 12q-22-2-26-12z" fill="#3a1a86"/>'+
 '<rect x="93" y="84" width="14" height="18" rx="5" fill="url(#'+p+'Skin)"/>'+
 '<path d="M80 102q20 16 40 0" stroke="#22d3ee" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="73" y="94" width="10" height="14" rx="4" fill="#1aa5c4"/><rect x="117" y="94" width="10" height="14" rx="4" fill="#1aa5c4"/>'+
 '<g class="w-head">'+
 '<ellipse cx="75" cy="68" rx="5" ry="7" fill="url(#'+p+'Skin)"/><ellipse cx="125" cy="68" rx="5" ry="7" fill="url(#'+p+'Skin)"/>'+
 '<path d="M76 64q0-28 24-30q24 2 24 30q0 24-24 26q-24-2-24-26z" fill="url(#'+p+'Skin)"/>'+
 '<path d="M74 64q-4-30 22-36q30-6 34 18q2 10-4 20q-2-12-10-16q-14 4-30-2q-6 6-8 16q-4 0-4 0z" fill="url(#'+p+'Hair)"/>'+
 '<path d="M90 30q18-16 40-4q-10 0-16 6q8 2 10 10q-16-10-34-12z" fill="url(#'+p+'Hair)"/>'+
 '<path d="M98 34q14-8 26 2" stroke="#8b5cf6" stroke-width="3.5" fill="none" stroke-linecap="round"/>'+
 '<path d="M96 30q10-6 22-2" stroke="#7a5a44" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>'+
 '<path d="M83 61q6-4 12-1M105 60q6-3 12 1" stroke="#22160f" stroke-width="2.8" fill="none" stroke-linecap="round"/>'+
 '<g class="w-eye"><ellipse cx="89" cy="69" rx="5" ry="5.6" fill="#fff"/><circle cx="89.6" cy="69.6" r="3.7" fill="url(#'+p+'Iris)"/><circle cx="89.8" cy="69.8" r="1.7" fill="#120a05"/><circle cx="91" cy="68" r="1.2" fill="#fff"/></g>'+
 '<g class="w-eye"><ellipse cx="111" cy="69" rx="5" ry="5.6" fill="#fff"/><circle cx="111.6" cy="69.6" r="3.7" fill="url(#'+p+'Iris)"/><circle cx="111.8" cy="69.8" r="1.7" fill="#120a05"/><circle cx="113" cy="68" r="1.2" fill="#fff"/></g>'+
 '<path d="M99 74q-2 4 1 5" stroke="#c98a5c" stroke-width="1.8" fill="none" stroke-linecap="round"/>'+
 '<path d="M92 82q9 6 17-2" stroke="#8a3f22" stroke-width="2.6" fill="none" stroke-linecap="round"/>'+
 '<ellipse cx="84" cy="78" rx="4" ry="2.4" fill="#f59a8a" opacity=".35"/><ellipse cx="116" cy="78" rx="4" ry="2.4" fill="#f59a8a" opacity=".35"/>'+
 '<ellipse cx="92" cy="50" rx="8" ry="4" fill="#fff" opacity=".18" transform="rotate(-20 92 50)"/>'+
 '</g>'}
function veerTorso(p){return ''+
 '<path d="M66 110q2-12 18-14h32q16 2 18 14l4 60q-38 10-76 0z" fill="url(#'+p+'Jak)"/>'+
 '<path d="M88 98h24l-3 72h-18z" fill="#1d2140"/>'+
 '<path d="M100 122l3.5 7 7.7 1.1-5.6 5.4 1.3 7.7-6.9-3.6-6.9 3.6 1.3-7.7-5.6-5.4 7.7-1.1z" fill="url(#'+p+'Gold)"/>'+
 '<path d="M88 98l-4 72M112 98l4 72" stroke="url(#'+p+'Gold)" stroke-width="3"/>'+
 '<path d="M62 162q38 12 76 0v8q-38 10-76 0z" fill="#2d1670"/>'}
function veerFull(p){return '<svg class="war" viewBox="0 0 200 250" aria-hidden="true">'+veerDefs(p)+
 '<ellipse class="w-shadow" cx="100" cy="238" rx="48" ry="7" fill="#2a1d52" opacity=".2"/>'+
 '<g class="w-body">'+
 '<path class="w-cape" d="M70 106q-20 50-26 106q20 10 40 2q16 8 32 0q20 8 40-2q-6-56-26-106z" fill="url(#'+p+'Cape)"/>'+
 '<path d="M80 166h18l-2 56h-16z" fill="url(#'+p+'Pant)"/><path d="M102 166h18l-1 56h-16z" fill="url(#'+p+'Pant)"/>'+
 '<path d="M83 170v50M117 170v50" stroke="#22d3ee" stroke-width="2" opacity=".8"/>'+
 '<path d="M74 222q0-8 10-8h12q4 0 4 6v4q0 6-6 6H78q-6 0-4-8z" fill="url(#'+p+'Shoe)"/><path d="M100 222q0-8 10-8h10q6 0 8 6l1 4q0 6-6 6h-19q-4 0-4-8z" fill="url(#'+p+'Shoe)"/>'+
 '<path d="M74 228h26M100 228h29" stroke="#8b5cf6" stroke-width="3"/><path d="M82 220l8-3M108 220l8-3" stroke="#22d3ee" stroke-width="2.5" stroke-linecap="round"/>'+
 '<g class="w-staff"><rect x="149" y="40" width="7" height="190" rx="3.5" fill="url(#'+p+'Staff)"/><path d="M152.5 46q-14-6-12-22M152.5 46q14-6 12-22" stroke="url(#'+p+'Gold)" stroke-width="4" fill="none" stroke-linecap="round"/>'+
 '<circle class="w-halo" cx="152.5" cy="24" r="28" fill="url(#'+p+'Halo)"/><path class="w-orb" d="M152.5 6l11 18-11 18-11-18z" fill="url(#'+p+'Orb)" stroke="#e0fdff" stroke-width="1.5"/></g>'+
 veerTorso(p)+
 '<path d="M70 112q-18 20-8 46" stroke="url(#'+p+'Jak)" stroke-width="15" stroke-linecap="round" fill="none"/><circle cx="64" cy="160" r="8" fill="url(#'+p+'Skin)"/>'+
 '<path d="M130 112q18 10 20 18" stroke="url(#'+p+'Jak)" stroke-width="15" stroke-linecap="round" fill="none"/><circle cx="152" cy="132" r="8.5" fill="url(#'+p+'Skin)"/><rect x="143" y="122" width="18" height="6" rx="3" fill="#22d3ee"/>'+
 veerHead(p)+'</g>'+
 '<g class="w-spark"><path d="M34 60l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffe08a"/><path d="M178 120l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#9ff8ff"/><path d="M26 150l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#c9a7ff"/><path d="M182 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffe08a"/></g></svg>'}
function veerBust(p){return veerDefs(p)+'<clipPath id="'+p+'Clip"><circle cx="100" cy="100" r="90"/></clipPath>'+
 '<circle cx="100" cy="100" r="92" fill="#efe9ff"/><circle cx="100" cy="100" r="90" fill="#cfe9ff"/>'+
 '<g clip-path="url(#'+p+'Clip)"><g transform="translate(100 104) scale(1.85) translate(-100 -72)">'+veerTorso(p)+veerHead(p)+'</g></g>'+
 '<circle cx="100" cy="100" r="90" fill="none" stroke="url(#'+p+'Gold)" stroke-width="10"/>'+
 '<path d="M160 22l11 18-11 18-11-18z" fill="url(#'+p+'Orb)" stroke="#fff" stroke-width="2"/>'}
const WARSVG=veerFull('vg');
let TIPT=null,TIPI=0,FIRSTSET=false;
function tipList(wl,tgt,r,n){const nm=ST.name?esc(ST.name):'friend',th=ST.theme==='shelter';const L=[
 'Hi '+nm+'! I’m <b>Veer</b>, the word warrior. Your voice is my magic!',
 'Tap <b>'+esc((THEMES[ST.theme]||THEMES.xmas).name)+'</b> below to see the worlds.',
 tgt>=0?'Next quest: <b>'+esc(wl[tgt].name)+'</b>. It’s marked “Next up”.':'',
 'Every try earns a star, even a wobbly one.',
 'Finish a mission, then say <b>“open the surprise gift”</b>.',
 'Want to build something? Try <b>Let’s Build a Christmas Tree</b> or <b>Snowman</b>.',
 'Listen to the kids first, then say it your way.',
 'Tap me any time for another tip!'];return L.filter(Boolean)}
function tipStart(wl,tgt,r,n){clearInterval(TIPT);const tip=$('tip'),wb=$('warBtn');if(!tip)return;const L=tipList(wl,tgt,r,n);
 const rk='<span class="rk">Rank: <b>'+r[1]+'</b> · '+(n?(n[0]-ST.stars)+' stars to '+n[1]:'Top rank!')+'</span>';
 const put=i=>{TIPI=(i+L.length)%L.length;tip.classList.add('fade');setTimeout(()=>{tip.innerHTML='<b class="wn">Veer says</b>'+L[TIPI]+rk;tip.classList.remove('fade')},250)};
 tip.innerHTML='<b class="wn">Veer says</b>'+L[0]+rk;TIPI=0;
 TIPT=setInterval(()=>{if(!tip.isConnected){clearInterval(TIPT);return}put(TIPI+1)},7000);
 wb.onclick=()=>{const w=wb.querySelector('.war');w.classList.remove('cast');void w.getBoundingClientRect();w.classList.add('cast');put(TIPI+1);clearInterval(TIPT);TIPT=setInterval(()=>{if(!tip.isConnected){clearInterval(TIPT);return}put(TIPI+1)},7000)}}
function home(){
 if(SES)SES.tok=-1;hush();stopMic();stopMusic();onHeard=null;clearTimeout(NUDGE);
 {const b=$('vHome').querySelector('.themes');if(b&&!$('vHome').hidden){themesX=b.scrollLeft;shelfX=$('vHome').querySelector('.garage').scrollLeft}}
 const {r,n}=rank();const pct=n?Math.round((ST.stars-r[0])/(n[0]-r[0])*100):100;
 const wl=WL();
 let rec=-1;for(let i=0;i<wl.length;i++){if(unlocked(i))rec=i}
 const recI=wl.findIndex((w,i)=>unlocked(i)&&(ST.sessions[w.id]||0)<UNLOCK_AT);
 const tgt=recI<0?rec:recI;
 if(openTh){const t=THEMES[openTh];
  $('vHome').innerHTML='<div class="wpage"><button class="back" id="thBack">← Themes</button><div class="wtitle" style="--tc:'+t.tc+';--tb:'+t.tb+'">'+svg3(t.icon)+'<h2 id="wHead" tabindex="-1">'+t.name+'</h2></div></div>'+
   '<div class="worlds">'+wl.map((w,i)=>{const ok=unlocked(i),pro=proLocked(w);return '<button class="world'+(ok?'':' locked')+(pro?' pro':'')+'" data-w="'+i+'" style="--wc:var('+w.col+')" '+(ok||pro?'':'aria-disabled="true"')+'>'+(pro?'<span class="tag protag">👑 Pro</span>':'')+(i===tgt&&ok?'<span class="tag">Next up</span>':'')+'<div><h3>'+(i+1)+'. '+w.name+'</h3><p>'+w.goal+'</p><span class="lv">'+worldNote(i)+'</span></div>'+svg3(w.icon)+'</button>'}).join('')+'</div>';
  $('thBack').onclick=()=>{const k=openTh;themesPage();const b=$('vHome').querySelector('.thm[data-th="'+k+'"]');b&&b.focus({preventScroll:true})};
  $('vHome').querySelectorAll('.world').forEach(b=>b.onclick=()=>{const i=+b.dataset.w;if(proLocked(wl[i]))proWorldTap(wl[i]);else if(unlocked(i))startWorld(i)});
 }else{const rows=themeRows();
  $('vHome').innerHTML='<div class="rankline"><span>Hi'+(ST.name?' '+esc(ST.name):'')+'!</span><span class="rk">Rank: <b>'+r[1]+'</b> · '+(n?(n[0]-ST.stars)+' stars to '+n[1]:'Top rank!')+'</span></div>'+
   '<div class="thhead"><h2>Pick a theme</h2><span class="swipe">Swipe for more →</span></div><div class="themes" style="--cols:'+Math.max(...rows.map(r=>r.length))+'">'+rows.map((r,y)=>r.map((k,x)=>'<button style="grid-area:'+(y+1)+'/'+(x+1)+';--tc:'+THEMES[k].tc+';--tb:'+THEMES[k].tb+'" class="thm" data-th="'+k+'">'+svg3(THEMES[k].icon)+'<span>'+THEMES[k].name+'</span></button>').join('')).join('')+'</div>'+
   '<div class="sec shelf"><div class="thhead" style="margin:0"><h2>Gift shelf</h2><span class="swipe">Swipe for more →</span></div><p class="note" style="margin:0 0 8px">Every surprise gift holds a sticker. '+ST.stickers.length+' of '+STICKERS.length+' collected.</p><div class="garage" tabindex="0" role="group" aria-label="Gift shelf stickers">'+STICKERS.map(k=>{const got=ST.stickers.includes(k);return '<div class="stk'+(got?'':' no')+'">'+svg(k)+(got?esc(IT[k].n):'?')+'</div>'}).join('')+'</div></div>';
  $('vHome').querySelectorAll('.thm').forEach(b=>b.onclick=()=>{openTh=ST.theme=b.dataset.th;save();home();$('wHead').focus({preventScroll:true})});
 }
 header();show('vHome');
 const box=$('vHome').querySelector('.themes');
 if(box)[[box,themesX],[$('vHome').querySelector('.garage'),shelfX]].forEach(([el,x])=>{el.scrollLeft=x;el.parentNode.querySelector('.swipe').classList.toggle('on',el.scrollWidth>el.clientWidth+1)})
 if(typeof remindSeen==='function')remindSeen();
}

let SES=null;
let TOKBASE=0;
function startWorld(i){startMusic();if(ST.handsFree!==false&&!micOn)startMic();const wl=WL(),w=wl[i];/* tok keeps counting across worlds, so lines still running from the last world can't pass for this one's */
 SES={tok:(TOKBASE+=100000),wi:i,w:w.id,th:w.th||(THEMES[ST.theme]?ST.theme:'xmas'),wl,cards:buildSession(w),i:0,rep:0,stars:0,tries:0,help:0,retry:false};card()}
const ICON={
 ear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
 mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
 help:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
 skip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l8 7-8 7M14 5l6 7-6 7"/></svg>',
 music:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7M5 10v10h14V10"/></svg>',
 replay:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/></svg>'
};
/* ---------- the cast ---------- */
function kidSVG(o){
 const hair=o.girl?'<path d="M50 80q-4-52 50-54 54 2 50 54-8-26-26-30-20 14-48 10-18 4-26 20z" fill="'+o.hair+'"/><circle cx="46" cy="96" r="16" fill="'+o.hair+'"/><circle cx="154" cy="96" r="16" fill="'+o.hair+'"/><circle cx="48" cy="84" r="6" fill="#d62839"/><circle cx="152" cy="84" r="6" fill="#d62839"/>'
  :'<path d="M52 78q-2-46 48-48 52 0 50 46-10-22-30-24-10 12-34 10-22-2-34 16z" fill="'+o.hair+'"/>';
 const glasses=o.glasses?'<g fill="none" stroke="#1b1f33" stroke-width="4"><circle cx="82" cy="90" r="13"/><circle cx="118" cy="90" r="13"/><path d="M95 90h10"/></g>':'';
 const body='<svg viewBox="0 0 200 300" aria-hidden="true"><g class="body"><path d="M30 300q0-110 70-110t70 110z" fill="'+o.shirt+'"/><path d="M44 236h112" stroke="#fff" stroke-width="8" stroke-dasharray="3 14" stroke-linecap="round"/><path d="M40 262l12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14" stroke="'+o.trim+'" stroke-width="6" fill="none"/><rect x="86" y="128" width="28" height="34" fill="'+o.skin2+'"/><path d="M76 168q24 16 48 0" stroke="'+o.trim+'" stroke-width="10" fill="none" stroke-linecap="round"/></g>';
 const face='<g class="head"><ellipse cx="54" cy="92" rx="8" ry="12" fill="'+o.skin2+'"/><ellipse cx="146" cy="92" rx="8" ry="12" fill="'+o.skin2+'"/><ellipse cx="100" cy="88" rx="46" ry="50" fill="'+o.skin+'"/>'+hair+
 '<g class="eyes"><ellipse cx="82" cy="90" rx="6" ry="7" fill="#1b1f33"/><ellipse cx="118" cy="90" rx="6" ry="7" fill="#1b1f33"/><circle cx="84" cy="88" r="2" fill="#fff"/><circle cx="120" cy="88" r="2" fill="#fff"/></g>'+glasses+
 '<path d="M72 74q10-6 20 0M108 74q10-6 20 0" stroke="'+o.hair+'" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="70" cy="106" r="7" fill="#ff8a8a" opacity=".45"/><circle cx="130" cy="106" r="7" fill="#ff8a8a" opacity=".45"/>'+
 '<g class="m-shut"><path d="M86 114q14 10 28 0" stroke="#7a2e2e" stroke-width="5" fill="none" stroke-linecap="round"/></g><g class="m-open"><ellipse cx="100" cy="117" rx="12" ry="9" fill="#7a2e2e"/><ellipse cx="100" cy="122" rx="7" ry="3.5" fill="#ff8a8a"/></g></g></svg>';
 const photo='<g transform="translate(0 40)"><g class="head"><defs><clipPath id="pc'+o.id+'"><circle cx="100" cy="86" r="56"/></clipPath></defs><circle cx="100" cy="86" r="60" fill="#fff"/><image href="'+o.photo+'" x="44" y="30" width="112" height="112" preserveAspectRatio="xMidYMid slice" clip-path="url(#pc'+o.id+')"/><circle cx="100" cy="86" r="58" fill="none" stroke="'+o.shirt+'" stroke-width="5"/><g class="waves" stroke="'+o.trim+'" stroke-width="6" fill="none" stroke-linecap="round"><path d="M168 70q12 16 0 32"/><path d="M180 58q22 28 0 56"/></g></g></g></svg>';
 const santa='<svg viewBox="0 0 200 300" aria-hidden="true"><g class="body"><path d="M26 300q0-114 74-114t74 114z" fill="'+(o.suit||'#d62839')+'"/><path d="M100 192v108" stroke="#fff" stroke-width="18"/><rect x="30" y="246" width="140" height="20" fill="#1b1f33"/><rect x="86" y="241" width="28" height="30" rx="4" fill="none" stroke="#f5c542" stroke-width="6"/><path d="M58 196q42 26 84 0" stroke="#fff" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="100" cy="222" r="4" fill="#1b1f33"/><circle cx="100" cy="286" r="4" fill="#1b1f33"/></g>';
 const hat='<path d="M50 48Q84 -6 140 8Q168 18 172 62L154 48Q122 26 100 28Q70 30 50 48z" fill="'+(o.suit||'#d62839')+'"/><rect x="40" y="38" width="124" height="20" rx="10" fill="#fff"/><circle cx="172" cy="66" r="12" fill="#fff"/>';
 return o.photo?santa+photo.replace('<g class="waves"',hat+'<g class="waves"'):body+face;
}
let CAST={},NAMES=[];
const ROLES=[
 {id:'Rio',o:{skin:'#c98a5a',skin2:'#b87a4b',hair:'#2a1d16',shirt:'#d62839',trim:'#1f8a4c',suit:'#d62839'},g:'m',pitch:1.85,rate:1.1},
 {id:'Maya',o:{skin:'#e0a878',skin2:'#cf9466',hair:'#3b2415',shirt:'#1f8a4c',trim:'#f5c542',girl:1,suit:'#1f8a4c'},g:'f',pitch:1.6},
 {id:'Dev',o:{skin:'#a8714a',skin2:'#95613c',hair:'#151010',shirt:'#2f6fd6',trim:'#ffffff',glasses:1,suit:'#2f6fd6'},g:'m',pitch:1.75,rate:1.08}];
/* move older Rio-only settings into the faces list */
if(!ST.faces){ST.faces={};if(ST.rioName||ST.rioPhoto)ST.faces.Rio={name:ST.rioName||'',photo:ST.rioPhoto||''}}
const face=id=>ST.faces[id]||(ST.faces[id]={name:'',photo:''});
function dispName(id){let n=(face(id).name||'').trim().slice(0,14)||id;const others=ROLES.filter(r=>r.id!==id).map(r=>((face(r.id).name||'').trim()||r.id).toLowerCase());if(others.includes(n.toLowerCase()))n=id;return n}
function rioName(){return dispName('Rio')}
function buildCast(){CAST={};ROLES.forEach(r=>{const f=face(r.id);CAST[dispName(r.id)]={role:r.id,svg:kidSVG(Object.assign({id:r.id},r.o,{photo:f.photo||''})),photo:!!f.photo,g:r.g,pitch:r.pitch,rate:r.rate}});NAMES=Object.keys(CAST)}
buildCast();

const BG='<svg class="bg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1600" height="1000" fill="#f3e3c8"/><path d="M0 0h1600v90H0z" fill="#e9d3ae"/><g opacity=".35" fill="#d9bf94">'+[...Array(16)].map((_,i)=>'<rect x="'+(i*100+40)+'" y="90" width="20" height="640"/>').join('')+'</g>'+
 '<rect x="560" y="120" width="480" height="330" rx="18" fill="#7a4c2b"/><rect x="580" y="140" width="440" height="290" rx="10" fill="#bcd9f5"/><path d="M580 380q110-50 220-10t220-20v80H580z" fill="#fff"/><path d="M800 140v290M580 285h440" stroke="#7a4c2b" stroke-width="12"/><g fill="#fff" class="flakes">'+[...Array(18)].map((_,i)=>'<circle cx="'+(600+(i*53)%400)+'" cy="'+(160+(i*71)%200)+'" r="'+(3+i%3)+'"/>').join('')+'</g>'+
 '<circle cx="800" cy="70" r="0"/><g transform="translate(120 140)"><circle cx="90" cy="90" r="80" fill="none" stroke="#1f8a4c" stroke-width="34"/><circle cx="40" cy="50" r="9" fill="#d62839"/><circle cx="150" cy="70" r="9" fill="#d62839"/><circle cx="90" cy="172" r="9" fill="#f5c542"/><path d="M70 160l20 16 20-16-6 30h-28z" fill="#d62839"/></g>'+
 '<path d="M1300 90q60 40 120 0t120 0" stroke="#1f8a4c" stroke-width="16" fill="none"/><g>'+[1320,1380,1440,1500,1560].map((x,i)=>'<circle cx="'+x+'" cy="'+(110+(i%2)*10)+'" r="10" fill="'+['#d62839','#f5c542','#2f6fd6','#1f8a4c','#d62839'][i]+'"/>').join('')+'</g>'+
 '<rect y="730" width="1600" height="270" fill="#a86b3c"/><path d="M0 730h1600" stroke="#7a4c2b" stroke-width="10"/><g stroke="#94592e" stroke-width="4">'+[...Array(8)].map((_,i)=>'<path d="M0 '+(770+i*32)+'h1600"/>').join('')+'</g><ellipse cx="800" cy="880" rx="520" ry="80" fill="#d62839" opacity=".85"/><ellipse cx="800" cy="880" rx="470" ry="62" fill="none" stroke="#f5c542" stroke-width="6" stroke-dasharray="20 14"/></svg>';

const SVGBG=b=>'<svg class="bg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+b+'</svg>';
const FLK=(c,n)=>'<g fill="'+c+'" class="flakes">'+[...Array(n)].map((_,i)=>'<circle cx="'+((i*137)%1600)+'" cy="'+((i*89)%700)+'" r="'+(4+i%4)+'"/>').join('')+'</g>';
const PAW=(x,y,c)=>'<g fill="'+c+'"><ellipse cx="'+x+'" cy="'+y+'" rx="22" ry="18"/><circle cx="'+(x-22)+'" cy="'+(y-24)+'" r="9"/><circle cx="'+(x-8)+'" cy="'+(y-34)+'" r="9"/><circle cx="'+(x+8)+'" cy="'+(y-34)+'" r="9"/><circle cx="'+(x+22)+'" cy="'+(y-24)+'" r="9"/></g>';
const SCN={room:BG,
 shelter:SVGBG('<rect width="1600" height="1000" fill="#e6f1e1"/><path d="M0 0h1600v90H0z" fill="#cfe3c6"/><rect x="600" y="100" width="400" height="110" rx="20" fill="#fff" stroke="#146b3a" stroke-width="8"/><text x="800" y="178" font-size="64" font-weight="800" text-anchor="middle" fill="#146b3a" font-family="Baloo 2,sans-serif">ADOPT ME</text>'+[120,1180].map(x=>'<g><rect x="'+x+'" y="380" width="300" height="350" rx="14" fill="#8fa3b8"/><rect x="'+(x+16)+'" y="396" width="268" height="318" rx="8" fill="#dfe8ef"/><g stroke="#6b7f94" stroke-width="8">'+[1,2,3,4,5].map(j=>'<path d="M'+(x+j*50)+' 396v318"/>').join('')+'</g></g>').join('')+PAW(420,180,'#bcd5b2')+PAW(1180,200,'#bcd5b2')+'<rect y="730" width="1600" height="270" fill="#c9b79a"/><path d="M0 730h1600" stroke="#9c8a6c" stroke-width="10"/><ellipse cx="800" cy="880" rx="520" ry="80" fill="#146b3a" opacity=".8"/>'+[[300,820],[420,900],[1180,830],[1300,910]].map(([x,y])=>PAW(x,y,'#a8957a')).join('')),
 firstaid:SVGBG('<rect width="1600" height="1000" fill="#e6f5ee"/><path d="M0 0h1600v90H0z" fill="#cfeadb"/><rect x="140" y="150" width="340" height="260" rx="18" fill="#fff"/><rect x="160" y="170" width="300" height="220" rx="10" fill="#bfe3ff"/><path d="M160 340q80-40 150-10t150-10v70H160z" fill="#9ee09a"/><path d="M310 170v220M160 280h300" stroke="#fff" stroke-width="10"/><rect x="1110" y="150" width="240" height="210" rx="22" fill="#fff" stroke="#2fae7a" stroke-width="8"/><rect x="1205" y="185" width="50" height="140" rx="10" fill="#2fae7a"/><rect x="1160" y="230" width="140" height="50" rx="10" fill="#2fae7a"/><rect x="1110" y="380" width="240" height="18" rx="9" fill="#b8a37f"/><rect y="730" width="1600" height="270" fill="#d9c7a8"/><path d="M0 730h1600" stroke="#b8a37f" stroke-width="10"/><ellipse cx="800" cy="880" rx="560" ry="84" fill="#2fae7a" opacity=".35"/>'),
 world:SVGBG('<defs><linearGradient id="skyW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9e2ff"/><stop offset="1" stop-color="#f2f8ff"/></linearGradient></defs><rect width="1600" height="1000" fill="url(#skyW)"/><circle cx="1380" cy="150" r="70" fill="#ffd166"/><g fill="#fff"><ellipse cx="260" cy="160" rx="120" ry="38"/><ellipse cx="340" cy="132" rx="76" ry="40"/><ellipse cx="980" cy="110" rx="100" ry="32"/><ellipse cx="1040" cy="92" rx="60" ry="30"/></g><path d="M120 330q400-200 760-60t640-80" stroke="#6c4ad6" stroke-width="6" stroke-dasharray="4 22" stroke-linecap="round" fill="none" opacity=".55"/><g transform="translate(1480 190) rotate(-12)"><path d="M-60 0h100q20 0 20 10t-20 10h-100z" fill="#fff" stroke="#9aa6c8" stroke-width="4"/><path d="M-10 4l-30-40h14l40 40zM-10 16l-30 36h14l40-36zM-56 2l-14-20h10l16 20z" fill="#4f7cff"/></g><path d="M0 700q300-120 620-40t560-50 420 40V1000H0z" fill="#9ee09a"/><path d="M0 800q400-90 800-20t800-30V1000H0z" fill="#7ed07a"/>'),
 snow:SVGBG('<rect width="1600" height="1000" fill="#cfe6f7"/><path d="M0 640q300-160 620-40t560-60 420 40V1000H0z" fill="#eef5fb"/>'+[120,330,1250,1460].map(x=>'<g transform="translate('+x+' 370)"><rect x="-14" y="300" width="28" height="60" fill="#7a4c2b"/><path d="M0 0L90 150H-90zM0 80L110 240H-110zM0 160L130 320H-130z" fill="#1f8a4c"/><path d="M-60 150h120M-80 240h160" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>').join('')+'<rect y="730" width="1600" height="270" fill="#fff"/><path d="M0 740q400-30 800 0t800 0" stroke="#d7e6f2" stroke-width="10" fill="none"/>'+FLK('#fff',40)),
 park:SVGBG('<rect width="1600" height="1000" fill="#bfe3ff"/><circle cx="1380" cy="150" r="80" fill="#ffcf33"/><g fill="#fff"><ellipse cx="300" cy="150" rx="110" ry="40"/><ellipse cx="370" cy="125" rx="70" ry="40"/><ellipse cx="1000" cy="110" rx="100" ry="34"/></g><path d="M0 620q250-140 520-30t540-40 540 60V1000H0z" fill="#9fd48f"/>'+[150,420,1200,1450].map(x=>'<g><rect x="'+(x-16)+'" y="520" width="32" height="220" fill="#7a4c2b"/><circle cx="'+x+'" cy="480" r="110" fill="#3e9e6a"/><circle cx="'+(x-40)+'" cy="450" r="50" fill="#57b885"/></g>').join('')+'<rect y="730" width="1600" height="270" fill="#6fbf5e"/><g>'+[...Array(14)].map((_,i)=>'<circle cx="'+(60+i*115)+'" cy="'+(790+(i%3)*50)+'" r="9" fill="'+['#d62839','#f5c542','#fff'][i%3]+'"/>').join('')+'</g>'),
 night:SVGBG('<rect width="1600" height="1000" fill="#1b2a55"/><circle cx="1350" cy="160" r="70" fill="#fff4c4"/><circle cx="1380" cy="140" r="62" fill="#1b2a55"/><g fill="#fff">'+[...Array(30)].map((_,i)=>'<circle cx="'+((i*211)%1600)+'" cy="'+(30+(i*67)%380)+'" r="'+(2+i%3)+'"/>').join('')+'</g>'+[[60,260],[380,220],[1100,240],[1380,260]].map(([x,w])=>'<g><rect x="'+x+'" y="520" width="'+w+'" height="210" fill="#2c3a6b"/><path d="M'+(x-20)+' 525L'+(x+w/2)+' 420L'+(x+w+20)+' 525z" fill="#fff"/><rect x="'+(x+30)+'" y="570" width="60" height="60" fill="#f5c542"/><rect x="'+(x+w-90)+'" y="570" width="60" height="60" fill="#f5c542"/></g>').join('')+'<rect y="730" width="1600" height="270" fill="#e6eef7"/>'+FLK('#fff',30)),
 sea:SVGBG('<rect width="1600" height="1000" fill="#cfeaff"/><circle cx="1300" cy="140" r="70" fill="#ffcf33"/><rect y="480" width="1600" height="520" fill="#3a8fe0"/><path d="M120 480l90-130 70 60 60-90 80 160zM1150 480l70-110 60 50 80-120 90 180z" fill="#fff"/><g stroke="#bfe0ff" stroke-width="8" fill="none" stroke-linecap="round">'+[...Array(10)].map((_,i)=>'<path d="M'+((i*173)%1500)+' '+(540+(i*37)%160)+'q30-16 60 0t60 0"/>').join('')+'</g><path d="M0 760q400-40 800 0t800-10V1000H0z" fill="#eaf6ff"/>')};
function sceneFor(c,r){if(SES&&SES.th==='ocean')return oceanScene(c.scn||(SES.wl&&SES.wl[SES.wi]&&SES.wl[SES.wi].scn)||'reef');if(SES&&SES.th==='train')return trainScene((SES.wl&&SES.wl[SES.wi]&&SES.wl[SES.wi].scn)||'platform');if(SES&&SES.th==='hero')return heroScene((SES.wl&&SES.wl[SES.wi]&&SES.wl[SES.wi].scn)||'city');if(SES&&SES.th==='school')return schoolScene((SES.wl&&SES.wl[SES.wi]&&SES.wl[SES.wi].scn)||'class');if(SES&&SES.th==='feelings')return feelScene((SES.wl&&SES.wl[SES.wi]&&SES.wl[SES.wi].scn)||'room');if(SES&&SES.th==='town')return townScene((SES.wl&&SES.wl[SES.wi]&&SES.wl[SES.wi].scn)||'shop');if(SES&&SES.th==='chef'){const ws=SES.wl&&SES.wl[SES.wi]&&SES.wl[SES.wi].scn;return chefScene(ws||['kitchen','cafe','kitchen','market'][(r||0)%4])}if(SES&&SES.th==='shelter')return SCN[['shelter','park'][(r||0)%2]];if(SES&&SES.th==='places')return SCN[['world','sea','world','park'][(r||0)%4]];if(SES&&SES.th==='firstaid')return SCN[['firstaid','park'][(r||0)%2]];const k=c.pic||(c.pics&&c.pics[0])||(c.sto&&c.sto.s[0][0][0])||'';const l=['penguin','shark'].includes(k)?['sea','snow','park','night']:ANIMALS.includes(k)?['park','snow','night','room']:GADGETS.includes(k)?['room','night','park','snow']:['room','snow','night','park'];return SCN[l[(r||0)%l.length]]}


/* Speech Mantra: School Day theme: school pictures, backgrounds, quizzes, stories, chats and worlds
   The first two worlds (Pack My Bag, Design a Classroom) are free: they are listed in FREE_WORLDS in js/core/pro.js. The other ten are Pro.
   Uses the drawing and card helpers of the ocean (OSTARP, seaMulti, seaPeer), train (TT, trRed, trBlue...) and hero (HFIG, HHAIR, HMOUTH, HSTAR,
   hrOrg, hrPink...) themes, whose content.js files load first.
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */

/* ---- school things that come in different colours: f = fill, e = edge ---- */
const SCHBAG=(f,e)=>S+'<path d="M76 38q24-38 48 0" stroke="'+e+'" stroke-width="10" fill="none"/><path d="M38 76q0-44 44-44h36q44 0 44 44v90q0 18-18 18H56q-18 0-18-18z" fill="'+f+'" stroke="'+e+'" stroke-width="4"/><path d="M54 84q46 18 92 0" stroke="#fff" stroke-width="5" stroke-dasharray="7 5" fill="none"/><path d="M146 86v16" stroke="#ffc93c" stroke-width="7" stroke-linecap="round"/>'+
 [54,106].map(x=>'<rect x="'+x+'" y="112" width="40" height="54" rx="10" fill="'+f+'" stroke="'+e+'" stroke-width="4"/><path d="M'+(x+6)+' 126h28" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/>').join('');
const SCHBOOK=(f,e,x)=>S+'<path d="M44 20h108q10 0 10 10v136H54q-16 0-16 14V30q0-10 6-10z" fill="'+f+'" stroke="'+e+'" stroke-width="4" stroke-linejoin="round"/><path d="M162 166v18H54q-16 0-16-9t16-9z" fill="#fff" stroke="'+e+'" stroke-width="4" stroke-linejoin="round"/><path d="M56 20v146" stroke="'+e+'" stroke-width="4" opacity=".6"/>'+x;
const SCHBOX=(f,e,x)=>S+'<path d="M72 60q0-26 28-26t28 26" stroke="'+e+'" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="18" y="58" width="164" height="124" rx="20" fill="'+f+'" stroke="'+e+'" stroke-width="5"/><path d="M18 84h164" stroke="'+e+'" stroke-width="4"/><rect x="86" y="74" width="28" height="20" rx="6" fill="#fff" stroke="'+e+'" stroke-width="4"/>'+x;
const SCHBOTTLE=(f,e)=>S+'<rect x="82" y="8" width="36" height="24" rx="8" fill="#fff" stroke="'+e+'" stroke-width="4"/><path d="M76 32h48v12q18 8 18 28v94q0 18-18 18H76q-18 0-18-18V72q0-20 18-28z" fill="'+f+'" stroke="'+e+'" stroke-width="4"/><path d="M72 78v70" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>';
const SCHCAP=(f,e,x)=>'<ellipse cx="100" cy="160" rx="70" ry="8" fill="#000" opacity=".13"/><path d="M34 132q-4-84 62-84t62 84z" fill="'+f+'" stroke="'+e+'" stroke-width="4" stroke-linejoin="round"/><path d="M96 48q-32 26-30 84M96 48q32 26 30 84" stroke="'+e+'" stroke-width="3" fill="none" opacity=".5"/><circle cx="96" cy="46" r="7" fill="'+e+'"/><path d="M34 130q64-18 124 0q36 6 34 22q-46-10-84-6t-74-2z" fill="'+f+'" stroke="'+e+'" stroke-width="4" stroke-linejoin="round"/>'+x;
const SCHJUMPER=(f,e,x)=>S+'<path d="M70 30l-46 26-14 88 28 6 12-56v88h100V94l12 56 28-6-14-88-46-26q-30 22-60 0z" fill="'+f+'" stroke="'+e+'" stroke-width="4" stroke-linejoin="round"/>'+x+'<path d="M70 30q30 26 60 0" stroke="'+e+'" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M50 176h100" stroke="'+e+'" stroke-width="8"/>';
const SCHKEY=(f,e)=>'<ellipse cx="104" cy="168" rx="70" ry="7" fill="#000" opacity=".12"/><path d="M84 88h100v24h-10v26h-18v-26h-14v18h-18v-18H84z" fill="'+f+'" stroke="'+e+'" stroke-width="4" stroke-linejoin="round"/><circle cx="56" cy="100" r="40" fill="'+f+'" stroke="'+e+'" stroke-width="4"/><circle cx="48" cy="100" r="15" fill="#fff" stroke="'+e+'" stroke-width="4"/><path d="M34 76q10-10 24-10" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>';
const SCHBALL=(x,y,r)=>'<g transform="translate('+x+' '+y+') scale('+r/80+')"><circle r="80" fill="#fff" stroke="#3b4a66" stroke-width="5"/><path d="M0-30l29 21-11 34h-36l-11-34z" fill="#2a2f45"/><path d="M0-30v-34M29-9l33-12M18 25l21 29M-18 25l-21 29M-29-9l-33-12" stroke="#2a2f45" stroke-width="5"/><path d="M-22-74q22-8 44 0L0-56zM76-24q6 24-6 44L54-2zM52 60q-16 16-32 18l4-24zM-52 60q16 16 32 18l-4-24zM-76-24q-6 24 6 44L-54-2z" fill="#2a2f45"/></g>';

/* ---- the children and grown-ups: the same figures as Hero Academy, in school clothes ---- */
const SCHTIE='<path d="M95 86h10l-3 8 5 24-7 9-7-9 5-24z" fill="#e8434f" stroke="#8c1c28" stroke-width="1.5" stroke-linejoin="round"/>';
const SCHFIG=o=>HFIG(Object.assign({suit:'trWht',plain:1,badge:SCHTIE,arms:'down'},o));
const SCHA={skin:'#c98a5a',hair:'short',hc:'#2a1d16'},SCHB={skin:'#8a5a3a',hair:'long',hc:'#1f1512'},SCHC={skin:'#e0a878',hair:'curly',hc:'#7a3f1a'};
/* put a 200-wide drawing somewhere smaller inside another one */
const SCHAT=(x,y,s,d)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+d+'</g>';
/* a big close-up face for School Feelings: m = mouth, b = eyebrows, x = extras, e = eyes */
const SCHFACE=(o,m,b,x,e)=>S+(o.hair==='long'?'<path d="M44 74q-14 52-4 72h120q10-20-4-72z" fill="'+o.hc+'"/>':'')+
 '<path d="M20 186q6-44 52-48h56q46 4 52 48z" fill="url(#trWht)" stroke="#8fa3b8" stroke-width="3"/><path d="M94 150h12l-2 10 6 26H90l6-26z" fill="#e8434f"/><path d="M72 140l28 12 28-12-8-10H80z" fill="#fff" stroke="#8fa3b8" stroke-width="3" stroke-linejoin="round"/>'+
 '<ellipse cx="100" cy="86" rx="54" ry="56" fill="'+o.skin+'"/><g transform="translate(-93 -15) scale(1.93)">'+HHAIR[o.hair](o.hc)+'</g>'+
 (e||'<ellipse cx="77" cy="92" rx="11" ry="12" fill="#fff"/><ellipse cx="123" cy="92" rx="11" ry="12" fill="#fff"/><circle cx="78" cy="94" r="6" fill="#1b1f33"/><circle cx="122" cy="94" r="6" fill="#1b1f33"/>')+
 '<path d="'+b+'" stroke="#2a1d16" stroke-width="6" fill="none" stroke-linecap="round"/>'+m+(x||'');

Object.assign(D,{
schoolbag:SCHBAG('url(#trRed)','#8c1c28'),
purplebag:SCHBAG('url(#trPur)','#40217d'),
greenbag:SCHBAG('url(#trGrn)','#1f5c2d'),
mathsbook:SCHBOOK('url(#trBlue)','#1a4585','<rect x="68" y="38" width="82" height="30" rx="6" fill="#fff"/>'+TT(109,61,'MATHS',22,'#1a4585')+TT(88,108,'1',34,'#ffd23f')+TT(130,108,'2',34,'#fff')+TT(88,146,'3',34,'#fff')+TT(130,146,'+',38,'#ffd23f')),
greenbook:SCHBOOK('url(#trGrn)','#1f5c2d',SCHAT(62,46,.48,D.cat)),
pinkbook:SCHBOOK('url(#hrPink)','#8f2453','<path d="M109 128C82 106 74 92 82 80q12-12 27 6q15-18 27-6c8 12 0 26-27 48z" fill="#fff"/>'),
storybook:S+'<path d="M100 60Q60 34 14 46v116q46-12 86 14q40-26 86-14V46q-46-12-86 14z" fill="#8a5ce0"/><path d="M100 54Q62 32 24 40v108q38-8 76 16q38-24 76-16V40q-38-8-76 14z" fill="#fff" stroke="#5a33a8" stroke-width="4" stroke-linejoin="round"/><path d="M100 54v110" stroke="#5a33a8" stroke-width="4"/><path d="M114 74q24-14 48-14M114 92q24-14 48-14M114 110q24-14 48-14M114 128q24-14 48-14" stroke="#a3aec2" stroke-width="5" fill="none" stroke-linecap="round"/>'+SCHAT(32,60,.29,D.dolphin),
dinobox:SCHBOX('url(#trYel)','#a87708','<path d="M40 160q14-2 24-16q14-22 40-18q14 0 20-14q4-14 18-14q14 0 14 12q0 8-12 8q0 26-14 36l2 16h-13l-3-12H86l-3 12H70l-1-14q-14 8-29 4z" fill="#3f9e54" stroke="#1f5c2d" stroke-width="3" stroke-linejoin="round"/><circle cx="143" cy="108" r="3" fill="#1b1f33"/><g fill="#a5e3a0"><circle cx="90" cy="140" r="5"/><circle cx="106" cy="136" r="4"/><circle cx="104" cy="150" r="5"/></g>'),
starbox:SCHBOX('url(#hrPink)','#8f2453',HSTAR(100,134,32,'#fff')),
bluebottle:SCHBOTTLE('url(#trBlue)','#1a4585')+'<rect x="66" y="92" width="68" height="34" rx="6" fill="#fff" stroke="#1a4585" stroke-width="3"/>'+TT(100,116,'NAME',21,'#1a4585'),
redbottle:SCHBOTTLE('url(#trRed)','#8c1c28'),
redcap:SCHCAP('url(#trRed)','#8c1c28',HSTAR(96,98,21,'#fff')),
greencap:SCHCAP('url(#trGrn)','#1f5c2d',''),
spotumbrella:S+'<path d="M100 92v72q0 18 16 18t16-16" stroke="#66738a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M12 104q4-78 88-80q84 2 88 80q-14-14-30 0q-14-14-29 0q-15-14-29 0q-15-14-29 0q-15-14-29 0q-16-14-30 0z" fill="url(#hrPink)" stroke="#8f2453" stroke-width="4" stroke-linejoin="round"/><path d="M100 24V12" stroke="#66738a" stroke-width="7" stroke-linecap="round"/><g fill="#fff"><circle cx="100" cy="48" r="10"/><circle cx="62" cy="62" r="10"/><circle cx="138" cy="62" r="10"/><circle cx="36" cy="86" r="8"/><circle cx="84" cy="82" r="8"/><circle cx="118" cy="82" r="8"/><circle cx="164" cy="86" r="8"/></g>',
stripyjumper:SCHJUMPER('url(#hrOrg)','#a84c04','<g stroke="#2f6fb8" stroke-width="11"><path d="M52 92h96M52 118h96M52 144h96M22 92l24 5M178 92l-24 5M16 120l24 5M184 120l-24 5"/></g>'),
bluejumper:SCHJUMPER('url(#trBlue)','#1a4585',''),
silverkey:SCHKEY('url(#trGrey)','#66738a'),
goldkey:SCHKEY('url(#trYel)','#a87708'),
pencilcase:S+'<g stroke-width="3" stroke-linejoin="round"><path d="M52 84V34l9-18 9 18v50z" fill="#e8434f" stroke="#8c1c28"/><path d="M78 84V26l9-18 9 18v58z" fill="#ffc93c" stroke="#a87708"/><path d="M104 84V34l9-18 9 18v50z" fill="#46ab5c" stroke="#1f5c2d"/><path d="M130 84V28h18v56z" fill="#ffe7a3" stroke="#a87708"/></g><path d="M130 38h8M130 50h8M130 62h8" stroke="#a87708" stroke-width="3"/><rect x="16" y="78" width="168" height="104" rx="24" fill="url(#hrTeal)" stroke="#0d7468" stroke-width="5"/><path d="M34 100h132" stroke="#fff" stroke-width="6" stroke-dasharray="8 5"/><path d="M160 100v20" stroke="#ffc93c" stroke-width="8" stroke-linecap="round"/>'+HSTAR(94,144,20),
school:S+'<path d="M4 184q96-18 192 0z" fill="#8fd07e"/><rect x="14" y="88" width="172" height="92" fill="#ffe3b3" stroke="#b9863a" stroke-width="4"/><path d="M8 92l16-28h152l16 28z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="4" stroke-linejoin="round"/><rect x="70" y="50" width="60" height="130" fill="#fff1d6" stroke="#b9863a" stroke-width="4"/><path d="M62 54l38-34 38 34z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="4" stroke-linejoin="round"/><path d="M100 20V2" stroke="#66738a" stroke-width="5"/><path d="M102 2l26 7-26 8z" fill="#3a86e0"/><circle cx="100" cy="74" r="14" fill="#fff" stroke="#2a2550" stroke-width="4"/><path d="M100 74v-8M100 74l6 3" stroke="#2a2550" stroke-width="3" stroke-linecap="round"/><rect x="66" y="94" width="68" height="22" rx="5" fill="#1a4585"/>'+TT(100,111,'SCHOOL',16,'#fff')+'<path d="M82 180v-36a18 18 0 0 1 36 0v36z" fill="#7a4c2b"/><path d="M100 128v52" stroke="#4d2d15" stroke-width="3"/>'+[24,46,138,160].map(x=>'<rect x="'+x+'" y="106" width="16" height="22" rx="3" fill="#9adcff" stroke="#b9863a" stroke-width="3"/><rect x="'+x+'" y="142" width="16" height="22" rx="3" fill="#9adcff" stroke="#b9863a" stroke-width="3"/>').join(''),
schoolbus:S+'<path d="M12 158V60q0-18 18-18h120q12 0 16 12l12 42q12 4 12 18v44z" fill="url(#trYel)" stroke="#a87708" stroke-width="5" stroke-linejoin="round"/>'+[24,62,100].map(x=>'<rect x="'+x+'" y="56" width="32" height="32" rx="5" fill="#cdeeff" stroke="#2a2550" stroke-width="4"/>').join('')+'<path d="M140 56h12l12 40h-24z" fill="#cdeeff" stroke="#2a2550" stroke-width="4" stroke-linejoin="round"/>'+[[40,'#c98a5a','#2a1d16'],[78,'#8a5a3a','#1f1512'],[116,'#e0a878','#7a3f1a']].map(([x,s,h])=>'<path d="M'+(x-9)+' 86v-8a9 9 0 0 1 18 0v8z" fill="'+s+'"/><path d="M'+(x-10)+' 76a10 10 0 0 1 20 0q-10-6-20 0z" fill="'+h+'"/><circle cx="'+(x-3)+'" cy="79" r="1.6" fill="#1b1f33"/><circle cx="'+(x+4)+'" cy="79" r="1.6" fill="#1b1f33"/>').join('')+'<path d="M12 132h178" stroke="#2a2550" stroke-width="5"/>'+TT(94,118,'SCHOOL BUS',18)+'<circle cx="184" cy="120" r="6" fill="#fff" stroke="#a87708" stroke-width="3"/>'+[52,146].map(x=>'<circle cx="'+x+'" cy="160" r="22" fill="#2a2f45"/><circle cx="'+x+'" cy="160" r="9" fill="#c3cad6"/>').join(''),
teacher:'<rect x="6" y="18" width="150" height="96" rx="8" fill="#2f7a55" stroke="#9a6136" stroke-width="8"/>'+TT(54,58,'A B C',28,'#fff')+TT(54,92,'9 × 6',26,'#ffe99a')+S+'<g transform="translate(34 0)">'+HFIG({suit:'hrTeal',plain:1,arms:'wave',hair:'bun',hc:'#1f1512',skin:'#c98a5a',badge:'<path d="M88 84l12 16 12-16" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/>'})+'<g fill="none" stroke="#2a2550" stroke-width="2.5"><circle cx="88" cy="54" r="9"/><circle cx="112" cy="54" r="9"/><path d="M97 54h6"/></g></g>',
schoolmum:S+HFIG({suit:'hrPink',plain:1,arms:'wave',hair:'long',hc:'#1f1512',skin:'#c98a5a',badge:'<path d="M80 86l40 42-4 8H78z" fill="#ffc93c"/><path d="M80 86l40 42" stroke="#a87708" stroke-width="3"/>'})+'<path d="M154 84c-14-10-17-19-11-25q7-6 11 3q4-9 11-3c6 6 3 15-11 25z" transform="translate(12 -40)" fill="#e8434f"/>',
handup:S+SCHFIG(Object.assign({},SCHA,{arms:'wave'}))+'<circle cx="150" cy="24" r="21" fill="#ffd23f" stroke="#a87708" stroke-width="4"/>'+TT(150,35,'?',32),
newkid:S+'<rect x="70" y="80" width="60" height="58" rx="14" fill="url(#trGrn)" stroke="#1f5c2d" stroke-width="4"/>'+SCHFIG(Object.assign({},SCHC,{arms:'wave',badge:SCHTIE+'<path d="M83 86q-3 24-1 46M117 86q3 24 1 46" stroke="#3f9e54" stroke-width="8" fill="none"/>'}))+'<path d="M166 40q8 10 0 20M178 34q12 16 0 32" stroke="#ffc93c" stroke-width="6" fill="none" stroke-linecap="round"/>',
classmates:S+SCHAT(-22,38,.78,SCHFIG(Object.assign({},SCHA,{arms:'hips'})))+SCHAT(66,38,.78,SCHFIG(Object.assign({},SCHB,{arms:'hips'}))),
spaceposter:'<rect x="16" y="14" width="168" height="172" rx="10" fill="#2a2f66" stroke="#ffc93c" stroke-width="8"/>'+TT(100,56,'SPACE',38,'#fff')+SCHAT(50,62,.56,D.rocket)+'<circle cx="150" cy="96" r="17" fill="#ff8f2e"/><ellipse cx="150" cy="96" rx="28" ry="7" fill="none" stroke="#ffe99a" stroke-width="5"/>'+HSTAR(42,92,10)+HSTAR(40,150,8)+HSTAR(160,150,11)+HSTAR(134,72,6),
groupwork:S+SCHAT(2,8,.66,SCHFIG(Object.assign({},SCHC,{arms:'down'})))+SCHAT(66,8,.66,SCHFIG(Object.assign({},SCHB,{arms:'down'})))+'<path d="M8 112h184l-14 26H22z" fill="#cf9560" stroke="#633a1c" stroke-width="4" stroke-linejoin="round"/><path d="M34 138v46M166 138v46" stroke="#633a1c" stroke-width="10"/><path d="M62 116h76l8 16H54z" fill="#fff" stroke="#a3aec2" stroke-width="2"/><path d="M74 126l10-7 10 7" stroke="#e8434f" stroke-width="3" fill="none"/><circle cx="118" cy="123" r="4" fill="#3a86e0"/><path d="M160 104l14 16" stroke="#ffc93c" stroke-width="6" stroke-linecap="round"/><path d="M28 118l16 8" stroke="#46ab5c" stroke-width="6" stroke-linecap="round"/>',
paintbox:S+'<path d="M18 92q0-10 10-10h144q10 0 10 10v78q0 14-14 14H32q-14 0-14-14z" fill="url(#trDark)"/><g stroke="#fff" stroke-width="4">'+[['#e8434f',46,110],['#ff8f2e',82,110],['#ffc93c',118,110],['#46ab5c',154,110],['#3a86e0',46,152],['#8a5ce0',82,152],['#f0609f',118,152],['#7a4c2b',154,152]].map(([c,x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="14" fill="'+c+'"/>').join('')+'</g><path d="M66 74L150 26" stroke="#cf9560" stroke-width="10" stroke-linecap="round"/><path d="M72 62l12 18-14 5z" fill="#c3cad6"/><path d="M74 64q-26 2-42 20q24 4 40 0z" fill="#3a86e0"/>',
rainbowart:'<rect x="10" y="22" width="180" height="152" rx="6" fill="#fff" stroke="#9a6136" stroke-width="9"/>'+[['#e8434f',70],['#ff8f2e',60],['#ffd23f',50],['#46ab5c',40],['#3a86e0',30],['#8a5ce0',20]].map(([c,r])=>'<path d="M'+(100-r)+' 142a'+r+' '+r+' 0 0 1 '+2*r+' 0" stroke="'+c+'" stroke-width="11" fill="none"/>').join('')+'<g fill="#bfe3ff"><ellipse cx="38" cy="144" rx="22" ry="12"/><ellipse cx="162" cy="144" rx="22" ry="12"/></g><circle cx="42" cy="52" r="13" fill="#ffd23f"/>',
football:S+SCHBALL(100,104,78),
swing:S+'<path d="M24 184L52 20M80 184L52 20M176 184L148 20M120 184L148 20" stroke="#3a86e0" stroke-width="9" stroke-linecap="round"/><path d="M44 20h112" stroke="#e8434f" stroke-width="11" stroke-linecap="round"/><path d="M80 22v104M120 22v104" stroke="#66738a" stroke-width="5"/><rect x="70" y="122" width="60" height="13" rx="5" fill="#ffc93c" stroke="#a87708" stroke-width="3"/>',
slide:S+'<path d="M40 184V54M72 184V54" stroke="#66738a" stroke-width="8" stroke-linecap="round"/><path d="M40 160h32M40 134h32M40 108h32M40 82h32" stroke="#66738a" stroke-width="7"/><path d="M36 60h42q18 0 30 28l22 48q12 26 34 26h26" stroke="#b32f3c" stroke-width="25" fill="none"/><path d="M36 60h42q18 0 30 28l22 48q12 26 34 26h26" stroke="#ff8f86" stroke-width="13" fill="none"/><path d="M40 60V22h34v34" stroke="#ffc93c" stroke-width="8" fill="none" stroke-linejoin="round"/>',
toiletdoor:S+'<rect x="40" y="8" width="120" height="176" rx="6" fill="#fff" stroke="#8fa3b8" stroke-width="5"/><rect x="50" y="18" width="100" height="166" rx="4" fill="url(#trBlue)" stroke="#1a4585" stroke-width="4"/><rect x="60" y="34" width="80" height="30" rx="6" fill="#fff"/>'+TT(100,57,'TOILET',21,'#1a4585')+'<path d="M82 84h16v26h28q0 22-16 28l3 16H86l3-18q-7-6-7-18z" fill="#fff"/><circle cx="138" cy="112" r="7" fill="#ffc93c" stroke="#a87708" stroke-width="3"/>',
classroom:'<rect x="4" y="16" width="192" height="168" rx="18" fill="#fff1d0"/><path d="M4 132h192v34q0 18-18 18H22q-18 0-18-18z" fill="#d9a86e"/><rect x="42" y="32" width="116" height="62" rx="5" fill="#2f7a55" stroke="#9a6136" stroke-width="7"/>'+TT(100,72,'Hello!',27,'#fff')+[18,82,146].map(x=>'<path d="M'+(x+6)+' 134v34M'+(x+30)+' 134v34" stroke="#633a1c" stroke-width="5"/><rect x="'+x+'" y="124" width="36" height="12" rx="3" fill="url(#trBrn)" stroke="#633a1c" stroke-width="2.5"/>').join('')+'<rect x="22" y="112" width="24" height="12" rx="2" fill="#3a86e0"/><rect x="88" y="112" width="24" height="12" rx="2" fill="#e8434f"/><rect x="152" y="112" width="24" height="12" rx="2" fill="#46ab5c"/>',
lunchtray:S+'<rect x="8" y="46" width="184" height="128" rx="18" fill="url(#trBlue)" stroke="#1a4585" stroke-width="5"/><g fill="#d8ebff" stroke="#1a4585" stroke-width="2.5"><rect x="22" y="58" width="84" height="54" rx="12"/><circle cx="148" cy="86" r="28"/><rect x="22" y="120" width="66" height="42" rx="12"/><rect x="98" y="122" width="80" height="40" rx="12"/></g><path d="M32 98q4-32 32-30t32 30z" fill="#fff" stroke="#c3cad6" stroke-width="3"/><circle cx="148" cy="86" r="21" fill="#f0a52e"/><g fill="#7fc46b"><circle cx="142" cy="80" r="4"/><circle cx="155" cy="88" r="4"/></g><circle cx="55" cy="141" r="17" fill="#f0cf96" stroke="#b9863a" stroke-width="2.5"/>'+SCHAT(112,116,.26,D.banana),
lostbox:S+'<path d="M58 84q-6-46 20-60l26 60z" fill="#ff8f2e" stroke="#a84c04" stroke-width="4"/><path d="M62 52l30-8M66 34l16-4" stroke="#2f6fb8" stroke-width="8"/>'+SCHAT(88,2,.46,SCHBOTTLE('url(#trBlue)','#1a4585').replace(S,''))+SCHAT(118,28,.36,SCHCAP('url(#trRed)','#8c1c28','').replace(/^<ellipse[^>]*>/,''))+'<path d="M18 80h164l-14 104H32z" fill="url(#trBrn)" stroke="#633a1c" stroke-width="5" stroke-linejoin="round"/><rect x="44" y="104" width="112" height="46" rx="8" fill="#fff"/>'+TT(100,138,'LOST',34,'#8c1c28'),
showtell:S+SCHFIG(Object.assign({},SCHA,{arms:'hips',badge:''}))+SCHAT(53,78,.47,D.robot)+'<circle cx="66" cy="124" r="9.5" fill="#c98a5a" stroke="#00000033" stroke-width="2"/><circle cx="134" cy="124" r="9.5" fill="#c98a5a" stroke="#00000033" stroke-width="2"/>'+HSTAR(34,40,13)+HSTAR(166,40,13),
kidnervous:SCHFACE(SCHA,HMOUTH('M80 124q7-8 13 0t13 0 14 0'),'M62 72l22-10M138 72l-22-10','<path d="M158 54q12 16 0 22q-12-6 0-22z" fill="#5db4ee"/><path d="M38 40q8 11 0 16q-8-5 0-16z" fill="#5db4ee"/>'),
kidproud:SCHFACE(SCHB,'<path d="M76 114q24 28 48 0z" fill="#7a2e2e"/><path d="M80 116h40l-5 6H85z" fill="#fff"/>','M62 66q12-10 26-3M138 66q-12-10-26-3',HSTAR(148,162,20)),
kidsad:SCHFACE(SCHC,HMOUTH('M82 130q18-16 36 0'),'M60 74l24-12M140 74l-24-12','<path d="M66 106q14 20 0 28q-14-8 0-28z" fill="#5db4ee" stroke="#fff" stroke-width="2"/>'),
kidangry:SCHFACE(SCHB,HMOUTH('M80 128q20-16 40 0',6),'M58 66l30 12M142 66l-30 12','<g stroke="#e8434f" stroke-width="6" stroke-linecap="round" fill="none"><path d="M168 24v14h14M160 48h14v14M192 48h-10"/></g><g fill="#e8434f" opacity=".35"><circle cx="60" cy="118" r="10"/><circle cx="140" cy="118" r="10"/></g>'),
kidconfused:SCHFACE(SCHA,HMOUTH('M84 124l30-6'),'M60 66q12-12 28-2M140 74l-26-4',TT(172,54,'?',46,'#8a5ce0')+TT(28,46,'?',34,'#8a5ce0')),
kidexcited:SCHFACE(SCHB,'<path d="M72 112q28 38 56 0z" fill="#7a2e2e"/><path d="M76 114h48l-6 8H82z" fill="#fff"/>','M60 62q14-12 28-2M140 62q-14-12-28-2','<g stroke="#ffc93c" stroke-width="7" stroke-linecap="round"><path d="M22 44L8 34M34 24l-8-16M178 44l14-10M166 24l8-16"/></g><g fill="#ff8fa8" opacity=".7"><circle cx="58" cy="116" r="9"/><circle cx="142" cy="116" r="9"/></g>'),
kidtired:SCHFACE(SCHC,'<ellipse cx="100" cy="126" rx="13" ry="12" fill="#7a2e2e"/>','M62 70h24M138 70h-24',TT(168,54,'z',34,'#3a86e0')+TT(188,30,'z',24,'#3a86e0'),'<path d="M66 92q11 8 22 0M112 92q11 8 22 0" stroke="#2a1d16" stroke-width="5" fill="none" stroke-linecap="round"/>'),
kidloud:SCHFACE(SCHB,HMOUTH('M84 128q16-12 32 0'),'M62 72l24-6M138 72l-24-6','<g fill="'+SCHB.skin+'" stroke="#5c3a24" stroke-width="3"><path d="M30 186q-8-60 14-92q10-8 16 2q8 26-6 90zM170 186q8-60-14-92q-10-8-16 2q-8 26 6 90z"/></g><g stroke="#e8434f" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 62l-8-10-6 8-8-10M176 62l8-10 6 8 8-10M22 90H6M178 90h16"/></g>','<path d="M66 90l20 6-20 6M134 90l-20 6 20 6" stroke="#2a1d16" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
});

/* the pictures' words: name, "a name", words that count as naming it, describing words, choice hint, model sentence, what it can do */
const SCHIT=(n,a,k,w,ch,m,can)=>({n,a,k,w,ch,m,can,o:1});
Object.assign(IT,{
schoolbag:SCHIT('school bag','a school bag',['bag'],['red','two pockets','a zip'],'Do you wear it or eat it?','The school bag is red. It has two pockets.','carry your books'),
purplebag:SCHIT('purple bag','a purple bag',['purple'],['purple','two pockets'],'Is it purple or green?','The bag is purple. It has two pockets.','carry your books'),
greenbag:SCHIT('green bag','a green bag',['green'],['green','two pockets'],'Is it green or purple?','The bag is green. It has two pockets.','carry your books'),
mathsbook:SCHIT('maths book','a maths book',['maths','math','book'],['blue','numbers'],'Is it for maths or for music?','The maths book is blue. It has numbers on it.','help you count'),
greenbook:SCHIT('green notebook','a green notebook',['green'],['green','a cat'],'Is it green or pink?','The notebook is green. It has a cat on it.','keep your notes'),
pinkbook:SCHIT('pink notebook','a pink notebook',['pink'],['pink','a heart'],'Is it pink or green?','The notebook is pink. It has a heart on it.','keep your notes'),
storybook:SCHIT('story book','a story book',['story','book'],['open','pictures','words'],'Do you read it or wear it?','The story book is open. It has a dolphin in it.','tell you a story'),
dinobox:SCHIT('dinosaur lunchbox','a dinosaur lunchbox',['dinosaur','yellow'],['yellow','a green dinosaur'],'Does it have a dinosaur or a star?','The lunchbox is yellow. It has a green dinosaur.','keep your lunch'),
starbox:SCHIT('star lunchbox','a star lunchbox',['star','pink'],['pink','a white star'],'Does it have a star or a dinosaur?','The lunchbox is pink. It has a white star.','keep your lunch'),
bluebottle:SCHIT('blue bottle','a blue bottle',['blue'],['blue','a name'],'Is it blue or red?','The bottle is blue. It has a name on it.','hold your water'),
redbottle:SCHIT('red bottle','a red bottle',['red'],['red','shiny'],'Is it red or blue?','The bottle is red and shiny.','hold your water'),
redcap:SCHIT('red cap','a red cap',['red'],['red','a white star'],'Is it red or green?','The cap is red. It has a white star.','keep the sun away'),
greencap:SCHIT('green cap','a green cap',['green'],['green','plain'],'Is it green or red?','The cap is green and plain.','keep the sun away'),
spotumbrella:SCHIT('spotty umbrella','a spotty umbrella',['spotty','spots','pink'],['pink','white spots'],'Is it spotty or plain?','The umbrella is pink. It has white spots.','keep you dry'),
stripyjumper:SCHIT('stripy jumper','a stripy jumper',['stripy','stripes','orange'],['orange','blue stripes'],'Is it stripy or plain?','The jumper is orange. It has blue stripes.','keep you warm'),
bluejumper:SCHIT('blue jumper','a blue jumper',['blue'],['blue','plain'],'Is it blue or orange?','The jumper is blue and plain.','keep you warm'),
silverkey:SCHIT('silver key','a silver key',['silver'],['silver','small'],'Is it silver or gold?','The key is small and silver.','open a door'),
goldkey:SCHIT('gold key','a gold key',['gold'],['gold','small'],'Is it gold or silver?','The key is small and gold.','open a door'),
pencilcase:SCHIT('pencil case','a pencil case',['pencil'],['green','a star','pencils inside'],'Is it for pencils or for soup?','The pencil case has pencils inside.','hold your pencils'),
school:SCHIT('school','a school',['school'],['big','a red roof','a clock'],'Is it a school or a boat?','The school is big. It has a red roof.','teach you new things'),
schoolbus:SCHIT('school bus','a school bus',['bus'],['yellow','big wheels'],'Is it yellow or blue?','The school bus is yellow. It has big wheels.','take you to school'),
teacher:SCHIT('teacher','a teacher',['teacher'],['glasses','a green board'],'Does a teacher help you or bite you?','The teacher has glasses. She helps us learn.','help you learn'),
schoolmum:SCHIT('mum','mum',['mum','mom','mummy'],['waving','long hair'],'Is Mum waving or sleeping?','Mum is waving. She has long hair.','give you a hug'),
handup:SCHIT('boy with a question','a boy with a question',['question','boy','hand'],['one hand up'],'Is his hand up or down?','The boy has his hand up. He has a question.','ask for help'),
newkid:SCHIT('new kid','a new kid',['new','kid','boy'],['curly hair','a green bag','waving'],'Is he waving or sleeping?','The new kid has curly hair and a green bag.','be a good friend'),
classmates:SCHIT('friends','two friends',['friends','friend'],['two','smiling'],'Are they friends or sharks?','The two friends are smiling.','play together'),
spaceposter:SCHIT('space poster','a space poster',['poster','space'],['a rocket','stars'],'Is it about space or about soup?','The poster is about space. It has a rocket.','teach you about space'),
groupwork:SCHIT('group project','a group project',['group','project'],['two kids','one table'],'Are they working or sleeping?','The kids are making a project together.','be fun together'),
paintbox:SCHIT('paintbox','a paintbox',['paint','paintbox'],['eight colours','a brush'],'Is it for painting or for eating?','The paintbox has eight colours and a brush.','make a picture'),
rainbowart:SCHIT('rainbow painting','a rainbow painting',['rainbow','painting'],['six colours','a small sun'],'Is it a rainbow or a road?','The painting has a big rainbow.','make you smile'),
football:SCHIT('football','a football',['football','ball'],['black and white','round'],'Do you kick it or read it?','The football is black and white.','roll very fast'),
swing:SCHIT('swing','a swing',['swing'],['a yellow seat','high'],'Do you sit on it or drink it?','The swing has a yellow seat.','go very high'),
slide:SCHIT('slide','a slide',['slide'],['red','a ladder'],'Do you go up it or down it?','The slide is red. It has a ladder.','be very fast'),
toiletdoor:SCHIT('toilet','the toilet',['toilet','door'],['a blue door','a sign'],'Is the door blue or red?','The toilet has a blue door.','be busy at break time'),
classroom:SCHIT('classroom','a classroom',['classroom','class'],['a green board','three desks'],'Is it a classroom or a kitchen?','The classroom has a green board and three desks.','be full of kids'),
lunchtray:SCHIT('school lunch','a school lunch',['lunch','rice','soup','dal'],['rice','soup','a banana'],'Is it lunch or homework?','The lunch has rice, soup and a banana.','fill your tummy'),
lostbox:SCHIT('lost box','a lost box',['lost','box'],['full of lost things'],'Is it full or empty?','The lost box is full of lost things.','keep lost things safe'),
showtell:SCHIT('show and tell','show and tell',['show','tell','robot'],['a toy robot','proud'],'Is he holding a robot or a pizza?','The boy is showing his toy robot.','be fun for the class'),
kidnervous:SCHIT('nervous boy','a nervous boy',['nervous','worried'],['sweaty','unsure'],'Nervous or sleepy?','The boy feels nervous.','take a slow breath'),
kidproud:SCHIT('proud girl','a proud girl',['proud'],['smiling','a gold star'],'Proud or sad?','The girl feels proud.','show her star'),
kidsad:SCHIT('sad boy','a sad boy',['sad','misses','lonely'],['a tear','quiet'],'Sad or excited?','The boy feels sad.','find a friend'),
kidangry:SCHIT('angry girl','an angry girl',['angry','mad','cross'],['red cheeks','frowning'],'Angry or happy?','The girl feels angry.','use calm words'),
kidconfused:SCHIT('confused boy','a confused boy',['confused','unsure'],['question marks'],'Confused or hungry?','The boy feels confused.','ask the teacher'),
kidexcited:SCHIT('excited girl','an excited girl',['excited','happy'],['a big smile'],'Excited or bored?','The girl feels excited.','tell her friends'),
kidtired:SCHIT('tired boy','a tired boy',['tired','sleepy'],['yawning','sleepy eyes'],'Tired or angry?','The boy feels tired.','go to bed early'),
kidloud:SCHIT('upset girl','an upset girl',['upset','unhappy'],['hands on her ears'],'Upset or proud?','The girl feels upset. It is too loud.','find a quiet place')
});
/* school stickers for the gift shelf */
const SCHOOLTHINGS=['schoolbag','mathsbook','storybook','dinobox','starbox','bluebottle','redcap','spotumbrella','stripyjumper','silverkey','pencilcase','school','schoolbus','teacher','spaceposter','paintbox','rainbowart','football','swing','slide'];

/* ---- School Feelings: how the child feels and why, then what can help ---- */
const SCHFEEL=[
 {a:'kidnervous',p:['kidnervous','mathsbook'],q:'There is a maths test today. How does he feel, and why?',ch:'Is he nervous or sleepy?',m:'He feels nervous because there is a test.',r:()=>'Yes. Lots of kids feel nervous before a test.'},
 {a:'kidproud',p:['kidproud','teacher'],q:'Her teacher gave her a gold star! How does she feel, and why?',ch:'Is she proud or sad?',m:'She feels proud because she got a star.',r:()=>'Yes! She worked hard for it.'},
 {a:'kidsad',p:['kidsad','swing'],q:'His best friend is not at school today. How does he feel, and why?',ch:'Is he sad or excited?',m:'He feels sad because his friend is away.',r:()=>'Yes. It is hard when a friend is away.'},
 {a:'kidangry',p:['kidangry','slide'],q:'She was waiting, and somebody pushed in front of her! How does she feel, and why?',ch:'Is she angry or happy?',m:'She feels angry because somebody pushed in.',r:()=>'Yes. It is okay to feel angry.'},
 {a:'kidconfused',p:['kidconfused','mathsbook'],q:'He read the sum three times, and it still makes no sense. How does he feel, and why?',ch:'Is he confused or hungry?',m:'He feels confused because the maths is hard.',r:()=>'Yes. Everybody gets confused sometimes.'},
 {a:'kidexcited',p:['kidexcited','schoolbus'],q:'Tomorrow the class is going to the zoo! How does she feel, and why?',ch:'Is she excited or bored?',m:'She feels excited because of the zoo trip.',r:()=>'Yes! She wants to see the elephants.'},
 {a:'kidtired',p:['kidtired','classroom'],q:'He went to bed very late last night. How does he feel, and why?',ch:'Is he tired or angry?',m:'He feels tired because he slept too late.',r:()=>'Yes. It is hard to listen when you are sleepy.'},
 {a:'kidloud',p:['kidloud','bell'],q:'Everybody is shouting, and the bell is ringing! How does she feel, and why?',ch:'Is she upset or proud?',m:'She feels upset because it is too loud.',r:()=>'Yes. Loud noise can hurt our ears.'}
];
const SCHCOPE=[
 {a:'kidnervous',q:'He feels nervous. What can he do to feel better?',ch:'Take slow breaths or eat the test?',m:'He can take three slow breaths.'},
 {a:'kidproud',q:'She feels proud. What can she do after school?',ch:'Show her mum or hide the star?',m:'She can show the star to her mum.'},
 {a:'kidsad',q:'He feels sad without his friend. What can he do at break time?',ch:'Play with someone else or sit in a bin?',m:'He can play with another friend today.'},
 {a:'kidangry',q:'She feels angry. What can she say in a calm voice?',ch:'Please wait your turn, or happy birthday?',m:'She can say, please wait your turn.'},
 {a:'kidconfused',q:'He feels confused. What can he do?',ch:'Ask the teacher or throw the book?',m:'He can put his hand up and ask.'},
 {a:'kidexcited',q:'She feels so excited. What can she do?',ch:'Tell her friends or go to sleep?',m:'She can tell her friends about the trip.'},
 {a:'kidtired',q:'He feels so tired. What can he do tonight?',ch:'Go to bed early or stay up all night?',m:'He can go to bed early tonight.'},
 {a:'kidloud',q:'She feels upset by the noise. What can she ask for?',ch:'A quiet place or a big drum?',m:'She can ask for a quiet place.'}
];
const SCHFEELMK=(t,n)=>shuffle(SCHFEEL).flatMap(x=>[seaMulti(x,(/^She/.test(x.m)?'She':'He')+' feels ___ because ___.'),seaPeer(SCHCOPE.find(c=>c.a===x.a),x.a)]).slice(0,n);

/* ---- Lost Something: he finds a lost thing from its description, then describes the same thing himself ---- */
const SCHFIND=[
 {a:'bluebottle',p:['redbottle','bluebottle','starbox'],q:'I lost my bottle! It is blue, and it has a name on it. Which one is it?',ch:'The blue bottle or the red bottle?',r:()=>'Yes, that’s the one! Thank you.'},
 {a:'redcap',p:['redcap','greencap','silverkey'],q:'I lost my cap! It is red, with a white star. Which one is it?',ch:'The red cap or the green cap?',r:()=>'Yes, that’s it! Now the sun is not in my eyes.'},
 {a:'spotumbrella',p:['umbrella','greenbag','spotumbrella'],q:'I lost my umbrella! It is pink, and it has white spots. Which one is it?',ch:'The spotty umbrella or the yellow umbrella?',r:()=>'Yes, that’s mine! Now I will stay dry.'},
 {a:'dinobox',p:['dinobox','starbox','redbottle'],q:'I lost my lunchbox! It has a green dinosaur on it. Which one is it?',ch:'The dinosaur lunchbox or the star lunchbox?',r:()=>'Yes, that’s it! I was getting so hungry.'},
 {a:'purplebag',p:['greenbag','pinkbook','purplebag'],q:'I lost my school bag! It is purple, with two pockets. Which one is it?',ch:'The purple bag or the green bag?',r:()=>'Yes! All my books are inside.'},
 {a:'stripyjumper',p:['bluejumper','stripyjumper','greencap'],q:'I lost my jumper! It is orange, with blue stripes. Which one is it?',ch:'The stripy jumper or the blue jumper?',r:()=>'Yes, that’s mine! It is so warm.'},
 {a:'greenbook',p:['greenbook','goldkey','pinkbook'],q:'I lost my notebook! It is green, with a cat on it. Which one is it?',ch:'The green notebook or the pink notebook?',r:()=>'Yes! My drawings are in there.'},
 {a:'silverkey',p:['goldkey','silverkey','redcap'],q:'I lost my key! It is small and silver. Which one is it?',ch:'The silver key or the gold key?',r:()=>'Yes! Now I can open my door.'}
];
SCHFIND.forEach(x=>{x.m='It’s the '+IT[x.a].n+'.'});
const SCHTELL=[
 {a:'bluebottle',q:'Now you lost this bottle! What does it look like?',m:'It is blue, and it has a name.'},
 {a:'redcap',q:'Now you lost this cap! What does it look like?',m:'It is red, with a white star.'},
 {a:'spotumbrella',q:'Now you lost this umbrella! What does it look like?',m:'It is pink, with big white spots.'},
 {a:'dinobox',q:'Now you lost this lunchbox! What does it look like?',m:'It is yellow, with a green dinosaur.'},
 {a:'purplebag',q:'Now you lost this bag! What does it look like?',m:'It is purple, with two big pockets.'},
 {a:'stripyjumper',q:'Now you lost this jumper! What does it look like?',m:'It is orange, with blue stripes.'},
 {a:'greenbook',q:'Now you lost this notebook! What does it look like?',m:'It is green, with a cat on it.'},
 {a:'silverkey',q:'Now you lost this key! What does it look like?',m:'It is small, and it is silver.'}
];
const SCHFINDMK=(t,n)=>shuffle(SCHFIND).flatMap(x=>[seaMulti(x,'It’s the ___ ___.'),seaPeer(SCHTELL.find(c=>c.a===x.a),x.a)]).slice(0,n);

/* ---- Tell Mum About My Day: tell the day in order, then answer one of Mum's questions ---- */
const SCHDAYS=[
 {s:[[['mathsbook','teacher'],'arrow'],[['football','classmates'],'heart'],[['schoolbus'],'arrow']],l:['First, we had maths with our teacher.','Then, I played football with my friends.','Last, I came home on the school bus.']},
 {s:[[['paintbox','water'],'bang'],[['classmates'],'heart'],[['rainbowart'],'heart']],l:['First, I spilled water on my painting.','Then, my friend gave me some new paper.','Last, we painted a big rainbow together.']},
 {s:[[['dinobox'],'bang'],[['handup','teacher'],'q'],[['samosa'],'heart']],l:['First, I could not open my lunchbox.','Then, I asked my teacher for help.','Last, I ate my samosa and smiled.']},
 {s:[[['spotumbrella'],'bang'],[['classroom'],'arrow'],[['slide','swing'],'heart']],l:['First, it started to rain at break time.','Then, we played a fun game inside.','Last, the sun came out and we ran outside.']},
 {s:[[['newkid','school'],'arrow'],[['swing','slide'],'arrow'],[['banana'],'heart']],l:['First, a new boy came to our class.','Then, I showed him the playground.','Last, he shared his banana with me.']}
];
const SCHMUM=[
 {p:['swing','lunchtray'],q:'Now Mum asks: What was the best part of your day?',ch:'Was it playing outside or eating lunch?',st:'The best part was ___.',keys:[],m:'The best part was playing outside.'},
 {p:['mathsbook','storybook'],q:'Now Mum asks: What was hard today?',ch:'Was maths hard, or was reading hard?',st:'___ was hard.',keys:[],m:'Maths was hard, but I tried.'},
 {p:['classmates','newkid'],q:'Now Mum asks: Who did you play with?',ch:'Your friend or a giraffe?',st:'I played with ___.',keys:[],m:'I played with my best friend.'},
 {p:['lunchtray','banana'],q:'Now Mum asks: What did you eat at school?',ch:'Rice and soup, or an old sock?',st:'I ate ___.',keys:[],m:'I ate rice and soup for lunch.'}
];

/* ---- Ask the Teacher ---- */
const ASKCHATS=[
 {t:'A tricky maths sum',i:'mathsbook',turns:[
  {q:'I am the teacher. Look, nine times six. Do you understand it?',st:'No, ___.',ch:'Do you understand, or not yet?',m:'No, I don’t understand it yet.',r:a=>'Thank you for telling me. That helps me teach you.'},
  {ask:'You can ask me: Can you explain it again?',st:'Can you explain it again?',reply:'Of course! Nine groups of six. Let’s draw them.'},
  {q:'How is it now? Is it better, or do you need more help?',st:'It is ___. / I need ___.',ch:'Is it better, or do you need more help?',m:'It is much better now, thank you.',r:a=>'Thank you for telling me.'},
  {q:'What can you do next time a sum is hard?',st:'I can ___.',ch:'Ask for help or hide your book?',m:'I can put my hand up and ask.',r:a=>'I am always happy to help.'}]},
 {t:'A teacher who talks too fast',i:'teacher',turns:[
  {q:'Open your books, page ten, sums one to five, then read, then draw! Did you get all that?',st:'Sorry, ___.',ch:'Was that too fast, or just right?',m:'Sorry, that was too fast for me.',r:a=>'Okay. I will slow down.'},
  {ask:'Now ask me: What do I do first?',st:'What do I do first?',reply:'First, open your book at page ten. Just that.'},
  {q:'Would it help if I write the steps on the board?',st:'Yes, ___.',ch:'Yes, please, or no, thank you?',m:'Yes, please write it on the board.',r:a=>'Okay. You can look at the board any time.'},
  {q:'How do you feel about your work now?',st:'I feel ___.',ch:'Ready, or still unsure?',m:'I feel ready to start my work.',r:a=>'Thank you for telling me. Take your time.'}]},
 {t:'A missing pencil',i:'pencilcase',turns:[
  {q:'I am the teacher. Everybody is writing, but you stopped. What is wrong?',st:'I don’t have ___.',ch:'Is it your pencil or your pillow?',m:'I don’t have a pencil today.',r:a=>'That is okay. It happens to everyone.'},
  {ask:'You can ask me: Can I borrow a pencil?',st:'Can I borrow a pencil?',reply:'Yes, of course! Here is a sharp one.'},
  {q:'Here you go. What do you say?',st:'Thank you, ___.',ch:'Thank you, or good night?',m:'Thank you. I will give it back.',r:a=>'You’re welcome!'},
  {q:'The lesson is over. What do you say when you give it back?',st:'Here is ___.',ch:'Here is your pencil, or here is your elephant?',m:'Here is your pencil back, thank you.',r:a=>'Thank you for remembering!'}]}
];
/* ---- I Need Help: telling a grown-up what he needs ---- */
const NEEDCHATS=[
 {t:'Needing the toilet',i:'toiletdoor',turns:[
  {q:'I am the teacher. You are wiggling in your chair! What do you need?',st:'I need ___.',ch:'The toilet or a trophy?',m:'I need to go to the toilet.',r:a=>'Thank you for telling me.'},
  {ask:'You can ask me: Can I go to the toilet?',st:'Can I go to the toilet?',reply:'Yes, you can go now.'},
  {q:'Do you know where it is?',st:'No, ___.',ch:'Do you know, or can I show you?',m:'No, can you show me, please?',r:a=>'It is the blue door, next to the stairs.'},
  {q:'You are back! What did you do with the soap?',st:'I washed ___.',ch:'Did you wash your hands or your shoes?',m:'I washed my hands with the soap.',r:a=>'Okay! Let’s go back to our work.'}]},
 {t:'Feeling sick at school',i:'thermometer',turns:[
  {q:'I am the teacher. You look very quiet today. How do you feel?',st:'I feel ___.',ch:'Do you feel sick or fine?',m:'I feel sick, and I want to rest.',r:a=>'Thank you for telling me.'},
  {q:'Does something hurt? Where?',st:'My ___ hurts.',ch:'Your tummy or your head?',m:'It hurts here, in my tummy.',r:a=>'Okay. You can sit down here with me.'},
  {ask:'You can ask me: Can you call my mum?',st:'Can you call my mum?',reply:'Yes. I am calling her now.'},
  {q:'Mum is coming. What do you need while you wait?',st:'I need ___.',ch:'Some water or a loud drum?',m:'I need some cold water, please.',r:a=>'Okay. I will get it for you.'}]},
 {t:'A very noisy classroom',i:'headphones',turns:[
  {q:'It is so loud in here today! How is it for you?',st:'It is ___.',ch:'Too loud or just right?',m:'It is too loud for my ears.',r:a=>'Thank you for telling me.'},
  {q:'What could help you?',st:'___ could help me.',ch:'Headphones or a ringing bell?',cp:['headphones','bell'],m:'My headphones could help me now.',r:a=>'Okay, let’s try that.'},
  {ask:'You can also ask me: Can I have a break?',st:'Can I have a break?',reply:'Yes. You can sit in the reading corner for five minutes.'},
  {q:'Are you ready to come back, or do you need more time?',st:'I need ___. / I am ___.',ch:'Are you ready, or do you need more time?',m:'I need two more minutes, please.',r:a=>'No problem. Thank you for telling me.'}]},
 {t:'A forgotten book',i:'mathsbook',turns:[
  {q:'I am the teacher. It is time for maths! Where is your book?',st:'I forgot ___.',ch:'Did you forget it, or did a shark take it?',m:'I’m sorry, I forgot my book today.',r:a=>'That is okay. Everyone forgets things.'},
  {q:'Where do you think it is?',st:'I think ___.',ch:'At home or on the moon?',m:'I think it is on my bed.',r:a=>'Okay. You can look for it after school.'},
  {ask:'You can ask me: Can we share a book?',st:'Can we share a book?',reply:'Good idea! Sit together and share.'},
  {q:'What can help you remember tomorrow?',st:'I can ___.',ch:'Write a note or take a nap?',m:'I can write a note for my bag.',r:a=>'That is a plan!'}]}
];
/* ---- New Kid: saying hello, showing someone around, and being the new one ---- */
const NEWCHATS=[
 {t:'Saying hello to a new kid',i:'newkid',turns:[
  {q:'I am the new kid. I don’t know anybody here. What do you say to me?',st:'Hi, ___.',ch:'Hi, welcome, or go away?',m:'Hi, and welcome to our class!',r:a=>'Oh, hi! Thank you for talking to me.'},
  {ask:'Now ask me: What is your name?',st:'What is your name?',reply:'My name is Kabir. I just moved here.'},
  {ask:'Now ask me: Do you want to play?',st:'Do you want to play?',reply:'Yes, please! I love football.'},
  {q:'Where can we play?',st:'We can play ___.',ch:'In the playground or on the roof?',m:'We can play in the big playground.',r:a=>'Okay! Let’s go.'}]},
 {t:'Showing a new friend around',i:'school',who:'newkid',turns:[
  {q:'I am new, and this school is so big! Where do we eat lunch?',st:'We eat ___.',ch:'In the canteen or in a tree?',m:'We eat our lunch in the canteen.',r:a=>'Okay. I am already hungry!'},
  {ask:'Now ask me: What do you like to eat?',st:'What do you like to eat?',reply:'I like dosa. My grandma makes the best ones.'},
  {q:'What is our teacher like?',st:'Our teacher is ___.',ch:'Kind or grumpy?',m:'Our teacher is kind and funny.',r:a=>'Thank you, that is good to know.'},
  {q:'I might get lost. What can we do?',st:'You can ___.',ch:'Can I walk with you, or shall I ask a pigeon?',m:'You can walk to class with me.',r:a=>'Thank you. You are a good friend.'}]},
 {t:'Being the new kid',i:'classmates',turns:[
  {q:'Now you are the new kid! Hi, welcome! How do you feel today?',st:'I feel ___.',ch:'Nervous or excited?',m:'I feel a little bit nervous today.',r:a=>'Thank you for telling me. I was nervous on my first day.'},
  {q:'What do you like to do?',st:'I like ___.',ch:'Football or painting?',cp:['football','paintbox'],m:'I like to paint funny animals.',r:a=>'That sounds fun. We can do it together!'},
  {ask:'Now ask me: Can I sit with you?',st:'Can I sit with you?',reply:'Of course! Here, next to me.'},
  {q:'School is over. What do you say to your new friend?',st:'See you ___.',ch:'See you tomorrow, or see you on the moon?',m:'Bye! See you tomorrow at school!',r:a=>'Bye bye! That was a good first day.'}]}
];
/* ---- Group Project: sharing ideas and taking turns ---- */
const GROUPCHATS=[
 {t:'Making a space poster',i:'spaceposter',turns:[
  {q:'We are making a poster about space. What is your idea?',st:'We could ___.',ch:'Draw a rocket or bake a cake?',cp:['rocket','cake'],m:'We could draw a very big rocket.',r:a=>'Thank you for your idea!'},
  {ask:'Now ask me: What do you think?',st:'What do you think?',reply:'I think we need lots of stars too.'},
  {q:'One of us can draw, and one of us can write. What do you want to do?',st:'I want to ___.',ch:'Draw or write?',m:'I will draw, and you can write.',r:a=>'Okay. I will do the other job.'},
  {q:'Look, our poster is finished! What can you say to the group?',st:'We ___!',ch:'We did it, or we lost it?',m:'We did it! Our poster looks great.',r:a=>'High five, team!'}]},
 {t:'Sharing one paintbox',i:'paintbox',turns:[
  {q:'I have the paintbox, and you want it too. What can you ask me?',st:'Can I ___?',ch:'Can I try, or can I fly?',m:'Can I try it when you finish?',r:a=>'Yes! I need one more minute.'},
  {q:'What can you do while you wait?',st:'I can ___.',ch:'Choose a colour or shout?',m:'I can choose my favourite colour first.',r:a=>'Okay. I am nearly finished.'},
  {q:'Here you go. Now it is your turn! What will you paint?',st:'I will paint ___.',ch:'A blue whale or a robot?',cp:['whale','robot'],m:'I will paint a big blue whale.',r:a=>'I want to see it when it is finished!'},
  {ask:'You are finished now. Ask me: Do you want a turn?',st:'Do you want a turn?',reply:'Yes, please! Thank you for sharing.'}]},
 {t:'Two different ideas for a project',i:'groupwork',turns:[
  {q:'You want to make a volcano, but I want to make a robot. What can we do?',st:'We can ___.',ch:'Try both ideas, or have a fight?',m:'We can make a robot and a volcano.',r:a=>'Okay, let’s try that!'},
  {q:'We were all talking, so nobody heard you. What can you say?',st:'Please ___.',ch:'Please listen, or never mind?',m:'Please listen, I have a good idea.',r:a=>'Sorry! We are listening now.'},
  {ask:'Now ask me: Do you like my idea?',st:'Do you like my idea?',reply:'Yes, I do! Let’s try it.'},
  {q:'Now the group is going too fast for you. What can you ask?',st:'Can we ___?',ch:'Can we slow down, or can we fly?',m:'Can we go a bit slower, please?',r:a=>'Sure. Thank you for telling us.'}]}
];
/* ---- Playground Problem: standing up for himself in a calm voice, and getting a grown-up ---- */
const PLAYCHATS=[
 {t:'Someone took your ball',i:'football',turns:[
  {q:'I took your ball, and I am running away with it! What do you say?',st:'Please ___.',ch:'Please give it back, or here is my shoe?',m:'Please give me my ball back.',r:a=>'But I want to play with it.'},
  {q:'I still have your ball. Is that fair?',st:'No, ___.',ch:'Is it fair or not fair?',m:'No, that’s not fair. I was playing.',r:a=>'Oh, I did not think about that. Here is your ball.'},
  {q:'I am sorry I took it. What should I do next time?',st:'Next time, ___.',ch:'Ask you first, or take it again?',m:'Next time, please ask me first.',r:a=>'Okay. Thank you for telling me.'},
  {ask:'Now ask me: Shall we play together?',st:'Shall we play together?',reply:'Yes! You can kick first.'}]},
 {t:'Waiting for the slide',i:'slide',turns:[
  {q:'You are next in the line, but I step in front of you. What do you say?',st:'Excuse me, ___.',ch:'Is it your turn, or is it bedtime?',m:'Excuse me, I think it’s my turn.',r:a=>'Oh, sorry! I did not see the line.'},
  {q:'Now somebody pushes you. What can you say in a strong voice?',st:'Stop, ___.',ch:'Stop, or do it again?',m:'Stop! I don’t like it when you push.',r:a=>'You can always say stop.'},
  {q:'What if they don’t stop? Who can help you?',st:'I can tell ___.',ch:'A teacher or a tree?',m:'I can go and tell a teacher.',r:a=>'Yes, a grown-up can always help you.'},
  {ask:'Now I am the teacher. Ask me: Can you help us, please?',st:'Can you help us, please?',reply:'Yes, I am here. Let’s talk about it together.'}]},
 {t:'Feeling left out',i:'swing',turns:[
  {q:'Everybody is playing, and you are sitting alone. How do you feel?',st:'I feel ___.',ch:'Left out or sleepy?',m:'I feel sad and a bit left out.',r:a=>'Thank you for telling me.'},
  {q:'You can come and ask us! What can you say?',st:'Can I ___?',ch:'Can I play, or can I eat the swing?',m:'Can I play this game with you?',r:a=>'Yes, come on! We are playing tag.'},
  {ask:'Now ask me: How do we play?',st:'How do we play?',reply:'I run after you. If I touch you, it is your turn to run.'},
  {q:'Phew! Do you want to play more or have a rest?',st:'I want to ___.',ch:'Play more or have a rest?',m:'I want to rest for a bit.',r:a=>'Okay. You can choose.'}]}
];
/* ---- Show and Tell: talking about one thing to the class ---- */
const SHOWCHATS=[
 {t:'A toy robot',i:'robot',turns:[
  {q:'It is your turn for show and tell! What did you bring today?',st:'I brought ___.',ch:'A robot or a real lion?',m:'I brought my favourite toy robot today.',r:a=>'Ooh, everybody wants to see it!'},
  {q:'What does it look like?',st:'It is ___.',ch:'Is it blue or pink?',m:'It is blue, with a red light.',r:a=>'Now we can all picture it.'},
  {q:'What can it do?',st:'It can ___.',ch:'Walk and talk, or cook dinner?',m:'It can walk and talk to me.',r:a=>'Wow, thank you for telling us!'},
  {ask:'Now ask the class: Do you have any questions?',st:'Do you have any questions?',reply:'No questions. We just love your robot!'}]},
 {t:'A shell from the beach',i:'seashell',turns:[
  {q:'Good morning! What do you want to show us?',st:'I want to show you ___.',ch:'A seashell or a sandwich?',m:'I want to show you my seashell.',r:a=>'Thank you for bringing it!'},
  {q:'Where did you find it?',st:'I found it ___.',ch:'At the beach or at the shop?',m:'I found it on a sunny beach.',r:a=>'That sounds like a nice day.'},
  {q:'Why do you like it?',st:'Because ___.',ch:'Is it pretty, or is it tasty?',m:'Because it is pretty and very smooth.',r:a=>'Thank you for telling us why.'},
  {ask:'Now ask us: Do you want a closer look?',st:'Do you want a closer look?',reply:'Yes, please! We will be very careful.'}]},
 {t:'A talk about elephants',i:'elephant',turns:[
  {q:'Today you are the expert! What is your talk about?',st:'It is about ___.',ch:'Elephants or socks?',m:'My talk is about very big elephants.',r:a=>'Great! We are all listening.'},
  {q:'What do elephants look like?',st:'Elephants have ___.',ch:'A long trunk or long wings?',m:'Elephants have big ears and a trunk.',r:a=>'That is interesting!'},
  {q:'What do elephants eat?',st:'They eat ___.',ch:'Leaves or pizza?',m:'They eat grass, leaves and sweet fruit.',r:a=>'They must be very hungry!'},
  {q:'Your talk is finished, and everybody claps. What do you say?',st:'Thank you ___.',ch:'Thank you for listening, or go to sleep?',m:'Thank you all for listening to me!',r:a=>'Hooray! Well done for talking to the whole class.'}]}
];

/* the sentences above in 2, 3, 4 and 5 words, for the words-per-sentence setting.
   From 3 words up every line is a short but complete sentence or a natural answer, never a sentence with words dropped.
   "What is your name?" and "What do you like to eat?" are in Hero Academy too, and use the short versions kept there. */
const SCHOOLTALKLEN={
'He feels nervous because there is a test.':['He’s nervous.','He feels nervous.','He feels very nervous.','He’s nervous about the test.'],
'She feels proud because she got a star.':['She’s proud.','She feels proud.','She feels very proud.','She’s proud of her star.'],
'He feels sad because his friend is away.':['He’s sad.','He feels sad.','He feels very sad.','He’s sad without his friend.'],
'She feels angry because somebody pushed in.':['She’s angry.','She feels angry.','She feels very angry.','She’s angry because somebody pushed.'],
'He feels confused because the maths is hard.':['He’s confused.','He feels confused.','He feels very confused.','He’s confused because it’s hard.'],
'She feels excited because of the zoo trip.':['She’s excited.','She feels excited.','She feels very excited.','She’s excited about the trip.'],
'He feels tired because he slept too late.':['He’s tired.','He feels tired.','He feels very tired.','He’s tired from last night.'],
'She feels upset because it is too loud.':['She’s upset.','She feels upset.','She feels very upset.','She’s upset because it’s loud.'],
'He can take three slow breaths.':['Slow breaths.','Take slow breaths.','He takes slow breaths.','He can take slow breaths.'],
'She can show the star to her mum.':['Show Mum.','Show her mum.','She shows her mum.','She can show her mum.'],
'He can play with another friend today.':['Another friend.','Find another friend.','He finds another friend.','He can find another friend.'],
'She can say, please wait your turn.':['Please wait.','Wait your turn.','Please wait your turn.','Excuse me, wait your turn.'],
'He can put his hand up and ask.':['Ask someone.','Ask the teacher.','He asks the teacher.','He can ask the teacher.'],
'She can tell her friends about the trip.':['Tell friends.','Tell her friends.','She tells her friends.','She can tell her friends.'],
'He can go to bed early tonight.':['Sleep early.','He sleeps early.','He can sleep early.','He can sleep early tonight.'],
'She can ask for a quiet place.':['Quiet place.','A quiet place.','Find a quiet place.','She needs a quiet place.'],
'It is blue, and it has a name.':['It’s blue.','It is blue.','It’s a blue bottle.','It is a blue bottle.'],
'It is red, with a white star.':['It’s red.','It is red.','It’s a red cap.','It has a white star.'],
'It is pink, with big white spots.':['It’s spotty.','It has spots.','It has white spots.','It has big white spots.'],
'It is yellow, with a green dinosaur.':['It’s yellow.','It is yellow.','It has a dinosaur.','It has a green dinosaur.'],
'It is purple, with two big pockets.':['It’s purple.','It is purple.','It’s a purple bag.','It has two big pockets.'],
'It is orange, with blue stripes.':['It’s stripy.','It has stripes.','It has blue stripes.','It is orange and stripy.'],
'It is green, with a cat on it.':['It’s green.','It is green.','It has a cat.','It’s green with a cat.'],
'It is small, and it is silver.':['It’s silver.','It is silver.','It’s a silver key.','It is small and silver.'],
'First, we had maths with our teacher.':['Maths first.','We had maths.','First, we had maths.','First, we had maths class.'],
'Then, I played football with my friends.':['Played football.','I played football.','Then, I played football.','Then, we all played football.'],
'Last, I came home on the school bus.':['Came home.','I came home.','Last, I came home.','Last, I took the bus.'],
'First, I spilled water on my painting.':['Water spilled!','I spilled water.','First, I spilled water.','First, I spilled some water.'],
'Then, my friend gave me some new paper.':['Friend helped.','My friend helped.','My friend helped me.','Then, my friend helped me.'],
'Last, we painted a big rainbow together.':['We painted.','We painted together.','We painted a rainbow.','Last, we painted a rainbow.'],
'First, I could not open my lunchbox.':['Stuck lunchbox!','It was stuck.','My lunchbox was stuck.','First, my lunchbox was stuck.'],
'Then, I asked my teacher for help.':['I asked.','I asked her.','I asked for help.','Then, I asked for help.'],
'Last, I ate my samosa and smiled.':['Yummy samosa!','I ate lunch.','I ate my samosa.','Last, I ate my samosa.'],
'First, it started to rain at break time.':['It rained.','It rained hard.','First, it rained hard.','First, it started to rain.'],
'Then, we played a fun game inside.':['Played inside.','We played inside.','Then, we played inside.','Then, we all played inside.'],
'Last, the sun came out and we ran outside.':['Sunny again!','We ran outside.','Last, we ran outside.','Last, we all ran outside.'],
'First, a new boy came to our class.':['New boy!','A boy came.','A new boy came.','First, a new boy came.'],
'Then, I showed him the playground.':['Showed him.','I showed him.','I showed him around.','Then, I showed him around.'],
'Last, he shared his banana with me.':['He shared.','We shared bananas.','He shared his banana.','Last, he shared his banana.'],
'The best part was playing outside.':['Playing outside!','I played outside.','I loved playing outside.','The best part was playing.'],
'Maths was hard, but I tried.':['Hard maths.','Maths was hard.','Maths was very hard.','Maths was hard for me.'],
'I played with my best friend.':['My friend.','With my friend.','I played with friends.','I played with my friend.'],
'I ate rice and soup for lunch.':['Some rice.','Rice and soup.','I ate some rice.','I ate rice and soup.'],
'No, I don’t understand it yet.':['Not yet.','I don’t understand.','I don’t understand it.','No, I don’t understand it.'],
'Can you explain it again?':['Again, please?','Explain again, please?','Can you explain again?','Can you explain it again?'],
'It is much better now, thank you.':['Better now.','It’s better now.','It is better now.','It’s better now, thank you.'],
'I can put my hand up and ask.':['Ask you.','I can ask.','I can ask you.','I can ask for help.'],
'Sorry, that was too fast for me.':['Too fast.','That’s too fast.','That was too fast.','Sorry, that was too fast.'],
'What do I do first?':['What first?','What comes first?','What do I do?','What do I do first?'],
'Yes, please write it on the board.':['Yes, please.','Please write it.','Yes, please write it.','Please write it for me.'],
'I feel ready to start my work.':['I’m ready.','I feel ready.','I feel ready now.','I feel ready to start.'],
'I don’t have a pencil today.':['No pencil.','My pencil’s lost.','I need a pencil.','I don’t have a pencil.'],
'Can I borrow a pencil?':['Pencil, please?','A pencil, please?','Can I borrow one?','Can I borrow a pencil?'],
'Thank you. I will give it back.':['Thank you!','Thank you, teacher!','Thank you very much!','Thank you for the pencil!'],
'Here is your pencil back, thank you.':['Your pencil.','Here’s your pencil.','Here is your pencil.','Here is your pencil back.'],
'I need to go to the toilet.':['Toilet, please.','The toilet, please.','I need the toilet.','I need the toilet, please.'],
'Can I go to the toilet?':['Toilet, please?','Can I go?','Can I go, please?','Can I use the toilet?'],
'No, can you show me, please?':['Show me.','Please show me.','Can you show me?','Can you show me, please?'],
'I washed my hands with the soap.':['My hands.','Washed my hands.','I washed my hands.','I washed my hands well.'],
'I feel sick, and I want to rest.':['I’m sick.','I feel sick.','I feel very sick.','I feel a bit sick.'],
'It hurts here, in my tummy.':['My tummy.','My tummy hurts.','My tummy really hurts.','My tummy hurts a lot.'],
'Can you call my mum?':['Call Mum?','Call Mum, please?','Please call my mum?','Can you call my mum?'],
'I need some cold water, please.':['Some water.','Some water, please.','I need some water.','I need some water, please.'],
'It is too loud for my ears.':['Too loud!','It’s too loud.','It is too loud.','It’s too loud for me.'],
'My headphones could help me now.':['My headphones.','I want headphones.','I need my headphones.','My headphones can help me.'],
'Can I have a break?':['Break, please?','A break, please?','Is a break okay?','Can I have a break?'],
'I need two more minutes, please.':['Not yet.','Two more minutes.','I need more time.','I need two more minutes.'],
'I’m sorry, I forgot my book today.':['I forgot.','I forgot it.','I forgot my book.','Sorry, I forgot my book.'],
'I think it is on my bed.':['At home.','It’s at home.','It is at home.','I think it’s at home.'],
'Can we share a book?':['Share, please?','Can we share?','Can we share one?','Can we share a book?'],
'I can write a note for my bag.':['A note.','Write a note.','I’ll write a note.','I can write a note.'],
'Hi, and welcome to our class!':['Hi there!','Hi, new friend!','Welcome to our class!','Hi, welcome to our class!'],
'Do you want to play?':['Play together?','Want to play?','Want to play together?','Do you want to play?'],
'We can play in the big playground.':['The playground.','In the playground.','We can play outside.','We play in the playground.'],
'We eat our lunch in the canteen.':['The canteen.','In the canteen.','It’s in the canteen.','We eat in the canteen.'],
'Our teacher is kind and funny.':['Very kind.','She’s very kind.','Our teacher is kind.','Our teacher is very kind.'],
'You can walk to class with me.':['With me!','Walk with me.','Come walk with me.','You can walk with me.'],
'I feel a little bit nervous today.':['I’m nervous.','I feel nervous.','I’m a bit nervous.','I feel a bit nervous.'],
'I like to paint funny animals.':['Painting animals.','I like painting.','I like to paint.','I like to paint animals.'],
'Can I sit with you?':['Sit together?','Can I sit?','Can I sit here?','Can I sit with you?'],
'Bye! See you tomorrow at school!':['See you!','See you tomorrow!','Bye, see you tomorrow!','See you tomorrow, my friend!'],
'We could draw a very big rocket.':['A rocket!','Draw a rocket.','Let’s draw a rocket.','We could draw a rocket.'],
'What do you think?':['Your idea?','What’s your idea?','What do you think?','What do you think now?'],
'I will draw, and you can write.':['I’ll draw.','I will draw.','I will draw it.','I will draw the rocket.'],
'We did it! Our poster looks great.':['Great work!','We did it!','We really did it!','We did it all together!'],
'Can I try it when you finish?':['My turn?','Can I try?','Can I try next?','Can I have a turn?'],
'I can choose my favourite colour first.':['I’ll wait.','I can wait.','I’ll choose a colour.','I can choose a colour.'],
'I will paint a big blue whale.':['Blue whale.','A blue whale.','I’ll paint a whale.','I will paint a whale.'],
'Do you want a turn?':['Your turn?','Want a turn?','Is it your turn?','Do you want a turn?'],
'We can make a robot and a volcano.':['Both ideas!','Let’s do both.','We can do both.','We can try both ideas.'],
'Please listen, I have a good idea.':['Please listen!','Wait, please listen!','I have an idea.','Please listen to my idea.'],
'Do you like my idea?':['Like it?','You like it?','Do you like it?','Do you like my idea?'],
'Can we go a bit slower, please?':['Slower, please.','Go slower, please.','Can we slow down?','Can we go slower, please?'],
'Please give me my ball back.':['My ball!','That’s my ball!','Give it back, please.','Please give my ball back.'],
'No, that’s not fair. I was playing.':['Not fair!','That’s not fair.','That is not fair.','No, that is not fair.'],
'Next time, please ask me first.':['Ask first.','Ask me first.','Please ask me first.','Please ask me next time.'],
'Shall we play together?':['Play together?','Shall we play?','Shall we play together?','Shall we play together now?'],
'Excuse me, I think it’s my turn.':['My turn.','It’s my turn.','It is my turn.','Excuse me, it’s my turn.'],
'Stop! I don’t like it when you push.':['Stop that!','Please stop that!','I don’t like that!','Stop, I don’t like that!'],
'I can go and tell a teacher.':['A teacher.','Tell a teacher.','I’ll tell a teacher.','I can tell a teacher.'],
'Can you help us, please?':['Help us!','Please help us!','Can you help us?','Can you help us, please?'],
'I feel sad and a bit left out.':['I’m sad.','I feel sad.','I feel left out.','I feel a bit sad.'],
'Can I play this game with you?':['Me too?','Can I play?','Can I play too?','Can I play with you?'],
'How do we play?':['How, please?','What’s the game?','How do we play?','How do we play this?'],
'I want to rest for a bit.':['A rest.','I’ll rest now.','I need a rest.','I want to rest now.'],
'I brought my favourite toy robot today.':['My robot.','My toy robot.','I brought my robot.','I brought my toy robot.'],
'It is blue, with a red light.':['It’s blue.','It is blue.','It is very blue.','It has a red light.'],
'It can walk and talk to me.':['It walks.','It can walk.','It can walk fast.','It can walk and talk.'],
'Do you have any questions?':['Any questions?','Got any questions?','Are there any questions?','Do you have any questions?'],
'I want to show you my seashell.':['My seashell.','Here’s my seashell.','This is my seashell.','I have a pretty seashell.'],
'I found it on a sunny beach.':['The beach.','On the beach.','It’s from the beach.','It was on the beach.'],
'Because it is pretty and very smooth.':['It’s pretty.','Because it’s pretty.','Because it is pretty.','Because it is so pretty.'],
'Do you want a closer look?':['Closer look?','Want a look?','Want a closer look?','Do you want a look?'],
'My talk is about very big elephants.':['About elephants.','It’s about elephants.','It is about elephants.','My talk is about elephants.'],
'Elephants have big ears and a trunk.':['Big ears.','A long trunk.','Elephants have big ears.','Elephants have very big ears.'],
'They eat grass, leaves and sweet fruit.':['Green leaves.','They eat leaves.','They eat green leaves.','They eat leaves and fruit.'],
'Thank you all for listening to me!':['Thanks, everyone!','Thank you, everyone!','Thank you for listening!','Thank you all for listening!']
};
/* "It's the blue bottle." in every length */
SCHFIND.forEach(x=>{const n=IT[x.a].n;SCHOOLTALKLEN[x.m]=[Cap(n)+'.','The '+n+'.','It’s the '+n+'.','It is the '+n+'.']});

/* ---- backgrounds: the classroom, the playground, the canteen, and home before and after school ---- */
const SCHOOLSCN={};
function schoolScene(k){if(SCHOOLSCN[k])return SCHOOLSCN[k];
 const win=x=>'<rect x="'+x+'" y="120" width="260" height="260" rx="14" fill="#bfe6ff" stroke="#fff" stroke-width="18"/><path d="M'+(x+130)+' 120v260M'+x+' 250h260" stroke="#fff" stroke-width="12"/>';
 const cloud=(x,y)=>'<g fill="#fff"><ellipse cx="'+x+'" cy="'+y+'" rx="120" ry="38"/><ellipse cx="'+(x+66)+'" cy="'+(y-28)+'" rx="76" ry="40"/></g>';
 const tree=(x,y)=>'<rect x="'+(x-16)+'" y="'+y+'" width="32" height="190" fill="#8a5a35"/><circle cx="'+x+'" cy="'+(y-40)+'" r="110" fill="#3d9455"/><circle cx="'+(x-36)+'" cy="'+(y-74)+'" r="54" fill="#5bb873"/>';
 const B={
  class:()=>'<rect width="1600" height="1000" fill="#fff4d8"/>'+win(90)+win(1250)+'<rect x="450" y="110" width="700" height="330" rx="12" fill="#2f7a55" stroke="#9a6136" stroke-width="24"/><path d="M500 180h200M500 230h130" stroke="#ffffff66" stroke-width="10" stroke-linecap="round"/><path d="'+OSTARP(1060,200,36)+'" fill="#ffe99a88"/><rect y="700" width="1600" height="300" fill="#dcae78"/><path d="M0 704h1600" stroke="#b9863a" stroke-width="16"/><g stroke="#cb9a62" stroke-width="6"><path d="M0 800h1600M0 900h1600"/></g>',
  playground:()=>'<rect width="1600" height="1000" fill="#c9ecff"/><circle cx="1360" cy="140" r="78" fill="#ffd23f"/>'+cloud(300,150)+cloud(940,110)+'<g><rect x="520" y="380" width="560" height="320" fill="#ffe3b3"/><path d="M490 390l60-90h500l60 90z" fill="#e8636b"/>'+[570,680,870,980].map(x=>'<rect x="'+x+'" y="450" width="56" height="70" rx="6" fill="#9adcff"/><rect x="'+x+'" y="570" width="56" height="70" rx="6" fill="#9adcff"/>').join('')+'<rect x="760" y="560" width="80" height="140" fill="#8a5a35"/></g>'+tree(180,520)+tree(1430,520)+'<rect y="690" width="1600" height="310" fill="#8fd07e"/><ellipse cx="800" cy="860" rx="620" ry="90" fill="#a5dc93"/>',
  canteen:()=>'<rect width="1600" height="1000" fill="#ffeedd"/><g fill="#ffe0c2">'+[...Array(8)].map((_,i)=>'<rect x="'+i*200+'" y="0" width="100" height="700"/>').join('')+'</g><rect x="360" y="70" width="880" height="110" rx="20" fill="#e8636b"/>'+TT(800,148,'CANTEEN',74,'#fff')+'<rect x="0" y="600" width="1600" height="110" fill="#c3cad6"/><path d="M0 600h1600" stroke="#fff" stroke-width="14"/><rect y="700" width="1600" height="300" fill="#f4bd8a"/><path d="M0 704h1600" stroke="#d8955a" stroke-width="16"/>',
  home:()=>'<rect width="1600" height="1000" fill="#eee6ff"/><g stroke="#e2d6fb" stroke-width="10">'+[1,2,3,4,5,6,7].map(i=>'<path d="M'+i*200+' 0v700"/>').join('')+'</g>'+win(110)+'<rect x="1240" y="180" width="230" height="520" rx="8" fill="#c98a4a" stroke="#8a5a35" stroke-width="14"/><circle cx="1430" cy="450" r="16" fill="#ffd23f"/><g><path d="M600 330h400" stroke="#9a6136" stroke-width="20" stroke-linecap="round"/><rect x="640" y="240" width="40" height="82" fill="#e8636b"/><rect x="684" y="226" width="34" height="96" fill="#5db4ee"/><rect x="722" y="248" width="44" height="74" fill="#8fd07e"/><circle cx="900" cy="284" r="36" fill="#ffd23f"/></g><rect y="700" width="1600" height="300" fill="#d3b8f0"/><path d="M0 704h1600" stroke="#b397dd" stroke-width="16"/>'
 };
 return SCHOOLSCN[k]=SVGBG((B[k]||B.class)())}
/* what single pictures stand on in this theme: a school desk */
const SCHOOLSTAND='<svg class="stand" viewBox="0 0 400 120" aria-hidden="true"><path d="M62 74v44M338 74v44" stroke="#633a1c" stroke-width="18" stroke-linecap="round"/><path d="M40 34h320l32 34H8z" fill="#e0a970"/><rect x="8" y="66" width="384" height="22" rx="6" fill="#9a6136"/><path d="M300 48l46 8" stroke="#ffc93c" stroke-width="9" stroke-linecap="round"/><path d="M346 56l12 3" stroke="#2a2550" stroke-width="7" stroke-linecap="round"/></svg>';

/* qs: the question lists a world uses, so the Sentence editor can show them.
   ask, all: what the kids say for each picture of a story and before he tells all of it, instead of the usual words */
const SCHOOLWORLDS=[
 {id:'d1',b:'packbag',name:'Pack My Bag',goal:'Say what you need for school, then wave goodbye.',icon:'schoolbag',col:'--w1'},
 {id:'d2',b:'classdesign',name:'Design a Classroom',goal:'Add a board, desks and a cosy reading corner.',icon:'classroom',col:'--w4'},
 {id:'d3',b:'schoollunch',name:'Lunch Tray',goal:'Ask for your lunch and find a place to sit.',icon:'lunchtray',col:'--w2'},
 {id:'d4',t:'w5',th:'school',scn:'class',chats:ASKCHATS,name:'Ask the Teacher',goal:'Say you don’t understand, and ask again.',icon:'teacher',col:'--w3'},
 {id:'d5',t:'w5',th:'school',scn:'class',chats:NEEDCHATS,name:'I Need Help',goal:'Tell a grown-up what you need.',icon:'handup',col:'--w5'},
 {id:'d6',t:'w5',th:'school',scn:'playground',chats:NEWCHATS,name:'New Kid',goal:'Say hello, ask a name and make a friend.',icon:'newkid',col:'--w1'},
 {id:'d7',t:'w5',th:'school',scn:'class',chats:GROUPCHATS,name:'Group Project',goal:'Share your ideas and take turns.',icon:'groupwork',col:'--w4'},
 {id:'d8',t:'w5',th:'school',scn:'playground',chats:PLAYCHATS,name:'Playground Problem',goal:'Speak up in a calm, strong voice.',icon:'football',col:'--w2'},
 {id:'d9',th:'school',scn:'class',mk:SCHFEELMK,qs:[SCHFEEL,SCHCOPE],name:'School Feelings',goal:'Say how someone feels, why, and what helps.',icon:'kidproud',col:'--w3'},
 {id:'d10',th:'school',scn:'playground',mk:SCHFINDMK,qs:[SCHFIND,SCHTELL],name:'Lost Something',goal:'Describe it: colour, pattern and what is on it.',icon:'lostbox',col:'--w5'},
 {id:'d11',t:'w4',th:'school',scn:'home',sto:SCHDAYS,pre:SCHMUM,ask:['Mum asks: What did you do at school? Tell me the first thing!','And then what happened?','What happened last?'],all:'Now tell Mum about the whole day!',name:'Tell Mum About My Day',goal:'Tell your day: first, then, last.',icon:'schoolmum',col:'--w1'},
 {id:'d12',t:'w5',th:'school',scn:'class',chats:SHOWCHATS,name:'Show and Tell',goal:'Tell the class about something you love.',icon:'showtell',col:'--w4'}
];

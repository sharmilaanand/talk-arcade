/* Speech Mantra: Hero Academy theme: hero pictures, backgrounds, quizzes, stories, chats and worlds
   Every hero here is our own: plain names that say what they do ("flying hero"), and suits drawn for this app.
   Every world here is a Pro world (none is listed in FREE_WORLDS in js/core/pro.js).
   Uses the small drawing and card helpers (OSTARP, seaMulti, seaPeer) of js/themes/ocean/content.js and the shaded paints
   (tGR, trRed, trBlue...) and scene text (TT) of js/themes/train/content.js, which load first.
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
const HERODEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
 tGR('hrOrg','#ffc48a','#ff8f2e','#d1620a')+tGR('hrPink','#ffb8dc','#f0609f','#b32f6c')+tGR('hrTeal','#93ecdf','#1fb5a3','#0d7468')+tGR('hrIce','#f2fcff','#a6def5','#5ba6cc')+
 '</defs></svg>';
if(document.body&&!document.getElementById('hrOrg'))document.body.insertAdjacentHTML('afterbegin',HERODEFS);

/* ---- the heroes are all drawn by one function, so their faces and suits match ---- */
const HSTAR=(x,y,r,c)=>'<path d="'+OSTARP(x,y,r)+'" fill="'+(c||'#ffd23f')+'" stroke="#a87708" stroke-width="'+Math.max(1,r*.14)+'" stroke-linejoin="round"/>';
const HHAIR={
 short:c=>'<path d="M71 50q-4-32 29-33q33 1 29 33q-7-15-22-17q-22 3-36 17z" fill="'+c+'"/>',
 curly:c=>'<g fill="'+c+'"><circle cx="76" cy="38" r="11"/><circle cx="86" cy="26" r="12"/><circle cx="101" cy="21" r="12"/><circle cx="115" cy="26" r="12"/><circle cx="124" cy="38" r="11"/></g>',
 spiky:c=>'<path d="M71 48L66 28l13 5 3-17 13 11 9-15 7 15 14-9-1 16 13-2-8 17q-16-16-29-15t-29 14z" fill="'+c+'"/>',
 long:c=>'<path d="M71 52q-5-35 29-36q34 1 29 36q-6-17-20-20q-24 4-38 20z" fill="'+c+'"/>',
 bun:c=>'<circle cx="100" cy="13" r="11" fill="'+c+'"/><path d="M71 50q-4-32 29-33q33 1 29 33q-10-16-29-16t-29 16z" fill="'+c+'"/>'};
/* the part of the hair that hangs behind the head */
const HBACK={long:c=>'<path d="M72 40q-10 34-4 52h64q6-18-4-52z" fill="'+c+'"/>'};
const HARMS={
 hips:['M80 92L58 110L76 126','M120 92L142 110L124 126'],up:['M80 92L52 92L50 66','M120 92L148 92L150 66'],
 wave:['M80 92L58 110L76 126','M120 92L144 80L150 54'],down:['M80 92L66 128','M120 92L134 128'],fly:['M80 90L74 34','M120 92L128 128'],
 out:['M80 92L46 98','M120 92L154 98'],hold:['M80 92L72 116L92 122','M120 92L128 116L108 122']};
/* o: suit (paint id), cape, mask, glove, skin, hair, hc (hair colour), arms, badge (drawn on the chest), face, plain (no suit parts) */
function HFIG(o){
 const sk=o.skin||'#c98a5a',cl=o.glove||'#ffc93c',arm=HARMS[o.arms||'hips'],end=d=>d.match(/(-?\d+) (-?\d+)$/).slice(1),pants=o.plain?'#4a5a80':'url(#'+o.suit+')',boot=o.plain?'#3b2a20':cl;
 return (o.cape?'<path d="M78 82q22-8 44 0l28 84q-14 10-26 2q-12 10-24 2q-12 8-24-2q-12 8-26-2z" fill="'+o.cape+'" stroke="#00000033" stroke-width="2.5" stroke-linejoin="round"/>':'')+
  (HBACK[o.hair]?HBACK[o.hair](o.hc||'#2a1d16'):'')+
  '<path d="M89 128v40M111 128v40" stroke="'+pants.replace(/url\(#(\w+)\)/,(m,i)=>HEDGE[i])+'" stroke-width="19" stroke-linecap="round"/>'+
  '<path d="M80 160h18v18q0 5-5 5H76q-6 0-6-6t10-8zM120 160h-18v18q0 5 5 5h17q6 0 6-6t-10-8z" fill="'+boot+'" stroke="#00000040" stroke-width="2"/>'+
  arm.map(d=>'<path d="'+d+'" stroke="'+(o.plain?sk:HEDGE[o.suit])+'" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>').join('')+
  '<path d="M75 88q25-14 50 0l-3 48H78z" fill="url(#'+o.suit+')"/>'+(o.plain?'':'<path d="M78 126h44v10H78z" fill="'+cl+'"/>')+
  arm.map(d=>{const [x,y]=end(d);return '<circle cx="'+x+'" cy="'+y+'" r="9.5" fill="'+(o.plain?sk:cl)+'" stroke="#00000033" stroke-width="2"/>'}).join('')+
  (o.badge||'')+'<rect x="92" y="70" width="16" height="14" fill="'+sk+'"/><ellipse cx="100" cy="50" rx="28" ry="29" fill="'+sk+'"/>'+HHAIR[o.hair||'short'](o.hc||'#2a1d16')+
  (o.mask?'<path d="M72 47q28-9 56 0q1 16-12 16q-9 0-16-8q-7 8-16 8q-13 0-12-16z" fill="'+o.mask+'"/>':'')+
  (o.face||'<ellipse cx="88" cy="53" rx="6" ry="6.5" fill="#fff"/><ellipse cx="112" cy="53" rx="6" ry="6.5" fill="#fff"/><circle cx="89" cy="54" r="3.4" fill="#1b1f33"/><circle cx="111" cy="54" r="3.4" fill="#1b1f33"/><path d="M91 67q9 8 18 0" stroke="#7a2e2e" stroke-width="3" fill="none" stroke-linecap="round"/>')}
const HEDGE={trRed:'#d83a46',trBlue:'#347bd2',trYel:'#f0b626',trGrn:'#3f9e54',trPur:'#7d50d0',hrOrg:'#f08224',hrPink:'#e05592',hrTeal:'#1ba695',hrIce:'#93d0ea',trWht:'#dfe7f1',trGrey:'#a3aec2',trDark:'#3b4a66'};
/* a big close-up face for the feelings world: m = mouth, b = eyebrows, x = extras, e = eyes */
const HFACE=(o,m,b,x,e)=>S+'<path d="M20 186q6-44 52-48h56q46 4 52 48z" fill="url(#'+o.suit+')"/><path d="M34 158q30-26 66-26t66 26l-20-30H54z" fill="'+o.cape+'"/>'+HSTAR(100,166,15)+
 (o.hair==='long'?'<path d="M44 74q-14 52-4 72h120q10-20-4-72z" fill="'+o.hc+'"/>':'')+
 '<ellipse cx="100" cy="86" rx="54" ry="56" fill="'+o.skin+'"/><g transform="translate(-93 -15) scale(1.93)">'+HHAIR[o.hair](o.hc)+'</g>'+
 '<path d="M46 80q54-17 108 0q2 32-24 32q-18 0-30-15q-12 15-30 15q-26 0-24-32z" fill="'+o.mask+'"/>'+
 (e||'<ellipse cx="77" cy="92" rx="11" ry="12" fill="#fff"/><ellipse cx="123" cy="92" rx="11" ry="12" fill="#fff"/><circle cx="78" cy="94" r="6" fill="#1b1f33"/><circle cx="122" cy="94" r="6" fill="#1b1f33"/>')+
 '<path d="'+b+'" stroke="#2a1d16" stroke-width="6" fill="none" stroke-linecap="round"/>'+m+(x||'');
const HA={suit:'trBlue',cape:'#ff9f43',mask:'#6c4ad6',skin:'#c98a5a',hair:'short',hc:'#2a1d16'},HB={suit:'hrTeal',cape:'#f0609f',mask:'#0d7468',skin:'#8a5a3a',hair:'long',hc:'#1f1512'};
const HMOUTH=(d,w)=>'<path d="'+d+'" stroke="#7a2e2e" stroke-width="'+(w||5)+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
Object.assign(D,{
flyhero:'<g fill="#fff"><ellipse cx="42" cy="176" rx="34" ry="12"/><ellipse cx="66" cy="168" rx="24" ry="13"/><ellipse cx="164" cy="158" rx="28" ry="10"/></g><path d="M24 120l-16 12M34 140l-20 16M62 156l-14 14" stroke="#7cc8ff" stroke-width="6" stroke-linecap="round"/><g transform="rotate(48 100 100)">'+HFIG({suit:'trBlue',cape:'#ff9f43',mask:'#6c4ad6',glove:'#ffc93c',arms:'fly',hair:'short',badge:HSTAR(100,106,11)})+'</g>',
fasthero:S+'<path d="M4 70h42M12 96h30M2 122h44M10 148h36" stroke="#8fdc9a" stroke-width="7" stroke-linecap="round"/><g transform="translate(14 0) rotate(9 100 180)">'+HFIG({suit:'trGrn',mask:'#1b2440',glove:'#ffffff',skin:'#e0a878',arms:'hips',hair:'spiky',hc:'#7a3f1a',badge:'<path d="M84 98l14 10-14 10M100 98l14 10-14 10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'})+'</g>',
stronghero:S+'<g><rect x="20" y="44" width="160" height="9" rx="4" fill="#66738a"/><circle cx="26" cy="48" r="25" fill="url(#trDark)"/><circle cx="174" cy="48" r="25" fill="url(#trDark)"/><circle cx="26" cy="48" r="9" fill="#a3aec2"/><circle cx="174" cy="48" r="9" fill="#a3aec2"/></g><g transform="translate(0 8)">'+HFIG({suit:'trPur',cape:'#2fae7a',mask:'#ff8f2e',glove:'#ff8f2e',skin:'#8a5a3a',arms:'up',hair:'bun',hc:'#1f1512',badge:'<path d="M88 108h24M88 100v16M112 100v16" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/>'})+'</g>',
clearhero:S+'<g fill="none" stroke="#7a8fc0" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round" stroke-linejoin="round"><path d="M78 82l-28 84q14 10 26 2q12 10 24 2q12 8 24-2q12 8 26-2l-28-84" fill="#dfe9ff66"/><ellipse cx="100" cy="50" rx="29" ry="30" fill="#eef4ff88"/><path d="M75 88q25-14 50 0l-3 48H78zM80 136v44h16v-44M104 136v44h16v-44M76 92L54 110l20 18M124 92l22 18-20 18" fill="#eef4ff66"/></g><path d="M72 47q28-9 56 0q1 16-12 16q-9 0-16-8q-7 8-16 8q-13 0-12-16z" fill="#f0609f"/><g fill="#fff"><ellipse cx="88" cy="53" rx="6" ry="6.5"/><ellipse cx="112" cy="53" rx="6" ry="6.5"/></g><circle cx="89" cy="54" r="3.4" fill="#1b1f33"/><circle cx="111" cy="54" r="3.4" fill="#1b1f33"/><path d="M91 68q9 8 18 0" stroke="#7a2e2e" stroke-width="3" fill="none" stroke-linecap="round"/>',
icehero:S+'<path d="M4 184l14-34 12 22 12-32 14 44zM144 184l12-40 12 26 10-20 18 34z" fill="url(#hrIce)" stroke="#5ba6cc" stroke-width="3" stroke-linejoin="round"/>'+HFIG({suit:'hrIce',cape:'#ffffff',mask:'#2f6fb8',glove:'#2f6fb8',skin:'#c98a5a',arms:'wave',hair:'long',hc:'#3a2a5e',badge:'<path d="M100 94v24M90 100l20 12M110 100l-20 12" stroke="#2f6fb8" stroke-width="4" stroke-linecap="round"/>'})+'<g stroke="#5ba6cc" stroke-width="4" stroke-linecap="round"><path d="M160 14v28M148 21l24 14M172 21l-24 14"/><path d="M36 40v18M28 45l16 9M44 45l-16 9"/></g>',
tinyhero:S+'<path d="M58 182V92" stroke="#3f9e54" stroke-width="9" stroke-linecap="round"/><path d="M58 148q-34-4-40-28q32 0 40 28z" fill="#5bb873"/><g fill="#ff8fc0">'+[0,60,120,180,240,300].map(a=>'<ellipse cx="58" cy="32" rx="15" ry="22" transform="rotate('+a+' 58 58)"/>').join('')+'</g><circle cx="58" cy="58" r="18" fill="#ffd23f"/><g transform="translate(94 112) scale(.38)">'+HFIG({suit:'trRed',cape:'#8fdc9a',mask:'#2a2550',glove:'#ffffff',skin:'#e0a878',arms:'wave',hair:'curly',hc:'#2a1d16',badge:'<circle cx="100" cy="106" r="9" fill="#fff"/>'})+'</g>',
stretchhero:S+'<path d="M88 92v78M112 92v78" stroke="#f08224" stroke-width="15" stroke-linecap="round"/><path d="M118 78q50 4 46-26t-34-34" stroke="#f08224" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="128" cy="17" r="8" fill="#2a2550"/><path d="M82 78q-44 6-46 40t26 38" stroke="#f08224" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="66" cy="157" r="8" fill="#2a2550"/><path d="M80 74q20-12 40 0l-3 32H83z" fill="url(#hrOrg)"/><rect x="82" y="98" width="36" height="8" fill="#2a2550"/><path d="M80 166h16v16H72q-6-10 8-16zM120 166h-16v16h24q6-10-8-16z" fill="#2a2550"/><rect x="94" y="44" width="12" height="30" fill="#8a5a3a"/><g transform="translate(24 -8) scale(.76)"><ellipse cx="100" cy="50" rx="28" ry="29" fill="#8a5a3a"/>'+HHAIR.curly('#1f1512')+'<path d="M72 47q28-9 56 0q1 16-12 16q-9 0-16-8q-7 8-16 8q-13 0-12-16z" fill="#fff"/><circle cx="88" cy="54" r="4" fill="#1b1f33"/><circle cx="112" cy="54" r="4" fill="#1b1f33"/><path d="M90 67q10 8 20 0" stroke="#5c1f1f" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>',
glowhero:'<circle cx="100" cy="98" r="96" fill="#fff3a0" opacity=".55"/><circle cx="100" cy="98" r="74" fill="#fff8cc" opacity=".8"/><g stroke="#ffc93c" stroke-width="6" stroke-linecap="round"><path d="M22 40l-12-10M178 40l12-10M14 96H2M186 96h12M34 150l-14 10M166 150l14 10"/></g>'+HFIG({suit:'trYel',cape:'#f0609f',mask:'#b32f6c',glove:'#f0609f',skin:'#e0a878',arms:'out',hair:'long',hc:'#7a3f1a',badge:'<circle cx="100" cy="106" r="9" fill="#fff" stroke="#f0609f" stroke-width="3"/>'}),
heronervous:HFACE(HA,HMOUTH('M80 124q7-8 13 0t13 0 14 0'),'M62 72l22-10M138 72l-22-10','<path d="M156 54q12 16 0 22q-12-6 0-22z" fill="#5db4ee"/><path d="M38 40q8 11 0 16q-8-5 0-16z" fill="#5db4ee"/>'),
heroangry:HFACE(HB,HMOUTH('M80 128q20-16 40 0',6),'M58 66l30 12M142 66l-30 12','<g stroke="#e8434f" stroke-width="6" stroke-linecap="round" fill="none"><path d="M168 24v14h14M160 48h14v14M192 48h-10"/></g><g fill="#e8434f" opacity=".35"><circle cx="60" cy="118" r="10"/><circle cx="140" cy="118" r="10"/></g>'),
heroproud:HFACE(HA,'<path d="M76 116q24 28 48 0z" fill="#7a2e2e"/><path d="M80 118h40l-5 6H85z" fill="#fff"/>','M62 66q12-10 26-3M138 66q-12-10-26-3','<g><circle cx="164" cy="150" r="17" fill="#ffd23f" stroke="#a87708" stroke-width="4"/><path d="M152 134l-8-18M176 134l8-18" stroke="#e8434f" stroke-width="9"/>'+TT(164,157,'1',18)+'</g>'),
herosad:HFACE(HB,HMOUTH('M82 130q18-16 36 0'),'M60 74l24-12M140 74l-24-12','<path d="M66 106q14 20 0 28q-14-8 0-28z" fill="#5db4ee" stroke="#fff" stroke-width="2"/>'),
herotired:HFACE(HA,'<ellipse cx="100" cy="126" rx="13" ry="12" fill="#7a2e2e"/>','M62 70h24M138 70h-24',TT(168,54,'z',34,'#3a86e0')+TT(188,30,'z',24,'#3a86e0'),'<path d="M66 94q11 8 22 0M112 94q11 8 22 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>'),
herohappy:HFACE(HB,'<path d="M72 114q28 36 56 0z" fill="#7a2e2e"/><path d="M76 116h48l-6 8H82z" fill="#fff"/>','M60 66q14-12 28-2M140 66q-14-12-28-2','<g fill="#ff8fa8" opacity=".7"><circle cx="58" cy="118" r="9"/><circle cx="142" cy="118" r="9"/></g>','<path d="M64 96q13-18 26 0M110 96q13-18 26 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>'),
heroscared:HFACE(HA,'<path d="M80 134q-2-18 20-18t20 18q-10-6-20-6t-20 6z" fill="#7a2e2e"/>','M60 66l22-10M140 66l-22-10','<g stroke="#8a93a8" stroke-width="5" fill="none" stroke-linecap="round"><path d="M28 70q-8 8 0 16t0 16M172 70q8 8 0 16t0 16"/></g>','<circle cx="77" cy="92" r="14" fill="#fff"/><circle cx="123" cy="92" r="14" fill="#fff"/><circle cx="77" cy="93" r="4.5" fill="#1b1f33"/><circle cx="123" cy="93" r="4.5" fill="#1b1f33"/>'),
herosurprised:HFACE(HB,'<ellipse cx="100" cy="127" rx="11" ry="13" fill="#7a2e2e"/>','M60 60q14-12 28-2M140 60q-14-12-28-2','<g stroke="#ffc93c" stroke-width="7" stroke-linecap="round"><path d="M24 44L10 34M36 24L28 8M176 44l14-10M164 24l8-16"/></g>','<circle cx="77" cy="92" r="14" fill="#fff"/><circle cx="123" cy="92" r="14" fill="#fff"/><circle cx="77" cy="92" r="7" fill="#1b1f33"/><circle cx="123" cy="92" r="7" fill="#1b1f33"/>'),
heroteam:S+'<g transform="translate(-28 36) scale(.78)">'+HFIG({suit:'trGrn',mask:'#1b2440',glove:'#ffffff',skin:'#e0a878',hair:'spiky',hc:'#7a3f1a',arms:'hips'})+'</g><g transform="translate(72 36) scale(.78)">'+HFIG({suit:'hrPink',cape:'#1fb5a3',mask:'#0d7468',glove:'#1fb5a3',skin:'#8a5a3a',hair:'bun',hc:'#1f1512',arms:'hips'})+'</g><g transform="translate(18 14) scale(.88)">'+HFIG({suit:'trBlue',cape:'#ff9f43',mask:'#6c4ad6',glove:'#ffc93c',hair:'short',arms:'hips',badge:HSTAR(100,106,11)})+'</g>',
hotline:S+'<path d="M34 176q-4-54 30-70h72q34 16 30 70z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="4"/><circle cx="100" cy="142" r="26" fill="#fff" stroke="#8c1c28" stroke-width="4"/>'+HSTAR(100,144,17)+'<path d="M22 92q-6-52 78-52t78 52q0 10-12 10h-24q-12 0-10-16q-32-12-64 0q2 16-10 16H34q-12 0-12-10z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="4"/><path d="M34 34L22 20M62 20L56 4M166 34l12-14M138 20l6-16" stroke="#ffc93c" stroke-width="7" stroke-linecap="round"/>',
rocket:'<path d="M80 152q20 56 40 0z" fill="#ff8f2e"/><path d="M90 152q10 34 20 0z" fill="#fff0a0"/><path d="M66 100l-28 34v26l32-14zM134 100l28 34v26l-32-14z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="3" stroke-linejoin="round"/><path d="M100 6q42 44 36 112l-8 36H72l-8-36Q58 50 100 6z" fill="url(#trWht)" stroke="#8fa3b8" stroke-width="4"/><path d="M100 6q22 23 31 54H69q9-31 31-54z" fill="url(#trRed)"/><circle cx="100" cy="88" r="17" fill="#bfeaff" stroke="#3b4a66" stroke-width="6"/>'+HSTAR(100,130,14),
herobase:S+'<path d="M4 184q20-40 60-44h72q40 4 60 44z" fill="#8fd07e"/><rect x="66" y="66" width="68" height="112" fill="url(#trPur)" stroke="#40217d" stroke-width="4"/><path d="M46 38h108l-14 30H60z" fill="url(#trDark)"/><path d="M58 44h84l-7 16H65z" fill="#8fe3ff"/><path d="M100 38V6" stroke="#66738a" stroke-width="5"/><path d="M102 8l30 9-30 9z" fill="#ffd23f"/><path d="M84 178v-26a16 16 0 0 1 32 0v26z" fill="#ffc93c" stroke="#a87708" stroke-width="4"/>'+HSTAR(100,104,19),
herobox:S+'<path d="M24 76l76-32 76 32-76 32z" fill="#e3b27a"/><path d="M24 76v78l76 30v-76z" fill="#c98a4a"/><path d="M176 76v78l-76 30v-76z" fill="#a9682f"/><path d="M60 60l78 32v26l-14-6V98L46 66z" fill="#ffe7a3"/>'+TT(140,152,'HEAVY',17,'#fff')+'<path d="M50 118l12 5v-16l10 17-10-5v14z" fill="#7a4c2b"/>',
heromap:S+'<path d="M12 44l58-18 60 18 58-18v130l-58 18-60-18-58 18z" fill="#fff3cf" stroke="#b9863a" stroke-width="5" stroke-linejoin="round"/><path d="M70 26v130M130 44v130" stroke="#e0c48a" stroke-width="4"/><path d="M34 140q20-44 50-34t44-16 34-30" stroke="#e8434f" stroke-width="7" stroke-dasharray="3 13" fill="none" stroke-linecap="round"/><circle cx="34" cy="142" r="9" fill="#3a86e0"/>'+HSTAR(162,60,17)+'<path d="M30 66l14 8 14-8" stroke="#5db4ee" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M90 146l12-20 12 20z" fill="#46ab5c"/>',
microphone:S+'<path d="M84 92l-30 84" stroke="#3b4a66" stroke-width="22" stroke-linecap="round"/><g transform="rotate(20 110 60)"><rect x="74" y="8" width="72" height="84" rx="36" fill="url(#trGrey)" stroke="#66738a" stroke-width="4"/><path d="M76 34h68M74 52h72M80 72h60M94 12v78M110 8v84M126 12v78" stroke="#66738a" stroke-width="3" opacity=".7"/><rect x="72" y="82" width="76" height="20" rx="8" fill="#ffc93c"/></g><rect x="84" y="112" width="92" height="42" rx="10" fill="#e8434f"/>'+TT(130,142,'NEWS',26,'#fff'),
herocity:'<rect x="4" y="16" width="192" height="168" rx="18" fill="#bfe6ff"/><circle cx="160" cy="48" r="16" fill="#ffd23f"/><g><rect x="18" y="86" width="42" height="98" fill="#8a9cc8"/><rect x="56" y="44" width="46" height="140" fill="#5f74b0"/><rect x="104" y="100" width="38" height="84" fill="#9f7fd6"/><rect x="142" y="72" width="42" height="112" fill="#6f8ac4"/></g><g fill="#fff0a0">'+[[26,98],[42,98],[26,122],[42,122],[66,58],[84,58],[66,82],[84,82],[66,106],[84,106],[66,130],[84,130],[112,114],[126,114],[112,138],[126,138],[150,86],[166,86],[150,110],[166,110],[150,134],[166,134]].map(([x,y])=>'<rect x="'+x+'" y="'+y+'" width="10" height="13" rx="2"/>').join('')+'</g><path d="M4 166h192q0 18-18 18H22q-18 0-18-18z" fill="#6fbf5e"/>',
kite:'<path d="M100 134q-30 14-6 28t-14 30" stroke="#6c4ad6" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M100 8l58 58-58 74-58-74z" fill="#ffc93c" stroke="#a87708" stroke-width="4" stroke-linejoin="round"/><path d="M100 8v58H42zM100 66h58l-58 74z" fill="#e8434f"/><path d="M100 8v132M42 66h116" stroke="#8c1c28" stroke-width="4"/><path d="M82 158l-16-8v16zM84 158l16-8v16z" fill="#3a86e0"/>',
torch:S+'<path d="M112 72L196 22v122l-84-32z" fill="#fff3a0" opacity=".85"/><path d="M20 74h62v36H20q-10 0-10-10V84q0-10 10-10z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="4"/><path d="M82 70l32-14v72L82 114z" fill="url(#trGrey)" stroke="#66738a" stroke-width="4" stroke-linejoin="round"/><rect x="42" y="66" width="20" height="10" rx="4" fill="#ffc93c"/>',
firetruck:S+'<path d="M56 64h132" stroke="#a3aec2" stroke-width="7"/><path d="M56 48h132" stroke="#a3aec2" stroke-width="7"/><path d="M70 48v16M92 48v16M114 48v16M136 48v16M158 48v16" stroke="#a3aec2" stroke-width="5"/><path d="M8 160v-46l18-38h40v84z" fill="url(#trRed)"/><rect x="66" y="74" width="126" height="86" rx="6" fill="url(#trRed)"/><path d="M20 112l12-26h24v26z" fill="#cdeeff" stroke="#2a2550" stroke-width="3"/><path d="M8 128h184" stroke="#fff" stroke-width="9"/><rect x="34" y="62" width="22" height="13" rx="5" fill="#3a86e0"/><rect x="94" y="86" width="34" height="28" rx="4" fill="#dfe5ee"/><rect x="140" y="86" width="34" height="28" rx="4" fill="#dfe5ee"/>'+TWHEEL(48,162,18)+TWHEEL(150,162,18),
gadgetkit:S+'<path d="M58 22l44 14v36q0 40-44 58q-44-18-44-58V36z" fill="url(#hrTeal)" stroke="#0d7468" stroke-width="5" stroke-linejoin="round"/>'+HSTAR(58,78,24)+'<path d="M148 14v28M148 104v28" stroke="#3b4a66" stroke-width="24"/><rect x="118" y="40" width="60" height="66" rx="16" fill="#ffc93c" stroke="#a87708" stroke-width="5"/><rect x="129" y="52" width="38" height="42" rx="8" fill="#2a2f66"/><path d="M138 74l7 8 14-18" stroke="#7de8c0" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M74 126h40v28q34 0 36 26H74z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="4" stroke-linejoin="round"/><path d="M70 180h84" stroke="#3b4a66" stroke-width="10" stroke-linecap="round"/>',
herocape:S+'<path d="M66 26q34 18 68 0l44 132q-22 16-40 2q-18 16-38 2q-20 14-38-2q-18 14-40-2z" fill="url(#hrOrg)" stroke="#a84c04" stroke-width="4" stroke-linejoin="round"/><path d="M80 40L62 152M120 40l18 112" stroke="#a84c04" stroke-width="3" opacity=".5"/><path d="M62 28q38 22 76 0" stroke="#6c4ad6" stroke-width="13" fill="none" stroke-linecap="round"/>'+HSTAR(100,100,26),
quietroom:'<rect x="4" y="16" width="192" height="168" rx="18" fill="#d9e6ff"/><path d="M4 140h192v26q0 18-18 18H22q-18 0-18-18z" fill="#b8a6e8"/><rect x="24" y="36" width="52" height="46" rx="8" fill="#2f3d78"/><path d="M58 46a13 13 0 1 0 8 22a12 12 0 0 1-8-22z" fill="#ffe99a"/><path d="M84 162q-14-64 44-64t48 64z" fill="url(#hrTeal)"/><path d="M98 128q30 18 62-2" stroke="#0d7468" stroke-width="4" fill="none"/><rect x="156" y="52" width="6" height="52" fill="#9a6136"/><path d="M140 58l8-26h24l8 26z" fill="#ffc93c"/>'
});
/* the pictures' words */
Object.assign(IT,{
flyhero:{n:'flying hero',a:'a flying hero',k:['flying','fly','flies'],w:['blue suit','orange cape','high up','brave'],ch:'Does the hero fly or dig?',m:'The hero is blue and can fly. The cape is orange.',can:'fly over the city',o:1},
fasthero:{n:'fast hero',a:'a fast hero',k:['fast'],w:['green suit','spiky hair','very quick'],ch:'Is the hero fast or slow?',m:'The fast hero is green. This hero runs very quickly.',can:'run very fast',o:1},
stronghero:{n:'strong hero',a:'a strong hero',k:['strong'],w:['purple suit','green cape','big muscles'],ch:'Is the hero strong or weak?',m:'The strong hero is purple. This hero lifts heavy things.',can:'lift heavy things',o:1},
clearhero:{n:'invisible hero',a:'an invisible hero',k:['invisible'],w:['pink mask','see-through','sneaky'],ch:'Can you see all of the hero, or only the mask?',m:'The invisible hero is hard to see. Look for the pink mask.',can:'turn invisible',o:1},
icehero:{n:'ice hero',a:'an ice hero',k:['ice','icy'],w:['white cape','light blue','cold'],ch:'Is it cold or hot?',m:'The ice hero is cold. The cape is white like snow.',can:'make ice',o:1},
tinyhero:{n:'tiny hero',a:'a tiny hero',k:['tiny','small'],w:['red suit','smaller than a flower','curly hair'],ch:'Is the hero tiny or huge?',m:'The tiny hero is smaller than a flower.',can:'fit in your pocket',o:1},
stretchhero:{n:'stretchy hero',a:'a stretchy hero',k:['stretchy','stretch'],w:['orange suit','long arms','bendy'],ch:'Are the arms long or short?',m:'The stretchy hero has very long arms.',can:'reach very far',o:1},
glowhero:{n:'glowing hero',a:'a glowing hero',k:['glowing','glow','glows'],w:['yellow suit','pink cape','bright'],ch:'Is the hero bright or dark?',m:'The glowing hero is bright and yellow.',can:'light up the dark',o:1},
heronervous:{n:'nervous hero',a:'a nervous hero',k:['nervous','worried'],w:['sweaty','unsure'],ch:'Nervous or sleepy?',m:'The hero feels nervous.',can:'take a deep breath',o:1},
heroangry:{n:'angry hero',a:'an angry hero',k:['angry','mad','cross'],w:['red cheeks','frowning'],ch:'Angry or happy?',m:'The hero feels angry.',can:'count to ten',o:1},
heroproud:{n:'proud hero',a:'a proud hero',k:['proud'],w:['smiling','a medal'],ch:'Proud or sad?',m:'The hero feels proud.',can:'tell the team',o:1},
herosad:{n:'sad hero',a:'a sad hero',k:['sad','unhappy','lonely'],w:['a tear','quiet'],ch:'Sad or excited?',m:'The hero feels sad.',can:'ask for a hug',o:1},
herotired:{n:'tired hero',a:'a tired hero',k:['tired','sleepy'],w:['yawning','sleepy eyes'],ch:'Tired or angry?',m:'The hero feels tired.',can:'have a rest',o:1},
herohappy:{n:'happy hero',a:'a happy hero',k:['happy','glad'],w:['a big smile'],ch:'Happy or scared?',m:'The hero feels happy.',can:'say thank you',o:1},
heroscared:{n:'scared hero',a:'a scared hero',k:['scared','afraid','frightened'],w:['big eyes','shaking'],ch:'Scared or proud?',m:'The hero feels scared.',can:'hold a friend’s hand',o:1},
herosurprised:{n:'surprised hero',a:'a surprised hero',k:['surprised','surprise'],w:['wide eyes','an open mouth'],ch:'Surprised or tired?',m:'The hero feels surprised.',can:'say wow',o:1},
heroteam:{n:'hero team',a:'a hero team',k:['team','heroes'],w:['three friends','capes','masks'],ch:'Is it a team or one hero?',m:'The hero team works together. There are three heroes.',can:'help each other',o:1},
hotline:{n:'hero phone',a:'a hero phone',k:['phone','hotline'],w:['red','a gold star','rings'],ch:'Does it ring or bark?',m:'The hero phone is red. It has a gold star.',can:'ring when someone needs help',o:1},
rocket:{n:'rocket',a:'a rocket',k:['rocket'],w:['white and red','very fast','a round window'],ch:'Does it fly or swim?',m:'The rocket is white and red. It flies very fast.',can:'fly into space',o:1},
herobase:{n:'hero base',a:'a hero base',k:['base','tower'],w:['purple','tall','a yellow flag'],ch:'Is it tall or short?',m:'The hero base is a tall purple tower.',can:'keep secrets',o:1},
herobox:{n:'heavy box',a:'a heavy box',k:['box'],w:['brown','big','heavy'],ch:'Is it heavy or light?',m:'The box is big and very heavy.',can:'hold lots of things',o:1},
heromap:{n:'mission map',a:'a mission map',k:['map'],w:['a red path','a gold star','paper'],ch:'Is it a map or a menu?',m:'The mission map has a red path. It goes to the star.',can:'show you the way',o:1},
microphone:{n:'microphone',a:'a microphone',k:['microphone','mic'],w:['silver','for talking','on the news'],ch:'Do you talk into it or eat it?',m:'The microphone is silver. You talk into it.',can:'make your voice loud',o:1},
herocity:{n:'city',a:'a city',k:['city'],w:['tall buildings','busy','lots of windows'],ch:'Is it a city or a farm?',m:'The city has very tall buildings.',can:'get very busy',o:1},
kite:{n:'kite',a:'a kite',k:['kite'],w:['red and yellow','a long tail','flies'],ch:'Does it fly or swim?',m:'The kite is red and yellow. It has a long tail.',can:'fly in the wind',o:1},
torch:{n:'torch',a:'a torch',k:['torch','flashlight'],w:['red','a bright light'],ch:'Is it for the dark or for lunch?',m:'The torch is red. It has a bright light.',can:'shine in the dark',o:1},
firetruck:{n:'fire engine',a:'a fire engine',k:['fire','engine','truck'],w:['red','a long ladder','loud'],ch:'Is it red or green?',m:'The fire engine is red. It has a long ladder.',can:'bring water to a fire',o:1},
herocape:{n:'hero cape',a:'a hero cape',k:['cape'],w:['orange','a gold star','swooshes'],ch:'Do you wear it or eat it?',m:'The cape is orange. It has a gold star.',can:'swoosh behind you',o:1},
quietroom:{n:'quiet room',a:'a quiet room',k:['quiet','room'],w:['calm','a soft chair','a small lamp'],ch:'Is it quiet or noisy?',m:'The quiet room is calm. It has a soft chair.',can:'help you feel calm',o:1}
});
IT.gadgetkit={n:'hero gadget',a:'a hero gadget',k:['gadget'],w:['a shield','a watch','boots'],ch:'Is it a gadget or a snack?',m:'The hero has a shield, a watch and boots.',can:'help a hero',o:1};
/* hero stickers for the gift shelf */
const HEROES=['flyhero','fasthero','stronghero','clearhero','icehero','tinyhero','stretchhero','glowhero','heroteam','hotline','rocket','herobase','heromap','microphone','kite','torch','firetruck','herocape','gadgetkit'];

/* ---- Who Am I? Powers: he guesses from a clue, then gives a clue about the same hero ---- */
const HEROWHO=[
 {a:'flyhero',p:['stronghero','flyhero','tinyhero'],q:'I zoom over the city, high up in the sky. Who am I?',ch:'Are you a flying hero or a tiny hero?',r:()=>'I am a flying hero! The clouds tickle my nose.'},
 {a:'fasthero',p:['fasthero','icehero','glowhero'],q:'I can run all the way to school in one second. Who am I?',ch:'Are you a fast hero or an ice hero?',r:()=>'I am a fast hero! Zoom, I am there already.'},
 {a:'stronghero',p:['tinyhero','clearhero','stronghero'],q:'I can lift a bus with my two hands. Who am I?',ch:'Are you a strong hero or an invisible hero?',r:()=>'I am a strong hero! Heavy things feel light to me.'},
 {a:'clearhero',p:['flyhero','clearhero','stretchhero'],q:'I am right here, but nobody can see me. Who am I?',ch:'Are you an invisible hero or a flying hero?',r:()=>'I am an invisible hero! You only see my pink mask.'},
 {a:'icehero',p:['glowhero','fasthero','icehero'],q:'I am very cold. I can freeze a whole pond. Who am I?',ch:'Are you an ice hero or a glowing hero?',r:()=>'I am an ice hero! I make slides out of ice.'},
 {a:'tinyhero',p:['tinyhero','stretchhero','stronghero'],q:'I am smaller than a flower. I can hide in your pocket. Who am I?',ch:'Are you a tiny hero or a strong hero?',r:()=>'I am a tiny hero! I can go under a door.'},
 {a:'stretchhero',p:['icehero','stretchhero','flyhero'],q:'My arms are bendy, and they can get very long. Who am I?',ch:'Are you a stretchy hero or an ice hero?',r:()=>'I am a stretchy hero! I can reach the top shelf.'},
 {a:'glowhero',p:['clearhero','fasthero','glowhero'],q:'I am bright, and I light up the dark. Who am I?',ch:'Are you a glowing hero or a fast hero?',r:()=>'I am a glowing hero! I never need a torch.'}
];
HEROWHO.forEach(x=>{x.m='You are '+IT[x.a].a+'!'});
const HEROCLUE=[
 {a:'flyhero',q:'Now you are the flying hero! Give us a clue.',m:'I can fly over the city.'},
 {a:'fasthero',q:'Now you are the fast hero! Give us a clue.',m:'I can run faster than a car.'},
 {a:'stronghero',q:'Now you are the strong hero! Give us a clue.',m:'I can lift up a bus.'},
 {a:'clearhero',q:'Now you are the invisible hero! Give us a clue.',m:'I can turn invisible.'},
 {a:'icehero',q:'Now you are the ice hero! Give us a clue.',m:'I can turn water into ice.'},
 {a:'tinyhero',q:'Now you are the tiny hero! Give us a clue.',m:'I am smaller than a flower.'},
 {a:'stretchhero',q:'Now you are the stretchy hero! Give us a clue.',m:'I have very long, bendy arms.'},
 {a:'glowhero',q:'Now you are the glowing hero! Give us a clue.',m:'I can light up the dark.'}
];
const HEROWHOMK=(t,n)=>shuffle(HEROWHO).flatMap(x=>[seaMulti(x,'You are ___!'),seaPeer(HEROCLUE.find(c=>c.a===x.a),x.a)]).slice(0,n);

/* ---- Hero Feelings: how the hero feels and why, then what can help ---- */
const HEROFEEL=[
 {a:'heronervous',p:['heronervous','herocity'],q:'Our hero is up on a very high roof. How does he feel, and why?',ch:'Is he nervous or sleepy?',m:'He feels nervous because the roof is high.',r:()=>'Yes. Even heroes feel nervous sometimes.'},
 {a:'heroangry',p:['heroangry','rocket'],q:'Somebody broke her new rocket! How does she feel, and why?',ch:'Is she angry or happy?',m:'She feels angry because her rocket is broken.',r:()=>'Yes. It is okay to feel angry.'},
 {a:'heroproud',p:['heroproud','cat'],q:'Our hero saved a little cat! How does he feel, and why?',ch:'Is he proud or sad?',m:'He feels proud because he saved the cat.',r:()=>'Yes! He did a very kind thing.'},
 {a:'herosad',p:['herosad','heroteam'],q:'Her friends went on a mission without her. How does she feel, and why?',ch:'Is she sad or excited?',m:'She feels sad because she is alone.',r:()=>'Yes. It is hard to be left out.'},
 {a:'herotired',p:['herotired','hotline'],q:'The hero phone rang all night long. How does he feel, and why?',ch:'Is he tired or angry?',m:'He feels tired because he worked all night.',r:()=>'Yes. Heroes need to sleep too.'},
 {a:'herohappy',p:['herohappy','heroteam'],q:'Look, her best friends came to see her! How does she feel, and why?',ch:'Is she happy or scared?',m:'She feels happy because her friends came.',r:()=>'Yes! Friends make her smile.'},
 {a:'heroscared',p:['heroscared','torch'],q:'All the lights went out! How does he feel, and why?',ch:'Is he scared or proud?',m:'He feels scared because it is dark.',r:()=>'Yes. Lots of people feel that way in the dark.'},
 {a:'herosurprised',p:['herosurprised','gift'],q:'Somebody left a present at her door! How does she feel, and why?',ch:'Is she surprised or tired?',m:'She feels surprised because she got a present.',r:()=>'Yes! She did not know it was coming.'}
];
const HEROCOPE=[
 {a:'heronervous',q:'He feels nervous. What can he do to feel better?',ch:'Take a deep breath or eat his cape?',m:'He can take a slow, deep breath.'},
 {a:'heroangry',q:'She feels angry. What can she do to feel calm?',ch:'Count to ten or throw things?',m:'She can stop and count to ten.'},
 {a:'heroproud',q:'He feels proud. What can he do now?',ch:'Tell his team or hide?',m:'He can tell his team about it.'},
 {a:'herosad',q:'She feels sad. What can she do?',ch:'Ask for a hug or eat a shoe?',m:'She can ask a friend for a hug.'},
 {a:'herotired',q:'He feels so tired. What can he do?',ch:'Have a rest or run a race?',m:'He can rest in a quiet room.'},
 {a:'herohappy',q:'She feels happy. What can she say to her friends?',ch:'Thank you for coming, or go away?',m:'She can say, thank you for coming.'},
 {a:'heroscared',q:'He feels scared in the dark. What can he do?',ch:'Turn on a torch or close his eyes?',m:'He can turn on his bright torch.'},
 {a:'herosurprised',q:'She got a surprise. What can she say?',ch:'Wow, thank you, or good night?',m:'She can say, wow, thank you!'}
];
const HEROFEELMK=(t,n)=>shuffle(HEROFEEL).flatMap(x=>[seaMulti(x,(/^She/.test(x.m)?'She':'He')+' feels ___ because ___.'),seaPeer(HEROCOPE.find(c=>c.a===x.a),x.a)]).slice(0,n);

/* ---- Strong or Fast: compare two; the reply is always a true fact, whatever he answers ---- */
const HEROCOMPARE=[
 {a:'stronghero',p:['tinyhero','stronghero'],q:'Who is stronger, the strong hero or the tiny hero?',ch:'The strong hero or the tiny hero?',m:'The strong hero is stronger than the tiny hero.',r:()=>'Ants are tiny, but they can carry things much heavier than they are!'},
 {a:'rocket',p:['rocket','fasthero'],q:'Which one is faster, the rocket or the fast hero?',ch:'The rocket or the fast hero?',m:'The rocket is faster than the fast hero.',r:()=>'A real space rocket goes more than twenty times faster than a plane!'},
 {a:'tinyhero',p:['flyhero','tinyhero'],q:'Who is smaller, the tiny hero or the flying hero?',ch:'The tiny hero or the flying hero?',m:'The tiny hero is smaller than the flying hero.',r:()=>'The tiny hero can take a nap in a matchbox.'},
 {a:'elephant',p:['stronghero','elephant'],q:'Which one is heavier, the elephant or the strong hero?',ch:'The elephant or the strong hero?',m:'The elephant is heavier than the strong hero.',r:()=>'A big elephant weighs more than three cars!'},
 {a:'icehero',p:['icehero','glowhero'],q:'Who is colder, the ice hero or the glowing hero?',ch:'The ice hero or the glowing hero?',m:'The ice hero is colder than the glowing hero.',r:()=>'The ice hero has ice cream for breakfast.'},
 {a:'glowhero',p:['torch','glowhero'],q:'Which one is brighter, the glowing hero or the torch?',ch:'The glowing hero or the torch?',m:'The glowing hero is brighter than the torch.',r:()=>'The glowing hero can light up a whole street.'},
 {a:'flyhero',p:['flyhero','kite'],q:'Which one goes higher, the flying hero or the kite?',ch:'The flying hero or the kite?',m:'The flying hero goes higher than the kite.',r:()=>'The kite has a string, but our hero does not!'},
 {a:'herobase',p:['herobase','firetruck'],q:'Which one is taller, the hero base or the fire engine?',ch:'The hero base or the fire engine?',m:'The hero base is taller than the fire engine.',r:()=>'You can see the whole city from the top of the base.'}
];
const HEROCOMPAREMK=(t,n)=>shuffle(HEROCOMPARE).slice(0,n).map(x=>seaMulti(x,'The ___ is ___ than the ___.'));

/* ---- Hero Stories ---- */
const HEROSTORIES=[
 {s:[[['bottle'],'bang'],[['heroteam','bottle'],'arrow'],[['dog','ball'],'heart']],l:['First, the city park was full of rubbish.','Then, the hero team picked it all up.','Last, everyone played in the clean park.']},
 {s:[[['cat'],'bang'],[['flyhero'],'arrow'],[['cat','flyhero'],'heart']],l:['First, a little cat got stuck on a roof.','Then, our hero flew up to help.','Last, the cat gave our hero a cuddle.']},
 {s:[[['robot'],'bang'],[['stronghero','robot'],'q'],[['robot','heroteam'],'heart']],l:['First, a giant robot was crying in the city.','Then, our hero asked it what was wrong.','Last, they fixed its sore foot and danced.']},
 {s:[[['herocape'],'bang'],[['heroteam','herocape'],'arrow'],[['heroteam'],'heart']],l:['First, our hero’s cape got stuck in a door.','Then, the whole team pulled and pulled.','Last, the cape came out and they laughed.']},
 {s:[[['herocity'],'bang'],[['glowhero'],'arrow'],[['herocity','glowhero'],'heart']],l:['First, all the lights went out in the city.','Then, the glowing hero lit up the streets.','Last, everybody got home safely.']}
];
const HEROPREDICT=[
 {p:['kite','flyhero'],q:'A kite is stuck at the top of a tall tree. What will the flying hero do?',ch:'Fly up or go to sleep?',m:'I think the hero will fly up and get it.'},
 {p:['herobox','stronghero'],q:'A heavy box is in front of the door. What will the strong hero do?',ch:'Lift the box or eat the box?',m:'I think the strong hero will lift the box.'},
 {p:['hotline','heroteam'],q:'Ring ring! The hero phone is ringing. What will the team do?',ch:'Answer it or hide?',m:'I think the team will answer the phone.'},
 {p:['heroteam','samosa'],q:'The team is very hungry after the mission. What will they do?',ch:'Eat samosas or wash the rocket?',m:'I think they will eat some hot samosas.'}
];

/* ---- Hero Hotline: he answers the hero phone and asks the questions ---- */
const HOTLINECHATS=[
 {t:'A lost puppy',i:'dog',turns:[
  {ask:'Ring ring! You are the hero on the phone. Ask me: What happened?',st:'What happened?',reply:'My puppy ran away, and I can’t find him!'},
  {ask:'Now ask me: Where are you?',st:'Where are you?',reply:'I am in the park, next to the big slide.'},
  {q:'Can you come and help me?',st:'Yes, ___.',ch:'Yes, you are coming, or no, you are sleeping?',m:'Yes, I am coming to help you.',r:a=>'Oh, thank you, hero!'},
  {q:'Woof woof! You found my puppy! What do you say to me?',st:'Here is ___.',ch:'Here is your puppy, or here is your pizza?',m:'Here is your puppy. He is safe now.',r:a=>'Thank you so much! Look, he is wagging his tail.'}]},
 {t:'A kite in a tree',i:'kite',turns:[
  {ask:'Ring ring! Somebody is calling. Ask me: Who is calling, please?',st:'Who is calling, please?',reply:'It is Anu, from the blue house. My kite is stuck in a tree!'},
  {ask:'Now ask me: Is the tree very tall?',st:'Is the tree very tall?',reply:'Yes! It is taller than my house.'},
  {q:'Should I climb the tree, or should I wait for you?',st:'Please ___.',ch:'Climb up, or wait for you?',m:'Please wait there. I am coming.',r:a=>'Okay, I will stay right here.'},
  {q:'Hooray, my kite is back! Thank you, hero!',st:'You’re ___.',ch:'You’re welcome, or you’re a kite?',m:'You’re welcome. Have fun with your kite!',r:a=>'I will! Bye, hero!'}]},
 {t:'A dark house',i:'torch',turns:[
  {ask:'Ring ring! Hero, please pick up! Ask me: How can I help you?',st:'How can I help you?',reply:'All the lights went out, and it is very dark!'},
  {q:'I feel scared in the dark. What can you say to me?',st:'Don’t worry, ___.',ch:'Don’t worry, or go away?',m:'Don’t worry, I will stay with you.',r:a=>'Thank you. I feel better when you talk to me.'},
  {ask:'Now ask me: Do you have a torch?',st:'Do you have a torch?',reply:'Yes, I do! It is in the kitchen. I will get it.'},
  {q:'Click! Now I can see. How do you feel, hero?',st:'I feel ___.',ch:'Happy or upset?',m:'I feel happy that you are safe.',r:a=>'Thank you for telling me. You are a kind hero.'}]},
 {t:'A very fast caller',i:'hotline',turns:[
  {q:'Oh hero, my cat, the roof, the ladder, the rain, come quick! Oops, was that too fast?',st:'Can you ___, please?',ch:'Can you slow down, or can you dance?',m:'Can you slow down for me, please?',r:a=>'Sorry! My cat is on the roof, and my ladder is broken.'},
  {ask:'Now I can talk slowly. Ask me: Where is your house?',st:'Where is your house?',reply:'It is the yellow house, next to the school.'},
  {q:'What will you bring to help my cat?',st:'I will bring ___.',ch:'A ladder or a pillow?',m:'I will bring a very long ladder.',r:a=>'Good idea, hero!'},
  {q:'My cat is down! She wants to say meow to you. What do you say?',st:'___, little cat!',ch:'Hello, little cat, or goodbye, big shark?',m:'Hello, little cat! You are safe now.',r:a=>'Meow! That means thank you.'}]}
];
/* ---- Team Up: asking a teammate for help, making a plan, taking turns ---- */
const TEAMCHATS=[
 {t:'Carrying a heavy box',i:'herobox',turns:[
  {q:'Hero, that box looks so heavy! What can you ask me?',st:'Can you ___?',ch:'Can you help me, or can you sing?',m:'Can you help me carry this, please?',r:a=>'Of course! I will hold the other side.'},
  {q:'Got it! Where do we put the box?',st:'Let’s put it ___.',ch:'Next to the door or on my head?',m:'Let’s put it next to the door.',r:a=>'Good idea!'},
  {ask:'Now ask me: Are you ready to lift?',st:'Are you ready to lift?',reply:'Yes, I am! One, two, three, lift!'},
  {q:'We did it! What can you say to your teammate?',st:'Great job, ___.',ch:'Great job, or go away?',m:'Great job! We are a good team.',r:a=>'Yes, we are! High five!'}]},
 {t:'Planning a mission',i:'heromap',turns:[
  {q:'We have a new mission! What should we do first?',st:'First, let’s ___.',ch:'Look at the map or take a nap?',m:'First, let’s look at the map.',r:a=>'Okay, I am ready to start.'},
  {ask:'Let’s share the jobs. Ask me: What do you want to do?',st:'What do you want to do?',reply:'I want to fly up high and look around.'},
  {q:'Great, that is my job. What is your job?',st:'I will ___.',ch:'Fly the rocket or eat the rocket?',m:'I will fly our big rocket.',r:a=>'Perfect. Now we both have a job.'},
  {q:'Should we go alone or together?',st:'Let’s go ___.',ch:'Alone or together?',m:'Let’s go together. It is safer.',r:a=>'Okay. Here we go, team!'}]},
 {t:'Two different ideas',i:'heroteam',turns:[
  {q:'I want to go left, but you want to go right. What can we do?',st:'We can ___.',ch:'Take turns or shout?',m:'We can try your idea first.',r:a=>'Thank you. That is fair.'},
  {ask:'Now ask me: Can we try my idea next?',st:'Can we try my idea next?',reply:'Yes, of course! Your idea is next.'},
  {q:'Oh no, my idea didn’t work. What can you say to me?',st:'It’s okay, ___.',ch:'It’s okay, or ha ha ha?',m:'It’s okay. Let’s try another way.',r:a=>'Thank you. That makes me feel better.'},
  {q:'Now your idea worked! How do you feel?',st:'I feel ___.',ch:'Proud or bored?',m:'I feel proud of our whole team.',r:a=>'Thank you for telling me. I like working with you.'}]},
 {t:'When a hero needs a break',i:'herotired',turns:[
  {q:'Phew, that was a long mission! How do you feel?',st:'I feel ___.',ch:'Tired, or full of energy?',m:'I feel tired. I need a break.',r:a=>'Thank you for telling me. Let’s stop for a bit.'},
  {q:'What helps you when you need a break?',st:'___ helps me.',ch:'A quiet room or a loud drum?',cp:['quietroom','hotline'],m:'A quiet room helps me feel better.',r:a=>'That is good to know. We can do that.'},
  {ask:'Now ask me: Do you need a break too?',st:'Do you need a break too?',reply:'Yes, please! I will sit next to you.'},
  {q:'Are you ready to go again, or do you need more time?',st:'I need ___. / I am ___.',ch:'More time, or are you ready?',m:'I need a little more time, please.',r:a=>'No problem. Tell me when you are ready.'}]}
];
/* ---- Hero Interview: a reporter asks, and he answers as his hero ---- */
const PRESSCHATS=[
 {t:'Meeting a new hero',i:'microphone',turns:[
  {q:'Hello from Talk Town News! What is your hero name?',st:'My hero name is ___.',ch:'Is it Super Star or Mighty Muffin?',m:'My hero name is Super Star.',r:a=>'What a great name!'},
  {q:'What is your power, hero?',st:'I can ___.',ch:'Can you fly, or can you turn invisible?',cp:['flyhero','clearhero'],m:'I can fly over the whole city.',r:a=>'Wow, I wish I could do that!'},
  {q:'Who do you help?',st:'I help ___.',ch:'People who are stuck, or socks?',m:'I help people who are stuck.',r:a=>'That is very kind of you.'},
  {ask:'Now you ask me: What is your name?',st:'What is your name?',reply:'My name is Asha, and I read the news.'}]},
 {t:'The big rescue',i:'herocity',turns:[
  {q:'Everyone is talking about your rescue! Who did you save today?',st:'I saved ___.',ch:'A cat or a cloud?',cp:['cat','elephant'],m:'I saved a cat from a tree.',r:a=>'Hooray for you!'},
  {q:'What did you do first?',st:'First, I ___.',ch:'Did you fly up, or did you eat lunch?',m:'First, I flew up to the top.',r:a=>'And then you brought everyone down safely!'},
  {q:'How did you feel up there?',st:'I felt ___.',ch:'Brave, nervous, or both?',m:'I felt nervous, but I was brave.',r:a=>'Thank you for telling us how you felt.'},
  {ask:'Now ask me: Do you want a photo?',st:'Do you want a photo?',reply:'Yes, please! Smile, hero. Click!'}]},
 {t:'A day as a hero',i:'herobase',turns:[
  {q:'Where do you live, hero?',st:'I live ___.',ch:'In a secret base or in a shoe?',m:'I live in a secret hero base.',r:a=>'Don’t worry, I won’t tell anyone!'},
  {q:'What do you eat before a mission?',st:'I eat ___.',ch:'A banana or an old sock?',m:'I eat a big yellow banana.',r:a=>'Heroes need good food!'},
  {q:'What do you do after a mission?',st:'After a mission, I ___.',ch:'Rest or do another mission?',m:'I sit down and listen to music.',r:a=>'That sounds like a good way to end the day.'},
  {ask:'Now ask me: What do you like to eat?',st:'What do you like to eat?',reply:'I love hot samosas. Yum!'}]},
 {t:'Tricky questions',i:'microphone',turns:[
  {q:'Hero, where is your secret base? Tell everybody!',st:'Sorry, ___.',ch:'Is it a secret, or will you tell us?',m:'Sorry, I can’t tell you that.',r:a=>'That is okay. You don’t have to answer every question.'},
  {q:'Hero, what is the zoggle of the flimflam?',st:'I don’t ___.',ch:'Do you understand me, or not?',m:'I don’t understand the question.',r:a=>'Good telling me! That was a very silly question.'},
  {q:'Everyone wants to cheer very loudly. Is that okay for you?',st:'Yes, ___. / No, ___.',ch:'Is loud okay, or is quiet better?',m:'No, please clap quietly for me.',r:a=>'Thank you for telling us what you like.'},
  {ask:'If you want to finish, ask me: Can we stop now, please?',st:'Can we stop now, please?',reply:'Of course! Thank you for talking to me.'}]}
];
/* ---- Hero Chat ---- */
const HEROCHATS=[
 {t:'Picking a power',i:'flyhero',turns:[
  {q:'What power would you want?',st:'I would want to ___.',ch:'To fly or to turn invisible?',cp:['flyhero','clearhero'],m:'I would want to fly very high.',r:a=>'That would be amazing!'},
  {q:'Why do you want that power?',st:'Because ___.',ch:'Is it fun, or does it help people?',m:'Because it is fun and helps people.',r:a=>'Thank you for telling me why.'},
  {ask:'Your turn! Ask me: What power do you want?',st:'What power do you want?',reply:'I want to talk to animals!'},
  {q:'What would you do first with your power?',st:'First, I would ___.',ch:'Go to the beach or help a friend?',m:'First, I would help my best friend.',r:a=>'What a good plan!'}]},
 {t:'Heroes in real life',i:'firetruck',turns:[
  {q:'Who is a hero in real life?',st:'___ is a hero.',ch:'A firefighter or a sandwich?',m:'A firefighter is a real life hero.',r:a=>'Good thinking! There are lots of heroes around us.'},
  {q:'What does a firefighter do?',st:'A firefighter ___.',ch:'Puts out fires or bakes cakes?',m:'A firefighter puts out very big fires.',r:a=>'Yes, firefighters help people stay safe.'},
  {ask:'Your turn! Ask me: Who is your hero?',st:'Who is your hero?',reply:'My grandma! She always helps me.'},
  {q:'Who helps you every day?',st:'___ helps me.',ch:'Your family or your teacher?',m:'My family helps me every single day.',r:a=>'You can tell them, thank you!'}]},
 {t:'Being brave',i:'heroscared',turns:[
  {q:'What is scary for you?',st:'___ is scary for me.',ch:'A dark room or a loud noise?',m:'A loud noise is scary for me.',r:a=>'Thank you for telling me. Heroes get scared too.'},
  {q:'What helps you feel brave?',st:'I ___.',ch:'A deep breath or a friend?',m:'I take a slow breath and count.',r:a=>'That is a good thing to try.'},
  {ask:'Your turn! Ask me: When were you brave?',st:'When were you brave?',reply:'I was brave at the dentist. I opened my mouth very wide!'},
  {q:'When were you brave?',st:'I was brave when ___.',ch:'At the doctor, or on your first day at school?',m:'I was brave when I saw the doctor.',r:a=>'Well done. That is real hero work.'}]},
 {t:'Helping a friend',i:'heroteam',turns:[
  {q:'Your friend falls down in the playground. What can you ask?',st:'Are you ___?',ch:'Are you okay, or are you a tree?',m:'Are you okay? Can I help you?',r:a=>'That is a kind thing to ask.'},
  {q:'Your friend is sad today. What can you do?',st:'I can ___.',ch:'Sit with your friend or run away?',m:'I can sit next to my friend.',r:a=>'You are a good friend.'},
  {ask:'Your turn! Ask me: Do you need any help?',st:'Do you need any help?',reply:'Yes, please! Can you hold my bag?'},
  {q:'How do you feel when you help someone?',st:'I feel ___.',ch:'Good or grumpy?',m:'I feel good when I help someone.',r:a=>'Thank you for telling me. Me too!'}]}
];
/* the sentences above in 2, 3, 4 and 5 words, for the words-per-sentence setting.
   From 3 words up every line is a short but complete sentence or a natural answer, never a sentence with words dropped. */
const HEROTALKLEN={
'I can fly over the city.':['I fly.','I can fly.','I can fly high.','I can fly very high.'],
'I can run faster than a car.':['Super fast.','I run fast.','I can run fast.','I can run very fast.'],
'I can lift up a bus.':['Lift buses.','I lift buses.','I can lift buses.','I can lift a bus.'],
'I can turn invisible.':['Turn invisible.','I turn invisible.','I can turn invisible.','I can turn invisible now.'],
'I can turn water into ice.':['Make ice.','I make ice.','I can make ice.','I can make cold ice.'],
'I am smaller than a flower.':['Very small.','I am small.','I am very small.','I am smaller than flowers.'],
'I have very long, bendy arms.':['Long arms.','Long, bendy arms.','I have long arms.','I have long, bendy arms.'],
'I can light up the dark.':['Bright light.','I glow brightly.','I glow at night.','I light up the dark.'],
'He feels nervous because the roof is high.':['He’s nervous.','He feels nervous.','He feels very nervous.','He’s nervous because it’s high.'],
'She feels angry because her rocket is broken.':['She’s angry.','She feels angry.','She feels very angry.','She’s angry because it broke.'],
'He feels proud because he saved the cat.':['He’s proud.','He feels proud.','He feels very proud.','He’s proud because he helped.'],
'She feels sad because she is alone.':['She’s sad.','She feels sad.','She feels very sad.','She’s sad because she’s alone.'],
'He feels tired because he worked all night.':['He’s tired.','He feels tired.','He feels very tired.','He’s tired because he worked.'],
'She feels happy because her friends came.':['She’s happy.','She feels happy.','She feels very happy.','She’s happy because friends came.'],
'He feels scared because it is dark.':['He’s scared.','He feels scared.','He feels very scared.','He’s scared because it’s dark.'],
'She feels surprised because she got a present.':['She’s surprised.','She feels surprised.','She feels very surprised.','She’s surprised by the present.'],
'He can take a slow, deep breath.':['Breathe slowly.','He breathes slowly.','He can breathe slowly.','He can breathe very slowly.'],
'She can stop and count to ten.':['Count slowly.','Count to ten.','She counts to ten.','She can count to ten.'],
'He can tell his team about it.':['Tell them.','Tell his team.','He tells his team.','He can tell his team.'],
'She can ask a friend for a hug.':['A hug.','Get a hug.','She gets a hug.','She can get a hug.'],
'He can rest in a quiet room.':['A rest.','He can rest.','He can rest quietly.','He can have a rest.'],
'She can say, thank you for coming.':['Thank you!','Thank you, friends!','Thank you for coming!','She can say thank you.'],
'He can turn on his bright torch.':['Bright torch.','Use a torch.','He uses a torch.','He can use a torch.'],
'She can say, wow, thank you!':['Thank you!','Wow, thank you!','Wow, thank you, everyone!','She can say thank you.'],
'The strong hero is stronger than the tiny hero.':['Strong hero.','The strong hero.','Strong heroes are stronger.','The strong hero is stronger.'],
'The rocket is faster than the fast hero.':['The rocket.','Rockets are faster.','The rocket is faster.','The rocket is much faster.'],
'The tiny hero is smaller than the flying hero.':['Tiny hero.','The tiny hero.','Tiny heroes are smaller.','The tiny hero is smaller.'],
'The elephant is heavier than the strong hero.':['The elephant.','Elephants are heavier.','The elephant is heavier.','The elephant is much heavier.'],
'The ice hero is colder than the glowing hero.':['Ice hero.','The ice hero.','Ice heroes are colder.','The ice hero is colder.'],
'The glowing hero is brighter than the torch.':['Glowing hero.','The glowing hero.','Glowing heroes are brighter.','The glowing hero is brighter.'],
'The flying hero goes higher than the kite.':['Flying hero.','The flying hero.','Flying heroes go higher.','The flying hero goes higher.'],
'The hero base is taller than the fire engine.':['Hero base.','The hero base.','The base is taller.','The hero base is taller.'],
'First, the city park was full of rubbish.':['Dirty park.','The park’s dirty.','The park was dirty.','First, the park was dirty.'],
'Then, the hero team picked it all up.':['They cleaned.','They cleaned up.','The heroes cleaned up.','Then, the heroes cleaned up.'],
'Last, everyone played in the clean park.':['Everyone played.','Everyone played there.','Everyone played in it.','Last, everyone played in it.'],
'First, a little cat got stuck on a roof.':['Stuck cat.','A stuck cat!','A cat got stuck.','First, a cat got stuck.'],
'Then, our hero flew up to help.':['Hero flew.','Our hero flew.','Our hero flew up.','Then, our hero flew up.'],
'Last, the cat gave our hero a cuddle.':['A cuddle!','They had cuddles.','They had a cuddle.','Last, they had a cuddle.'],
'First, a giant robot was crying in the city.':['Robot cried.','A robot cried.','A big robot cried.','First, a big robot cried.'],
'Then, our hero asked it what was wrong.':['What’s wrong?','Our hero asked.','Our hero asked why.','Then, our hero asked why.'],
'Last, they fixed its sore foot and danced.':['They danced.','They all danced.','They all danced together.','Last, they all danced together.'],
'First, our hero’s cape got stuck in a door.':['Stuck cape.','A stuck cape!','The cape got stuck.','First, the cape got stuck.'],
'Then, the whole team pulled and pulled.':['Team pulled.','The team pulled.','The team pulled hard.','Then, the team pulled hard.'],
'Last, the cape came out and they laughed.':['They laughed.','They all laughed.','They all laughed together.','Last, they all laughed together.'],
'First, all the lights went out in the city.':['Lights out!','It went dark.','The city went dark.','First, the city went dark.'],
'Then, the glowing hero lit up the streets.':['Hero glowed.','Our hero glowed.','Our hero glowed brightly.','Then, our hero glowed brightly.'],
'Last, everybody got home safely.':['Home safely.','Everybody got home.','Everybody got home safely.','Last, everybody got home safely.'],
'I think the hero will fly up and get it.':['Fly up.','He’ll fly up.','He will fly up.','I think he’ll fly up.'],
'I think the strong hero will lift the box.':['Lift it.','She’ll lift it.','She will lift it.','I think she’ll lift it.'],
'I think the team will answer the phone.':['Answer it.','They’ll answer it.','They will answer it.','I think they’ll answer it.'],
'I think they will eat some hot samosas.':['Eat samosas.','They’ll eat samosas.','They will eat samosas.','I think they’ll eat samosas.'],
'What happened?':['What happened?','What happened, please?','What happened to you?','What happened to you today?'],
'Where are you?':['Where exactly?','Where are you?','Where are you now?','Where are you right now?'],
'Yes, I am coming to help you.':['I’m coming!','Yes, I’m coming!','Yes, I am coming!','Yes, I am coming now!'],
'Here is your puppy. He is safe now.':['Your puppy!','Here’s your puppy.','Here is your puppy.','Here is your little puppy.'],
'Who is calling, please?':['Who’s calling?','Who is calling?','Who is calling, please?','Who is calling me, please?'],
'Is the tree very tall?':['Very tall?','Is it tall?','Is the tree tall?','Is the tree very tall?'],
'Please wait there. I am coming.':['Please wait.','Please wait there.','Please wait for me.','Please wait there for me.'],
'You’re welcome. Have fun with your kite!':['You’re welcome!','You are welcome!','You’re welcome. Have fun!','You are welcome. Have fun!'],
'How can I help you?':['Need help?','Can I help?','How can I help?','How can I help you?'],
'Don’t worry, I will stay with you.':['Don’t worry!','Don’t worry, friend!','Don’t worry, I’m here.','Don’t worry, I am here.'],
'Do you have a torch?':['A torch?','Got a torch?','Is there a torch?','Do you have a torch?'],
'I feel happy that you are safe.':['I’m happy.','I feel happy.','I feel very happy.','I’m happy that you’re safe.'],
'Can you slow down for me, please?':['Slowly, please.','Slow down, please.','Please talk more slowly.','Can you slow down, please?'],
'Where is your house?':['Which house?','Where’s your house?','Where is your house?','Where is your house, please?'],
'I will bring a very long ladder.':['A ladder.','A long ladder.','I’ll bring a ladder.','I will bring a ladder.'],
'Hello, little cat! You are safe now.':['Hello, cat!','Hello, little cat!','Hello there, little cat!','Little cat, you are safe!'],
'Can you help me carry this, please?':['Help, please.','Please help me.','Can you help me?','Can you help me, please?'],
'Let’s put it next to the door.':['Over there.','By the door.','Put it over there.','Put it by the door.'],
'Are you ready to lift?':['Ready now?','Are you ready?','Are you ready now?','Are you ready to lift?'],
'Great job! We are a good team.':['Great job!','Great job, team!','Great job, my friend!','We are a good team!'],
'First, let’s look at the map.':['The map.','Check the map.','Look at the map.','Let’s look at the map.'],
'What do you want to do?':['Your job?','What’s your job?','What is your job?','What is your job today?'],
'I will fly our big rocket.':['Fly rockets.','I’ll fly rockets.','I’ll fly the rocket.','I will fly the rocket.'],
'Let’s go together. It is safer.':['Go together.','Let’s go together.','Let’s all go together.','Let’s go together, my friend.'],
'We can try your idea first.':['You first.','Your idea first.','Try your idea first.','Let’s try your idea first.'],
'Can we try my idea next?':['Me next?','My idea next?','Can I go next?','Can we try mine next?'],
'It’s okay. Let’s try another way.':['It’s okay!','It is okay!','It’s okay, my friend!','It’s okay, let’s keep trying!'],
'I feel proud of our whole team.':['I’m proud.','I feel proud.','I feel so proud.','I feel proud of us.'],
'I feel tired. I need a break.':['I’m tired.','I feel tired.','I need a break.','I really need a break.'],
'A quiet room helps me feel better.':['Quiet room.','A quiet room.','I like quiet rooms.','A quiet room helps me.'],
'Do you need a break too?':['You too?','Need a break?','Do you need one?','Do you need a break?'],
'I need a little more time, please.':['Wait, please.','More time, please.','I need more time.','I need more time, please.'],
'My hero name is Super Star.':['Super Star!','I’m Super Star!','I am Super Star!','My name is Super Star.'],
'I can fly over the whole city.':['I fly.','I can fly.','I can fly high.','I can fly very high.'],
'I help people who are stuck.':['Help people.','I help people.','I help stuck people.','I help people every day.'],
'What is your name?':['Your name?','What’s your name?','What is your name?','What is your name, please?'],
'I saved a cat from a tree.':['A cat.','A little cat.','I saved a cat.','I saved a little cat.'],
'First, I flew up to the top.':['Flew up.','I flew up.','First, I flew up.','First, I flew up high.'],
'I felt nervous, but I was brave.':['Very brave.','I felt brave.','I felt very brave.','I felt nervous but brave.'],
'Do you want a photo?':['A photo?','Want a photo?','Do you want one?','Do you want a photo?'],
'I live in a secret hero base.':['Secret base.','A secret base.','In a secret base.','I live in a base.'],
'I eat a big yellow banana.':['A banana.','I eat bananas.','I eat a banana.','I eat a yellow banana.'],
'I sit down and listen to music.':['I rest.','I hear music.','I listen to music.','I just listen to music.'],
'What do you like to eat?':['Favourite food?','Your favourite food?','What do you eat?','What do you like eating?'],
'Sorry, I can’t tell you that.':['It’s secret.','It’s a secret.','Sorry, it’s a secret.','Sorry, I can’t tell you.'],
'I don’t understand the question.':['Don’t understand.','I don’t understand.','I don’t understand that.','I don’t understand the question.'],
'No, please clap quietly for me.':['Quietly, please.','Please clap quietly.','No, please clap quietly.','Please clap quietly for me.'],
'Can we stop now, please?':['Stop, please.','Can we stop?','Can we stop, please?','Can we stop now, please?'],
'I would want to fly very high.':['To fly.','I’d love flying.','I want to fly.','I would want to fly.'],
'Because it is fun and helps people.':['It’s fun.','Because it’s fun.','Because it is fun.','Because it is really fun.'],
'What power do you want?':['Which power?','What’s your power?','What is your power?','What power do you want?'],
'First, I would help my best friend.':['Help friends.','I’d help friends.','I’d help my friend.','First, I’d help my friend.'],
'A firefighter is a real life hero.':['A firefighter.','Firefighters are heroes.','A firefighter is one.','A firefighter is a hero.'],
'A firefighter puts out very big fires.':['Stops fires.','They stop fires.','They put out fires.','They put out big fires.'],
'Who is your hero?':['Your hero?','Who’s your hero?','Who is your hero?','Who is your real hero?'],
'My family helps me every single day.':['My family.','My family helps.','My family helps me.','My family always helps me.'],
'A loud noise is scary for me.':['Loud noises.','Noise is scary.','Loud noises are scary.','A loud noise is scary.'],
'I take a slow breath and count.':['Slow breaths.','I breathe slowly.','I take slow breaths.','I take a slow breath.'],
'When were you brave?':['Brave when?','Were you brave?','When were you brave?','When were you very brave?'],
'I was brave when I saw the doctor.':['The doctor.','At the doctor.','Brave at the doctor.','I was brave last week.'],
'Are you okay? Can I help you?':['You okay?','Are you okay?','Are you okay, friend?','Are you okay, my friend?'],
'I can sit next to my friend.':['Sit together.','We sit together.','We can sit together.','I sit with my friend.'],
'Do you need any help?':['Need help?','Need any help?','Do you need help?','Do you need any help?'],
'I feel good when I help someone.':['I’m happy.','I feel good.','I feel really good.','I feel good about helping.']
};
/* "You are a flying hero!" in every length */
HEROWHO.forEach(x=>{const a=IT[x.a].a,n=IT[x.a].n;HEROTALKLEN[x.m]=[Cap(n)+'!',Cap(a)+'!','You’re '+a+'!',x.m]});

/* ---- backgrounds: the city by day and in the evening, inside the hero base, and the news studio ---- */
const HEROSCN={};
function heroScene(k){if(HEROSCN[k])return HEROSCN[k];
 const cloud=(x,y)=>'<g fill="#fff"><ellipse cx="'+x+'" cy="'+y+'" rx="120" ry="38"/><ellipse cx="'+(x+66)+'" cy="'+(y-28)+'" rx="76" ry="40"/></g>';
 const row=(y,cols,win,sz)=>cols.map((c,i)=>{const w=1600/cols.length,h=[250,360,200,320,280,390,230,340][i%8]*sz,x=i*w;return '<rect x="'+x+'" y="'+(y-h)+'" width="'+(w+1)+'" height="'+(h+40)+'" fill="'+c+'"/>'+
  [0,1,2].map(a=>[0,1,2].map(b=>'<rect x="'+(x+w*(.16+a*.26))+'" y="'+(y-h+34+b*74)+'" width="'+(w*.15)+'" height="40" rx="5" fill="'+win+'"/>').join('')).join('')}).join('');
 const B={
  city:()=>'<rect width="1600" height="1000" fill="#c9ecff"/><circle cx="1330" cy="150" r="80" fill="#ffd23f"/>'+cloud(280,170)+cloud(880,120)+row(730,['#b9c9ee','#a9bce6','#c4b8ec','#aac6ea','#bcb2e8','#a5bbe4','#c0cdf0','#b4b0e6'],'#ffffff99',1)+'<rect y="720" width="1600" height="280" fill="#8fd07e"/><rect y="800" width="1600" height="200" fill="#a8b2c4"/><path d="M0 890h1600" stroke="#fff" stroke-width="12" stroke-dasharray="80 60"/>',
  evening:()=>'<rect width="1600" height="1000" fill="#5a63b8"/><rect y="380" width="1600" height="400" fill="#8f7fd0"/><circle cx="1310" cy="160" r="70" fill="#fff3c0"/><g fill="#fff">'+[...Array(22)].map((_,i)=>'<circle cx="'+((i*223)%1600)+'" cy="'+(30+(i*71)%330)+'" r="'+(3+i%3)+'"/>').join('')+'</g>'+row(740,['#3d4585','#4a5198','#39407c','#454c90','#3d4585','#4d549c','#3a417e','#474e94'],'#ffe48a',1)+'<rect y="730" width="1600" height="270" fill="#6d76b8"/><path d="M0 734h1600" stroke="#a8afe0" stroke-width="16"/>',
  base:()=>'<rect width="1600" height="1000" fill="#e6e2fa"/><g stroke="#d3cdf2" stroke-width="6">'+[1,2,3,4,5,6,7].map(i=>'<path d="M'+i*200+' 0v700"/>').join('')+'</g><rect x="100" y="150" width="380" height="250" rx="26" fill="#2a2f66" stroke="#8a7cd0" stroke-width="14"/><path d="M130 340l70-60 60 40 80-100 110 80" stroke="#7de8c0" stroke-width="10" fill="none" stroke-linejoin="round"/><rect x="1120" y="150" width="380" height="250" rx="26" fill="#2a2f66" stroke="#8a7cd0" stroke-width="14"/><circle cx="1310" cy="275" r="80" fill="none" stroke="#7cc8ff" stroke-width="8"/><circle cx="1310" cy="275" r="40" fill="none" stroke="#7cc8ff" stroke-width="8"/><path d="M1310 275l58-54" stroke="#ffd23f" stroke-width="10" stroke-linecap="round"/><path d="'+OSTARP(800,250,110)+'" fill="#d3cdf2" stroke="#c5bdec" stroke-width="12" stroke-linejoin="round"/><rect y="700" width="1600" height="300" fill="#a79be0"/><path d="M0 704h1600" stroke="#8a7cd0" stroke-width="16"/><g stroke="#978ad6" stroke-width="6"><path d="M0 800h1600M0 900h1600"/></g>',
  news:()=>'<rect width="1600" height="1000" fill="#dff0ff"/><g fill="#c6e2fa"><circle cx="800" cy="360" r="330"/></g><g stroke="#a9cfee" stroke-width="8" fill="none"><circle cx="800" cy="360" r="330"/><ellipse cx="800" cy="360" rx="150" ry="330"/><path d="M470 360h660M520 200h560M520 520h560"/></g><g><rect x="60" y="0" width="16" height="130" fill="#66738a"/><path d="M20 120h96l40 90H-20z" fill="#3b4a66"/><rect x="1524" y="0" width="16" height="130" fill="#66738a"/><path d="M1484 120h96l40 90h-176z" fill="#3b4a66"/></g><rect y="690" width="1600" height="310" fill="#5b8def"/><rect y="690" width="1600" height="26" fill="#ffd23f"/>'+TT(800,215,'NEWS',120,'#2a2550')
 };
 return HEROSCN[k]=SVGBG((B[k]||B.city)())}
/* what single pictures stand on in this theme: a round stage with a star */
const HEROSTAND='<svg class="stand" viewBox="0 0 400 120" aria-hidden="true"><ellipse cx="200" cy="74" rx="184" ry="38" fill="#40217d"/><ellipse cx="200" cy="58" rx="184" ry="38" fill="#8a5ce0"/><ellipse cx="200" cy="56" rx="150" ry="27" fill="#a883f0"/><g fill="#ffd23f">'+[60,130,200,270,340].map((x,i)=>'<circle cx="'+x+'" cy="'+[88,97,100,97,88][i]+'" r="6"/>').join('')+'</g></svg>';

/* qs: the question lists a world uses, so the Sentence editor can show them */
const HWORLDS=[
 {id:'h1',b:'makehero',name:'Make Your Hero',goal:'Build a hero: suit, cape, mask and a power.',icon:'flyhero',col:'--w4'},
 {id:'h2',b:'buildbase',name:'Build a Hero Base',goal:'Add a lookout, gadgets and a secret door.',icon:'herobase',col:'--w1'},
 {id:'h3',b:'gadgets',name:'Design a Gadget',goal:'Make a shield, boots and a watch. Say what they do.',icon:'gadgetkit',col:'--w5'},
 {id:'h4',t:'w5',th:'hero',scn:'base',chats:HOTLINECHATS,name:'Hero Hotline',goal:'Answer the call. Ask what happened and where.',icon:'hotline',col:'--w2'},
 {id:'h5',b:'rescue',name:'Rescue Mission',goal:'Save the cat and the kid. Use calm, kind words.',icon:'cat',col:'--w3'},
 {id:'h6',t:'w5',th:'hero',scn:'base',chats:TEAMCHATS,name:'Team Up',goal:'Ask a teammate for help and make a plan.',icon:'heroteam',col:'--w1'},
 {id:'h7',t:'w5',th:'hero',scn:'news',chats:PRESSCHATS,name:'Hero Interview',goal:'You are the hero! Answer the news reporter.',icon:'microphone',col:'--w4'},
 {id:'h8',th:'hero',scn:'evening',mk:HEROFEELMK,qs:[HEROFEEL,HEROCOPE],name:'Hero Feelings',goal:'Say how the hero feels, why, and what helps.',icon:'heroproud',col:'--w2'},
 {id:'h9',th:'hero',scn:'city',mk:HEROWHOMK,qs:[HEROWHO,HEROCLUE],name:'Who Am I? Powers',goal:'Guess the hero, then give a clue of your own.',icon:'clearhero',col:'--w5'},
 {id:'h10',th:'hero',scn:'city',mk:HEROCOMPAREMK,qs:[HEROCOMPARE],name:'Strong or Fast',goal:'Compare two: stronger than, faster than.',icon:'stronghero',col:'--w3'},
 {id:'h11',t:'w5',th:'hero',scn:'city',chats:HEROCHATS,name:'Hero Chat',goal:'Talk about powers, real heroes and being brave.',icon:'glowhero',col:'--w1'},
 {id:'h12',t:'w4',th:'hero',scn:'evening',sto:HEROSTORIES,pre:HEROPREDICT,name:'Hero Stories',goal:'Tell a hero mission: first, then, last.',icon:'herocity',col:'--w4'}
];

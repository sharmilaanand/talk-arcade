/* Speech Mantra: Train Explorer theme: train pictures, backgrounds, quizzes, stories, chats and worlds
   Every world here is a Pro world (none is listed in FREE_WORLDS in js/core/pro.js).
   Uses the small drawing and card helpers (oGR, OEYE, seaMulti, seaPeer...) of js/themes/ocean/content.js, which loads first.
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* top-to-bottom shaded paints, added once to the page */
const tGR=(id,a,b,c)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset=".5" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>';
const TRAINDEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
 tGR('trRed','#ff8f86','#e8434f','#ab2330')+tGR('trBlue','#8cc4ff','#3a86e0','#1f56a8')+tGR('trYel','#fff0a0','#ffc93c','#d99400')+
 tGR('trGrn','#a5e3a0','#46ab5c','#28763b')+tGR('trGrey','#dfe5ee','#a3aec2','#66738a')+tGR('trDark','#6b7690','#3b4a66','#232d45')+
 tGR('trWht','#ffffff','#eef3fa','#bccadd')+tGR('trPur','#c9a7ff','#8a5ce0','#5a33a8')+tGR('trBrn','#cf9560','#9a6136','#633a1c')+
 '</defs></svg>';
if(document.body&&!document.getElementById('trRed'))document.body.insertAdjacentHTML('afterbegin',TRAINDEFS);
/* shared parts: wheel, window, puff of smoke, rails under a side view (every side-view train faces left) */
const TWHEEL=(x,y,r,c)=>'<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(c||'#3b4a66')+'" stroke="#1b1f33" stroke-width="'+Math.max(2,r*.2)+'"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*.32)+'" fill="#ffd76a"/><path d="M'+(x-r*.7)+' '+y+'h'+(r*1.4)+'M'+x+' '+(y-r*.7)+'v'+(r*1.4)+'" stroke="#ffffff66" stroke-width="'+(r*.14)+'"/></g>';
const TWIN=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+Math.min(5,h/4)+'" fill="#cdeeff" stroke="#2a2550" stroke-width="2.5"/><path d="M'+(x+w*.2)+' '+(y+h*.7)+'l'+(w*.3)+' -'+(h*.45)+'" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
const TPUFF=(x,y,r)=>'<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff" stroke="#c6d2e2" stroke-width="2"/><circle cx="'+(x+r*.8)+'" cy="'+(y+r*.3)+'" r="'+(r*.7)+'" fill="#fff"/><circle cx="'+(x-r*.7)+'" cy="'+(y+r*.35)+'" r="'+(r*.62)+'" fill="#f4f8fc"/></g>';
const TRAIL='<path d="M8 180h184" stroke="#8a5a35" stroke-width="9" stroke-dasharray="9 9"/><path d="M4 174h192" stroke="#66738a" stroke-width="6" stroke-linecap="round"/>';
const TT=(x,y,t,sz,c)=>'<text x="'+x+'" y="'+y+'" font-size="'+sz+'" font-weight="800" text-anchor="middle" fill="'+(c||'#2a2550')+'" font-family="Baloo 2,Nunito,sans-serif">'+t+'</text>';
/* a departure board: city, then what it says about the train */
const TBOARD=(city,line,c)=>S+'<path d="M52 8v26M148 8v26" stroke="#66738a" stroke-width="8"/><rect x="6" y="30" width="188" height="126" rx="16" fill="#1b2440" stroke="#66738a" stroke-width="6"/><rect x="18" y="44" width="164" height="44" rx="8" fill="#2d3a63"/>'+TT(100,76,city,30,'#fff')+'<rect x="18" y="96" width="164" height="48" rx="8" fill="'+c+'"/>'+TT(100,130,line,28,'#1b2440');
Object.assign(D,{
steamtrain:TPUFF(66,22,14)+TPUFF(104,14,11)+TRAIL+'<path d="M8 164l22-24v28H8z" fill="#ffc93c" stroke="#a87708" stroke-width="3" stroke-linejoin="round"/><path d="M48 78l-6-32h28l-6 32z" fill="url(#trDark)"/><rect x="38" y="40" width="36" height="9" rx="4" fill="#ffc93c"/><path d="M86 78q0-18 14-18t14 18z" fill="#ffc93c"/><rect x="26" y="74" width="106" height="64" rx="20" fill="url(#trRed)"/><path d="M62 76v60M96 76v60" stroke="#ffd76a" stroke-width="6"/><rect x="122" y="46" width="62" height="96" rx="6" fill="url(#trRed)"/><rect x="114" y="36" width="78" height="14" rx="7" fill="url(#trDark)"/>'+TWIN(134,60,38,32)+'<rect x="26" y="132" width="160" height="14" rx="5" fill="#232d45"/><circle cx="30" cy="94" r="10" fill="#fff6bf" stroke="#d99400" stroke-width="4"/>'+TWHEEL(52,158,15)+TWHEEL(90,158,15)+TWHEEL(150,152,22)+'<path d="M52 158h98" stroke="#ffd76a" stroke-width="6" stroke-linecap="round"/>',
bullettrain:TRAIL+'<path d="M4 146Q40 82 116 76h80v84H18q-16 0-14-14z" fill="url(#trWht)" stroke="#8fa3b8" stroke-width="3"/><path d="M4 148q60-22 192-22v14Q90 140 14 158z" fill="#3a86e0"/><path d="M66 100q22-16 44-17v22q-20 2-44 6z" fill="#2a3a5e"/><path d="M76 100q12-7 24-9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>'+TWIN(122,92,20,20)+TWIN(148,92,20,20)+TWIN(174,92,18,20)+'<ellipse cx="28" cy="138" rx="9" ry="5" fill="#fff6bf" stroke="#d99400" stroke-width="2.5"/><path d="M22 160h174v10H40q-14 0-18-10z" fill="#3b4a66"/><path d="M150 54h40M132 40h54M164 26h28" stroke="#7cc8ff" stroke-width="6" stroke-linecap="round"/>',
goodstrain:TRAIL+'<path d="M6 160v-54q0-10 10-10h44v64z" fill="url(#trGrn)" stroke="#205c30" stroke-width="3"/>'+TWIN(14,106,24,20)+'<path d="M6 140h54" stroke="#ffc93c" stroke-width="7"/><path d="M60 152h10M126 152h10" stroke="#232d45" stroke-width="7"/><g fill="#2b3040"><circle cx="82" cy="108" r="11"/><circle cx="98" cy="102" r="13"/><circle cx="114" cy="108" r="11"/></g><path d="M68 110h60l-6 48H74z" fill="url(#trBrn)" stroke="#5f3714" stroke-width="3"/><path d="M82 114l2 42M98 114v42M114 114l-2 42" stroke="#5f3714" stroke-width="3"/><rect x="136" y="98" width="58" height="60" rx="4" fill="url(#trBlue)" stroke="#1f56a8" stroke-width="3"/><path d="M148 102v52M160 102v52M172 102v52M184 102v52" stroke="#1f56a8" stroke-width="3"/>'+[18,46,80,116,148,182].map(x=>TWHEEL(x,164,9)).join(''),
toytrain:'<path d="M0 150L52 60l38 52 36-70 74 108z" fill="#7fae8e"/><path d="M52 60l16 22-14-4-14 6zM126 42l20 30-18-6-18 8z" fill="#fff"/>'+TRAIL+TPUFF(44,72,9)+'<rect x="34" y="88" width="16" height="26" rx="3" fill="#232d45"/><rect x="16" y="108" width="52" height="40" rx="12" fill="url(#trBlue)"/><rect x="58" y="90" width="36" height="58" rx="4" fill="url(#trBlue)"/><rect x="52" y="82" width="48" height="10" rx="5" fill="#ffc93c"/>'+TWIN(64,100,22,18)+'<path d="M94 148h14" stroke="#232d45" stroke-width="6"/><rect x="108" y="96" width="82" height="52" rx="6" fill="url(#trYel)" stroke="#b87c06" stroke-width="3"/><rect x="102" y="88" width="94" height="10" rx="5" fill="#e8434f"/>'+TWIN(116,106,18,18)+TWIN(140,106,18,18)+TWIN(164,106,18,18)+[30,54,80,124,174].map(x=>TWHEEL(x,160,11)).join('')+'<circle cx="16" cy="124" r="6" fill="#fff6bf" stroke="#d99400" stroke-width="3"/>',
metrotrain:'<path d="M10 184V92Q10 14 100 14t90 78v92z" fill="#3b4a66"/><path d="M24 184V94Q24 28 100 28t76 66v90z" fill="#1b2440"/><path d="M62 184l-18 10M138 184l18 10" stroke="#a3aec2" stroke-width="6" stroke-linecap="round"/><rect x="44" y="50" width="112" height="128" rx="24" fill="url(#trWht)" stroke="#8fa3b8" stroke-width="3"/><rect x="66" y="58" width="68" height="18" rx="6" fill="#1b2440"/>'+TT(100,73,'CITY',15,'#ffd23f')+'<rect x="54" y="82" width="92" height="42" rx="10" fill="#2a3a5e"/><path d="M66 114l16-24M80 114l10-14" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/><rect x="44" y="132" width="112" height="14" fill="#46ab5c"/><circle cx="62" cy="158" r="8" fill="#fff6bf" stroke="#d99400" stroke-width="3"/><circle cx="138" cy="158" r="8" fill="#fff6bf" stroke="#d99400" stroke-width="3"/><rect x="82" y="152" width="36" height="12" rx="5" fill="#66738a"/>',
snowtrain:'<rect x="4" y="22" width="192" height="160" rx="18" fill="#a9d4f2"/><g fill="#fff"><circle cx="30" cy="48" r="5"/><circle cx="70" cy="36" r="4"/><circle cx="112" cy="50" r="5"/><circle cx="152" cy="36" r="5"/><circle cx="178" cy="62" r="4"/><circle cx="52" cy="72" r="4"/></g><path d="M58 176h136" stroke="#66738a" stroke-width="6"/><rect x="82" y="84" width="108" height="78" rx="8" fill="url(#trYel)" stroke="#b87c06" stroke-width="3"/><path d="M82 138h108" stroke="#e8434f" stroke-width="11"/><rect x="76" y="76" width="120" height="13" rx="6" fill="#fff"/>'+TWIN(94,96,30,26)+TWIN(140,96,34,26)+TWHEEL(108,166,12)+TWHEEL(164,166,12)+'<path d="M88 106Q66 146 34 176h54z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="3" stroke-linejoin="round"/><path d="M4 182v-46q14-18 28-4q16 0 14 18q16 6 14 32z" fill="#fff" stroke="#cfe1f0" stroke-width="3"/><circle cx="40" cy="116" r="8" fill="#fff"/><circle cx="58" cy="100" r="6" fill="#fff"/><circle cx="22" cy="106" r="6" fill="#fff"/>',
sleepertrain:'<rect x="4" y="14" width="192" height="170" rx="18" fill="#1f2c5c"/><path d="M164 32a18 18 0 1 0 14 28a16 16 0 0 1-14-28z" fill="#ffe99a"/><g fill="#fff"><circle cx="30" cy="36" r="3"/><circle cx="70" cy="28" r="2.5"/><circle cx="110" cy="42" r="3"/><circle cx="50" cy="54" r="2"/></g><path d="M8 176h184" stroke="#a3aec2" stroke-width="6"/><rect x="12" y="70" width="176" height="92" rx="12" fill="url(#trPur)" stroke="#40217d" stroke-width="3"/><rect x="24" y="82" width="152" height="64" rx="8" fill="#ffe9b0" stroke="#40217d" stroke-width="3"/><rect x="30" y="126" width="140" height="13" rx="4" fill="#3a86e0"/><rect x="30" y="98" width="140" height="6" rx="3" fill="#9a6136"/><rect x="34" y="116" width="30" height="13" rx="6" fill="#fff"/><circle cx="62" cy="113" r="11" fill="#c98a5a"/><path d="M51 111q2-12 13-10t10 10q-10-5-23 0z" fill="#2a1d16"/><path d="M57 115h4M65 115h4" stroke="#2a1d16" stroke-width="2" stroke-linecap="round"/><path d="M74 128q0-16 20-16h60q12 0 12 16z" fill="#ff8c9c"/>'+TT(92,96,'z z',16,'#5a33a8')+TWHEEL(42,166,10)+TWHEEL(158,166,10),
tram:'<path d="M0 26h200" stroke="#66738a" stroke-width="4"/><path d="M100 60l-18-18 24-15" stroke="#3b4a66" stroke-width="5" fill="none" stroke-linejoin="round"/>'+TRAIL+'<rect x="14" y="60" width="172" height="102" rx="16" fill="url(#trGrn)" stroke="#205c30" stroke-width="3"/><rect x="14" y="66" width="172" height="10" fill="#fff3cf"/><path d="M16 134h168" stroke="#fff3cf" stroke-width="12"/>'+TWIN(24,84,30,32)+'<rect x="62" y="82" width="28" height="74" rx="4" fill="#cdeeff" stroke="#2a2550" stroke-width="3"/><path d="M76 82v74" stroke="#2a2550" stroke-width="3"/>'+TWIN(98,84,34,32)+TWIN(140,84,34,32)+TWHEEL(46,164,11)+TWHEEL(154,164,11)+'<circle cx="22" cy="146" r="6" fill="#fff6bf" stroke="#d99400" stroke-width="3"/>',
signal:S+'<rect x="93" y="104" width="14" height="78" fill="url(#trGrey)"/><rect x="70" y="174" width="60" height="12" rx="4" fill="#3b4a66"/><rect x="66" y="10" width="68" height="112" rx="22" fill="#232d45" stroke="#66738a" stroke-width="4"/><circle cx="100" cy="42" r="20" fill="#5c1f28"/><circle cx="100" cy="92" r="28" fill="#3ddc6c" opacity=".3"/><circle cx="100" cy="92" r="20" fill="#3ddc6c"/><circle cx="93" cy="85" r="6" fill="#fff" opacity=".7"/>',
ticket:S+'<g transform="rotate(-10 100 100)"><path d="M12 56h176v26a18 18 0 0 0 0 36v26H12v-26a18 18 0 0 0 0-36z" fill="#ffe7a3" stroke="#d99400" stroke-width="5" stroke-linejoin="round"/><path d="M138 62v76" stroke="#d99400" stroke-width="4" stroke-dasharray="7 7"/><rect x="36" y="66" width="94" height="22" rx="5" fill="#e8434f"/>'+TT(83,83,'TICKET',18,'#fff')+'<path d="M40 102h84M40 116h84M40 130h52" stroke="#a87708" stroke-width="5" stroke-linecap="round"/><path d="M152 76v48M160 76v48M170 76v48" stroke="#2a2550" stroke-width="5"/></g>',
suitcase:S+'<path d="M74 58V34q0-8 8-8h36q8 0 8 8v24" stroke="#1f3f7a" stroke-width="10" fill="none"/><rect x="22" y="54" width="156" height="122" rx="22" fill="url(#trBlue)" stroke="#1f56a8" stroke-width="4"/><path d="M24 92h152" stroke="#1b3568" stroke-width="10"/><path d="M28 92h144" stroke="#ffd23f" stroke-width="5" stroke-dasharray="4 4"/><g fill="#ffd23f" stroke="#a87708" stroke-width="2.5"><rect x="146" y="86" width="16" height="12" rx="3"/><rect x="150" y="98" width="8" height="18" rx="4"/></g><rect x="52" y="116" width="78" height="44" rx="9" fill="#5fa4f0" stroke="#1f56a8" stroke-width="4"/><circle cx="40" cy="180" r="7" fill="#1b1f33"/><circle cx="160" cy="180" r="7" fill="#1b1f33"/>',
umbrella:S+'<path d="M100 28v126q0 20 20 20t20-18" stroke="#9a6136" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M100 14v12" stroke="#9a6136" stroke-width="7" stroke-linecap="round"/><path d="M12 106Q18 24 100 24t88 82q-14-14-30 0q-14-14-29 0q-14-14-29 0q-14-14-29 0q-14-14-29 0q-16-14-30 0z" fill="url(#trYel)" stroke="#b87c06" stroke-width="4" stroke-linejoin="round"/><path d="M42 106Q56 40 100 24q44 16 58 82M71 106Q80 50 100 24q20 26 29 82" stroke="#b87c06" stroke-width="3" fill="none"/>',
station:S+'<rect x="16" y="84" width="168" height="84" fill="#ffe3b3" stroke="#b9863a" stroke-width="4"/><path d="M4 88L36 50h128l32 38z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="4" stroke-linejoin="round"/><rect x="76" y="22" width="48" height="50" rx="6" fill="#ffe3b3" stroke="#b9863a" stroke-width="4"/><path d="M68 26l32-20 32 20z" fill="#e8434f" stroke="#8c1c28" stroke-width="4" stroke-linejoin="round"/><circle cx="100" cy="48" r="16" fill="#fff" stroke="#2a2550" stroke-width="4"/><path d="M100 48V38M100 48l7 4" stroke="#2a2550" stroke-width="3.5" stroke-linecap="round"/><rect x="48" y="92" width="104" height="20" rx="5" fill="#1f56a8"/>'+TT(100,108,'STATION',17,'#fff')+'<path d="M82 168v-30a18 18 0 0 1 36 0v30z" fill="#7a4c2b"/>'+TWIN(30,122,34,28)+TWIN(136,122,34,28)+'<rect x="4" y="166" width="192" height="18" rx="5" fill="#a3aec2"/><path d="M8 170h184" stroke="#ffd23f" stroke-width="5"/>',
bridge:'<rect x="4" y="30" width="192" height="154" rx="18" fill="#cfeeff"/><path d="M4 164q24-10 48 0t48 0 48 0 48 0v8q0 12-16 12H20q-16 0-16-12z" fill="#3fa4e6"/><path d="M4 96h38l-14 76H4zM196 96h-38l14 76h24z" fill="#7fae6a"/><rect x="4" y="82" width="192" height="16" fill="url(#trDark)"/><path d="M38 168q8-66 62-66t62 66" stroke="#e8434f" stroke-width="11" fill="none"/><path d="M56 98v26M78 98v9M122 98v9M144 98v26" stroke="#e8434f" stroke-width="7"/><path d="M4 78h192" stroke="#a3aec2" stroke-width="5"/><g><rect x="44" y="50" width="38" height="26" rx="5" fill="url(#trRed)"/><rect x="86" y="50" width="34" height="26" rx="4" fill="url(#trYel)"/><rect x="124" y="50" width="34" height="26" rx="4" fill="url(#trBlue)"/><g fill="#cdeeff"><rect x="50" y="55" width="12" height="9"/><rect x="92" y="55" width="9" height="9"/><rect x="105" y="55" width="9" height="9"/><rect x="130" y="55" width="9" height="9"/><rect x="143" y="55" width="9" height="9"/></g></g>',
tunnel:S+'<path d="M2 178Q18 40 100 22q82 18 98 156z" fill="#6fb05e"/><path d="M34 74q26-34 66-44" stroke="#96cf83" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M38 180v-56a62 62 0 0 1 124 0v56z" fill="#b8c0cd" stroke="#66738a" stroke-width="4"/><path d="M38 124h18M144 124h18M56 80l14 14M144 80l-14 14M100 62v16M38 152h18M144 152h18" stroke="#66738a" stroke-width="4"/><path d="M56 180v-54a44 44 0 0 1 88 0v54z" fill="#141a30"/><path d="M90 128L64 182M110 128l26 54" stroke="#a3aec2" stroke-width="5"/><path d="M84 142h32M78 156h44M70 172h60" stroke="#9a6136" stroke-width="6"/>',
trainwindow:'<rect x="8" y="20" width="184" height="152" rx="22" fill="url(#trGrey)"/><clipPath id="trWc"><rect x="24" y="36" width="152" height="112" rx="14"/></clipPath><g clip-path="url(#trWc)"><rect x="24" y="36" width="152" height="112" fill="#bfe8ff"/><circle cx="150" cy="58" r="13" fill="#ffd23f"/><path d="M24 104l36-38 32 34 28-26 56 34v44H24z" fill="#8fc7a0"/><path d="M24 112q76-20 152 0v40H24z" fill="#7cc466"/><g><ellipse cx="72" cy="128" rx="20" ry="11" fill="#fff"/><path d="M62 120q8-4 10 4t-8 8zM80 124q8 0 6 8t-10 2z" fill="#3b2a20"/><circle cx="50" cy="120" r="8" fill="#fff"/><ellipse cx="45" cy="123" rx="5" ry="4" fill="#ffb3a7"/><circle cx="50" cy="118" r="1.8" fill="#1b1f33"/><path d="M60 136v10M68 137v10M78 137v10M86 135v10" stroke="#3b2a20" stroke-width="3.5"/></g><g><ellipse cx="136" cy="116" rx="12" ry="7" fill="#b87a4b"/><circle cx="123" cy="111" r="5" fill="#b87a4b"/><path d="M129 121v7M142 121v7" stroke="#7a4c2b" stroke-width="3"/></g></g><rect x="24" y="36" width="152" height="112" rx="14" fill="none" stroke="#3b4a66" stroke-width="6"/><path d="M24 36h24q-4 40-24 58zM176 36h-24q4 40 24 58z" fill="#e8434f"/><rect x="2" y="156" width="196" height="20" rx="8" fill="#9a6136"/>',
platform:'<rect x="4" y="22" width="192" height="162" rx="18" fill="#dff1ff"/><path d="M4 184V100h192v84z" fill="#b8c0cd"/><path d="M4 146h192v10H4z" fill="#ffd23f"/><path d="M4 156h192v14q0 14-18 14H22q-18 0-18-14z" fill="#5b6478"/><path d="M10 172h180" stroke="#dfe5ee" stroke-width="5"/>'+[[48,'#e8434f'],[100,'#3a86e0'],[152,'#46ab5c']].map(([x,c])=>'<g><path d="M'+(x-7)+' 118v20M'+(x+7)+' 118v20" stroke="#2a2550" stroke-width="8" stroke-linecap="round"/><rect x="'+(x-17)+'" y="80" width="34" height="42" rx="12" fill="'+c+'"/><circle cx="'+x+'" cy="62" r="17" fill="#c98a5a"/><path d="M'+(x-18)+' 60q2-20 18-20t18 20q-16-10-36 0z" fill="#2a1d16"/><circle cx="'+(x-6)+'" cy="64" r="2.4" fill="#1b1f33"/><circle cx="'+(x+6)+'" cy="64" r="2.4" fill="#1b1f33"/><path d="M'+(x-5)+' 71q5 4 10 0" stroke="#7a2e2e" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>').join(''),
bdelhi:TBOARD('DELHI','Platform 2','#ffd23f'),
bmumbai:TBOARD('MUMBAI','5 o’clock','#8fdc9a'),
bchennai:TBOARD('CHENNAI','LATE','#ff9a8f')
});
/* the pictures' words */
Object.assign(IT,{
steamtrain:{n:'steam engine',a:'a steam engine',k:['steam','engine'],w:['red','old','puffs smoke','big wheels','loud'],ch:'Does it puff smoke or bubbles?',m:'The steam engine is old and red. It puffs white smoke.',can:'puff white smoke',o:1},
bullettrain:{n:'bullet train',a:'a bullet train',k:['bullet'],w:['white','pointy nose','super fast','smooth'],ch:'Is it fast or slow?',m:'The bullet train is super fast. It has a pointy nose.',can:'go very fast',o:1},
goodstrain:{n:'goods train',a:'a goods train',k:['goods','good'],w:['long','heavy','carries coal','many wagons'],ch:'Does it carry boxes or people?',m:'The goods train is long and heavy. It carries coal and boxes.',can:'carry heavy boxes',o:1},
toytrain:{n:'toy train',a:'a toy train',k:['toy'],w:['small','blue and yellow','slow','climbs mountains'],ch:'Does it climb mountains or swim?',m:'The toy train is small. It climbs up the mountain.',can:'climb up mountains',o:1},
metrotrain:{n:'metro train',a:'a metro train',k:['metro'],w:['white and green','underground','quick','many stops'],ch:'Does it go under the city or over the sea?',m:'The metro train goes under the city. It stops many times.',can:'go under the city',o:1},
snowtrain:{n:'snow plough',a:'a snow plough',k:['snow','plough','plow'],w:['yellow','strong','pushes snow','a big blade'],ch:'Does it push snow or sand?',m:'The snow plough is strong. It pushes the snow away.',can:'push the snow away',o:1},
sleepertrain:{n:'sleeper train',a:'a sleeper train',k:['sleeper'],w:['purple','comfy beds','goes at night','quiet'],ch:'Does it have beds or a pool?',m:'The sleeper train has comfy beds. It travels all night.',can:'travel all night',o:1},
tram:{n:'tram',a:'a tram',k:['tram'],w:['green','on the street','rings a bell','big windows'],ch:'Does it go on the street or in the sky?',m:'The tram is green. It goes on the street next to cars.',can:'go on the street',o:1},
signal:{n:'signal',a:'a signal',k:['signal','light'],w:['tall','red and green','shines'],ch:'Does green mean go or stop?',m:'The signal is green. Green means go.',can:'tell the train to stop',o:1},
ticket:{n:'ticket',a:'a ticket',k:['ticket'],w:['yellow','paper','small','for the train'],ch:'Do you show it or eat it?',m:'The ticket is small. You show it on the train.',can:'let you ride the train',o:1},
suitcase:{n:'blue bag',a:'a blue bag',k:['bag','suitcase'],w:['blue','a long zip','a handle','big'],ch:'Is it blue or red?',m:'The bag is blue. It has a long zip.',can:'carry all your things',o:1},
umbrella:{n:'umbrella',a:'an umbrella',k:['umbrella'],w:['yellow','a long handle','opens up','for the rain'],ch:'Is it for rain or for lunch?',m:'The umbrella is yellow. It keeps you dry in the rain.',can:'keep you dry',o:1},
station:{n:'train station',a:'a train station',k:['station'],w:['busy','a big clock','a red roof','platforms'],ch:'Do trains stop here or planes?',m:'The train station is busy. It has a big clock.',can:'get very busy',o:1},
bridge:{n:'bridge',a:'a bridge',k:['bridge'],w:['high','red','long','over the river'],ch:'Does it go over the river or under it?',m:'The bridge is high. It goes over the river.',can:'go over a river',o:1},
tunnel:{n:'tunnel',a:'a tunnel',k:['tunnel'],w:['dark','long','round','inside a hill'],ch:'Is it dark or bright inside?',m:'The tunnel is dark. It goes through the hill.',can:'go through a hill',o:1},
trainwindow:{n:'train window',a:'a train window',k:['window'],w:['big','green fields','cows outside','clear'],ch:'Do you look out of it or drink it?',m:'The train window is big. You can see cows outside.',can:'show you the fields',o:1},
platform:{n:'platform',a:'a platform',k:['platform','line'],w:['long','a yellow line','busy'],ch:'Is the line yellow or black?',m:'The platform has a yellow line. We stand behind it.',can:'get very full',o:1},
bdelhi:{n:'Delhi board',a:'the Delhi board',k:['delhi','platform'],w:['platform two'],ch:'Platform two or platform five?',m:'The train to Delhi is on platform two.',can:'tell you the platform',o:1},
bmumbai:{n:'Mumbai board',a:'the Mumbai board',k:['mumbai','five'],w:['five o’clock'],ch:'Five o’clock or midnight?',m:'The train to Mumbai leaves at five o’clock.',can:'tell you the time',o:1},
bchennai:{n:'Chennai board',a:'the Chennai board',k:['chennai','late'],w:['late'],ch:'Is it late or early?',m:'The train to Chennai is late.',can:'tell you it is late',o:1}
});
/* train stickers for the gift shelf */
const TRAINS=['steamtrain','bullettrain','goodstrain','toytrain','metrotrain','snowtrain','sleepertrain','tram','signal','ticket','suitcase','umbrella','station','bridge','tunnel'];

/* ---- Who Am I? Trains: he guesses from a clue, then gives a clue about the same train ---- */
const TRAINWHO=[
 {a:'steamtrain',p:['steamtrain','metrotrain','tram'],q:'I am very old. I puff smoke and say choo choo. Who am I?',ch:'Are you a steam engine or a tram?',r:()=>'I am a steam engine! Hot steam turns my wheels.'},
 {a:'bullettrain',p:['goodstrain','bullettrain','toytrain'],q:'I have a pointy nose and I am super fast. Who am I?',ch:'Are you a bullet train or a toy train?',r:()=>'I am a bullet train! I go much faster than a car.'},
 {a:'goodstrain',p:['tram','sleepertrain','goodstrain'],q:'I carry coal and heavy boxes, not people. Who am I?',ch:'Are you a goods train or a sleeper train?',r:()=>'I am a goods train! I can have a hundred wagons.'},
 {a:'toytrain',p:['toytrain','bullettrain','metrotrain'],q:'I am small, and I climb slowly up the mountains. Who am I?',ch:'Are you a toy train or a metro train?',r:()=>'I am a toy train! I climb all the way up to Darjeeling.'},
 {a:'metrotrain',p:['steamtrain','metrotrain','snowtrain'],q:'I go under the city and I stop at many stations. Who am I?',ch:'Are you a metro train or a steam engine?',r:()=>'I am a metro train! I never get stuck behind cars.'},
 {a:'snowtrain',p:['tram','goodstrain','snowtrain'],q:'I work in winter. I push the snow off the track. Who am I?',ch:'Are you a snow plough or a tram?',r:()=>'I am a snow plough! I clear the way for other trains.'},
 {a:'sleepertrain',p:['sleepertrain','toytrain','snowtrain'],q:'I have beds inside and I travel all night. Who am I?',ch:'Are you a sleeper train or a toy train?',r:()=>'I am a sleeper train! You wake up in a new city.'},
 {a:'tram',p:['bullettrain','tram','steamtrain'],q:'I go on the street, next to the cars. Who am I?',ch:'Are you a tram or a bullet train?',r:()=>'I am a tram! I ring my bell in the street.'}
];
TRAINWHO.forEach(x=>{x.m='You are '+IT[x.a].a+'!'});
const TRAINCLUE=[
 {a:'steamtrain',q:'Now you are the steam engine! Give us a clue.',m:'I puff out white smoke.'},
 {a:'bullettrain',q:'Now you are the bullet train! Give us a clue.',m:'I go faster than a car.'},
 {a:'goodstrain',q:'Now you are the goods train! Give us a clue.',m:'I carry big heavy boxes.'},
 {a:'toytrain',q:'Now you are the toy train! Give us a clue.',m:'I climb up the mountain slowly.'},
 {a:'metrotrain',q:'Now you are the metro train! Give us a clue.',m:'I go under the city.'},
 {a:'snowtrain',q:'Now you are the snow plough! Give us a clue.',m:'I push the snow away.'},
 {a:'sleepertrain',q:'Now you are the sleeper train! Give us a clue.',m:'I have beds for sleeping.'},
 {a:'tram',q:'Now you are the tram! Give us a clue.',m:'I drive next to cars.'}
];
const TRAINWHOMK=(t,n)=>shuffle(TRAINWHO).flatMap(x=>[seaMulti(x,'You are ___!'),seaPeer(TRAINCLUE.find(c=>c.a===x.a),x.a)]).slice(0,n);

/* ---- Fast or Slow: compare two; the reply is always a true fact, whatever he answers ---- */
const TRAINCOMPARE=[
 {a:'bullettrain',p:['steamtrain','bullettrain'],q:'Which one is faster, the bullet train or the steam engine?',ch:'The bullet train or the steam engine?',m:'The bullet train is faster than the steam engine.',r:()=>'A bullet train can go three hundred kilometres in one hour!'},
 {a:'toytrain',p:['toytrain','bullettrain'],q:'Which one is slower, the toy train or the bullet train?',ch:'The toy train or the bullet train?',m:'The toy train is slower than the bullet train.',r:()=>'The toy train goes slowly, so you can enjoy the mountains.'},
 {a:'goodstrain',p:['goodstrain','tram'],q:'Which one is longer, the goods train or the tram?',ch:'The goods train or the tram?',m:'The goods train is longer than the tram.',r:()=>'Some goods trains are longer than ten football fields!'},
 {a:'steamtrain',p:['metrotrain','steamtrain'],q:'Which one is older, the steam engine or the metro train?',ch:'The steam engine or the metro train?',m:'The steam engine is older than the metro train.',r:()=>'The first steam engine on rails ran over two hundred years ago!'},
 {a:'goodstrain',p:['toytrain','goodstrain'],q:'Which one is heavier, the goods train or the toy train?',ch:'The goods train or the toy train?',m:'The goods train is heavier than the toy train.',r:()=>'A full goods train weighs more than a hundred elephants!'},
 {a:'ticket',p:['suitcase','ticket'],q:'Which one is lighter, the ticket or the bag?',ch:'The ticket or the bag?',m:'The ticket is lighter than the bag.',r:()=>'A ticket is only a little piece of paper.'},
 {a:'bridge',p:['tunnel','bridge'],q:'Which one is higher, the bridge or the tunnel?',ch:'The bridge or the tunnel?',m:'The bridge is higher than the tunnel.',r:()=>'India has a rail bridge that is higher than the Eiffel Tower!'},
 {a:'sleepertrain',p:['sleepertrain','metrotrain'],q:'Which one goes farther, the sleeper train or the metro train?',ch:'The sleeper train or the metro train?',m:'The sleeper train goes farther than the metro train.',r:()=>'A sleeper train can travel all night, and all day too.'}
];
const TRAINCOMPAREMK=(t,n)=>shuffle(TRAINCOMPARE).slice(0,n).map(x=>seaMulti(x,'The ___ is ___ than the ___.'));

/* ---- Station Announcer: he reads the boards out loud. Always in this order, and always ends with goodbye ---- */
const TRAINSAY=[
 {a:'station',q:'Good morning, announcer! People are coming in. What do you say to them?',ch:'Welcome, or go away?',m:'Good morning, and welcome to our station.'},
 {a:'bdelhi',q:'Look at the board! Where is the train to Delhi?',ch:'Platform two or platform five?',m:'The train to Delhi is on platform two.'},
 {a:'bmumbai',q:'When does the Mumbai train leave?',ch:'At five o’clock or at midnight?',m:'The train to Mumbai leaves at five o’clock.'},
 {a:'bchennai',q:'Oh no, look at the Chennai train! What is wrong?',ch:'Is it late or is it early?',m:'Sorry, the train to Chennai is late.'},
 {a:'platform',q:'People are standing too close to the edge! What do you tell them?',ch:'Stand back, or come closer?',m:'Please stand behind the yellow line.'},
 {a:'bullettrain',q:'A fast train is coming! What do you tell everyone?',ch:'Be careful, or go to sleep?',m:'Be careful, a fast train is coming.'},
 {a:'suitcase',q:'Somebody forgot a bag! What do you ask everyone?',ch:'Whose bag is this, or whose dog is this?',m:'Hello everyone, whose blue bag is this?'},
 {a:'metrotrain',q:'The train is leaving. What do you say to the people on it?',ch:'Have a safe journey, or good morning?',m:'Goodbye, and have a safe journey!'}
];
const TRAINSAYMK=(t,n)=>{const last=TRAINSAY.length-1,ix=shuffle([...Array(last).keys()]).slice(0,Math.max(1,n-1)).sort((a,b)=>a-b).concat(last);return ix.map(i=>seaPeer(TRAINSAY[i],TRAINSAY[i].a))};

/* ---- Train Stories ---- */
const TRAINSTORIES=[
 {s:[[['sleepertrain'],'bang'],[['snowtrain'],'arrow'],[['station'],'heart']],l:['First, our train got stuck in the snow.','Then, a snow plough cleared the track.','Last, we got home and drank hot soup.']},
 {s:[[['elephant'],'bang'],[['steamtrain'],'zz'],[['elephant'],'heart']],l:['First, an elephant stood on the track.','Then, our train stopped and waited.','Last, the elephant waved goodbye with its trunk.']},
 {s:[[['monkey','toytrain'],'bang'],[['monkey','banana'],'arrow'],[['monkey'],'heart']],l:['First, a monkey jumped onto the train.','Then, it took my yellow banana.','Last, we shared the banana and laughed.']},
 {s:[[['suitcase'],'q'],[['station','suitcase'],'arrow'],[['suitcase'],'heart']],l:['First, I left my bag on the train.','Then, I told the station master about it.','Last, I got my blue bag back.']},
 {s:[[['robot','bullettrain'],'arrow'],[['tunnel'],'bang'],[['robot'],'heart']],l:['First, a robot drove our train.','Then, the lights went out in the tunnel.','Last, its glowing eyes showed us the way.']}
];
const TRAINPREDICT=[
 {p:['elephant','steamtrain'],q:'A big elephant is standing on the track. What will the driver do?',ch:'Stop the train or go faster?',m:'I think the driver will stop the train.'},
 {p:['dog','suitcase'],q:'A dog is sniffing a lost bag. What is inside?',ch:'Food or a boat?',m:'I think there is yummy food inside the bag.'},
 {p:['signal','metrotrain'],q:'The signal turns green. What will the train do?',ch:'Go or stop?',m:'I think the train will start to go.'},
 {p:['ticket','station'],q:'You can’t find your ticket. What will you do?',ch:'Ask for help or hide?',m:'I think I will ask someone for help.'}
];

/* ---- Ticket Counter: he is the passenger ---- */
const TICKETCHATS=[
 {t:'Buying a train ticket',i:'ticket',turns:[
  {q:'Next, please! Hello. Where do you want to go?',st:'One ticket to ___, please.',ch:'To Mumbai or to Delhi?',m:'One ticket to Mumbai, please.',r:a=>'Lovely! Let me find you a seat.'},
  {ask:'Now ask: When does the train leave?',st:'When does the train leave?',reply:'It leaves at five o’clock.'},
  {q:'Which seat would you like?',st:'I want ___, please.',ch:'By the window or by the door?',m:'I want a window seat, please.',r:a=>'Good choice. That seat is yours.'},
  {q:'Here is your ticket! What do you say?',st:'Thank you ___.',ch:'Thank you, or no way?',m:'Thank you very much for your help!',r:a=>'You’re welcome. Have a great trip!'}]},
 {t:'Asking for help at the counter',i:'station',turns:[
  {ask:'You don’t know where your train is. Ask: Which platform is it?',st:'Which platform is it?',reply:'Platform two, then left, then up the stairs, then right, then left again! Oops, that was a lot.'},
  {q:'I said too much, too fast! What can you ask me?',st:'Can you ___, please?',ch:'Can you say it again, or can you sing?',m:'Can you say that again slowly, please?',r:a=>'Of course. Platform two. Follow the blue signs.'},
  {q:'It is busy and noisy here. How is it for you?',st:'It is ___.',ch:'Is it too loud, or is it okay?',m:'It is too loud for me here.',r:a=>'Thank you for telling me. We have a quiet room too.'},
  {ask:'Ask one more thing: Where is the washroom?',st:'Where is the washroom?',reply:'It is next to the tea shop.'}]},
 {t:'Tickets for the family',i:'metrotrain',turns:[
  {q:'Hello! How many tickets do you need?',st:'I need ___.',ch:'One ticket or four tickets?',m:'I need four tickets for my family, please.',r:a=>'No problem at all!'},
  {q:'Who is coming with you?',st:'___ is coming with me.',ch:'Your family or a dinosaur?',m:'My whole family is coming with me.',r:a=>'How nice to travel together!'},
  {ask:'Now ask: How much is it?',st:'How much is it?',reply:'It is two hundred rupees, please.'},
  {q:'How will you pay?',st:'I will pay with ___.',ch:'With cash or with a card?',m:'I will pay with cash today.',r:a=>'Thank you. Here are your tickets.'}]},
 {t:'A full train',i:'sleepertrain',turns:[
  {q:'Sorry, the morning train is full. What can you ask me?',st:'Is there ___?',ch:'Is there another train, or another cake?',m:'Is there another train later today?',r:a=>'Yes, there is! It leaves in the evening.'},
  {q:'You have to wait a bit. How do you feel about that?',st:'I feel ___.',ch:'Is it okay, or are you upset?',m:'I feel a bit upset, but I can wait.',r:a=>'Thank you for telling me how you feel.'},
  {ask:'Ask: How long is the wait?',st:'How long is the wait?',reply:'It is two hours. I will call you when it is time.'},
  {q:'What will you do while you wait?',st:'I will ___.',ch:'Eat a snack or read a book?',m:'I will sit down and eat a snack.',r:a=>'That is a good plan!'}]}
];
/* ---- Lost Bag: he describes what is missing, and once he is the station master ---- */
const LOSTCHATS=[
 {t:'A lost blue bag',i:'suitcase',turns:[
  {q:'Hello, I am the station master. What is wrong?',st:'I lost ___.',ch:'Did you lose your bag or your lunch?',m:'I lost my bag on the train.',r:a=>'Oh no! I will help you look.'},
  {q:'What does your bag look like?',st:'It is ___.',ch:'Is it blue or is it green?',m:'It is blue and it has a zip.',r:a=>'Thank you, that helps me.'},
  {q:'What is inside your bag?',st:'There ___ inside.',ch:'Books or a tiger?',m:'There are books and a water bottle inside.',r:a=>'Good remembering! Let me look.'},
  {ask:'Now ask me: Did you find my bag?',st:'Did you find my bag?',reply:'Yes! Here it is, blue with a zip.'}]},
 {t:'Lost headphones',i:'headphones',turns:[
  {q:'You look worried. What happened?',st:'I can’t find ___.',ch:'Your headphones or your nose?',m:'I can’t find my headphones anywhere.',r:a=>'That is hard. I am here to help.'},
  {ask:'You can ask me: Can you help me look?',st:'Can you help me look?',reply:'Yes, of course! We will look together.'},
  {q:'Where did you see them last?',st:'I saw them ___.',ch:'On the seat or on the moon?',m:'I saw them on my train seat.',r:a=>'Good. I will check the train.'},
  {q:'Look, red headphones! How do you feel now?',st:'I feel ___.',ch:'Happy or still worried?',m:'I feel so happy now. Thank you!',r:a=>'Thank you for telling me. Take good care of them.'}]},
 {t:'Getting lost at the station',i:'platform',turns:[
  {q:'You can’t see your family. Who can help you?',st:'___ can help me.',ch:'The station master or a pigeon?',m:'The station master can help me.',r:a=>'Yes! Look for a worker in a uniform.'},
  {q:'You found the station master. What do you say?',st:'I am ___.',ch:'I am lost, or I am a train?',m:'I am lost. Can you help me, please?',r:a=>'Well said. You are safe with me.'},
  {q:'Where did you see your family last?',st:'I saw them ___.',ch:'By the ticket counter or in the sky?',m:'I saw them near the ticket counter.',r:a=>'Thank you. Let’s stay here and call them.'},
  {ask:'Now ask me: Can you call my family?',st:'Can you call my family?',reply:'Yes. They are coming right now!'}]},
 {t:'A lost umbrella',i:'umbrella',turns:[
  {ask:'Now you are the station master! Ask me: What did you lose?',st:'What did you lose?',reply:'I lost my umbrella, and it is raining!'},
  {ask:'Good question! Now ask me: What does it look like?',st:'What does it look like?',reply:'It is yellow with a long brown handle.'},
  {q:'Hmm, is my umbrella this small red one?',st:'No, ___.',ch:'Is my umbrella red or yellow?',m:'No, your umbrella is the yellow one.',r:a=>'Yes, mine is yellow. You listened so well!'},
  {q:'You found it! Thank you, station master!',st:'You’re ___.',ch:'You’re welcome, or you’re a train?',m:'You’re welcome. Have a nice trip!',r:a=>'Goodbye, and thank you again!'}]}
];
/* ---- Train Chat ---- */
const TRAINCHATS=[
 {t:'Going on a train trip',i:'bullettrain',turns:[
  {q:'Where would you go by train?',st:'I would go to ___.',ch:'To the beach or to the mountains?',m:'I would go to the beach by train.',r:a=>'That sounds like a great trip!'},
  {q:'Who would you take with you?',st:'I would take ___.',ch:'A friend or a shark?',m:'I would take my best friend with me.',r:a=>'You will have so much fun!'},
  {ask:'Your turn! Ask me: Where do you want to go?',st:'Where do you want to go?',reply:'I want to see the snow in the mountains!'},
  {q:'What will you pack for the train?',st:'I will pack ___.',ch:'Headphones or a sofa?',cp:['headphones','water'],m:'I will pack my headphones and some water.',r:a=>'Good packing!'}]},
 {t:'The train window',i:'trainwindow',turns:[
  {q:'Look out of the train window. What do you see?',st:'I see ___.',ch:'Cows or spaceships?',m:'I see cows in the green fields.',r:a=>'Oh yes, I see that too!'},
  {q:'Now we go into a tunnel! What is it like?',st:'It is ___.',ch:'Dark or sunny?',cp:['tunnel','bridge'],m:'It is very dark in the tunnel.',r:a=>'Don’t worry, the light comes back soon.'},
  {ask:'Your turn! Ask me: What can you see now?',st:'What can you see now?',reply:'I can see a long bridge and a river.'},
  {q:'Do you like the window seat? Why or why not?',st:'Yes, because ___. / No, because ___.',ch:'Can you see outside, or is it too bright?',m:'Yes, because I can see everything outside.',r:a=>'Thank you for telling me why.'}]},
 {t:'Noisy trains',i:'headphones',turns:[
  {q:'The train is very loud. What can you do?',st:'I can ___.',ch:'Wear headphones or shout?',cp:['headphones','bell'],m:'I can put on my headphones.',r:a=>'Smart idea!'},
  {q:'It is crowded, and somebody is too close to you. What can you say?',st:'Please ___.',ch:'Please move back, or please come closer?',m:'Please give me a little more space.',r:a=>'Well said. Everyone needs space.'},
  {q:'When do you need a break?',st:'I need a break when ___.',ch:'When it is noisy, or when it is quiet?',m:'I need a break when it is noisy.',r:a=>'That is good to know. You can always ask.'},
  {ask:'Now ask me: Are we there yet?',st:'Are we there yet?',reply:'Almost! Only two more stops.'}]},
 {t:'Snacks on the train',i:'samosa',turns:[
  {q:'The snack seller is coming! What would you like?',st:'Can I have ___, please?',ch:'A samosa or a shoe?',cp:['samosa','banana'],m:'Can I have a hot samosa, please?',r:a=>'Here you go. Careful, it is hot!'},
  {q:'Why do we wait before we eat it?',st:'Because ___.',ch:'Is it too hot or too heavy?',m:'Because it is still too hot to eat.',r:a=>'Yes, let’s blow on it first.'},
  {ask:'Ask me: What are you eating?',st:'What are you eating?',reply:'I am eating a cheese sandwich. Yum!'},
  {q:'We finished! Where does the rubbish go?',st:'It goes ___.',ch:'In the bin or out of the window?',m:'It goes in the bin, not out of the window.',r:a=>'Yes! We keep the train clean.'}]}
];
/* the sentences above in 2, 3, 4 and 5 words, for the words-per-sentence setting.
   From 3 words up every line is a short but complete sentence or a natural answer, never a sentence with words dropped. */
const TRAINTALKLEN={
'I puff out white smoke.':['White smoke.','I puff smoke.','I puff white smoke.','I puff out white smoke.'],
'I go faster than a car.':['Super fast.','I go fast.','I go very fast.','I go faster than cars.'],
'I carry big heavy boxes.':['Heavy boxes.','I carry boxes.','I carry heavy boxes.','I carry big heavy boxes.'],
'I climb up the mountain slowly.':['Up mountains.','I climb mountains.','I climb up mountains.','I climb up mountains slowly.'],
'I go under the city.':['Under cities.','I go underground.','I go under cities.','I go under the city.'],
'I push the snow away.':['Push snow.','I push snow.','I push snow away.','I push the snow away.'],
'I have beds for sleeping.':['Comfy beds.','I have beds.','I have comfy beds.','I have beds for sleeping.'],
'I drive next to cars.':['Near cars.','I pass cars.','I pass the cars.','I drive next to cars.'],
'The bullet train is faster than the steam engine.':['Bullet train.','The bullet train.','Bullet trains are faster.','The bullet train is faster.'],
'The toy train is slower than the bullet train.':['Toy train.','The toy train.','Toy trains are slower.','The toy train is slower.'],
'The goods train is longer than the tram.':['Goods train.','The goods train.','Goods trains are longer.','The goods train is longer.'],
'The steam engine is older than the metro train.':['Steam engine.','The steam engine.','Steam engines are older.','The steam engine is older.'],
'The goods train is heavier than the toy train.':['Goods train.','The goods train.','Goods trains are heavier.','The goods train is heavier.'],
'The ticket is lighter than the bag.':['The ticket.','Tickets are lighter.','The ticket is lighter.','Tickets are lighter than bags.'],
'The bridge is higher than the tunnel.':['The bridge.','Bridges are higher.','The bridge is higher.','Bridges are higher than tunnels.'],
'The sleeper train goes farther than the metro train.':['Sleeper train.','The sleeper train.','Sleeper trains go farther.','The sleeper train goes farther.'],
'Good morning, and welcome to our station.':['Welcome, everyone!','Good morning, everyone!','Welcome to our station.','Welcome to our station, everyone.'],
'The train to Delhi is on platform two.':['Platform two.','It’s platform two.','It’s on platform two.','Delhi is on platform two.'],
'The train to Mumbai leaves at five o’clock.':['Five o’clock.','At five o’clock.','It leaves at five.','It leaves at five o’clock.'],
'Sorry, the train to Chennai is late.':['It’s late.','It is late.','The train is late.','Sorry, the train is late.'],
'Please stand behind the yellow line.':['Stand back.','Please stand back.','Please stand back, everyone.','Stand behind the yellow line.'],
'Be careful, a fast train is coming.':['Be careful!','Be careful, everyone!','A train is coming.','A fast train is coming.'],
'Hello everyone, whose blue bag is this?':['Whose bag?','Whose is this?','Whose bag is this?','Whose blue bag is this?'],
'Goodbye, and have a safe journey!':['Goodbye, everyone!','Have fun, everyone!','Have a safe journey!','Goodbye! Have a safe journey!'],
'First, our train got stuck in the snow.':['Got stuck.','We got stuck.','Our train got stuck.','First, our train got stuck.'],
'Then, a snow plough cleared the track.':['Plough came.','A plough came.','A snow plough came.','Then, a snow plough came.'],
'Last, we got home and drank hot soup.':['Home again!','We got home.','We all got home.','Last, we all got home.'],
'First, an elephant stood on the track.':['Big elephant!','An elephant came.','A big elephant came.','First, a big elephant came.'],
'Then, our train stopped and waited.':['Train stopped.','The train stopped.','Our train stopped there.','Then, our train stopped there.'],
'Last, the elephant waved goodbye with its trunk.':['Bye, elephant!','It waved goodbye.','The elephant waved goodbye.','Last, the elephant waved goodbye.'],
'First, a monkey jumped onto the train.':['Monkey jumped.','A monkey jumped.','A monkey jumped on.','First, a monkey jumped on.'],
'Then, it took my yellow banana.':['Took banana.','It took bananas.','It took my banana.','Then, it took my banana.'],
'Last, we shared the banana and laughed.':['We shared.','We shared it.','We all shared it.','Last, we all shared it.'],
'First, I left my bag on the train.':['Lost bag.','I lost it.','I lost my bag.','First, I lost my bag.'],
'Then, I told the station master about it.':['Help, please!','I asked someone.','I asked for help.','Then, I asked for help.'],
'Last, I got my blue bag back.':['Found it!','I found it!','I found my bag.','Last, I found my bag.'],
'First, a robot drove our train.':['Robot driver.','A robot drove.','A robot drove us.','First, a robot drove us.'],
'Then, the lights went out in the tunnel.':['So dark!','It got dark.','The tunnel was dark.','Then, the tunnel was dark.'],
'Last, its glowing eyes showed us the way.':['Glowing eyes.','Its eyes glowed.','Its big eyes glowed.','Last, its big eyes glowed.'],
'I think the driver will stop the train.':['Stop it.','It will stop.','The driver will stop.','I think it will stop.'],
'I think there is yummy food inside the bag.':['Yummy food.','It’s yummy food.','I think it’s food.','I think there is food.'],
'I think the train will start to go.':['It goes.','It will go.','The train will go.','I think it will go.'],
'I think I will ask someone for help.':['Get help.','I’ll get help.','I’ll ask for help.','I will ask for help.'],
'One ticket to Mumbai, please.':['Mumbai, please.','To Mumbai, please.','A Mumbai ticket, please.','One ticket to Mumbai, please.'],
'When does the train leave?':['What time?','What time, please?','When does it leave?','When does the train leave?'],
'I want a window seat, please.':['Window, please.','Window seat, please.','A window seat, please.','I want a window seat.'],
'Thank you very much for your help!':['Thank you!','Thanks a lot!','Thank you very much!','Thank you for your help!'],
'Which platform is it?':['Which platform?','Which platform, please?','Which platform is it?','Which platform is it, please?'],
'Can you say that again slowly, please?':['Again, please.','Say it again?','Please say it again.','Can you say it again?'],
'It is too loud for me here.':['Too loud.','It’s too loud.','It is too loud.','It is too loud here.'],
'Where is the washroom?':['Washroom, please?','Where’s the washroom?','Where is the washroom?','Where is the washroom, please?'],
'I need four tickets for my family, please.':['Four, please.','Four tickets, please.','I need four tickets.','I need four tickets, please.'],
'My whole family is coming with me.':['My family.','My whole family.','My family is coming.','My whole family is coming.'],
'How much is it?':['How much?','How much, please?','How much is it?','How much is it, please?'],
'I will pay with cash today.':['With cash.','I have cash.','I’ll pay with cash.','I will pay with cash.'],
'Is there another train later today?':['Another train?','Any other trains?','Is there another train?','Is there another train today?'],
'I feel a bit upset, but I can wait.':['I’m upset.','I feel upset.','I feel really upset.','I feel a bit upset.'],
'How long is the wait?':['How long?','How long, please?','How long is it?','How long is the wait?'],
'I will sit down and eat a snack.':['Eat snacks.','I’ll eat snacks.','I’ll eat a snack.','I will eat a snack.'],
'I lost my bag on the train.':['Lost bag.','I’m missing something.','I lost my bag.','I lost my blue bag.'],
'It is blue and it has a zip.':['It’s blue.','It is blue.','It has a zip.','It is a blue bag.'],
'There are books and a water bottle inside.':['My books.','My school books.','My books are inside.','There are some books inside.'],
'Did you find my bag?':['Found it?','Is it here?','Is my bag here?','Did you find my bag?'],
'I can’t find my headphones anywhere.':['Lost headphones.','I lost headphones.','I lost my headphones.','I can’t find my headphones.'],
'Can you help me look?':['Help, please.','Please help me.','Can you help me?','Can you help me look?'],
'I saw them on my train seat.':['My seat.','On my seat.','They were right there.','They were on my seat.'],
'I feel so happy now. Thank you!':['I’m happy!','I feel happy!','I feel happy now!','I feel so happy now!'],
'The station master can help me.':['Station master.','The station master.','The station master helps.','The station master can help.'],
'I am lost. Can you help me, please?':['I’m lost.','I am lost.','I’m lost. Please help.','I am lost. Please help.'],
'I saw them near the ticket counter.':['Ticket counter.','Near the counter.','Near the ticket counter.','They were near the counter.'],
'Can you call my family?':['Call them?','Please call them.','Can you call them?','Can you call my family?'],
'What did you lose?':['What’s lost?','What is lost?','What did you lose?','What did you lose today?'],
'What does it look like?':['What colour?','What’s it like?','What colour is it?','What does it look like?'],
'No, your umbrella is the yellow one.':['No, yellow.','No, it’s yellow.','No, yours is yellow.','No, your umbrella is yellow.'],
'You’re welcome. Have a nice trip!':['You’re welcome!','You are welcome!','Have a nice trip!','You’re welcome! Have fun today!'],
'I would go to the beach by train.':['The beach.','To the beach.','I’d see the beach.','I’d go to the beach.'],
'I would take my best friend with me.':['My friend.','My best friend.','I’d take my friend.','I’d take my best friend.'],
'Where do you want to go?':['Where to?','Where to next?','Where would you go?','Where would you go today?'],
'I will pack my headphones and some water.':['My headphones.','I’ll pack headphones.','I’ll pack my headphones.','I will pack my headphones.'],
'I see cows in the green fields.':['Some cows.','I see cows.','I see some cows.','I see some cows outside.'],
'It is very dark in the tunnel.':['Very dark.','It is dark.','It is very dark.','It is very dark inside.'],
'What can you see now?':['See anything?','What’s out there?','What can you see?','What can you see now?'],
'Yes, because I can see everything outside.':['Nice view.','I see everything.','I can see outside.','Because I can see outside.'],
'I can put on my headphones.':['Wear headphones.','I wear headphones.','I’ll wear my headphones.','I can wear my headphones.'],
'Please give me a little more space.':['Space, please.','Please move back.','I need some space.','I need some space, please.'],
'I need a break when it is noisy.':['When noisy.','When it’s noisy.','When it is noisy.','When it is too noisy.'],
'Are we there yet?':['There yet?','Are we there?','Are we there yet?','Are we nearly there yet?'],
'Can I have a hot samosa, please?':['Samosa, please.','A samosa, please.','I want a samosa.','I want a samosa, please.'],
'Because it is still too hot to eat.':['Too hot.','It’s too hot.','It is too hot.','Because it is too hot.'],
'What are you eating?':['What’s that?','What is that?','What are you eating?','What are you eating now?'],
'It goes in the bin, not out of the window.':['The bin.','In the bin.','Put it in there.','It goes in the bin.']
};
/* "You are a steam engine!" in every length */
TRAINWHO.forEach(x=>{const a=IT[x.a].a,n=IT[x.a].n;TRAINTALKLEN[x.m]=n.includes(' ')?[Cap(n)+'!',Cap(a)+'!','You’re '+a+'!',x.m]:[Cap(a)+'!','You’re '+a+'!',x.m,'I think you’re '+a+'!']});

/* ---- backgrounds: station platform, countryside, ticket office and metro station ---- */
const TRAINSCN={};
function trainScene(k){if(TRAINSCN[k])return TRAINSCN[k];
 const cloud=(x,y)=>'<g fill="#fff"><ellipse cx="'+x+'" cy="'+y+'" rx="120" ry="38"/><ellipse cx="'+(x+66)+'" cy="'+(y-28)+'" rx="76" ry="40"/></g>';
 const rail=y=>'<path d="M0 '+(y+16)+'h1600" stroke="#8a5a35" stroke-width="34" stroke-dasharray="34 34"/><path d="M0 '+y+'h1600M0 '+(y+32)+'h1600" stroke="#7d8799" stroke-width="12"/>';
 const B={
  platform:()=>'<rect width="1600" height="1000" fill="#cfeeff"/>'+cloud(260,300)+cloud(1220,270)+'<path d="M0 560q240-120 480-30t520-30 600 20v220H0z" fill="#a5d99a"/><path d="M0 0h1600v120H0z" fill="#c94a52"/><path d="M0 120h1600v26H0z" fill="#fff"/><path d="M0 146'+[...Array(16)].map(()=>'q50 60 100 0').join('')+'z" fill="#e8434f"/><g fill="#e6edf6" stroke="#a3aec2" stroke-width="6"><rect x="120" y="146" width="40" height="560"/><rect x="1440" y="146" width="40" height="560"/></g><rect y="700" width="1600" height="300" fill="#c3cad6"/><path d="M0 700h1600" stroke="#a3aec2" stroke-width="10"/><path d="M0 780h1600" stroke="#ffd23f" stroke-width="30"/><g stroke="#aeb7c6" stroke-width="5"><path d="M0 860h1600M0 940h1600"/></g>',
  country:()=>'<rect width="1600" height="1000" fill="#c6ecff"/><circle cx="1340" cy="150" r="80" fill="#ffd23f"/>'+cloud(300,160)+cloud(900,120)+'<path d="M0 560L260 300l200 200 240-270 300 300 240-200 360 260v200H0z" fill="#a9c9d8"/><path d="M0 620q260-120 540-30t540-40 520 50v400H0z" fill="#8fd07e"/><path d="M0 720q400-60 800 0t800-10v290H0z" fill="#74bd62"/><path d="M0 780h1600v110H0z" fill="#d9c49a"/>'+rail(818),
  counter:()=>'<rect width="1600" height="1000" fill="#fff1d6"/><path d="M0 0h1600v90H0z" fill="#ffd98f"/><rect x="380" y="60" width="840" height="110" rx="24" fill="#1f56a8"/>'+TT(800,138,'TICKETS',76,'#fff')+'<rect x="90" y="230" width="330" height="250" rx="20" fill="#1b2440" stroke="#66738a" stroke-width="12"/><g fill="#ffd23f">'+[0,1,2,3].map(i=>'<rect x="120" y="'+(262+i*52)+'" width="150" height="24" rx="8"/><rect x="310" y="'+(262+i*52)+'" width="70" height="24" rx="8"/>').join('')+'</g><g><circle cx="1360" cy="340" r="110" fill="#fff" stroke="#c94a52" stroke-width="20"/><path d="M1360 340v-64M1360 340l44 26" stroke="#2a2550" stroke-width="14" stroke-linecap="round"/></g><rect y="720" width="1600" height="280" fill="#b9763f"/><rect y="700" width="1600" height="44" rx="10" fill="#d99a5c"/><g stroke="#9a5f2f" stroke-width="6"><path d="M320 744v256M640 744v256M960 744v256M1280 744v256"/></g>',
  metro:()=>'<rect width="1600" height="1000" fill="#e4edf3"/><g stroke="#cbd8e2" stroke-width="5">'+[...Array(9)].map((_,i)=>'<path d="M0 '+(80+i*76)+'h1600"/>').join('')+[...Array(16)].map((_,i)=>'<path d="M'+(i*106)+' 0v700"/>').join('')+'</g><rect y="150" width="1600" height="60" fill="#46ab5c"/><rect y="210" width="1600" height="26" fill="#3a86e0"/><g fill="#fff8d0" stroke="#b8c6d2" stroke-width="6"><rect x="180" y="20" width="300" height="40" rx="20"/><rect x="650" y="20" width="300" height="40" rx="20"/><rect x="1120" y="20" width="300" height="40" rx="20"/></g><rect y="700" width="1600" height="300" fill="#b7c3cf"/><path d="M0 700h1600" stroke="#8fa0b0" stroke-width="10"/><path d="M0 776h1600" stroke="#ffd23f" stroke-width="26"/>'
 };
 return TRAINSCN[k]=SVGBG((B[k]||B.platform)())}
/* what single pictures stand on in this theme: a piece of platform with its yellow line */
const TRAINSTAND='<svg class="stand" viewBox="0 0 400 120" aria-hidden="true"><path d="M50 26h300l44 60H6z" fill="#dfe5ee"/><path d="M6 86h388v24H6z" fill="#a3aec2"/><path d="M14 74h372" stroke="#ffd23f" stroke-width="9"/></svg>';

/* qs: the question lists a world uses, so the Sentence editor can show them */
const TWORLDS=[
 {id:'t1',b:'buildtrain',name:'Build a Train',goal:'Ask for the engine, coaches and lights.',icon:'steamtrain',col:'--w2'},
 {id:'t2',b:'tracks',name:'Lay the Tracks',goal:'Join the pieces: straight, curve, bridge, tunnel.',icon:'bridge',col:'--w1'},
 {id:'t3',b:'station',name:'Build a Station',goal:'Say what the station needs and add it.',icon:'station',col:'--w3'},
 {id:'t4',t:'w5',th:'train',scn:'counter',chats:TICKETCHATS,name:'Ticket Counter',goal:'Ask for a ticket, the time and the platform.',icon:'ticket',col:'--w5'},
 {id:'t5',b:'driver',name:'Train Driver',goal:'Drive the train: go, slow down, stop.',icon:'signal',col:'--w4'},
 {id:'t6',th:'train',scn:'platform',mk:TRAINSAYMK,qs:[TRAINSAY],name:'Station Announcer',goal:'Read the board and tell everyone.',icon:'bdelhi',col:'--w1'},
 {id:'t7',t:'w5',th:'train',scn:'platform',chats:LOSTCHATS,name:'Lost Bag',goal:'Say what you lost and what it looks like.',icon:'suitcase',col:'--w2'},
 {id:'t8',b:'metro',name:'Metro Map',goal:'Plan the way: which line, where to change.',icon:'metrotrain',col:'--w3'},
 {id:'t9',th:'train',scn:'country',mk:TRAINWHOMK,qs:[TRAINWHO,TRAINCLUE],name:'Who Am I? Trains',goal:'Guess from the clue, then give a clue of your own.',icon:'toytrain',col:'--w4'},
 {id:'t10',th:'train',scn:'country',mk:TRAINCOMPAREMK,qs:[TRAINCOMPARE],name:'Fast or Slow',goal:'Compare two: faster than, longer than.',icon:'bullettrain',col:'--w5'},
 {id:'t11',t:'w5',th:'train',scn:'country',chats:TRAINCHATS,name:'Train Chat',goal:'Talk about trips, windows, noise and snacks.',icon:'trainwindow',col:'--w1'},
 {id:'t12',t:'w4',th:'train',scn:'country',sto:TRAINSTORIES,pre:TRAINPREDICT,name:'Train Stories',goal:'Tell a train adventure: first, then, last.',icon:'snowtrain',col:'--w3'}
];

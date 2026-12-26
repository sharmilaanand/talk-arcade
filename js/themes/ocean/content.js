/* Speech Mantra: Ocean Explorer theme: sea pictures, backgrounds, quizzes, stories, chats and worlds
   Every world here is a Pro world (none is listed in FREE_WORLDS in js/core/pro.js).
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* shared sea gradients, added once to the page */
const oGR=(id,stops)=>'<radialGradient id="'+id+'" cx=".4" cy=".3" r=".8">'+stops.map(([o,c])=>'<stop offset="'+o+'" stop-color="'+c+'"/>').join('')+'</radialGradient>';
const OCEANDEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
 oGR('ocWhale',[[0,'#8cc4f5'],[.6,'#3f86d2'],[1,'#235a9e']])+oGR('ocDol',[[0,'#c6dcee'],[.6,'#7fa6c9'],[1,'#4f7698']])+
 oGR('ocTur',[[0,'#c3ec8e'],[.6,'#6fba52'],[1,'#3c8234']])+oGR('ocShell',[[0,'#dba765'],[.6,'#a96f34'],[1,'#6f4319']])+
 oGR('ocOct',[[0,'#e3b3ff'],[.6,'#a765e0'],[1,'#7039ab']])+oGR('ocCrab',[[0,'#ffab8c'],[.6,'#f0563c'],[1,'#b52f1c']])+
 oGR('ocJel',[[0,'#ffe3f6'],[.6,'#ff9fd8'],[1,'#d865b0']])+oGR('ocSea',[[0,'#fff0a6'],[.6,'#ffc22e'],[1,'#dd8d10']])+
 oGR('ocStar',[[0,'#ffd29a'],[.6,'#ff9040'],[1,'#d8611a']])+oGR('ocClo',[[0,'#ffc18a'],[.6,'#ff7f27'],[1,'#d95a0c']])+
 oGR('ocSeal',[[0,'#c3cad8'],[.6,'#8590a8'],[1,'#59647d']])+oGR('ocSqu',[[0,'#ffc2b3'],[.6,'#ec6f63'],[1,'#b03b3b']])+
 oGR('ocAng',[[0,'#8a7aa8'],[.6,'#51436f'],[1,'#2b2144']])+oGR('ocGlow',[[0,'#ffffff'],[.4,'#fff59a'],[1,'#fff59a00']])+
 oGR('ocSub',[[0,'#fff2a0'],[.55,'#ffcb2b'],[1,'#d99400']])+oGR('ocSand',[[0,'#fff0c4'],[.7,'#f0d08a'],[1,'#d9b262']])+
 '</defs></svg>';
if(document.body&&!document.getElementById('ocWhale'))document.body.insertAdjacentHTML('afterbegin',OCEANDEFS);
/* small shared parts: an eye that looks a little to the side, a smile, a bubble */
const OEYE=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff"/><circle cx="'+x+'" cy="'+(y+r*.1)+'" r="'+(r*.62)+'" fill="#1b1f33"/><circle cx="'+(x+r*.25)+'" cy="'+(y-r*.25)+'" r="'+(r*.24)+'" fill="#fff"/>';
const OSMILE=(x,y,w,c)=>'<path d="M'+(x-w)+' '+y+'q'+w+' '+(w*.9)+' '+(2*w)+' 0" stroke="'+(c||'#1b1f33')+'" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
const OBUB=(x,y,r)=>'<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#ffffff66" stroke="#fff" stroke-width="'+Math.max(1.5,r*.18)+'"/><circle cx="'+(x-r*.35)+'" cy="'+(y-r*.35)+'" r="'+(r*.25)+'" fill="#fff"/></g>';
const OSTARP=(cx,cy,r)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.52:r;p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return p+'z'};
const ONET=(x,y,w,h,s)=>{let p='';for(let i=0;i<=w/s;i++)p+='M'+(x+i*s)+' '+y+'v'+h;for(let j=0;j<=h/s;j++)p+='M'+x+' '+(y+j*s)+'h'+w;return p};
const OTURTLE='<ellipse cx="66" cy="152" rx="17" ry="31" fill="url(#ocTur)" transform="rotate(38 66 152)"/><ellipse cx="142" cy="154" rx="12" ry="22" fill="url(#ocTur)" transform="rotate(-42 142 154)"/><path d="M166 128l22 6-18 10z" fill="#5da548"/><ellipse cx="38" cy="98" rx="27" ry="23" fill="url(#ocTur)"/><path d="M52 132q4-66 62-68q58 4 60 68q-60 24-122 0z" fill="url(#ocShell)" stroke="#6f4319" stroke-width="4"/><path d="M50 131q62 26 126 0" stroke="#f0d49a" stroke-width="8" fill="none" stroke-linecap="round"/><g fill="none" stroke="#6f4319" stroke-width="3.5" opacity=".6" stroke-linejoin="round"><path d="M94 90l20-10 20 10 2 24-22 12-22-12z"/><path d="M94 90L74 82M134 90l20-6M92 114l-30 10M136 114l32 10M114 80V65"/></g>'+OEYE(30,92,8)+OSMILE(26,106,8);
Object.assign(D,{
whale:'<path d="M88 44q-4-18-20-20M88 44q0-22 0-30M88 44q4-18 20-20" stroke="#7cc8ff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M152 108q14-16 12-42q-20-4-24-22q20-4 34 10q8-16 24-16q0 22-16 32q8 40-18 72z" fill="#2f6fb8"/><path d="M10 116q0-62 82-64q52 0 78 46q4 24-14 44q-22 26-76 26Q10 168 10 116z" fill="url(#ocWhale)"/><path d="M12 128q36 14 92 6q-6 28-36 34Q18 162 12 128z" fill="#e6f3ff"/><path d="M32 140q6 14 14 24M50 142q4 14 10 24M68 141q3 12 6 24" stroke="#a9cdee" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M104 140q10 34 38 36q4-24-14-42z" fill="#2f6fb8"/>'+OEYE(48,108,9)+'<path d="M12 128q22 10 44 8" stroke="#1d4a80" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="78" cy="72" rx="28" ry="8" fill="#fff" opacity=".35" transform="rotate(-8 78 72)"/>',
dolphin:'<path d="M96 60q10-32 38-36q-8 22 4 46z" fill="#5f88ac"/><path d="M160 126q14-2 34-22q4 22-10 34q14 10 12 30q-26-6-42-26z" fill="#5f88ac"/><path d="M4 112q18-14 30-14q18-46 68-44q56 4 72 78q-24-22-44-18q-46 16-88 8q-18 2-38-10z" fill="url(#ocDol)"/><path d="M6 113q22 4 44-2q36 12 82 2q-46 26-92 10q-20 0-34-10z" fill="#f2f9ff"/><path d="M80 122q2 28 30 38q6-20-6-42z" fill="#5f88ac"/>'+OEYE(54,92,7.5)+'<path d="M8 112q18 6 38-3" stroke="#3d5d7a" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="88" cy="68" rx="22" ry="6" fill="#fff" opacity=".45" transform="rotate(-6 88 68)"/>',
turtle:OTURTLE,
turtlenet:OTURTLE+'<g transform="rotate(-6 110 110)"><path d="'+ONET(52,56,132,112,22)+'" stroke="#2f7d6d" stroke-width="4" fill="none" opacity=".9"/><path d="M48 54h140M48 170h140" stroke="#205a4e" stroke-width="6" stroke-linecap="round"/><circle cx="52" cy="54" r="9" fill="#ff8c1a"/><circle cx="186" cy="54" r="9" fill="#ff8c1a"/></g><path d="M22 74q6-5 14-1" stroke="#1b1f33" stroke-width="3" fill="none" stroke-linecap="round"/>',
octopus:'<g fill="none" stroke-linecap="round" stroke-width="17"><path d="M58 122q-34 10-36 44q8 10 16 0" stroke="#7d44bb"/><path d="M142 122q34 10 36 44q-8 10-16 0" stroke="#7d44bb"/><path d="M72 128q-20 22-18 48q8 8 14-2" stroke="#9a58d4"/><path d="M128 128q20 22 18 48q-8 8-14-2" stroke="#9a58d4"/><path d="M90 130q-10 28-4 50" stroke="#a765e0"/><path d="M110 130q10 28 4 50" stroke="#a765e0"/><path d="M52 108q-32-10-38 14" stroke="#9a58d4"/><path d="M148 108q32-10 38 14" stroke="#9a58d4"/></g><path d="M44 84q0-66 56-66t56 66q0 58-56 58T44 84z" fill="url(#ocOct)"/>'+OEYE(80,86,13)+OEYE(120,86,13)+OSMILE(100,110,13)+'<g fill="#ff9ac8" opacity=".7"><circle cx="62" cy="106" r="7"/><circle cx="138" cy="106" r="7"/></g><ellipse cx="78" cy="42" rx="16" ry="8" fill="#fff" opacity=".45" transform="rotate(-28 78 42)"/>',
crab:S+'<g stroke="#b52f1c" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M56 140l-28 8-10 22M62 152l-22 14-4 18M144 140l28 8 10 22M138 152l22 14 4 18"/><path d="M54 118l-22-26M146 118l22-26"/></g><path d="M34 98q-28-14-20-48q10 0 14 16q8-18 24-14q8 36-18 46zM166 98q28-14 20-48q-10 0-14 16q-8-18-24-14q-8 36 18 46z" fill="url(#ocCrab)" stroke="#b52f1c" stroke-width="3"/><path d="M84 96l-4-28M116 96l4-28" stroke="#d8432c" stroke-width="7" stroke-linecap="round"/><ellipse cx="100" cy="130" rx="56" ry="38" fill="url(#ocCrab)"/>'+OEYE(80,62,11)+OEYE(120,62,11)+OSMILE(100,136,13,'#6e1509')+'<ellipse cx="82" cy="108" rx="16" ry="6" fill="#fff" opacity=".45"/>',
jellyfish:'<g fill="none" stroke-linecap="round"><path d="M56 98q-12 22 0 42t-4 42M144 98q12 22 0 42t4 42" stroke="#ff9fd8" stroke-width="6"/><path d="M78 100q-10 24 2 44t-6 46M122 100q10 24-2 44t6 46" stroke="#e67fc6" stroke-width="7"/><path d="M100 100q-10 22 0 42t0 44" stroke="#ffc4ea" stroke-width="9"/></g><path d="M34 98q0-76 66-76t66 76q-8 14-20 2q-12 14-24 2q-12 12-22 2q-10 10-22-2q-12 12-24-2q-12 12-20-2z" fill="url(#ocJel)"/>'+OEYE(80,76,9)+OEYE(120,76,9)+OSMILE(100,90,8)+'<ellipse cx="72" cy="46" rx="18" ry="9" fill="#fff" opacity=".6" transform="rotate(-32 72 46)"/>',
seahorse:'<path d="M118 104q30 0 34 22q-14 8-34 4z" fill="#ffdf7a" stroke="#dd8d10" stroke-width="3"/><path d="M74 20l8 14 10-16 6 18 14-10-4 20z" fill="#e8901a"/><path d="M98 34q34 6 34 40q-6 24-4 44q-4 34-34 40q-18 6-14 18q8 8 16-2q4 14-10 18q-24 2-24-20q0-18 20-26q18-10 6-30q-14-22-2-44q-8 4-18 4q-22 4-42 14q-10 0-8-10q22-18 40-22q10-22 36-24z" fill="url(#ocSea)" stroke="#dd8d10" stroke-width="3" stroke-linejoin="round"/><path d="M98 92q12 6 28 2M98 108q12 6 28 2M100 124q10 6 24 4M92 140q10 6 22 6" stroke="#dd8d10" stroke-width="3.5" fill="none" stroke-linecap="round"/>'+OEYE(92,56,9)+'<ellipse cx="80" cy="72" rx="6" ry="4" fill="#ff8a5a" opacity=".6"/>',
starfish:'<path d="'+OSTARP(100,106,88)+'" fill="url(#ocStar)" stroke="#ff9040" stroke-width="16" stroke-linejoin="round"/><path d="'+OSTARP(100,106,88)+'" fill="url(#ocStar)"/><g fill="#ffe0bd">'+[[100,42],[100,60],[40,90],[58,96],[160,90],[142,96],[64,160],[74,146],[136,160],[126,146]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="5"/>').join('')+'</g>'+OEYE(86,98,9)+OEYE(114,98,9)+OSMILE(100,116,11),
clownfish:'<path d="M144 104q20-34 46-28q-8 28 0 58q-28 2-46-30z" fill="url(#ocClo)" stroke="#1b1f33" stroke-width="3"/><path d="M70 58q24-30 60-14l4 22zM84 148q20 24 44 12l-2-20z" fill="#ff7f27" stroke="#1b1f33" stroke-width="3"/><path d="M12 106q22-54 80-54q48 6 66 52q-18 48-66 52q-60 0-80-50z" fill="url(#ocClo)"/><g fill="#fff" stroke="#1b1f33" stroke-width="3"><path d="M58 60q-10 46 2 92l18 4q-12-50-2-102z"/><path d="M110 55q-6 50 0 98l18-8q-6-42 0-80z"/></g><path d="M92 108q18-4 24 12q-12 12-26 2z" fill="#e8650f" stroke="#1b1f33" stroke-width="2.5"/>'+OEYE(40,94,9)+OSMILE(28,114,8),
bluefish:'<path d="M142 104q24-36 48-26q-8 26 0 54q-28 6-48-28z" fill="#2f6fd6"/><path d="M66 60q26-30 62-10l2 20zM84 146q22 22 44 8l-4-20z" fill="#2f6fd6"/><path d="M12 106q22-52 78-52q46 6 66 50q-20 46-66 50q-58 0-78-48z" fill="#4fa3ff"/><path d="M60 62q-10 44 0 86M92 66q14 38 0 78M116 74q10 30 0 60" stroke="#bfe0ff" stroke-width="6" fill="none" stroke-linecap="round"/>'+OEYE(40,94,9)+OSMILE(28,114,8),
shrimp:'<path d="M54 66q-26-26-48-20M58 62q-10-34-34-42" stroke="#e8705a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 62q56-28 96 10q32 34 10 74q-14 22-38 16q24-14 18-42q-10-26-50-22q-30 0-36-36z" fill="#ff9c84" stroke="#e8705a" stroke-width="4" stroke-linejoin="round"/><path d="M92 54q0 22-6 40M118 60q-4 20-14 36M142 82q-14 10-24 22M156 112q-12 0-22 4M152 142q-8-4-18-6" stroke="#e8705a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M120 158l-28 4 4 18 14-6 4 16q14-12 14-30z" fill="#ff7a5e"/><path d="M70 100l-8 20M84 102l-6 22M98 104l-4 20" stroke="#e8705a" stroke-width="5" stroke-linecap="round"/>'+OEYE(66,70,8),
seal:S+'<path d="M150 158q26-6 40 10q-10 16-40 10z" fill="#59647d"/><path d="M50 72q40-30 66 6q18 34 44 58q18 24-2 42q-60 10-98 0q-16-46-22-70z" fill="url(#ocSeal)"/><path d="M58 176q-4-40-8-60q26 16 48 8q14 30 8 54z" fill="#dfe4ee"/><path d="M96 150q-26 6-44 30q28 6 54-8z" fill="#6b7690"/><circle cx="66" cy="76" r="38" fill="url(#ocSeal)"/><ellipse cx="50" cy="92" rx="20" ry="14" fill="#e9edf5"/><ellipse cx="46" cy="84" rx="8" ry="6" fill="#1b1f33"/><path d="M46 90v6M46 96q-6 6-12 2M46 96q6 6 12 2" stroke="#1b1f33" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M34 90l-22-4M34 96l-22 4M62 92l20-2M62 98l18 4" stroke="#59647d" stroke-width="2.5" stroke-linecap="round"/>'+OEYE(48,64,8)+OEYE(76,64,8),
squid:'<g fill="none" stroke-linecap="round" stroke-width="9"><path d="M80 116q-20 30-10 66M92 118q-10 36-2 72M108 118q10 36 2 72M120 116q20 30 10 66" stroke="#d9564f"/><path d="M72 110q-40 20-46 66M128 110q40 20 46 66" stroke="#ec6f63" stroke-width="7"/></g><path d="M26 172q-10 14 0 20q10-6 4-20zM174 172q10 14 0 20q-10-6-4-20z" fill="#ec6f63"/><path d="M100 4q-54 32-50 56q20 4 50-6q30 10 50 6q4-24-50-56z" fill="#d9564f"/><path d="M100 6q34 34 34 84q0 34-34 34t-34-34q0-50 34-84z" fill="url(#ocSqu)"/>'+OEYE(84,96,13)+OEYE(116,96,13)+'<ellipse cx="90" cy="44" rx="6" ry="16" fill="#fff" opacity=".4" transform="rotate(12 90 44)"/>',
anglerfish:'<circle cx="30" cy="40" r="34" fill="url(#ocGlow)"/><path d="M96 56q-20-48-62-22" stroke="#51436f" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="31" cy="38" r="10" fill="#fffbd0" stroke="#ffe34d" stroke-width="4"/><path d="M156 112q18-26 38-24q-6 24 0 50q-24 2-38-26zM100 60q26-20 48-2l-8 24zM106 168q20 14 36 0l-10-20z" fill="#3b2f58"/><path d="M20 98q30-46 84-42q48 6 58 58q-10 56-68 58q-54-2-72-40q26 10 52-2q-28-10-54-32z" fill="url(#ocAng)"/><path d="M20 98q26 22 54 32q-26 12-52 2z" fill="#1a1230"/><g fill="#fff"><path d="M28 104l3 13 6-7zM42 114l2 12 7-6zM56 122l1 9 7-4zM26 133l5-11 5 12zM42 135l4-11 5 9zM56 133l3-7 5 4z"/></g>'+OEYE(80,86,11)+'<g fill="#7de8ff"><circle cx="112" cy="110" r="4"/><circle cx="126" cy="124" r="4"/><circle cx="108" cy="136" r="4"/><circle cx="136" cy="102" r="4"/></g>',
clam:S+'<path d="M20 132q80-34 160 0q-14 46-80 46t-80-46z" fill="#d79ac6" stroke="#a5628f" stroke-width="4"/><path d="M26 124Q20 50 100 38q80 12 74 86q-74-26-148 0z" fill="#f3c3e2" stroke="#a5628f" stroke-width="4"/><path d="M100 40v70M72 46l-12 70M128 46l12 70M48 66l-12 54M152 66l12 54" stroke="#a5628f" stroke-width="3.5" stroke-linecap="round"/><circle cx="100" cy="132" r="14" fill="#fff" stroke="#e2dcf0" stroke-width="3"/><circle cx="95" cy="127" r="4" fill="#d9f0ff"/>',
seashell:S+'<path d="M100 172Q20 128 24 76q6-40 76-44q70 4 76 44q4 52-76 96z" fill="#ffc9a8" stroke="#d98558" stroke-width="5" stroke-linejoin="round"/><path d="M100 166V36M96 164Q60 110 62 42M104 164Q140 110 138 42M92 160Q38 118 34 64M108 160Q162 118 166 64" stroke="#d98558" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M76 160h48l10 22H66z" fill="#ffb48a" stroke="#d98558" stroke-width="5" stroke-linejoin="round"/>',
chest:S+'<path d="M24 92q4-50 76-50t76 50z" fill="#a8682f" stroke="#5f3714" stroke-width="5"/><path d="M34 96q66-34 132 0v16H34z" fill="#ffd23f"/><g fill="#fff3a0" stroke="#d99400" stroke-width="3"><circle cx="58" cy="94" r="10"/><circle cx="84" cy="84" r="10"/><circle cx="112" cy="84" r="10"/><circle cx="140" cy="94" r="10"/><circle cx="98" cy="98" r="10"/></g><rect x="24" y="104" width="152" height="78" rx="8" fill="#8f5524" stroke="#5f3714" stroke-width="5"/><path d="M50 104v78M150 104v78" stroke="#f5c542" stroke-width="12"/><rect x="84" y="112" width="32" height="34" rx="6" fill="#f5c542" stroke="#a87708" stroke-width="3"/><circle cx="100" cy="126" r="5" fill="#5f3714"/><path d="M100 128v10" stroke="#5f3714" stroke-width="4"/><path d="M24 142h152" stroke="#5f3714" stroke-width="3" opacity=".5"/>',
submarine:'<path d="M92 66V30h22" stroke="#7a8599" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M70 80q0-24 18-24h26q18 0 18 24z" fill="#f2b51c"/><path d="M166 118l24-24v52z" fill="#d99400"/><ellipse cx="188" cy="106" rx="7" ry="16" fill="#7a8599"/><ellipse cx="188" cy="136" rx="7" ry="16" fill="#7a8599"/><rect x="10" y="74" width="164" height="92" rx="46" fill="url(#ocSub)"/><path d="M20 146q76 22 146 0q-14 20-40 20H54q-22 0-34-20z" fill="#d99400" opacity=".7"/><g fill="#bfeaff" stroke="#7a8599" stroke-width="7"><circle cx="52" cy="114" r="16"/><circle cx="96" cy="114" r="16"/><circle cx="138" cy="114" r="14"/></g><path d="M44 108q4-6 10-6M88 108q4-6 10-6" stroke="#fff" stroke-width="4" stroke-linecap="round"/><ellipse cx="74" cy="86" rx="40" ry="5" fill="#fff" opacity=".6"/>',
boat:'<path d="M100 20v84" stroke="#7a4c2b" stroke-width="7"/><path d="M106 26l46 14-46 16z" fill="#ff5d7a"/><rect x="62" y="70" width="66" height="44" rx="8" fill="#fff" stroke="#9fb3c9" stroke-width="4"/><rect x="72" y="80" width="18" height="18" rx="4" fill="#7cc8ff"/><rect x="100" y="80" width="18" height="18" rx="4" fill="#7cc8ff"/><path d="M10 112h180q-10 50-40 54H50q-30-6-40-54z" fill="#e8434f"/><path d="M10 112h180l-4 16H14z" fill="#fff"/><path d="M4 166q16-12 32 0t32 0 32 0 32 0 32 0 32 0v14q-96 14-192 0z" fill="#4fa3ff"/>',
diver:'<path d="M80 150l-14 34h26l10-32zM120 150l14 34h-26l-10-32z" fill="#1f3f7a"/><path d="M62 178l-18 14h46l4-14zM138 178l18 14h-46l-4-14z" fill="#ffcf33"/><rect x="58" y="92" width="84" height="66" rx="20" fill="#2b57a5"/><rect x="46" y="94" width="18" height="50" rx="9" fill="#2b57a5"/><rect x="136" y="94" width="18" height="50" rx="9" fill="#2b57a5"/><circle cx="55" cy="146" r="9" fill="#ff8c1a"/><circle cx="145" cy="146" r="9" fill="#ff8c1a"/><path d="M100 94v62" stroke="#7cc8ff" stroke-width="5"/><circle cx="100" cy="56" r="42" fill="#1f3f7a"/><ellipse cx="100" cy="62" rx="32" ry="30" fill="#c98a5a"/><rect x="66" y="42" width="68" height="32" rx="14" fill="#bfeaffd9" stroke="#ff8c1a" stroke-width="6"/><circle cx="85" cy="59" r="5" fill="#1b1f33"/><circle cx="115" cy="59" r="5" fill="#1b1f33"/>'+OSMILE(100,80,9,'#7a2e2e')+OBUB(158,36,9)+OBUB(172,16,6),
sandcastle:S+'<path d="M8 184q92-24 184 0z" fill="#e6c37a"/><path d="M36 178V96h32v20h64V96h32v82z" fill="url(#ocSand)" stroke="#c99b4c" stroke-width="4" stroke-linejoin="round"/><path d="M28 98V76h14v10h20V76h14v22zM124 98V76h14v10h20V76h14v22zM76 118V60h48v58z" fill="#f6dc9c" stroke="#c99b4c" stroke-width="4" stroke-linejoin="round"/><path d="M68 62V44h14v8h10v-8h16v8h10v-8h14v18z" fill="#f6dc9c" stroke="#c99b4c" stroke-width="4" stroke-linejoin="round"/><path d="M84 178v-26a16 16 0 0 1 32 0v26z" fill="#a87a35"/><path d="M100 44V12" stroke="#7a4c2b" stroke-width="4"/><path d="M102 12l28 9-28 9z" fill="#ff5d7a"/><circle cx="52" cy="124" r="7" fill="#a87a35"/><circle cx="148" cy="124" r="7" fill="#a87a35"/><path d="'+OSTARP(100,90,12)+'" fill="#ff9040"/>',
bottle:S+'<path d="M84 34h32v20q24 14 24 40v78q0 12-12 12H72q-12 0-12-12V94q0-26 24-40z" fill="#c9efff" stroke="#6db7dc" stroke-width="5" stroke-linejoin="round"/><rect x="80" y="14" width="40" height="22" rx="5" fill="#2f6fd6"/><rect x="62" y="104" width="76" height="42" fill="#4fa3ff"/><path d="M66 126q10-10 20 0t20 0 20 0 10-2" stroke="#fff" stroke-width="5" fill="none"/><path d="M76 84v80" stroke="#fff" stroke-width="7" opacity=".7" stroke-linecap="round"/>'
});
/* the pictures' words */
Object.assign(IT,{
whale:{n:'whale',a:'a whale',k:['whale'],w:['huge','blue','big tail','very heavy','swims'],ch:'Is it huge or tiny?',m:'The whale is huge and blue. It has a big tail.',can:'dive very deep',o:1},
dolphin:{n:'dolphin',a:'a dolphin',k:['dolphin'],w:['grey','clever','smooth','friendly','jumps'],ch:'Does it jump or crawl?',m:'The dolphin is grey and clever. It can jump high.',can:'jump out of the water',o:1},
turtle:{n:'sea turtle',a:'a sea turtle',k:['turtle','tortoise'],w:['green','hard shell','flippers','slow','lays eggs'],ch:'Does it have a shell or feathers?',m:'The sea turtle has a hard shell. It swims with flippers.',can:'swim for a very long way',o:1},
turtlenet:{n:'turtle in a net',a:'a turtle in a net',k:['turtle','net'],w:['stuck','scared','green'],ch:'Is it stuck or free?',m:'The turtle is stuck in a net.',can:'swim when it is free',o:1},
octopus:{n:'octopus',a:'an octopus',k:['octopus'],w:['purple','eight arms','soft','clever','squirts ink'],ch:'Does it have eight arms or two arms?',m:'The octopus is purple and soft. It has eight arms.',can:'squirt black ink',o:1},
crab:{n:'crab',a:'a crab',k:['crab'],w:['red','two claws','hard shell','small','walks sideways'],ch:'Does it have claws or wings?',m:'The crab is red. It has two sharp claws.',can:'walk sideways',o:1},
jellyfish:{n:'jellyfish',a:'a jellyfish',k:['jellyfish','jelly fish','jelly'],w:['pink','soft','wobbly','long tentacles','can sting'],ch:'Is it soft or hard?',m:'The jellyfish is soft and wobbly. It can sting.',can:'sting',o:1},
seahorse:{n:'seahorse',a:'a seahorse',k:['seahorse','sea horse','horse'],w:['yellow','curly tail','tiny','slow','swims standing up'],ch:'Is its tail curly or straight?',m:'The seahorse is tiny. It has a curly tail.',can:'hold on with its tail',o:1},
starfish:{n:'starfish',a:'a starfish',k:['starfish','star fish','star'],w:['orange','five arms','bumpy','slow','like a star'],ch:'Does it look like a star or a car?',m:'The starfish is orange. It has five arms.',can:'grow a new arm',o:1},
clownfish:{n:'clownfish',a:'a clownfish',k:['clownfish','clown','fish'],w:['orange','white stripes','small','quick','bright'],ch:'Does it have stripes or spots?',m:'The clownfish is orange. It has white stripes.',can:'hide from big fish',o:1},
bluefish:{n:'blue fish',a:'a blue fish',k:['fish','blue'],w:['blue','stripes','small','quick','shiny'],ch:'Is it blue or red?',m:'The fish is blue. It has light stripes.',can:'swim in the tank',o:1},
shrimp:{n:'shrimp',a:'a shrimp',k:['shrimp','prawn'],w:['pink','tiny','curly','long feelers','thin shell'],ch:'Is it tiny or huge?',m:'The shrimp is tiny and pink. It has long feelers.',can:'swim backwards',o:1},
seal:{n:'seal',a:'a seal',k:['seal'],w:['grey','smooth','whiskers','round','barks'],ch:'Does it have whiskers or wings?',m:'The seal is grey and smooth. It has long whiskers.',can:'swim and lie on the beach',o:1},
squid:{n:'squid',a:'a squid',k:['squid'],w:['red','big eyes','long arms','fast','soft'],ch:'Does it have big eyes or no eyes?',m:'The squid is red. It has very big eyes.',can:'shoot through the water',o:1},
anglerfish:{n:'anglerfish',a:'an anglerfish',k:['anglerfish','angler','fish','light'],w:['dark','sharp teeth','a glowing light','strange','lives deep down'],ch:'Does it have a light or a hat?',m:'The anglerfish lives in the dark. It has a glowing light.',can:'glow in the dark',o:1},
clam:{n:'clam',a:'a clam',k:['clam','shell'],w:['pink','hard','two shells','round'],ch:'Is it hard or soft?',m:'The clam has two hard shells.',can:'open and close',o:1},
seashell:{n:'seashell',a:'a seashell',k:['shell','seashell'],w:['pretty','hard','lines on it','smooth inside'],ch:'Do you find it on the beach or in the sky?',m:'The seashell is hard and pretty. You find it on the beach.',can:'wash up on the beach',o:1},
chest:{n:'treasure chest',a:'a treasure chest',k:['treasure','chest','gold'],w:['old','wooden','full of gold','heavy','a lock'],ch:'Is it full of gold or socks?',m:'The treasure chest is old and heavy. It is full of gold.',can:'hold lots of gold',o:1},
submarine:{n:'submarine',a:'a submarine',k:['submarine','sub'],w:['yellow','round windows','a propeller','goes deep'],ch:'Does it go under the water or in the sky?',m:'The submarine is yellow. It goes deep under the water.',can:'go deep under the water',o:1},
boat:{n:'boat',a:'a boat',k:['boat','ship'],w:['red','a flag','floats','a cabin'],ch:'Does it float or fly?',m:'The boat is red and white. It floats on the sea.',can:'float on the sea',o:1},
diver:{n:'diver',a:'a diver',k:['diver'],w:['a mask','flippers','a blue suit','an air tank'],ch:'Does the diver wear a mask or a crown?',m:'The diver wears a mask and flippers.',can:'swim under the water',o:1},
sandcastle:{n:'sandcastle',a:'a sandcastle',k:['sandcastle','sand castle','castle','sand'],w:['yellow','made of sand','a flag','towers'],ch:'Is it made of sand or ice?',m:'The sandcastle is made of sand. It has a little flag.',can:'fall down in the waves',o:1},
bottle:{n:'plastic bottle',a:'a plastic bottle',k:['bottle','plastic'],w:['plastic','empty','a blue lid','light'],ch:'Is it plastic or wood?',m:'The bottle is plastic. It goes in recycling.',can:'be recycled',o:1}
});
/* ocean stickers for the gift shelf */
const SEA=['whale','dolphin','turtle','octopus','crab','jellyfish','seahorse','starfish','clownfish','squid','anglerfish','seashell','chest','submarine','boat','diver','sandcastle'];

/* ---- Who Am I? Sea Creatures: he guesses from a clue, then gives a clue about the same animal ---- */
const SEAWHO=[
 {a:'octopus',p:['octopus','crab','whale'],q:'I have eight arms and no bones. Who am I?',ch:'Are you an octopus or a crab?',r:()=>'I am an octopus! I have three hearts too.'},
 {a:'crab',p:['jellyfish','crab','dolphin'],q:'I have a hard shell and I walk sideways. Who am I?',ch:'Are you a crab or a dolphin?',r:()=>'I am a crab! I walk sideways on the sand.'},
 {a:'whale',p:['shrimp','whale','crab'],q:'I am the biggest animal in the world. Who am I?',ch:'Are you a whale or a shrimp?',r:()=>'I am a whale! I come up to breathe air.'},
 {a:'shark',p:['shark','starfish','turtle'],q:'I am a big fish with a pointy fin on my back. Who am I?',ch:'Are you a shark or a turtle?',r:()=>'I am a shark! I grow new teeth all my life.'},
 {a:'turtle',p:['octopus','seal','turtle'],q:'I carry a hard shell on my back and I swim with flippers. Who am I?',ch:'Are you a turtle or a seal?',r:()=>'I am a turtle! I can swim across the ocean.'},
 {a:'jellyfish',p:['jellyfish','crab','clownfish'],q:'I am soft and I have long tentacles. I have no brain! Who am I?',ch:'Are you a jellyfish or a crab?',r:()=>'I am a jellyfish! Please look, but don’t touch.'},
 {a:'seahorse',p:['dolphin','seahorse','squid'],q:'I am tiny and I swim standing up. Who am I?',ch:'Are you a seahorse or a dolphin?',r:()=>'I am a seahorse! I hold on to plants with my tail.'},
 {a:'dolphin',p:['starfish','clownfish','dolphin'],q:'I am clever, and I talk with clicks and whistles. Who am I?',ch:'Are you a dolphin or a starfish?',r:()=>'I am a dolphin! I live with my family.'}
];
SEAWHO.forEach(x=>{x.m='You are '+IT[x.a].a.replace('sea turtle','turtle')+'!'});
const SEACLUE=[
 {a:'octopus',q:'Now you are the octopus! Give us a clue.',m:'I can squirt black ink.'},
 {a:'crab',q:'Now you are the crab! Give us a clue.',m:'I have two sharp claws.'},
 {a:'whale',q:'Now you are the whale! Give us a clue.',m:'I am huge and blue.'},
 {a:'shark',q:'Now you are the shark! Give us a clue.',m:'I have many sharp teeth.'},
 {a:'turtle',q:'Now you are the turtle! Give us a clue.',m:'I lay eggs on the beach.'},
 {a:'jellyfish',q:'Now you are the jellyfish! Give us a clue.',m:'Careful, I can sting you.'},
 {a:'seahorse',q:'Now you are the seahorse! Give us a clue.',m:'I have a curly tail.'},
 {a:'dolphin',q:'Now you are the dolphin! Give us a clue.',m:'I can jump very high.'}
];
const seaMulti=(x,st)=>({kind:'multi',pics:x.p,q:x.q,ch:x.ch,st,m:fitS(x.m),r:x.r,keys:IT[x.a].k,goalWords:goalN(fitS(x.m))});
const seaPeer=(x,pic,scn)=>({kind:'pic',pic,scn,peer:true,intro:x.q,q:x.q,ch:x.ch||'',st:'',m:fitS(x.m),keys:[],goalWords:goalN(fitS(x.m))});
const SEAWHOMK=(t,n)=>shuffle(SEAWHO).flatMap(x=>[seaMulti(x,'You are ___!'),seaPeer(SEACLUE.find(c=>c.a===x.a),x.a)]).slice(0,n);

/* ---- Big or Small: compare two sea things; the reply is always a true fact, whatever he answers ---- */
const SEACOMPARE=[
 {a:'whale',p:['whale','shrimp'],q:'Which one is bigger, the whale or the shrimp?',ch:'The whale or the shrimp?',m:'The whale is bigger than the shrimp.',r:()=>'A blue whale is longer than two buses!'},
 {a:'shark',p:['crab','shark'],q:'Which one is faster, the shark or the crab?',ch:'The shark or the crab?',m:'The shark is faster than the crab.',r:()=>'A shark is one of the fastest swimmers in the sea!'},
 {a:'turtle',p:['turtle','jellyfish'],q:'Which one is heavier, the turtle or the jellyfish?',ch:'The turtle or the jellyfish?',m:'The turtle is heavier than the jellyfish.',r:()=>'A big sea turtle weighs more than a grown-up!'},
 {a:'octopus',p:['starfish','octopus'],q:'Which one has more arms, the octopus or the starfish?',ch:'The octopus or the starfish?',m:'The octopus has more arms than the starfish.',r:()=>'An octopus has eight arms. Most starfish have five.'},
 {a:'seahorse',p:['dolphin','seahorse'],q:'Which one is slower, the dolphin or the seahorse?',ch:'The dolphin or the seahorse?',m:'The seahorse is slower than the dolphin.',r:()=>'The seahorse is one of the slowest fish in the sea.'},
 {a:'crab',p:['seal','crab'],q:'Which one is smaller, the seal or the crab?',ch:'The seal or the crab?',m:'The crab is smaller than the seal.',r:()=>'Some crabs are as small as a pea!'},
 {a:'anglerfish',p:['anglerfish','clownfish'],q:'Which one lives deeper, the anglerfish or the clownfish?',ch:'The anglerfish or the clownfish?',m:'The anglerfish lives deeper than the clownfish.',r:()=>'The anglerfish lives where there is no sunlight.'},
 {a:'jellyfish',p:['crab','jellyfish'],q:'Which one is softer, the crab or the jellyfish?',ch:'The crab or the jellyfish?',m:'The jellyfish is softer than the crab.',r:()=>'A jellyfish has no bones at all.'}
];
const SEACOMPAREMK=(t,n)=>shuffle(SEACOMPARE).slice(0,n).map(x=>seaMulti(x,'The ___ is ___ than the ___.'));

/* ---- Deep Sea Dive: always in order from the top to the bottom, and the water gets darker (d = depth) ---- */
const SEADIVE=[
 {a:'clownfish',d:1,q:'We are near the top. The water is bright. What do you see?',ch:'An orange fish or a bus?',m:'I see an orange clownfish.'},
 {a:'turtle',d:1,q:'A turtle swims past. How is it swimming?',ch:'Fast or slowly?',m:'The turtle is swimming very slowly.'},
 {a:'submarine',d:2,q:'Down we go! What is the water like now?',ch:'Dark or bright?',m:'The water is getting dark and cold.'},
 {a:'jellyfish',d:2,q:'Look at the jellyfish! What does it look like?',ch:'An umbrella or a car?',m:'It looks like a wobbly umbrella.'},
 {a:'squid',d:3,q:'Deeper and deeper! A giant squid! What is it like?',ch:'Big or tiny?',m:'It is big and red, with huge eyes.'},
 {a:'anglerfish',d:4,q:'It is very dark. Look, something is shining! What is it?',ch:'A glowing fish or the sun?',m:'It is a strange fish with a light.'},
 {a:'diver',d:4,q:'We are at the bottom of the sea! How do you feel?',ch:'Excited or scared?',m:'I feel excited and a bit scared.'},
 {a:'submarine',d:3,q:'Time to go back up. What can we tell the captain?',ch:'Go up or go down?',m:'Please take us back up, captain.'}
];
const SEADIVEMK=(t,n)=>{const last=SEADIVE.length-1,ix=shuffle([...Array(last).keys()]).slice(0,Math.max(1,n-1)).sort((a,b)=>a-b).concat(last);return ix.map(i=>seaPeer(SEADIVE[i],SEADIVE[i].a,'deep'+SEADIVE[i].d))};

/* ---- Ocean Stories ---- */
const SEASTORIES=[
 {s:[[['turtle'],'q'],[['turtle','dolphin'],'arrow'],[['turtle'],'heart']],l:['First, a baby turtle got lost.','Then, a kind dolphin showed it the way.','Last, the baby turtle got home.']},
 {s:[[['chest'],'q'],[['chest','octopus'],'bang'],[['seashell'],'heart']],l:['First, we found a treasure chest.','Then, an octopus jumped out of it.','Last, it gave us a pretty shell.']},
 {s:[[['crab','headphones'],'q'],[['crab'],'bang'],[['clownfish','crab'],'heart']],l:['First, the crab found some headphones.','Then, it danced on the beach.','Last, all the fish danced too.']},
 {s:[[['submarine'],'bang'],[['whale','submarine'],'arrow'],[['whale'],'heart']],l:['First, our submarine got stuck in the seaweed.','Then, a big whale pushed us out.','Last, we all waved and said thank you.']},
 {s:[[['sandcastle'],'heart'],[['sandcastle'],'bang'],[['sandcastle'],'arrow']],l:['First, I built a big sandcastle.','Then, a big wave knocked it down.','Last, my friend helped me build another one.']}
];
const SEAPREDICT=[
 {p:['turtle','boat'],q:'The baby turtle sees a big boat coming. What will it do?',ch:'Swim away or go to sleep?',m:'I think it will swim away quickly.'},
 {p:['crab','sandcastle'],q:'The crab finds an empty sandcastle. What will happen?',ch:'Will it move in or walk away?',m:'I think the crab will move in because it is cosy.'},
 {p:['diver','chest'],q:'The diver opens a treasure chest. What is inside?',ch:'Gold or an old shoe?',m:'I think there is shiny gold inside.'},
 {p:['submarine','anglerfish'],q:'The submarine’s lights go out. Who will help?',ch:'The glowing fish or a banana?',m:'I think the glowing fish will help them.'}
];

/* ---- Ocean Vet: he is the vet, and once he is the patient ---- */
const VETCHATS=[
 {t:'A turtle in a net',i:'turtlenet',turns:[
  {q:'Vet, come quickly! This turtle is stuck in a net. What will you do?',st:'I will ___.',ch:'Cut the net or pull hard?',m:'I will cut the net very gently.',r:a=>'Snip, snip. Nice and slow.'},
  {ask:'Now ask the turtle: Where does it hurt?',st:'Where does it hurt?',reply:'It hurts here, on my flipper.'},
  {q:'The flipper has a sore red mark. What does the turtle need?',st:'It needs ___.',ch:'A bandage or a sandwich?',cp:['bandage','ball'],m:'It needs some cream and a bandage.',r:a=>'All wrapped up!'},
  {q:'The turtle is still scared. What can you say?',st:'It’s okay, ___.',ch:'You are safe, or go away?',m:'It’s okay, you are safe now.',r:a=>'What a kind voice. The turtle is smiling.'}]},
 {t:'A dolphin with a sore fin',i:'dolphin',turns:[
  {ask:'You are the vet. Ask the dolphin: What happened to you?',st:'What happened to you?',reply:'I bumped into a boat, and now my fin hurts.'},
  {q:'How can we help the dolphin?',st:'We can ___.',ch:'Clean the cut or tickle it?',m:'We can clean the cut and cover it.',r:a=>'Good idea, that will help.'},
  {q:'Why does the dolphin need to rest?',st:'Because ___.',ch:'Is its fin sore, or is it hungry?',m:'Because its fin is still very sore.',r:a=>'Yes, rest helps it heal.'},
  {q:'When can the dolphin swim again?',st:'It can swim ___.',ch:'Tomorrow or right now?',m:'It can swim with its friends again tomorrow.',r:a=>'The dolphin will be so happy!'}]},
 {t:'A seal with a tummy ache',i:'seal',turns:[
  {ask:'The seal looks sad. Ask the seal: Why are you sad?',st:'Why are you sad?',reply:'My tummy hurts. I ate a plastic bag by mistake.'},
  {q:'What does the seal need?',st:'It needs ___.',ch:'Medicine or more plastic?',m:'It needs some medicine and a long rest.',r:a=>'Good thinking, vet.'},
  {q:'Where did the plastic bag come from?',st:'It came from ___.',ch:'The beach or the moon?',m:'Someone left it on the beach.',r:a=>'That’s why we pick up our rubbish.'},
  {q:'The seal feels better! What does it say to you?',st:'Thank you for ___.',ch:'Thank you or go away?',m:'Thank you so much for helping me!',r:a=>'Another happy patient!'}]},
 {t:'Getting hurt at the beach',i:'bandage',turns:[
  {q:'Now you are the patient. Tell the doctor: what happened?',st:'I ___.',ch:'Did you slip, or bump your head?',m:'I slipped on a wet rock.',r:a=>'Oh dear. Thank you for telling me.'},
  {q:'Where does it hurt?',st:'It hurts ___.',ch:'Your knee or your elbow?',m:'It hurts right here, on my knee.',r:a=>'I will look at it gently.'},
  {ask:'You can ask the doctor: Will it hurt?',st:'Will it hurt?',reply:'It will feel cold, and then it will feel better.'},
  {q:'Do you need anything?',st:'I need ___, please.',ch:'A break or some water?',m:'I need a little break first, please.',r:a=>'Of course. Tell me when you are ready.'}]}
];
/* ---- Ocean Chat ---- */
const SEACHATS=[
 {t:'The beach',i:'sandcastle',turns:[
  {q:'Have you been to the beach?',st:'Yes, I went with ___. / No, not yet.',ch:'Yes, or not yet?',m:'Yes, I went to the beach with my family.',r:a=>'Thanks for telling me!'},
  {q:'What do you like to do at the beach?',st:'I like to ___.',ch:'Swim or build sandcastles?',cp:['sandcastle','seashell'],m:'I like to build big sandcastles by the sea.',r:a=>'That sounds fun!'},
  {ask:'Your turn! Ask me: When do you go to the beach?',st:'When do you go to the beach?',reply:'I go on Sunday morning, before it gets too hot.'},
  {q:'Some sand gets in your shoes and it feels itchy. What can you say?',st:'I don’t like ___.',ch:'The itchy sand or the sea?',m:'I don’t like the itchy sand in my shoes.',r:a=>'Good telling. We can wash it off.'}]},
 {t:'Sea animals',i:'octopus',turns:[
  {q:'Which sea animal is your favourite?',st:'My favourite is ___.',ch:'A dolphin or a shark?',cp:['dolphin','shark','octopus'],m:'My favourite sea animal is the dolphin.',r:a=>'Great choice!'},
  {q:'Why do you like it?',st:'Because ___.',ch:'Is it clever or is it fast?',m:'Because it is clever and it jumps high.',r:a=>'That is a good reason.'},
  {ask:'Now ask me! Try: Which sea animal do you like?',st:'Which sea animal do you like?',reply:'I like the octopus, because it has three hearts!'},
  {q:'Would you touch a jellyfish? Why or why not?',st:'No, because ___.',ch:'Does it sting or does it sing?',m:'No, because it can sting my hand.',r:a=>'Smart. We look, but we don’t touch.'}]},
 {t:'A boat trip',i:'boat',turns:[
  {q:'We are going on a boat trip! What will you bring?',st:'I will bring ___.',ch:'Water or a pillow?',cp:['water','headphones'],m:'I will bring some water and my hat.',r:a=>'Good packing!'},
  {ask:'Ask the captain: Where are we going today?',st:'Where are we going today?',reply:'We are going to Turtle Island!'},
  {q:'The boat is rocking and your tummy feels funny. What can you say?',st:'I feel ___.',ch:'I feel sick, or I feel hungry?',m:'I feel sick. Can we stop, please?',r:a=>'Thank you for telling me. Let’s slow down.'},
  {q:'What do you wear to stay safe on a boat?',st:'I wear ___.',ch:'A life jacket or pyjamas?',m:'I wear an orange life jacket.',r:a=>'Yes! Safety first.'}]},
 {t:'Keeping the sea clean',i:'bottle',turns:[
  {q:'You see a plastic bottle on the beach. What do you do?',st:'I ___.',ch:'Pick it up or leave it?',m:'I pick it up and put it in the bin.',r:a=>'You are a sea hero!'},
  {q:'Why is plastic bad for turtles?',st:'Because ___.',ch:'Do they eat it or wear it?',m:'Because they think the plastic is food.',r:a=>'Yes, and it makes them sick.'},
  {ask:'Your turn! Ask me: Who can help the sea?',st:'Who can help the sea?',reply:'Everyone can! You, me and all our friends.'},
  {q:'What will you tell your friends?',st:'Please don’t ___.',ch:'Drop rubbish or pick it up?',m:'Please don’t leave your rubbish on the beach.',r:a=>'I will tell my friends too.'}]}
];
/* the sentences above in 2, 3, 4 and 5 words, for the words-per-sentence setting.
   From 3 words up every line is a short but complete sentence or a natural answer, never a sentence with words dropped. */
const OCEANTALKLEN={
'I can squirt black ink.':['Black ink.','I squirt ink.','I squirt black ink.','I can squirt black ink.'],
'I have two sharp claws.':['Two claws.','I have claws.','I have two claws.','I have two sharp claws.'],
'I am huge and blue.':['I’m huge.','I am huge.','I am really huge.','I am huge and blue.'],
'I have many sharp teeth.':['Sharp teeth.','I have teeth.','I have sharp teeth.','I have many sharp teeth.'],
'I lay eggs on the beach.':['Round eggs.','I lay eggs.','I lay round eggs.','I lay eggs on beaches.'],
'Careful, I can sting you.':['I sting.','I can sting.','I can sting you.','Careful, I can sting you.'],
'I have a curly tail.':['Curly tail.','My tail curls.','My tail is curly.','I have a curly tail.'],
'I can jump very high.':['Big jumps.','I jump high.','I can jump high.','I can jump very high.'],
'The whale is bigger than the shrimp.':['The whale.','Whales are bigger.','The whale is bigger.','Whales are bigger than shrimp.'],
'The shark is faster than the crab.':['The shark.','Sharks are faster.','The shark is faster.','Sharks are faster than crabs.'],
'The turtle is heavier than the jellyfish.':['The turtle.','Turtles are heavier.','The turtle is heavier.','Turtles are heavier than jellyfish.'],
'The octopus has more arms than the starfish.':['The octopus.','It’s the octopus.','Octopuses have more arms.','The octopus has more arms.'],
'The seahorse is slower than the dolphin.':['The seahorse.','Seahorses are slower.','The seahorse is slower.','Seahorses are slower than dolphins.'],
'The crab is smaller than the seal.':['The crab.','Crabs are smaller.','The crab is smaller.','Crabs are smaller than seals.'],
'The anglerfish lives deeper than the clownfish.':['The anglerfish.','Anglerfish live deeper.','The anglerfish lives deeper.','Anglerfish live deeper than clownfish.'],
'The jellyfish is softer than the crab.':['The jellyfish.','Jellyfish are softer.','The jellyfish is softer.','Jellyfish are softer than crabs.'],
'I see an orange clownfish.':['Orange fish.','I see fish.','I see orange fish.','I see an orange fish.'],
'The turtle is swimming very slowly.':['Very slowly.','It swims slowly.','It is swimming slowly.','The turtle is swimming slowly.'],
'The water is getting dark and cold.':['Dark water.','It is dark.','The water is dark.','It is dark and cold.'],
'It looks like a wobbly umbrella.':['An umbrella.','A wobbly umbrella.','It’s like an umbrella.','It looks like an umbrella.'],
'It is big and red, with huge eyes.':['Big squid.','It is big.','It is very big.','It is big and red.'],
'It is a strange fish with a light.':['Glowing fish.','A glowing fish.','The fish is glowing.','The fish has a light.'],
'I feel excited and a bit scared.':['I’m excited.','I feel excited.','I feel really excited.','I feel excited and scared.'],
'Please take us back up, captain.':['Go up.','Let’s go up.','Please take us up.','Please take us back up.'],
'First, a baby turtle got lost.':['Lost turtle.','It got lost.','The turtle got lost.','First, the turtle got lost.'],
'Then, a kind dolphin showed it the way.':['Dolphin helped.','A dolphin helped.','A kind dolphin helped.','Then, a kind dolphin helped.'],
'Last, the baby turtle got home.':['Home again!','It got home.','The turtle got home.','Last, the turtle got home.'],
'First, we found a treasure chest.':['Found treasure.','We found treasure.','We found some treasure.','First, we found some treasure.'],
'Then, an octopus jumped out of it.':['Octopus jumped!','An octopus jumped.','An octopus jumped out.','Then, an octopus jumped out.'],
'Last, it gave us a pretty shell.':['Pretty shell.','We got shells.','We got a shell.','Last, we got a shell.'],
'First, the crab found some headphones.':['Found headphones.','It found headphones.','The crab found headphones.','First, it found some headphones.'],
'Then, it danced on the beach.':['Crab danced.','The crab danced.','The crab danced fast.','Then, the crab danced fast.'],
'Last, all the fish danced too.':['Fish danced.','The fish danced.','The fish danced too.','Last, the fish danced too.'],
'First, our submarine got stuck in the seaweed.':['Got stuck.','We got stuck.','Our submarine got stuck.','First, our submarine got stuck.'],
'Then, a big whale pushed us out.':['Whale helped.','A whale helped.','A whale pushed us.','Then, a whale pushed us.'],
'Last, we all waved and said thank you.':['Thank you!','We said thanks.','We all said thanks.','Last, we all said thanks.'],
'First, I built a big sandcastle.':['Big sandcastle.','I built sandcastles.','I built a sandcastle.','First, I built a sandcastle.'],
'Then, a big wave knocked it down.':['Big wave!','A wave came.','A big wave came.','Then, a big wave came.'],
'Last, my friend helped me build another one.':['Built another.','We built another.','We built another one.','Last, we built another one.'],
'I think it will swim away quickly.':['Swim away.','It will swim.','It will swim away.','I think it will swim.'],
'I think the crab will move in because it is cosy.':['Move in.','It moves in.','It will move in.','The crab will move in.'],
'I think there is shiny gold inside.':['Shiny gold.','It’s shiny gold.','I think it’s gold.','I think there is gold.'],
'I think the glowing fish will help them.':['Glowing fish.','The glowing fish.','The fish will help.','The glowing fish will help.'],
'I will cut the net very gently.':['Cut it.','Cut the net.','I’ll cut the net.','I will cut the net.'],
'Where does it hurt?':['Hurts here?','Does it hurt?','Where does it hurt?','Where does it hurt, turtle?'],
'It needs some cream and a bandage.':['A bandage.','It needs cream.','It needs a bandage.','It needs a soft bandage.'],
'It’s okay, you are safe now.':['It’s okay.','You are safe.','You are safe now.','It’s okay, you are safe.'],
'What happened to you?':['What happened?','Dolphin, what happened?','What happened to you?','What happened to you, dolphin?'],
'We can clean the cut and cover it.':['Clean it.','Clean the cut.','We can clean it.','We can clean the cut.'],
'Because its fin is still very sore.':['Sore fin.','It is sore.','Its fin is sore.','Because its fin is sore.'],
'It can swim with its friends again tomorrow.':['Swim tomorrow.','It swims tomorrow.','It can swim tomorrow.','It can swim again tomorrow.'],
'Why are you sad?':['Why sad?','Are you sad?','Why are you sad?','Why are you sad, seal?'],
'It needs some medicine and a long rest.':['Some medicine.','It needs medicine.','It needs some medicine.','It needs medicine and rest.'],
'Someone left it on the beach.':['The beach.','From the beach.','It’s from the beach.','It came from the beach.'],
'Thank you so much for helping me!':['Thank you!','Thanks for helping!','Thank you for helping!','Thank you for helping me!'],
'I slipped on a wet rock.':['I slipped.','I slipped over.','I slipped on rocks.','I slipped on wet rocks.'],
'It hurts right here, on my knee.':['My knee.','It hurts here.','My knee hurts here.','It hurts on my knee.'],
'Will it hurt?':['Hurt me?','Will it hurt?','Will it hurt me?','Will it hurt a lot?'],
'I need a little break first, please.':['Break, please.','A break, please.','I need a break.','I need a break, please.'],
'Yes, I went to the beach with my family.':['Yes, once.','Yes, I have.','Yes, with my family.','Yes, I went last year.'],
'I like to build big sandcastles by the sea.':['Build sandcastles.','I build sandcastles.','I like building sandcastles.','I like to build sandcastles.'],
'When do you go to the beach?':['Which day?','When’s beach day?','When do you go?','When do you go there?'],
'I don’t like the itchy sand in my shoes.':['Too itchy.','It is itchy.','The sand is itchy.','I don’t like itchy sand.'],
'My favourite sea animal is the dolphin.':['The dolphin.','I love dolphins.','Dolphins are my favourite.','My favourite is the dolphin.'],
'Because it is clever and it jumps high.':['It’s clever.','Because it’s clever.','Because it is clever.','Because it is very clever.'],
'Which sea animal do you like?':['Which animal?','Which sea animal?','Which one is best?','Which sea animal is best?'],
'No, because it can sting my hand.':['No way!','No, it stings.','No, it can sting.','No, because it can sting.'],
'I will bring some water and my hat.':['Some water.','I’ll bring water.','I will bring water.','I will bring some water.'],
'Where are we going today?':['Where to?','Where to, captain?','Where are we going?','Where are we going today?'],
'I feel sick. Can we stop, please?':['Stop, please.','I feel sick.','I feel really sick.','Stop, please. I feel sick.'],
'I wear an orange life jacket.':['Life jacket.','A life jacket.','An orange life jacket.','I wear a life jacket.'],
'I pick it up and put it in the bin.':['Bin it.','Pick it up.','I pick it up.','I pick up the bottle.'],
'Because they think the plastic is food.':['They’re hurt.','They eat it.','Because they eat it.','Because they think it’s food.'],
'Who can help the sea?':['Who helps?','Who can help?','Who can help us?','Who can help the sea?'],
'Please don’t leave your rubbish on the beach.':['No rubbish.','No rubbish, please.','Please don’t drop rubbish.','Please don’t leave your rubbish.']
};
/* "You are an octopus!" in every length */
SEAWHO.forEach(x=>{const a=x.m.slice(8);OCEANTALKLEN[x.m]=[Cap(a),'You’re '+a,'You are '+a,'I think you’re '+a]});

/* ---- backgrounds: reef, beach, boat deck, vet room, and four depths for the dive ---- */
const OCEANSCN={};
function oceanScene(k){if(OCEANSCN[k])return OCEANSCN[k];
 const weed=(x,h,c)=>'<path d="M'+x+' 1000q-50-'+(h*.3)+' 0-'+(h*.5)+'t0-'+(h*.5)+'M'+(x+46)+' 1000q46-'+(h*.24)+' 0-'+(h*.4)+'t0-'+(h*.36)+'" stroke="'+c+'" stroke-width="30" fill="none" stroke-linecap="round"/>';
 const coral=(x,c)=>'<g stroke="'+c+'" stroke-width="28" fill="none" stroke-linecap="round"><path d="M'+x+' 860v-130M'+x+' 800q-60-10-60-80M'+x+' 780q56-10 56-90M'+(x-60)+' 760q-30-10-34-50"/></g>';
 const bub='<g class="flakes" fill="#ffffff55" stroke="#ffffffaa" stroke-width="4">'+[...Array(16)].map((_,i)=>'<circle cx="'+((i*211+70)%1600)+'" cy="'+((i*137+60)%680)+'" r="'+(8+(i%4)*5)+'"/>').join('')+'</g>';
 const rays='<g fill="#fff" opacity=".16"><path d="M200 0h160L160 760H-60zM620 0h120L640 760H420zM1040 0h180l60 760h-260zM1400 0h140l220 760h-200z"/></g>';
 const sea=(a,b,floor,deco)=>'<defs><linearGradient id="ocw'+k+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs><rect width="1600" height="1000" fill="url(#ocw'+k+')"/>'+deco+'<path d="M0 800q400-70 800-10t800-20v230H0z" fill="'+floor+'"/>';
 const rocks=c=>'<g fill="'+c+'"><path d="M-20 860q40-200 180-190t190 190zM1240 850q60-230 210-210t190 210z"/></g>';
 const B={
  reef:()=>sea('#8fe0ff','#2f93da','#f0d9a0',rays+bub+rocks('#5b8fb8')+coral(180,'#ff7a9a')+coral(1440,'#ffa14f')+coral(1010,'#c68bff'))+weed(70,420,'#3aa86a')+weed(1500,460,'#2f9660')+'<ellipse cx="800" cy="880" rx="560" ry="60" fill="#fff" opacity=".25"/>',
  beach:()=>'<rect width="1600" height="1000" fill="#bfeaff"/><circle cx="1360" cy="150" r="84" fill="#ffd23f"/><g fill="#fff"><ellipse cx="300" cy="150" rx="120" ry="38"/><ellipse cx="370" cy="122" rx="74" ry="40"/><ellipse cx="960" cy="110" rx="100" ry="30"/></g><rect y="420" width="1600" height="300" fill="#3fa4e6"/><g stroke="#bfe6ff" stroke-width="8" fill="none" stroke-linecap="round">'+[...Array(10)].map((_,i)=>'<path d="M'+((i*173)%1500)+' '+(460+(i*37)%150)+'q30-16 60 0t60 0"/>').join('')+'</g><path d="M0 660q200-40 400 0t400 0 400 0 400 0v340H0z" fill="#fff"/><path d="M0 690q200-40 400 0t400 0 400 0 400 0v310H0z" fill="#f6dfa6"/><path d="M120 720q30-200 0-340" stroke="#a0713c" stroke-width="34" fill="none" stroke-linecap="round"/><g fill="#3aa85a"><path d="M118 390q-140-70-200 40q110-30 200-40zM118 390q-60-150-190-110q120 30 190 110zM118 390q140-90 230 20q-120-30-230-20zM118 390q50-150 190-120q-120 30-190 120z"/></g><g fill="#e2c37d"><circle cx="420" cy="860" r="10"/><circle cx="1180" cy="820" r="10"/><circle cx="1330" cy="920" r="12"/><circle cx="280" cy="940" r="12"/></g>',
  deck:()=>'<rect width="1600" height="1000" fill="#c6ecff"/><circle cx="240" cy="150" r="76" fill="#ffd23f"/><g fill="#fff"><ellipse cx="1120" cy="150" rx="130" ry="38"/><ellipse cx="1190" cy="120" rx="80" ry="40"/></g><rect y="420" width="1600" height="400" fill="#3a97e0"/><g stroke="#bfe6ff" stroke-width="8" fill="none" stroke-linecap="round">'+[...Array(10)].map((_,i)=>'<path d="M'+((i*173)%1500)+' '+(470+(i*41)%170)+'q30-16 60 0t60 0"/>').join('')+'</g><rect y="730" width="1600" height="270" fill="#c98a4a"/><g stroke="#a86b30" stroke-width="6"><path d="M0 790h1600M0 860h1600M0 930h1600"/></g><path d="M0 640h1600" stroke="#fff" stroke-width="18"/><g fill="#fff">'+[...Array(9)].map((_,i)=>'<rect x="'+(i*200-10)+'" y="640" width="20" height="96"/>').join('')+'</g>',
  vet:()=>'<rect width="1600" height="1000" fill="#dff5fb"/><path d="M0 0h1600v90H0z" fill="#bfe8f3"/><circle cx="330" cy="300" r="150" fill="#4fb2ea" stroke="#fff" stroke-width="26"/><path d="M230 330q30-20 60 0t60 0 70-4" stroke="#bfe6ff" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M280 280q30-24 62 0l22-18v40l-22-16q-32 22-62-6z" fill="#ff9a3c"/><rect x="1130" y="150" width="250" height="230" rx="24" fill="#fff" stroke="#1fa3b8" stroke-width="10"/><rect x="1229" y="190" width="52" height="150" rx="10" fill="#1fa3b8"/><rect x="1180" y="239" width="150" height="52" rx="10" fill="#1fa3b8"/><rect x="560" y="150" width="480" height="18" rx="9" fill="#8cc6d4"/>'+[[600,'#ff9fb5'],[700,'#ffd23f'],[800,'#8fdc9a'],[900,'#a9c8ff']].map(([x,c])=>'<rect x="'+x+'" y="76" width="60" height="74" rx="10" fill="'+c+'"/><rect x="'+(x+8)+'" y="62" width="44" height="18" rx="5" fill="#fff"/>').join('')+'<rect y="730" width="1600" height="270" fill="#9ad4e0"/><path d="M0 730h1600" stroke="#6bb4c4" stroke-width="10"/><ellipse cx="800" cy="880" rx="560" ry="84" fill="#fff" opacity=".45"/>',
  deep1:()=>B.reef(),
  deep2:()=>sea('#3f9be0','#1a5fa8','#8fa9b8',bub+rocks('#3a6f9e'))+weed(80,380,'#2c7f62')+weed(1500,420,'#256e55'),
  deep3:()=>sea('#1f5c9e','#0f2f66','#4c6688',bub+rocks('#1f4a78')),
  deep4:()=>sea('#0f2550','#050c22','#23304f',rocks('#101f40')+'<g fill="#7de8ff">'+[...Array(26)].map((_,i)=>'<circle cx="'+((i*617+40)%1600)+'" cy="'+((i*283+50)%700)+'" r="'+(4+i%4*2)+'" opacity="'+(.35+(i%3)*.2)+'"/>').join('')+'</g>')
 };
 return OCEANSCN[k]=SVGBG((B[k]||B.reef)())}
/* what single pictures stand on in this theme */
const OCEANSTAND='<svg class="stand" viewBox="0 0 400 120" aria-hidden="true"><ellipse cx="200" cy="70" rx="180" ry="38" fill="#d9b262"/><ellipse cx="200" cy="60" rx="180" ry="38" fill="#f6dfa6"/><g fill="#d9b262"><circle cx="90" cy="60" r="5"/><circle cx="150" cy="78" r="4"/><circle cx="260" cy="74" r="5"/><circle cx="310" cy="56" r="4"/></g></svg>';

/* qs: the question lists a world uses, so the Sentence editor can show them */
const OWORLDS=[
 {id:'o1',b:'aquarium',name:'Build an Aquarium',goal:'Ask for fish, plants and treasure to fill the tank.',icon:'bluefish',col:'--w1'},
 {id:'o2',b:'submarine',name:'Build a Submarine',goal:'Say each step, then dive: first, then.',icon:'submarine',col:'--w4'},
 {id:'o3',b:'diver',name:'Dress the Diver',goal:'Name what the diver wears and put it on in order.',icon:'diver',col:'--w3'},
 {id:'o4',b:'seafeed',name:'Feed the Sea Animals',goal:'Say what each animal wants to eat.',icon:'seal',col:'--w2'},
 {id:'o5',t:'w5',th:'ocean',scn:'vet',chats:VETCHATS,name:'Ocean Vet',goal:'Ask what happened and help hurt sea animals.',icon:'turtle',col:'--w5'},
 {id:'o6',b:'cleanup',name:'Beach Clean-up',goal:'Pick up rubbish: say what it is and where it goes.',icon:'bottle',col:'--w3'},
 {id:'o7',b:'captain',name:'Fishing Boat Captain',goal:'Give the crew directions: go, turn, stop.',icon:'boat',col:'--w1'},
 {id:'o8',th:'ocean',scn:'reef',mk:SEAWHOMK,qs:[SEAWHO,SEACLUE],name:'Who Am I? Sea Creatures',goal:'Guess from the clue, then give a clue of your own.',icon:'octopus',col:'--w4'},
 {id:'o9',th:'ocean',scn:'reef',mk:SEACOMPAREMK,qs:[SEACOMPARE],name:'Big or Small',goal:'Compare two: bigger than, faster than, softer than.',icon:'whale',col:'--w2'},
 {id:'o10',th:'ocean',mk:SEADIVEMK,qs:[SEADIVE],name:'Deep Sea Dive',goal:'Go deeper and describe what you see and feel.',icon:'anglerfish',col:'--w5'},
 {id:'o11',t:'w5',th:'ocean',scn:'beach',chats:SEACHATS,name:'Ocean Chat',goal:'Talk about the beach, boats and sea animals.',icon:'dolphin',col:'--w1'},
 {id:'o12',t:'w4',th:'ocean',scn:'reef',sto:SEASTORIES,pre:SEAPREDICT,name:'Ocean Stories',goal:'Tell a sea adventure: first, then, last.',icon:'chest',col:'--w3'}
];

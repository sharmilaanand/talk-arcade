/* Speech Mantra: Christmas build worlds: tree and snowman
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* ---------- build a session ---------- */
/* ---- Let's Build a Christmas Tree ---- */
const DECO=[
 {id:'lights',k:['light'],i:'First, the lights!',m:['Add the lights.','Let’s add the shiny lights.','Let’s wrap the shiny lights around the tree.']},
 {id:'balls',k:['ball'],i:'Next, the red balls!',m:['Hang the red balls.','Hang the red balls on the tree.','Let’s hang the round red balls on the branches.']},
 {id:'bells',k:['bell'],i:'Now, the gold bells!',m:['Add the gold bells.','Put the gold bells on the tree.','Let’s put the little gold bells on the tree.']},
 {id:'canes',k:['cane','candy'],i:'Ooh, candy canes!',m:['Hang the candy canes.','Hang the candy canes on the tree.','Let’s hang the stripy candy canes on the tree.']},
 {id:'tinsel',k:['tinsel'],i:'Look, silver tinsel!',m:['Add the silver tinsel.','Wrap the silver tinsel around it.','Let’s wrap the silver tinsel all around the tree.']},
 {id:'gifts',k:['gift','present'],i:'Here come the presents!',m:['Put the gifts under the tree.','Put the presents under the tree.','Let’s put the big presents under the tree.']},
 {id:'star',k:['star'],i:'Last, the red star!',m:['Add the red star on top.','Put the red star on the top.','Now let’s put the big red star on the top.']}
];
const STARP=(cx,cy,r)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return p+'z'};
/* shared 3D shading (gradients), added once to the page */
const BULBC=['#ff4d4d','#ffd23f','#3ec1ff','#7cff6b','#ff7ce5'];
const RG=(id,stops,cx,cy,r)=>'<radialGradient id="'+id+'" cx="'+(cx||.35)+'" cy="'+(cy||.3)+'" r="'+(r||.75)+'">'+stops.map(([o,c])=>'<stop offset="'+o+'" stop-color="'+c+'"/>').join('')+'</radialGradient>';
const LG=(id,stops,x2,y2)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(x2||1)+'" y2="'+(y2||0)+'">'+stops.map(([o,c])=>'<stop offset="'+o+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
const DEFS3D='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
 RG('g3red',[[0,'#ffb3b3'],[.35,'#ef3340'],[1,'#7d0b12']])+RG('g3gold',[[0,'#fffbe0'],[.4,'#f5c542'],[1,'#8a5d08']])+
 BULBC.map((c,i)=>RG('g3b'+i,[[0,'#fff'],[.35,c],[1,c]],.4,.35,.7)).join('')+
 RG('g3snow',[[0,'#ffffff'],[.55,'#f3f8fd'],[.85,'#d3e3f2'],[1,'#a9c3dc']],.36,.3,.78)+
 RG('g3coal',[[0,'#6b7086'],[.45,'#23273a'],[1,'#07080d']],.35,.3,.75)+
 LG('g3leaf',[[0,'#3fbf6f'],[.45,'#1f8a4c'],[1,'#0c4a28']])+LG('g3trunk',[[0,'#5a361e'],[.4,'#a8774a'],[1,'#4a2c18']])+
 LG('g3tub',[[0,'#8e1219'],[.4,'#e3343e'],[1,'#7a0d13']])+LG('g3carrot',[[0,'#ffb057'],[1,'#d0600c']],0,1)+
 LG('g3hat',[[0,'#4a5068'],[.35,'#23273a'],[1,'#07080d']])+LG('g3scarf',[[0,'#ff5a64'],[.5,'#d62839'],[1,'#8e1219']],0,1)+
 LG('g3wood',[[0,'#a8774a'],[1,'#5a361e']],0,1)+
 '<filter id="g3glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
 '<filter id="g3soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>'+
 '<filter id="f3d" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/><feOffset in="b" dx="4" dy="5" result="o1"/><feComposite in="SourceAlpha" in2="o1" operator="out" result="hiE"/><feFlood flood-color="#ffffff" flood-opacity=".55"/><feComposite in2="hiE" operator="in" result="hi"/><feOffset in="b" dx="-4" dy="-5" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="shE"/><feFlood flood-color="#1b1236" flood-opacity=".28"/><feComposite in2="shE" operator="in" result="sh"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/><feMergeNode in="hi"/></feMerge></filter>'+
 '</defs></svg>';
if(document.body&&!document.getElementById('g3red'))document.body.insertAdjacentHTML('afterbegin',DEFS3D);
const BALL=(x,y,c)=>'<ellipse cx="'+(x+3)+'" cy="'+(y+13)+'" rx="9" ry="3" fill="#0003"/><circle cx="'+x+'" cy="'+y+'" r="12" fill="url(#g3red)"/><ellipse cx="'+(x-4)+'" cy="'+(y-5)+'" rx="4" ry="2.6" fill="#fff" opacity=".85" transform="rotate(-30 '+(x-4)+' '+(y-5)+')"/><rect x="'+(x-4)+'" y="'+(y-16)+'" width="8" height="6" rx="1.5" fill="url(#g3gold)"/>';
const BELL=(x,y)=>'<path d="M'+(x-12)+' '+(y+8)+'q1-21 12-21t12 21z" fill="url(#g3gold)" stroke="#8a5d08" stroke-width="1.5"/><path d="M'+(x-13)+' '+(y+8)+'h26" stroke="#8a5d08" stroke-width="3" stroke-linecap="round"/><circle cx="'+x+'" cy="'+(y+11)+'" r="4" fill="url(#g3gold)" stroke="#8a5d08"/><path d="M'+(x-5)+' '+(y-6)+'q-2 6 0 10" stroke="#fff" stroke-width="2.5" opacity=".8" fill="none" stroke-linecap="round"/><path d="M'+(x-7)+' '+(y-14)+'l7 5 7-5" stroke="#d62839" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
const CANEP=(x,y)=>'M'+x+' '+(y+20)+'V'+(y-6)+'q0-10 9-10t9 10';
const CANE=(x,y)=>'<path d="'+CANEP(x+2,y+2)+'" stroke="#0003" stroke-width="8" fill="none" stroke-linecap="round"/><path d="'+CANEP(x,y)+'" stroke="#f3f3f3" stroke-width="8" fill="none" stroke-linecap="round"/><path d="'+CANEP(x,y)+'" stroke="#d62839" stroke-width="8" fill="none" stroke-linecap="butt" stroke-dasharray="4 5"/><path d="'+CANEP(x-2,y)+'" stroke="#fff" stroke-width="2" opacity=".7" fill="none" stroke-linecap="round"/>';
const SHADE=(c,a)=>'<rect fill="'+c+'" opacity="'+a+'"';
const GIFTB=(x,y,w,h,c,r)=>{const d=Math.round(w*.18);return '<ellipse cx="'+(x+w/2+d/2)+'" cy="'+(y+h+2)+'" rx="'+(w*.62)+'" ry="5" fill="#0003"/>'+
 '<path d="M'+x+' '+y+'l'+d+' '+(-d)+'h'+w+'l'+(-d)+' '+d+'z" fill="'+c+'"/><path d="M'+x+' '+y+'l'+d+' '+(-d)+'h'+w+'l'+(-d)+' '+d+'z" fill="#fff" opacity=".35"/>'+
 '<path d="M'+(x+w)+' '+y+'l'+d+' '+(-d)+'v'+h+'l'+(-d)+' '+d+'z" fill="'+c+'"/><path d="M'+(x+w)+' '+y+'l'+d+' '+(-d)+'v'+h+'l'+(-d)+' '+d+'z" fill="#000" opacity=".3"/>'+
 '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#g3soft)" opacity="0"/>'+
 '<rect x="'+(x+w/2-5)+'" y="'+y+'" width="10" height="'+h+'" fill="'+r+'"/><rect x="'+x+'" y="'+(y+h/2-5)+'" width="'+w+'" height="10" fill="'+r+'"/>'+
 '<path d="M'+(x+w/2-5)+' '+y+'l'+d+' '+(-d)+'h10l'+(-d)+' '+d+'z" fill="'+r+'"/><path d="M'+(x+w)+' '+(y+h/2-5)+'l'+d+' '+(-d)+'v10l'+(-d)+' '+d+'z" fill="'+r+'"/><path d="M'+(x+w)+' '+(y+h/2-5)+'l'+d+' '+(-d)+'v10l'+(-d)+' '+d+'z" fill="#000" opacity=".25"/>'+
 '<g transform="translate('+(x+w/2+d/2)+' '+(y-d/2)+')"><path d="M0 0q-20-18-24-2t24 2q20-18 24-2t-24 2" fill="'+r+'" stroke="#0003" stroke-width="1.5"/><circle r="5" fill="'+r+'" stroke="#0003"/></g>'}
const WIRES=[[150,128,252,128,18],[118,222,284,222,22],[84,318,318,318,24]];
function bulbs(){let o='';let n=0;WIRES.forEach(([x1,y1,x2,y2,sag])=>{o+='<path d="M'+x1+' '+y1+'Q'+((x1+x2)/2)+' '+(y1+sag*2)+' '+x2+' '+y2+'" stroke="#1c2a1c" stroke-width="2.5" fill="none"/>';const k=Math.round((x2-x1)/26);for(let i=0;i<=k;i++){const t=i/k,x=x1+(x2-x1)*t,y=y1+4*sag*t*(1-t),ci=n%5;o+='<g class="bulb" style="animation-delay:'+((n++%5)*.3)+'s"><rect x="'+(x-2.5).toFixed(1)+'" y="'+(y-1).toFixed(1)+'" width="5" height="5" fill="#555"/><ellipse cx="'+x.toFixed(1)+'" cy="'+(y+9).toFixed(1)+'" rx="5.5" ry="7.5" fill="url(#g3b'+ci+')" filter="url(#g3glow)"/></g>'}});return o}
const TIER=(top,by,hw)=>{let p='M200 '+top+'L'+(200+hw)+' '+by;const n=6,st=2*hw/n;for(let i=0;i<n;i++){const xa=200+hw-st*i,xb=xa-st;p+='Q'+(xa-st/2)+' '+(by+14)+' '+xb+' '+by}return p+'Z'};
const TIERS=[[50,155,74],[110,255,116],[188,352,156]];
const PW=x=>'<g>'+x+'</g>';
const DECOSVG={
 lights:bulbs(),
 balls:[[185,95],[225,128],[150,190],[250,212],[120,298],[205,292],[285,322],[160,338]].map(([x,y])=>PW(BALL(x,y,'#d62839'))).join(''),
 bells:[[212,72],[168,140],[232,178],[140,262],[262,268],[305,338]].map(([x,y])=>PW(BELL(x,y))).join(''),
 canes:[[238,145],[172,226],[262,296],[98,330]].map(([x,y])=>PW(CANE(x,y))).join(''),
 tinsel:'<g fill="none" stroke-linecap="round"><g stroke="#9aa8bc" stroke-width="9" stroke-dasharray="2 4" opacity=".8"><path d="M165 107Q205 122 238 102"/><path d="M135 174Q200 198 265 172"/><path d="M110 264Q200 292 292 260"/><path d="M70 346Q200 374 332 344"/></g><g stroke="#ffffff" stroke-width="5" stroke-dasharray="1 6"><path d="M165 105Q205 120 238 100"/><path d="M135 172Q200 196 265 170"/><path d="M110 262Q200 290 292 258"/><path d="M70 344Q200 372 332 342"/></g></g>',
 gifts:PW(GIFTB(66,362,66,46,'#2f6fd6','#f5c542'))+PW(GIFTB(250,354,74,54,'#1f8a4c','#e3262e'))+PW(GIFTB(144,382,42,28,'#f5c542','#e3262e')),
 star:(()=>{const P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?36*.45:36;P.push([200+rr*Math.cos(a),40+rr*Math.sin(a)])}
  let f='';for(let i=0;i<10;i++){const a=P[i],b=P[(i+1)%10];f+='<path d="M200 40L'+a[0].toFixed(1)+' '+a[1].toFixed(1)+'L'+b[0].toFixed(1)+' '+b[1].toFixed(1)+'z" fill="'+(i%2?'#ff6b72':'#a3101a')+'" opacity="'+(i%2?.55:.45)+'"/>'}
  return '<g><path d="'+STARP(200,40,44)+'" fill="#ffd2d2" opacity=".35" filter="url(#g3soft)"/><path d="'+STARP(200,40,36)+'" fill="url(#g3red)" stroke="#7d0b12" stroke-width="2.5" stroke-linejoin="round"/>'+f+'<circle cx="190" cy="28" r="3" fill="#fff"/></g>'})()
};
const DECOICON={
 lights:'<svg viewBox="0 0 120 80"><path d="M8 20Q60 70 112 20" stroke="#1c2a1c" stroke-width="3" fill="none"/>'+[[20,34],[40,46],[60,50],[80,46],[100,34]].map(([x,y],i)=>'<rect x="'+(x-3)+'" y="'+(y-6)+'" width="6" height="6" fill="#555"/><ellipse cx="'+x+'" cy="'+(y+6)+'" rx="7" ry="10" fill="url(#g3b'+i+')" filter="url(#g3glow)"/>').join('')+'</svg>',
 balls:'<svg viewBox="152 74 96 44">'+BALL(170,95,'#d62839')+BALL(200,100,'#d62839')+BALL(230,95,'#d62839')+'</svg>',
 bells:'<svg viewBox="160 76 80 40">'+BELL(178,95)+BELL(222,95)+'</svg>',
 canes:'<svg viewBox="166 80 74 50">'+CANE(180,100)+CANE(215,100)+'</svg>',
 tinsel:'<svg viewBox="0 0 100 70"><path d="M8 25Q50 70 92 25" stroke="#9aa8bc" stroke-width="11" fill="none" stroke-linecap="round" stroke-dasharray="2 4"/><path d="M8 23Q50 68 92 23" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="1 6"/></svg>',
 gifts:'<svg viewBox="58 330 140 90">'+GIFTB(66,364,60,44,'#2f6fd6','#f5c542')+GIFTB(134,356,48,52,'#1f8a4c','#e3262e')+'</svg>',
 star:'<svg viewBox="152 -8 96 96">'+'</svg>'
};
DECOICON.star='<svg viewBox="152 -8 96 96">'+DECOSVG.star+'</svg>';
function treeSVG(n,ghost){
 return '<svg class="xtree" viewBox="0 0 400 420" aria-hidden="true"><ellipse cx="200" cy="408" rx="175" ry="14" fill="#000" opacity=".22" filter="url(#g3soft)"/>'+
  '<rect x="183" y="340" width="34" height="40" fill="url(#g3trunk)"/><path d="M158 372h84l-8 38h-68z" fill="url(#g3tub)"/><path d="M154 366h92v10h-92z" rx="3" fill="#b5161f"/><path d="M154 366h92v4h-92z" fill="#ff7a80" opacity=".6"/>'+
  TIERS.slice().reverse().map(([t,b,h])=>'<path d="'+TIER(t,b,h)+'" fill="url(#g3leaf)" stroke="#0c4a28" stroke-width="2.5" stroke-linejoin="round"/><path d="M200 '+t+'L'+(200+h)+' '+b+'H200z" fill="#000" opacity=".12"/><path d="M200 '+(t+6)+'L'+(200-h*.7)+' '+(b-(b-t)*.3)+'" stroke="#7ee0a0" stroke-width="3" opacity=".5" stroke-linecap="round"/>'+
   [...Array(5)].map((_,i)=>{const y=t+(b-t)*(.45+i*.1),w=(h*(y-t)/(b-t));return '<path d="M'+(200-w*.8+i*7)+' '+y+'l10 6M'+(200+w*.5-i*5)+' '+(y-4)+'l-9 7" stroke="#0e5a30" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>'}).join('')).join('')+
  (ghost==='star'?'<path class="ghost" d="'+STARP(200,40,36)+'" fill="#fff6" stroke="#e3262e" stroke-width="3" stroke-dasharray="6 5"/>':'')+
  DECO.map((d,i)=>'<g class="dg'+(i<n?' on':'')+'" data-d="'+d.id+'">'+DECOSVG[d.id]+'</g>').join('')+'</svg>'
}

/* ---- Let's Build a Snowman ---- */
const SNOWSTEPS=[
 {id:'base',k:['ball','snowball'],i:'First, a big snowball!',m:['Roll a big snowball.','Roll a big snowball for the bottom.','Let’s roll a big round snowball for the bottom.']},
 {id:'mid',k:['middle'],i:'Now the middle!',m:['Add the middle snowball.','Put the middle snowball on top.','Now put the middle snowball on the big one.']},
 {id:'head',k:['head'],i:'Next, his head!',m:['Put on the head.','Put the small head on top.','Let’s put the small round head on the top.']},
 {id:'eyes',k:['eye','eyes'],i:'He needs eyes!',m:['Add two black eyes.','Give him two black eyes.','Let’s give him two shiny black eyes.']},
 {id:'nose',k:['nose','carrot'],i:'Ooh, a carrot nose!',m:['Add the carrot nose.','Give him an orange carrot nose.','Let’s give him a long orange carrot nose.']},
 {id:'buttons',k:['button'],i:'Look, buttons!',m:['Add three buttons.','Put three buttons on his tummy.','Let’s put three black buttons on his tummy.']},
 {id:'arms',k:['arm','stick'],i:'Now his arms!',m:['Add the stick arms.','Give him two stick arms.','Let’s give him two long stick arms.']},
 {id:'scarf',k:['scarf'],i:'Brr, a warm scarf!',m:['Wrap the red scarf.','Wrap the red scarf around him.','Let’s wrap the warm red scarf around his neck.']},
 {id:'hat',k:['hat'],i:'Last, the black hat!',m:['Put on the black hat.','Put the black hat on his head.','Last, let’s put the tall black hat on his head.']}
];
const SBALL=(cx,cy,r)=>'<ellipse cx="'+cx+'" cy="'+(cy+r*.92)+'" rx="'+(r*.95)+'" ry="'+(r*.16)+'" fill="#6f8fb0" opacity=".35" filter="url(#g3soft)"/><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="url(#g3snow)"/><ellipse cx="'+cx+'" cy="'+(cy-r+r*.12)+'" rx="'+(r*.5)+'" ry="'+(r*.1)+'" fill="#8aa7c4" opacity=".35"/>'+
 [...Array(6)].map((_,i)=>'<circle cx="'+(cx+r*Math.cos(i*1.9)*.6).toFixed(1)+'" cy="'+(cy+r*Math.sin(i*1.9)*.6).toFixed(1)+'" r="'+(1.5+i%2)+'" fill="#c3d6ea" opacity=".8"/>').join('')+
 '<ellipse cx="'+(cx-r*.38)+'" cy="'+(cy-r*.4)+'" rx="'+(r*.22)+'" ry="'+(r*.13)+'" fill="#fff" opacity=".9" transform="rotate(-35 '+(cx-r*.38)+' '+(cy-r*.4)+')"/>';
const COAL=(x,y,r)=>'<circle cx="'+(x+1)+'" cy="'+(y+2)+'" r="'+r+'" fill="#0003"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#g3coal)"/><circle cx="'+(x-r*.35)+'" cy="'+(y-r*.35)+'" r="'+(r*.28)+'" fill="#fff" opacity=".8"/>';
const SNOWSVG={
 base:PW(SBALL(200,322,80)),
 mid:PW(SBALL(200,206,60)),
 head:PW(SBALL(200,112,45)),
 eyes:PW(COAL(184,102,7.5))+PW(COAL(216,102,7.5)),
 nose:'<g><path d="M199 113l48 9-48 9z" fill="#0002" transform="translate(2 3)"/><path d="M198 112l48 9-48 9z" fill="url(#g3carrot)" stroke="#b9550a" stroke-width="1.5" stroke-linejoin="round"/><path d="M210 114l-2 6M222 117l-2 5M234 119l-1 3" stroke="#b9550a" stroke-width="1.5" stroke-linecap="round"/><path d="M200 115l30 5" stroke="#ffd29a" stroke-width="2" opacity=".8" stroke-linecap="round"/></g>'+[[180,134],[190,139],[200,141],[210,139],[220,134]].map(([x,y])=>PW(COAL(x,y,3.3))).join(''),
 buttons:PW(COAL(200,180,7.5))+PW(COAL(200,206,7.5))+PW(COAL(200,232,7.5)),
 arms:'<g stroke-linecap="round" fill="none"><path d="M148 196L72 150M96 164l-8-26M84 157l-26 2" stroke="#4a2c18" stroke-width="9"/><path d="M146 192L74 147M94 160l-7-20" stroke="#a8774a" stroke-width="3"/></g><g stroke-linecap="round" fill="none"><path d="M252 196L328 150M304 164l8-26M316 157l26 2" stroke="#4a2c18" stroke-width="9"/><path d="M254 192L326 147M306 160l7-20" stroke="#a8774a" stroke-width="3"/></g>',
 scarf:'<g><path d="M154 152q46 24 92 0l4 20q-50 28-100 0z" fill="url(#g3scarf)"/><path d="M152 158q48 24 96 0" stroke="#0003" stroke-width="3" fill="none"/><path d="M218 166l8 60h26l-12-64z" fill="url(#g3scarf)"/><path d="M226 226l-2 8M232 226l-1 8M238 226v8M244 226l1 8M250 226l2 8" stroke="#d62839" stroke-width="3" stroke-linecap="round"/><path d="M226 216h24M224 204h24" stroke="#f5c542" stroke-width="4"/><path d="M168 164q32 14 64 0" stroke="#f5c542" stroke-width="4" fill="none"/><path d="M219 168l3 20" stroke="#0003" stroke-width="4"/></g>',
 hat:'<g><ellipse cx="200" cy="74" rx="56" ry="11" fill="#000" opacity=".25" transform="translate(0 4)"/><ellipse cx="200" cy="72" rx="54" ry="10" fill="url(#g3hat)"/><path d="M166 70V20q0-6 34-6t34 6v50q-34 8-68 0z" fill="url(#g3hat)"/><ellipse cx="200" cy="18" rx="34" ry="6" fill="#4a5068"/><path d="M166 54q34 8 68 0v12q-34 8-68 0z" fill="url(#g3scarf)"/><circle cx="222" cy="58" r="4" fill="#e3262e"/><circle cx="228" cy="55" r="4" fill="#e3262e"/><path d="M214 52q6-10 14-2M230 54q8-8 12 2" fill="#1f8a4c"/><path d="M174 24v28" stroke="#fff" stroke-width="4" opacity=".18" stroke-linecap="round"/></g>'
};
const SNOWVB={base:'110 234 180 190',mid:'134 138 132 140',head:'148 60 104 106',eyes:'166 86 68 34',nose:'172 102 80 46',buttons:'174 166 52 80',arms:'52 126 296 84',scarf:'146 140 112 100',hat:'136 4 128 90'};
const SNOWGHOST={base:'<circle cx="200" cy="322" r="80"/>',mid:'<circle cx="200" cy="206" r="60"/>',head:'<circle cx="200" cy="112" r="45"/>',hat:'<path d="M150 66h16V12h68v54h16v12H150z"/>'};
function snowSVG(n,ghost){
 return '<svg class="xtree" viewBox="0 0 400 420" aria-hidden="true"><ellipse cx="200" cy="402" rx="160" ry="16" fill="#6f8fb0" opacity=".45" filter="url(#g3soft)"/>'+
  (SNOWGHOST[ghost]?'<g class="ghost" fill="#ffffff80" stroke="#2f6fd6" stroke-width="3" stroke-dasharray="8 6">'+SNOWGHOST[ghost]+'</g>':'')+
  SNOWSTEPS.map((d,i)=>'<g class="dg'+(i<n?' on':'')+'" data-d="'+d.id+'">'+SNOWSVG[d.id]+'</g>').join('')+'</svg>'
}

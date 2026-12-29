/* Speech Mantra: My Little Chef theme: food pictures, build scenes, worlds, chats and kitchen sounds
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* ================= My Little Chef theme ================= */
/* shared chef gradients, added once to the page */
const cRG=(id,stops,cx,cy,r)=>'<radialGradient id="'+id+'" cx="'+(cx||.35)+'" cy="'+(cy||.3)+'" r="'+(r||.75)+'">'+stops.map(([o,c])=>'<stop offset="'+o+'" stop-color="'+c+'"/>').join('')+'</radialGradient>';
const cLG=(id,stops,x2,y2)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(x2||1)+'" y2="'+(y2||0)+'">'+stops.map(([o,c])=>'<stop offset="'+o+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
const CHEFDEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
 cRG('cfCrust',[[0,'#ffe2a8'],[.7,'#e9b25e'],[1,'#b97a2e']],.5,.45,.6)+cRG('cfSauce',[[0,'#ff7a5c'],[.8,'#d8342b'],[1,'#a3201a']],.45,.4,.7)+
 cLG('cfBun',[[0,'#ffd08a'],[.5,'#e8a24c'],[1,'#b8732a']],0,1)+cLG('cfTikki',[[0,'#b07a3c'],[1,'#6e4219']],0,1)+
 cRG('cfSteel',[[0,'#ffffff'],[.6,'#dfe5ec'],[1,'#a9b4c2']],.4,.3,.8)+cLG('cfPink',[[0,'#ffb3cf'],[1,'#ff5f97']],0,1)+
 cLG('cfSponge',[[0,'#f6d39a'],[1,'#d49a4f']],0,1)+cLG('cfCone',[[0,'#f4c27a'],[1,'#c98a3a']],1,0)+
 cRG('cfVan',[[0,'#ffffff'],[.6,'#fff3d6'],[1,'#e8d2a0']],.35,.3,.8)+cRG('cfChoc',[[0,'#a8724a'],[.6,'#6b3d1f'],[1,'#3e2010']],.35,.3,.8)+
 cRG('cfStr',[[0,'#ffd1dd'],[.6,'#ff8fae'],[1,'#e0577e']],.35,.3,.8)+cLG('cfWood',[[0,'#e2b27a'],[1,'#b67c42']],0,1)+
 '<clipPath id="cfJarClip"><path d="M153 64h94l-8 162h-78z"/></clipPath>'+
 '</defs></svg>';
if(document.body&&!document.getElementById('cfCrust'))document.body.insertAdjacentHTML('afterbegin',CHEFDEFS);
/* a wobbly circle, for sauce and cheese */
const WAVY=(cx,cy,r,a,k,ph)=>{let p='';for(let i=0;i<=48;i++){const t=i/48*Math.PI*2,rr=r+a*Math.sin(k*t+(ph||0));p+=(i?'L':'M')+(cx+rr*Math.cos(t)).toFixed(1)+' '+(cy+rr*Math.sin(t)).toFixed(1)}return p+'z'};
const SHINE=(x,y,rx,ry)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#fff" opacity=".55" transform="rotate(-30 '+x+' '+y+')"/>';
/* small food pieces */
const TOM=(x,y,r)=>{r=r||14;return '<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#d92b25"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*.72)+'" fill="#ff6b5e"/>'+[0,2.1,4.2].map(a=>'<ellipse cx="'+(x+r*.38*Math.cos(a)).toFixed(1)+'" cy="'+(y+r*.38*Math.sin(a)).toFixed(1)+'" rx="2.4" ry="1.6" fill="#ffe0a8"/>').join('')+'</g>'};
const OLV=(x,y)=>'<g><circle cx="'+x+'" cy="'+y+'" r="7" fill="none" stroke="#262626" stroke-width="5"/><path d="M'+(x-5)+' '+(y-4)+'a6 6 0 0 1 6-3" stroke="#888" stroke-width="2" fill="none"/></g>';
const PEP=(x,y,r)=>'<path d="M-11 2a11 11 0 0 1 22 0" transform="translate('+x+' '+y+') rotate('+r+')" stroke="#2fa84f" stroke-width="6" fill="none" stroke-linecap="round"/>';
const ONI=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><path d="M0-30q4 10 16 18q14 12 6 28q-8 14-22 14t-22-14q-8-16 6-28q12-8 16-18z" fill="#b5527e"/><path d="M0-22q-10 16-10 30t10 22M0-22q10 16 10 30t-10 22" stroke="#e7a3c2" stroke-width="2.5" fill="none"/><path d="M-6 30l-4 6M0 30v7M6 30l4 6" stroke="#d9c7a0" stroke-width="2" stroke-linecap="round"/><path d="M0-30q-2-8 3-12" stroke="#6b9c3a" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
const NOSIGN=(x,y,r)=>'<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="#e3262e" stroke-width="7"/><path d="M'+(x-r*.7)+' '+(y-r*.7)+'L'+(x+r*.7)+' '+(y+r*.7)+'" stroke="#e3262e" stroke-width="7" stroke-linecap="round"/></g>';
const STEAM=(x,y)=>'<path d="M'+x+' '+y+'q-10-12 0-24t0-24" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/>';
const STB=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><path d="M0 16q-16-10-14-22q2-8 14-6q12-2 14 6q2 12-14 22z" fill="#e8384f"/>'+[[-6,-4],[4,-6],[-2,4],[6,2],[-8,-10],[8,-11]].map(([a,b])=>'<ellipse cx="'+a+'" cy="'+b+'" rx="1.3" ry="2" fill="#ffe08a"/>').join('')+'<path d="M-9-12l5 3 4-6 4 6 5-3-3 6h-12z" fill="#3fa34d"/></g>';
const CUBE=(x,y,c,r)=>'<g transform="rotate('+(r||0)+' '+x+' '+y+')"><rect x="'+(x-10)+'" y="'+(y-10)+'" width="20" height="20" rx="5" fill="'+c+'"/><rect x="'+(x-7)+'" y="'+(y-7)+'" width="7" height="5" rx="2" fill="#fff" opacity=".55"/></g>';
const BSLICE=(x,y)=>'<g><circle cx="'+x+'" cy="'+y+'" r="14" fill="#fff6c2" stroke="#ecd067" stroke-width="3"/>'+[0,2.1,4.2].map(a=>'<circle cx="'+(x+5*Math.cos(a)).toFixed(1)+'" cy="'+(y+5*Math.sin(a)).toFixed(1)+'" r="1.6" fill="#8a6a2a"/>').join('')+'</g>';
const CHERRY=(x,y,r)=>{r=r||9;return '<g><path d="M'+x+' '+(y-r+1)+'q2-12 10-16" stroke="#3a7a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#d81b3c"/><circle cx="'+(x-r*.35)+'" cy="'+(y-r*.35)+'" r="'+(r*.3)+'" fill="#fff" opacity=".7"/></g>'};
const SPRK=(pts)=>'<g>'+pts.map(([x,y,r],i)=>'<rect x="'+(x-5)+'" y="'+(y-1.6)+'" width="10" height="3.2" rx="1.6" fill="'+['#ff4d6d','#ffd23f','#3ec1ff','#7cd957','#b57cff'][i%5]+'" transform="rotate('+r+' '+x+' '+y+')"/>').join('')+'</g>';
const KAT=(x,y,c,inner)=>'<g><ellipse cx="'+x+'" cy="'+(y+6)+'" rx="36" ry="16" fill="#0002"/><path d="M'+(x-34)+' '+y+'q0 20 34 20t34-20z" fill="url(#cfSteel)" stroke="#9aa6b5" stroke-width="1.5"/><ellipse cx="'+x+'" cy="'+y+'" rx="34" ry="13" fill="#eef2f6" stroke="#9aa6b5" stroke-width="1.5"/><ellipse cx="'+x+'" cy="'+(y+1)+'" rx="29" ry="10" fill="'+c+'"/>'+(inner||'')+'</g>';

/* ---- Pizza ---- */
const PZ={
 base:'<g><circle cx="200" cy="150" r="112" fill="url(#cfCrust)"/></g><g><circle cx="200" cy="150" r="97" fill="#f7dca4"/>'+SHINE(160,95,18,7)+'</g>',
 sauce:'<path d="'+WAVY(200,150,90,3.5,9)+'" fill="url(#cfSauce)"/><path d="M140 110q30-28 80-24" stroke="#ff9a85" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>',
 cheese:[[168,112],[234,116],[150,160],[204,152],[256,168],[182,204],[234,206]].map(([x,y],i)=>'<g><path d="'+WAVY(x,y,22,3,5,i)+'" fill="#ffd65a"/><ellipse cx="'+(x-6)+'" cy="'+(y-7)+'" rx="7" ry="4" fill="#fff3b0"/></g>').join(''),
 tomato:[[160,132],[240,140],[198,184],[150,198],[252,196]].map(([x,y])=>TOM(x,y)).join(''),
 olives:[[196,104],[264,120],[130,160],[222,170],[176,152],[208,226],[268,224]].map(([x,y])=>OLV(x,y)).join(''),
 peppers:[[184,124,20],[244,170,-40],[168,186,60],[212,128,-10],[232,232,30]].map(([x,y,r])=>PEP(x,y,r)).join(''),
 noonion:'<g>'+ONI(350,62,1)+'</g>'+NOSIGN(350,62,40),
 bake:'<circle cx="200" cy="150" r="112" fill="#ff9a2a" opacity=".16"/>'+STEAM(160,52)+STEAM(200,44)+STEAM(240,52)
};
const PZSTEPS=[
 {id:'base',k:['base','dough','pizza'],s:'chop',i:'Let’s make a pizza! First, the base.',m:['I want the pizza base.','First, roll the pizza base.','First, let’s roll out the round pizza base.']},
 {id:'sauce',k:['sauce','red'],s:'pop',i:'Next, the red sauce!',m:['I want red sauce.','Put red sauce on the base.','Now let’s spread the red tomato sauce.']},
 {id:'cheese',k:['cheese'],s:'chop',i:'Ooh, cheese time!',m:['I want cheese.','I want lots of cheese, please.','Can I have lots of yellow cheese, please?']},
 {id:'tomato',k:['tomato','tomatoes'],s:'chop',i:'Do you want tomatoes?',m:['I want tomatoes.','Yes, I want tomatoes, please.','Yes please, I want red tomato slices.']},
 {id:'olives',k:['olive','olives','more'],s:'chop',i:'Now, black olives!',m:['More olives, please.','I want more olives, please.','Can I have more black olives, please?']},
 {id:'peppers',k:['pepper','peppers','capsicum','green'],s:'chop',i:'Green peppers next!',m:['Add green peppers.','Add the green peppers, please.','Let’s add some crunchy green peppers.']},
 {id:'noonion',k:['no','onion','onions'],s:'pop',i:'Do you want onions? You can say no!',m:['No onions, thank you.','No onions for me, thank you.','No onions for me today, thank you.']},
 {id:'bake',k:['bake','oven','hot','cook'],s:'oven',i:'Last, into the hot oven!',m:['Bake the pizza.','Put the pizza in the oven.','Last, let’s bake the pizza in the hot oven.']}
];
const PZBASE='<ellipse cx="200" cy="160" rx="150" ry="136" fill="#0002" filter="url(#g3soft)"/><circle cx="200" cy="152" r="128" fill="url(#cfWood)"/><circle cx="200" cy="152" r="128" fill="none" stroke="#a06a35" stroke-width="3"/><path d="M96 90q-8 10-10 22M300 230q10-8 14-20" stroke="#c99357" stroke-width="3" fill="none" stroke-linecap="round"/>';
const PZVB={base:'80 30 240 240',sauce:'100 50 200 200',cheese:'120 82 160 150',tomato:'130 112 140 102',olives:'115 90 170 150',peppers:'150 108 110 140',noonion:'305 18 90 90',bake:'80 0 240 270'};

/* ---- Burger ---- */
const BG2={
 bottom:'<g><path d="M106 232h188q8 0 6 9l-5 12q-4 8-14 8H119q-10 0-14-8l-5-12q-2-9 6-9z" fill="url(#cfBun)"/><path d="M110 236h180" stroke="#fff" stroke-width="3" opacity=".4" stroke-linecap="round"/></g>',
 tikki:'<g><rect x="102" y="208" width="196" height="26" rx="13" fill="url(#cfTikki)"/>'+[[130,218],[170,224],[214,216],[256,224],[150,214],[236,226]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="2.5" fill="#4a2a10"/>').join('')+'<path d="M116 214h160" stroke="#d9a465" stroke-width="3" opacity=".5" stroke-linecap="round"/></g>',
 cheese:'<path d="M100 200h200l-6 10-18 0-6 18-8-18H134l-8 14-6-14h-14z" fill="#ffc928"/><path d="M106 202h186" stroke="#fff1a0" stroke-width="3" stroke-linecap="round"/>',
 lettuce:'<path d="M94 196q10-10 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 18 2l-4 8H96z" fill="#6fcf4a" stroke="#3e9b2f" stroke-width="2.5"/>',
 tomato:'<g><ellipse cx="160" cy="186" rx="52" ry="9" fill="#d92b25"/><ellipse cx="160" cy="184" rx="44" ry="5" fill="#ff6b5e"/></g><g><ellipse cx="240" cy="186" rx="52" ry="9" fill="#d92b25"/><ellipse cx="240" cy="184" rx="44" ry="5" fill="#ff6b5e"/></g>',
 sauce:'<path d="M112 176q14 10 28 0t28 0 28 0 28 0 28 0 28 0 20 0" stroke="#e3262e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M128 172q14 8 28 0t28 0 28 0 28 0 28 0" stroke="#ffcf33" stroke-width="4" fill="none" stroke-linecap="round"/>',
 top:'<g><path d="M100 176q0-76 100-76t100 76z" fill="url(#cfBun)"/><path d="M128 130q30-26 74-24" stroke="#fff" stroke-width="7" opacity=".35" fill="none" stroke-linecap="round"/></g><g fill="#fff6dc">'+[[150,130],[178,118],[206,114],[234,122],[256,140],[164,152],[200,142],[236,152]].map(([x,y],i)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="5" ry="2.6" transform="rotate('+(i*37%60-30)+' '+x+' '+y+')"/>').join('')+'</g>'
};
const BGSTEPS=[
 {id:'bottom',k:['bottom','bun','first'],s:'chop',i:'Let’s build a burger! What goes first?',m:['First, the bottom bun.','First, put the bottom bun.','First, put the soft bottom bun on the plate.']},
 {id:'tikki',k:['patty','tikki','second','then'],s:'sizzle',i:'Then, the hot patty!',m:['Then, the patty.','Then, put the hot patty on.','Then, put the hot crispy patty on the bun.']},
 {id:'cheese',k:['cheese','next'],s:'pop',i:'Next comes the cheese!',m:['Next, the cheese.','Next, add a cheese slice.','Next, add a yellow cheese slice on top.']},
 {id:'lettuce',k:['lettuce','green','leaf'],s:'chop',i:'Now, green lettuce!',m:['Then, the lettuce.','Then, add green lettuce.','After that, add some crunchy green lettuce.']},
 {id:'tomato',k:['tomato','tomatoes'],s:'chop',i:'Red tomato slices!',m:['Next, the tomato.','Next, add tomato slices.','Next, add two juicy red tomato slices.']},
 {id:'sauce',k:['sauce','ketchup','mayo'],s:'pop',i:'Squeeze the sauce!',m:['Now, the sauce.','Now, squeeze the sauce on.','Now, squeeze red and yellow sauce on top.']},
 {id:'top',k:['top','bun','last'],s:'ding',i:'Last, the top bun!',m:['Last, the top bun.','Last, put the top bun on.','Last, put the top bun with seeds on top.']}
];
const BGBASE='<ellipse cx="200" cy="266" rx="160" ry="24" fill="#0002" filter="url(#g3soft)"/><ellipse cx="200" cy="262" rx="150" ry="22" fill="#fff" stroke="#d6dde8" stroke-width="3"/><ellipse cx="200" cy="262" rx="112" ry="14" fill="#f1f4f9"/>';
const BGVB={bottom:'96 222 208 46',tikki:'96 200 208 40',cheese:'96 194 208 40',lettuce:'90 184 220 30',tomato:'104 172 192 28',sauce:'104 160 192 28',top:'96 96 208 84'};

/* ---- Smoothie ---- */
const SMW=(y)=>'M150 '+y+'q12-6 25 0t25 0 25 0 25 0V230H150z';
const SM={
 banana:[[180,210],[206,214],[230,208]].map(([x,y])=>BSLICE(x,y)).join(''),
 strawberry:[[176,190,1],[206,192,1.05],[232,186,.95]].map(([x,y,s])=>STB(x,y,s)).join(''),
 mango:[[178,168,12],[206,172,-18],[230,164,30]].map(([x,y,r])=>CUBE(x,y,'#ffb02c',r)).join(''),
 milk:'<g clip-path="url(#cfJarClip)"><path d="'+SMW(128)+'" fill="#fffdf4" opacity=".62"/></g><g><path d="M300 20h34l6 14v36h-46V34z" fill="#fff" stroke="#3a8fd6" stroke-width="3"/><rect x="294" y="44" width="46" height="14" fill="#3a8fd6"/><text x="317" y="55" font-size="11" font-weight="800" text-anchor="middle" fill="#fff" font-family="Nunito,sans-serif">MILK</text></g>',
 ice:[[180,124,15],[208,118,-12],[232,128,25]].map(([x,y,r])=>'<g transform="rotate('+r+' '+x+' '+y+')"><rect x="'+(x-11)+'" y="'+(y-11)+'" width="22" height="22" rx="5" fill="#d6f1ff" stroke="#9fd3f2" stroke-width="2.5" opacity=".95"/><path d="M'+(x-6)+' '+(y-6)+'h6" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>').join(''),
 blend:'<g clip-path="url(#cfJarClip)"><path d="'+SMW(98)+'" fill="url(#cfPink)"/></g><path d="M176 150q24-18 48 0t-24 34q-18-6-8-16" stroke="#ffd1e1" stroke-width="5" fill="none" stroke-linecap="round"/>',
 glass:'<g><path d="M296 150h64l-8 106q-1 8-9 8h-30q-8 0-9-8z" fill="url(#cfPink)"/><path d="M296 150h64l-8 106q-1 8-9 8h-30q-8 0-9-8z" fill="none" stroke="#b9d9f2" stroke-width="3"/><ellipse cx="328" cy="150" rx="32" ry="6" fill="#ffc6da"/><path d="M304 160l6 90" stroke="#fff" stroke-width="4" opacity=".5" stroke-linecap="round"/></g><g><path d="M338 156l20-62h12" stroke="#3ec1ff" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M338 156l20-62h12" stroke="#fff" stroke-width="8" fill="none" stroke-dasharray="6 6" stroke-linejoin="round"/></g>'+STB(304,146,.8)
};
const SMSTEPS=[
 {id:'banana',k:['banana','bananas'],s:'chop',i:'Let’s make a smoothie! First, banana.',m:['Add the banana.','First, add the banana slices.','First, let’s add the soft yellow banana slices.']},
 {id:'strawberry',k:['strawberry','strawberries','berry','berries'],s:'chop',i:'Next, red strawberries!',m:['Add strawberries.','Next, add red strawberries.','Next, let’s drop in the sweet red strawberries.']},
 {id:'mango',k:['mango','mangoes'],s:'chop',i:'Ooh, juicy mango!',m:['Add the mango.','Add the juicy mango, please.','Can I add some juicy orange mango, please?']},
 {id:'milk',k:['milk'],s:'pour',i:'Pour the cold milk!',m:['Pour the milk.','Pour in the cold milk.','Now pour in the cold white milk.']},
 {id:'ice',k:['ice','cube','cubes'],s:'clink',i:'Brr, ice cubes!',m:['Add the ice.','Add three ice cubes.','Let’s add three cold ice cubes.']},
 {id:'blend',k:['blend','mix','whizz','button'],s:'blend',i:'Press the button! Blend it!',m:['Blend it!','Press the button and blend it.','Press the button and blend it all up.']},
 {id:'glass',k:['glass','pour','straw','drink'],s:'pour',i:'Last, pour it in a glass!',m:['Pour it in a glass.','Pour it in a glass with a straw.','Last, pour it in a glass and add a straw.']}
];
const SMBASE='<ellipse cx="200" cy="284" rx="110" ry="12" fill="#0002" filter="url(#g3soft)"/><path d="M153 64h94l-8 162h-78z" fill="#e8f6ff" opacity=".55"/>';
const SMOVER='<path d="M153 64h94l-8 162h-78z" fill="none" stroke="#9fc9ee" stroke-width="4" stroke-linejoin="round"/><path d="M164 76l6 140" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/><path d="M247 96h14q8 0 8 8v60q0 8-8 8h-18" stroke="#9fc9ee" stroke-width="7" fill="none"/><rect x="146" y="50" width="108" height="16" rx="6" fill="#4a5378"/><rect x="186" y="40" width="28" height="12" rx="4" fill="#4a5378"/><path d="M144 226h112l10 50H134z" fill="#6c4ad6"/><path d="M144 226h112l3 12H141z" fill="#8f73ef"/><circle cx="200" cy="256" r="11" fill="#ffd23f" stroke="#c99a1e" stroke-width="3"/><circle cx="170" cy="258" r="4" fill="#fff" opacity=".7"/><circle cx="230" cy="258" r="4" fill="#fff" opacity=".7"/>';
const SMVB={banana:'160 190 88 40',strawberry:'156 170 96 42',mango:'160 150 90 40',milk:'288 14 58 62',ice:'160 100 96 46',blend:'150 90 100 140',glass:'280 80 100 190'};

/* ---- Cake ---- */
const DRIPS=()=>[[118,12],[136,20],[156,10],[176,24],[200,14],[222,22],[244,12],[264,18],[282,10]].map(([x,l])=>{const ey=151+21*Math.sqrt(Math.max(0,1-((x-200)/91)**2));return '<path d="M'+(x-6)+' '+(ey-4).toFixed(1)+'v'+l+'a6 6 0 0 0 12 0v-'+l+'z" fill="#ff8fbf"/>'}).join('');
const CK={
 cake:'<g><path d="M112 204v48a88 18 0 0 0 176 0v-48z" fill="url(#cfSponge)"/><path d="M112 204a88 18 0 0 0 176 0" stroke="#fff4dc" stroke-width="7" fill="none"/></g><g><path d="M112 152v52a88 18 0 0 0 176 0v-52z" fill="url(#cfSponge)"/><ellipse cx="200" cy="152" rx="88" ry="19" fill="#f6d9a6"/></g>',
 icing:'<g><ellipse cx="200" cy="151" rx="91" ry="21" fill="#ff8fbf"/>'+DRIPS()+'<ellipse cx="176" cy="144" rx="30" ry="6" fill="#ffc2dc"/></g>',
 sprinkles:SPRK([[150,148,20],[170,140,-30],[190,156,60],[214,142,10],[236,152,-50]])+SPRK([[160,158,80],[200,138,-10],[226,162,40],[250,144,70],[182,146,-60]])+SPRK([[142,156,-20],[208,152,30],[262,150,-30],[224,140,90],[196,162,0]]),
 cherries:[[140,150],[170,158],[200,161],[230,158],[260,150]].map(([x,y])=>CHERRY(x,y)).join(''),
 candles:[[166,136],[200,128],[234,136]].map(([x,y])=>'<g><rect x="'+(x-5)+'" y="'+(y-34)+'" width="10" height="36" rx="3" fill="#7cc8ff"/><path d="M'+(x-5)+' '+(y-26)+'l10-6M'+(x-5)+' '+(y-14)+'l10-6M'+(x-5)+' '+(y-2)+'l10-6" stroke="#fff" stroke-width="3"/><path d="M'+x+' '+(y-34)+'v-6" stroke="#333" stroke-width="2"/></g>').join(''),
 light:[[166,96],[200,88],[234,96]].map(([x,y])=>'<g filter="url(#g3glow)"><path d="M'+x+' '+(y-20)+'q10 12 6 18t-6 4-6-4 6-18z" fill="#ffb02c"/><path d="M'+x+' '+(y-12)+'q5 7 3 10t-3 2-3-2 3-10z" fill="#fff3a0"/></g>').join(''),
 banner:'<g><path d="M60 18h280l-14 18 14 18H60l14-18z" fill="#6c4ad6"/><text x="200" y="44" font-size="22" font-weight="800" text-anchor="middle" fill="#fff" font-family="Baloo 2,sans-serif">Happy Birthday!</text></g>'
};
const CKSTEPS=[
 {id:'cake',k:['cake','sponge'],s:'oven',i:'Let’s decorate a cake! First, the cake.',m:['Here is the cake.','First, put the cake on the plate.','First, put the soft round cake on the plate.']},
 {id:'icing',k:['icing','pink','cream'],s:'pop',i:'Now, pink icing!',m:['Add pink icing.','Spread the pink icing on top.','Let’s spread the sweet pink icing on top.']},
 {id:'sprinkles',k:['sprinkle','sprinkles'],s:'chop',i:'Shake the sprinkles!',m:['Add sprinkles.','Shake the colourful sprinkles.','Let’s shake lots of colourful sprinkles on it.']},
 {id:'cherries',k:['cherry','cherries'],s:'pop',i:'Red cherries next!',m:['Add the cherries.','Put red cherries on the cake.','Put five little red cherries around the top.']},
 {id:'candles',k:['candle','candles'],s:'chop',i:'Now the candles!',m:['Add the candles.','Put three candles on the cake.','Let’s put three blue candles on the cake.']},
 {id:'light',k:['light','fire','flame'],s:'pop',i:'Light the candles! Careful, they’re hot.',m:['Light the candles.','Light the candles, please.','Can you light the candles, please?']},
 {id:'banner',k:['happy','birthday'],s:'ding',i:'Last, let’s sing!',m:['Happy birthday!','Happy birthday to you!','Happy birthday to you, my friend!']}
];
const CKBASE='<ellipse cx="200" cy="268" rx="150" ry="20" fill="#0002" filter="url(#g3soft)"/><path d="M180 264h40l10 24h-60z" fill="#c9d4e2"/><ellipse cx="200" cy="262" rx="140" ry="20" fill="#fff" stroke="#d6dde8" stroke-width="3"/>';
const CKVB={cake:'104 128 192 150',icing:'104 126 192 66',sprinkles:'130 128 140 42',cherries:'124 124 152 44',candles:'150 84 100 56',light:'150 62 100 40',banner:'56 12 288 46'};

/* ---- Thali ---- */
const TH={
 rice:'<g><path d="M156 198q-10-24 14-30q4-20 30-16q24-6 30 14q24 4 16 30q-4 10-44 12t-46-10z" fill="#fdfcf4" stroke="#e5e0c8" stroke-width="2"/>'+[[172,184],[188,174],[206,170],[222,180],[196,192],[214,196],[180,198],[232,194]].map(([x,y],i)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="4" ry="1.8" fill="#ece6cc" transform="rotate('+(i*47%90-45)+' '+x+' '+y+')"/>').join('')+'</g>',
 dal:KAT(115,96,'#f2b632','<g fill="#9b5a1a"><circle cx="106" cy="95" r="2"/><circle cx="120" cy="99" r="2"/><circle cx="126" cy="93" r="2"/></g><path d="M108 92q3-3 6 0" stroke="#3e9b2f" stroke-width="2" fill="none"/>'),
 roti:'<g><circle cx="312" cy="196" r="40" fill="#e3b46a"/>'+[[300,186],[324,204],[312,176],[296,208]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#b37a32" opacity=".8"/>').join('')+'</g><g><circle cx="298" cy="182" r="40" fill="#ecc27b"/>'+[[286,172],[310,190],[300,162],[284,194],[312,172]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#b37a32" opacity=".8"/>').join('')+SHINE(284,166,10,4)+'</g>',
 sabzi:KAT(200,72,'#86b83c','<g>'+[[188,71,'#f2a03a'],[204,75,'#f2a03a'],[214,68,'#f6e3b4'],[196,66,'#f6e3b4']].map(([x,y,c],i)=>'<rect x="'+(x-4)+'" y="'+(y-3)+'" width="8" height="6" rx="2" fill="'+c+'" transform="rotate('+(i*30)+' '+x+' '+y+')"/>').join('')+'</g>'),
 raita:KAT(285,96,'#fbfaf0','<g fill="#3e9b2f"><circle cx="276" cy="95" r="1.8"/><circle cx="290" cy="99" r="1.8"/><circle cx="296" cy="93" r="1.8"/><circle cx="282" cy="101" r="1.8"/></g>'),
 papad:'<g><circle cx="94" cy="190" r="40" fill="#f3dfa5" stroke="#e0c27a" stroke-width="2"/>'+[...Array(14)].map((_,i)=>{const a=i*2.4,r=8+(i*5)%28;return '<circle cx="'+(94+r*Math.cos(a)).toFixed(1)+'" cy="'+(190+r*Math.sin(a)).toFixed(1)+'" r="1.8" fill="#6b4a2a"/>'}).join('')+'</g>',
 sweet:KAT(200,244,'#d9a441','<circle cx="190" cy="242" r="9" fill="#6b2f12"/><circle cx="210" cy="244" r="9" fill="#7a3816"/><circle cx="187" cy="239" r="2.5" fill="#fff" opacity=".6"/><circle cx="207" cy="241" r="2.5" fill="#fff" opacity=".6"/>')
};
const THSTEPS=[
 {id:'rice',k:['rice'],s:'pop',i:'Lunch time! Let’s fill the lunch plate. Rice first!',m:['I want rice.','Can I have some rice, please?','Can I have some hot white rice, please?']},
 {id:'dal',k:['soup','dal','daal','dhal'],s:'pour',i:'Yellow soup next!',m:['I want soup.','Can I have some soup, please?','Can I have a bowl of yellow soup, please?']},
 {id:'roti',k:['bread','roti','chapati','chapathi'],s:'sizzle',i:'Hot bread!',m:['Hot bread, please.','I want some hot bread, please.','Can I have some soft hot bread, please?']},
 {id:'sabzi',k:['vegetable','vegetables','sabzi','sabji'],s:'sizzle',i:'Now the vegetables!',m:['I want vegetables.','Can I have some vegetables, please?','Can I have some hot cooked vegetables, please?']},
 {id:'raita',k:['yogurt','yoghurt','curd','raita'],s:'pour',i:'Cool yogurt!',m:['I want yogurt.','Can I have cool yogurt, please?','Can I have some cool white yogurt, please?']},
 {id:'papad',k:['cracker','crackers','papad','papadum','poppadom'],s:'chop',i:'A crunchy cracker!',m:['One cracker, please.','I want one crunchy cracker.','Can I have one big crunchy cracker, please?']},
 {id:'sweet',k:['sweet','gulab','jamun','dessert'],s:'ding',i:'Last, something sweet!',m:['I want a sweet.','Can I have a sweet, please?','Last, can I have two round sweets, please?']}
];
const THBASE='<ellipse cx="200" cy="168" rx="192" ry="130" fill="#0002" filter="url(#g3soft)"/><ellipse cx="200" cy="160" rx="188" ry="128" fill="url(#cfSteel)" stroke="#9aa6b5" stroke-width="2"/><ellipse cx="200" cy="162" rx="168" ry="112" fill="#eef2f6" stroke="#c3ccd8" stroke-width="2"/><path d="M70 90q40-50 120-56" stroke="#fff" stroke-width="6" opacity=".7" fill="none" stroke-linecap="round"/>';
const THVB={rice:'150 150 104 64',dal:'76 76 78 46',roti:'250 134 106 106',sabzi:'161 52 78 46',raita:'246 76 78 46',papad:'50 146 88 88',sweet:'161 224 78 46'};

/* ---- Ice cream ---- */
const SCOOP=(x,y,r,g)=>{let p='M'+(x-r)+' '+y+'a'+r+' '+r+' 0 0 1 '+(2*r)+' 0';const n=6,w=2*r/n;for(let i=0;i<n;i++){const x0=x+r-i*w;p+='Q'+(x0-w/2).toFixed(1)+' '+(y+(i%2?9:14))+' '+(x0-w).toFixed(1)+' '+y}
 return '<path d="'+p+'z" fill="url(#'+g+')"/><ellipse cx="'+(x-r*.35)+'" cy="'+(y-r*.45)+'" rx="'+(r*.28)+'" ry="'+(r*.16)+'" fill="#fff" opacity=".6" transform="rotate(-30 '+(x-r*.35)+' '+(y-r*.45)+')"/>'};
const IC={
 cone:'<g><path d="M162 182h76l-38 106z" fill="url(#cfCone)"/><g stroke="#a86b26" stroke-width="2.5" opacity=".7"><path d="M172 182l44 62M192 182l32 42M212 182l18 24M182 210l-4 10M228 182l-42 60M208 182l-30 42M188 182l-16 22"/></g><rect x="158" y="176" width="84" height="12" rx="6" fill="#e3a85a"/></g>',
 vanilla:SCOOP(200,172,44,'cfVan'),
 chocolate:SCOOP(200,118,40,'cfChoc'),
 strawberry:SCOOP(200,68,36,'cfStr')+'<g fill="#e0577e"><circle cx="184" cy="56" r="2"/><circle cx="214" cy="50" r="2"/><circle cx="202" cy="64" r="2"/></g>',
 sauce:'<path d="M166 50q34-24 68 0l-2 20q-4 4-6-2l-2 14q-4 4-6-2l-2-8q-10 6-20 0l-2 16q-4 4-6-2l-2-12q-10 0-16-6z" fill="#5a2d12"/><path d="M178 44q12-8 26-6" stroke="#a0603a" stroke-width="3" fill="none" stroke-linecap="round"/>',
 sprinkles:SPRK([[176,104,20],[214,98,-40],[196,128,70],[228,122,10]])+SPRK([[172,160,-20],[200,150,40],[230,166,-60],[186,180,10]])+SPRK([[188,40,30],[212,36,-20]]),
 cherry:CHERRY(200,22,11)
};
const ICSTEPS=[
 {id:'cone',k:['cone'],s:'chop',i:'Welcome to the ice cream shop! Cone or cup?',m:['A cone, please.','I want a cone, please.','Can I have a crunchy cone, please?']},
 {id:'vanilla',k:['vanilla','white'],s:'pop',i:'First scoop: vanilla!',m:['Vanilla, please.','One vanilla scoop, please.','Can I have one vanilla scoop, please?']},
 {id:'chocolate',k:['chocolate','choco','brown'],s:'pop',i:'Next scoop: chocolate!',m:['Chocolate, please.','One chocolate scoop, please.','Can I have a chocolate scoop, please?']},
 {id:'strawberry',k:['strawberry','pink'],s:'pop',i:'One more: strawberry!',m:['Strawberry, please.','One more pink scoop, please.','Can I have one more strawberry scoop, please?']},
 {id:'sauce',k:['sauce','chocolate','syrup'],s:'pour',i:'Chocolate sauce on top!',m:['Add the sauce.','Pour the chocolate sauce.','Pour the warm chocolate sauce on top.']},
 {id:'sprinkles',k:['sprinkle','sprinkles'],s:'chop',i:'Rainbow sprinkles!',m:['Add sprinkles.','Add rainbow sprinkles, please.','Can I have rainbow sprinkles on top, please?']},
 {id:'cherry',k:['cherry'],s:'ding',i:'Last, a cherry on top!',m:['A cherry on top!','Put a cherry on top.','Last, put a red cherry right on top.']}
];
const ICBASE='<ellipse cx="200" cy="292" rx="60" ry="7" fill="#0002" filter="url(#g3soft)"/>';
const ICVB={cone:'150 170 100 124',vanilla:'150 124 100 70',chocolate:'154 74 92 66',strawberry:'158 28 84 62',sauce:'160 30 80 56',sprinkles:'160 30 80 156',cherry:'180 -2 40 38'};

/* generic chef build scene: base, steps, then anything drawn over */
const chefSVG=(steps,art,base,over)=>(n,ghost)=>'<svg class="xtree xmap" viewBox="0 0 400 300" aria-hidden="true">'+base+steps.map((d,i)=>'<g class="dg'+(i<n?' on':'')+'" data-d="'+d.id+'">'+art[d.id]+'</g>').join('')+(over||'')+'</svg>';
const chefIcon=(art,vb)=>id=>'<svg viewBox="'+vb[id]+'">'+art[id]+'</svg>';
/* chef pictures (200x200), most reuse the build scenes */
const FIT=(x,s,dy)=>'<g transform="translate(100 '+(100+(dy||0))+') scale('+s+') translate(-200 -150)">'+x+'</g>';
Object.assign(D,{
pizza:S+FIT(PZ.base+PZ.sauce+PZ.cheese+PZ.tomato+PZ.olives+PZ.peppers,.72),
burger:S+FIT(BG2.bottom+BG2.tikki+BG2.cheese+BG2.lettuce+BG2.tomato+BG2.sauce+BG2.top,.82,-6),
smoothie:S+FIT(SM.glass,1.25,-30).replace('translate(-200 -150)','translate(-328 -170)'),
cake:S+FIT(CK.cake+CK.icing+CK.sprinkles+CK.cherries+CK.candles+CK.light,.82,-10),
icecream:S+FIT(IC.cone+IC.vanilla+IC.chocolate+IC.strawberry+IC.sprinkles+IC.cherry,.62),
thali:FIT(THBASE+TH.rice+TH.dal+TH.roti+TH.sabzi+TH.raita+TH.papad+TH.sweet,.5),
dosa:S+'<ellipse cx="100" cy="150" rx="92" ry="26" fill="#fff" stroke="#d6dde8" stroke-width="3"/><path d="M18 140q4-30 70-46l96 18q8 6 0 14l-96 30q-60-2-70-16z" fill="#e9a94c"/><path d="M30 136q30-26 58-34l90 16" stroke="#c27a26" stroke-width="4" fill="none"/><path d="M40 130q40-14 120-8" stroke="#ffd98a" stroke-width="5" opacity=".7" fill="none" stroke-linecap="round"/><ellipse cx="54" cy="168" rx="20" ry="7" fill="#f3f5ea"/><ellipse cx="150" cy="168" rx="20" ry="7" fill="#e86a2e"/>',
samosa:S+'<path d="M100 30L170 166H30z" fill="#e3a44a"/><path d="M100 30l70 136H100z" fill="#c9852e"/><path d="M34 160q66-8 132 0" stroke="#f6cf82" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M100 30q-6 60-50 120" stroke="#f6cf82" stroke-width="4" opacity=".6" fill="none"/>'+[[78,110],[122,120],[100,80],[66,140],[136,146]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="#a8661e"/>').join(''),
panipuri:S+'<ellipse cx="100" cy="150" rx="88" ry="30" fill="#c9d4e2"/><ellipse cx="100" cy="144" rx="80" ry="24" fill="#eef2f6"/>'+[[60,120],[100,112],[140,120],[80,140],[122,140]].map(([x,y],i)=>'<g><circle cx="'+x+'" cy="'+y+'" r="22" fill="#e9b25e"/><circle cx="'+(x-7)+'" cy="'+(y-8)+'" r="6" fill="#ffe2a8"/>'+(i===1?'<ellipse cx="'+x+'" cy="'+(y-10)+'" rx="10" ry="5" fill="#5a3a20"/><circle cx="'+(x-3)+'" cy="'+(y-12)+'" r="2.5" fill="#f2b632"/><circle cx="'+(x+4)+'" cy="'+(y-10)+'" r="2" fill="#3e9b2f"/>':'')+'</g>').join(''),
momos:S+'<ellipse cx="100" cy="158" rx="84" ry="22" fill="#c08a4a"/><ellipse cx="100" cy="150" rx="78" ry="18" fill="#e0b070"/>'+[[62,124],[138,124],[100,108]].map(([x,y])=>'<g><path d="M'+(x-30)+' '+(y+20)+'q0-40 30-42q30 2 30 42z" fill="#fbf6ea" stroke="#e5dcc4" stroke-width="2"/><path d="M'+(x-14)+' '+(y-12)+'q14 10 28 0M'+(x-10)+' '+(y-18)+'q10 14 20 0M'+x+' '+(y-22)+'v-6" stroke="#d6caa8" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>').join(''),
mango:S+'<path d="M50 120q-10-60 50-80q60-14 64 40q4 70-60 92q-46 10-54-52z" fill="#ffb02c"/><path d="M60 120q-6-50 44-66" stroke="#ffd36b" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/><path d="M130 50q8-14 4-24" stroke="#6b4a2a" stroke-width="5" stroke-linecap="round"/><path d="M134 34q30-20 50 4q-28 14-50-4z" fill="#4caf50"/><path d="M150 160q20-30 14-60" stroke="#e8902a" stroke-width="6" opacity=".5" fill="none" stroke-linecap="round"/>',
banana:S+'<path d="M30 70q10 90 120 96q22-2 26-12q-90 2-112-90q-8-14-20-6z" fill="#ffd23f"/><path d="M40 72q14 70 104 84" stroke="#e6b400" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30 70l-6-16 12 2z" fill="#6b4a2a"/><path d="M174 156l10 6-8 4z" fill="#6b4a2a"/>',
apple:S+'<path d="M100 60q-30-20-56 0q-26 26-10 72q16 50 46 50q10 0 20-6q10 6 20 6q30 0 46-50q16-46-10-72q-26-20-56 0z" fill="#e8384f"/><path d="M50 90q-4 30 10 56" stroke="#ff8a98" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/><path d="M100 60q-2-26 8-40" stroke="#6b4a2a" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M106 40q26-22 46-6q-24 20-46 6z" fill="#4caf50"/>',
tomato:S+'<circle cx="100" cy="112" r="68" fill="#e8382f"/><circle cx="76" cy="88" r="16" fill="#ff8a7a" opacity=".7"/><path d="M100 50l10-14 4 18 18-8-10 16 20 4-20 6 4 14-16-10-10 14-4-16-18 8 10-14-18-6 20-4-8-16 16 8z" fill="#3e9b2f"/>',
potato:S+'<path d="M30 110q-4-50 60-60q80-8 84 50q2 54-70 64q-70 6-74-54z" fill="#c9965a"/><path d="M50 96q20-30 60-30" stroke="#e3b47c" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>'+[[70,120],[120,100],[140,140],[96,150],[60,90]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="4" ry="3" fill="#8a5a2b"/>').join(''),
onion:S+ONI(100,112,2.3),
chefhat:S+'<rect x="56" y="120" width="88" height="56" rx="8" fill="#fff" stroke="#d6dde8" stroke-width="3"/><path d="M60 140h80" stroke="#e3e8ef" stroke-width="3"/><path d="M58 124q-40-10-30-50q12-32 46-20q10-30 40-28q30 2 36 30q34-10 44 20q8 40-36 48z" fill="#fff" stroke="#d6dde8" stroke-width="3"/><path d="M80 60q10-16 30-14" stroke="#eef2f6" stroke-width="8" fill="none" stroke-linecap="round"/>',
yes:S+'<circle cx="100" cy="100" r="76" fill="#3fbf6f"/><path d="M62 102l26 26 50-56" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
no:S+'<circle cx="100" cy="100" r="76" fill="#ef4b5a"/><path d="M68 68l64 64M132 68l-64 64" stroke="#fff" stroke-width="16" stroke-linecap="round"/>',
maybe:S+'<circle cx="100" cy="100" r="76" fill="#ffb02c"/><path d="M56 104q11-16 22 0t22 0 22 0 22 0" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/>'
});
/* food words: n name, a with article, k heard words, w describing words, m model, t3 taste line, wi "with" extra */
Object.assign(IT,{
pizza:{tw:'cheesy',n:'pizza',a:'a pizza',k:['pizza'],w:['cheesy','round','hot','yummy','crunchy crust'],ch:'Is it round or square?',m:'The pizza is round and cheesy. It has red tomatoes on top.',t3:'It tastes hot and yummy.',wi:'extra cheese',fd:1},
burger:{tw:'crunchy',n:'burger',a:'a burger',k:['burger'],w:['soft bun','crispy patty','big','juicy','yummy'],ch:'Is it a burger or a cake?',m:'The burger has a soft bun. It has a crispy patty inside.',t3:'It tastes crunchy and yummy.',wi:'extra sauce',fd:1},
smoothie:{tw:'sweet',n:'smoothie',a:'a smoothie',k:['smoothie','shake','milkshake'],w:['cold','pink','sweet','thick','fruity'],ch:'Is it hot or cold?',m:'The smoothie is pink and cold. It has a stripy straw.',t3:'It tastes sweet and fruity.',wi:'a straw',fd:1},
cake:{tw:'sweet',n:'cake',a:'a cake',k:['cake'],w:['sweet','pink icing','soft','candles','cherries'],ch:'Is it sweet or spicy?',m:'The cake has pink icing. It has three candles on top.',t3:'It tastes sweet and soft.',wi:'cherries on top',fd:1},
icecream:{tw:'cold',n:'ice cream',a:'an ice cream',k:['ice cream','icecream','ice-cream','cone'],w:['cold','sweet','three scoops','melty','crunchy cone'],ch:'Is it hot or cold?',m:'The ice cream has three scoops. It is in a crunchy cone.',t3:'It tastes cold and sweet.',wi:'sprinkles',fd:1},
thali:{tw:'yummy',n:'lunch',a:'lunch',k:['lunch','plate','thali'],w:['rice','soup','bread','lots of bowls','big plate'],ch:'Is it on a plate or in a cup?',m:'The lunch is on a big round plate. It has rice, soup and bread.',t3:'It tastes just like home.',wi:'extra bread',fd:1},
dosa:{tw:'crispy',n:'dosa',a:'a dosa',k:['dosa','dosai'],w:['crispy','golden','long','thin','chutney'],ch:'Is it crispy or soft?',m:'The dosa is long and crispy. It comes with chutney.',t3:'It tastes crispy and yummy.',wi:'coconut chutney',fd:1},
samosa:{tw:'spicy',n:'samosa',a:'a samosa',k:['samosa'],w:['crunchy','triangle','spicy','potato inside','golden'],ch:'Is it a triangle or a circle?',m:'The samosa is a crunchy triangle. It has potato inside.',t3:'It tastes spicy and crunchy.',wi:'green chutney',fd:1},
panipuri:{tw:'tangy',n:'pani puri',a:'pani puri',k:['pani puri','panipuri','puri','golgappa','gol gappa','puchka'],w:['round','crunchy','tangy water','spicy','small'],ch:'Is it round or long?',m:'Pani puri is small and round. You fill it with tangy water.',t3:'It tastes tangy and spicy.',wi:'sweet chutney',fd:1},
momos:{tw:'soft',n:'dumplings',a:'dumplings',k:['dumpling','dumplings','momo','momos'],w:['soft','steamy','white','hot','small'],ch:'Are they soft or crunchy?',m:'Dumplings are soft and white. They are hot and steamy.',t3:'They taste soft and yummy.',wi:'red chutney',fd:1},
mango:{tw:'juicy',n:'mango',a:'a mango',k:['mango','aam'],w:['orange','juicy','sweet','smooth','a green leaf'],ch:'Is it a mango or a potato?',m:'The mango is orange and juicy. It has a little green leaf.',t3:'It tastes very sweet.',wi:'cream',fd:1},
banana:{tw:'sweet',n:'banana',a:'a banana',k:['banana','kela'],w:['yellow','long','soft','curvy','you peel it'],ch:'Is it long or round?',m:'The banana is yellow and long. You peel it.',t3:'It tastes soft and sweet.',wi:'honey',fd:1},
apple:{tw:'crunchy',n:'apple',a:'an apple',k:['apple'],w:['red','round','crunchy','a green leaf','shiny'],ch:'Is it red or blue?',m:'The apple is red and round. It is crunchy.',t3:'It tastes crunchy and sweet.',wi:'peanut butter',fd:1},
tomato:{tw:'juicy',n:'tomato',a:'a tomato',k:['tomato','tamatar'],w:['red','round','juicy','green top','soft'],ch:'Is it red or purple?',m:'The tomato is red and round. It has a green top.',t3:'It tastes juicy and a bit sour.',wi:'salt',fd:1},
potato:{n:'potato',a:'a potato',k:['potato','aloo','alu'],w:['brown','bumpy','hard','round','little spots'],ch:'Is it brown or pink?',m:'The potato is brown and bumpy. It has little spots.',t3:'It tastes soft when it is cooked.',wi:'butter',fd:1},
onion:{n:'onion',a:'an onion',k:['onion','pyaaz','pyaz'],w:['purple','round','strong smell','layers','makes you cry'],ch:'Is it purple or green?',m:'The onion is purple and round. It has lots of layers.',t3:'It tastes strong and sharp.',wi:'lemon',fd:1},
chefhat:{n:'chef hat',a:'a chef hat',k:['hat','chef'],w:['white','tall','puffy','soft','for cooking'],ch:'Is it a hat or a shoe?',m:'The chef hat is white and tall. It is puffy on top.',t3:'You can’t eat it, it is for the chef!',wi:'an apron',fd:1},
yes:{n:'yes',a:'yes',k:['yes','yeah','like'],w:['green','tick'],ch:'Yes or no?',m:'Yes, I like it.',fd:1,nf:1},
no:{n:'no',a:'no',k:['no','don’t'],w:['red','cross'],ch:'Yes or no?',m:'No, I don’t like it.',fd:1,nf:1},
maybe:{n:'maybe',a:'maybe',k:['maybe','sometimes'],w:['orange','wavy'],ch:'Yes, no or maybe?',m:'Maybe, sometimes.',fd:1,nf:1}
});
const FOODS=['pizza','burger','smoothie','cake','icecream','thali','dosa','samosa','panipuri','momos','mango','banana','apple','tomato','potato','onion'];
/* need-based sentence frames for food: tier 1 short, tier 2 medium, tier 3 long */
const FFRAMES=[
 [{f:'I want ___.',m:k=>'I want '+IT[k].a+'.'},{f:'More ___, please.',m:k=>'More '+IT[k].n+', please.'},{f:'I like ___.',m:k=>'I like '+IT[k].n+'.'}],
 [{f:'Can I have ___, please?',m:k=>'Can I have '+IT[k].a+', please?'},{f:'I want more ___, please.',m:k=>'I want more '+IT[k].n+', please.'},{f:'I like ___ because it is ___.',m:k=>'I like '+IT[k].n+' because it is '+IT[k].w[0]+'.'}],
 [{f:'Can I have ___ with ___, please?',m:k=>'Can I have '+IT[k].a+' with '+IT[k].wi+', please?'},{f:'I am hungry, so I want ___.',m:k=>'I am hungry, so I want '+IT[k].a+'.'},{f:'My favourite food is ___ because it is ___.',m:k=>'My favourite food is '+IT[k].n+' because it is '+IT[k].w[0]+'.'}]
];

/* Food Stories: silly stories, then guess what happens */
const FDSTORIES=[
 {s:[[['pizza'],'arrow'],[['pizza'],'bang'],[['pizza','chefhat'],'heart']],l:['First, the pizza jumped out of the oven.','Then, it rolled down the street.','Last, the chef caught it and we ate it.']},
 {s:[[['mango'],'q'],[['mango'],'arrow'],[['mango'],'heart']],l:['First, the mango wanted to fly.','Then, it jumped off the tree.','Last, it landed in my lunchbox.']},
 {s:[[['icecream'],'arrow'],[['icecream'],'zz'],[['icecream','smoothie'],'heart']],l:['First, the ice cream went to the beach.','Then, it got too hot and melted.','Last, it turned into a smoothie.']},
 {s:[[['banana'],'arrow'],[['banana','apple'],'bang'],[['banana','apple'],'heart']],l:['First, the banana went for a run.','Then, it slipped on its own peel.','Last, the apple helped it get up.']},
 {s:[[['samosa'],'q'],[['samosa','dosa'],'arrow'],[['samosa','dosa'],'heart']],l:['First, the samosa was lonely.','Then, it met a long crispy dosa.','Last, they became best friends.']},
 {s:[[['cake'],'q'],[['cake','chefhat'],'bang'],[['cake'],'heart']],l:['First, the cake had no candles.','Then, the chef dropped in three candles.','Last, everybody sang happy birthday.']}
];
const FDPREDICT=[
 {p:['pizza','dosa'],q:'The pizza and the dosa have a race. Who will win?',ch:'The pizza or the dosa?',m:'I think the pizza will win because it can roll.'},
 {p:['icecream','smoothie'],q:'The ice cream sits in the hot sun. What will happen?',ch:'Will it melt or grow?',m:'I think the ice cream will melt.'},
 {p:['momos','chefhat'],q:'The chef opens the steamer. What will come out?',ch:'Dumplings or apples?',m:'I think hot dumplings will come out.'},
 {p:['onion','tomato'],q:'The chef cuts the onion. What will happen?',ch:'Will he cry or laugh?',m:'I think the chef will cry because of the onion.'},
 {p:['cake','mango'],q:'The mango wants to be on the cake. What will we make?',ch:'A mango cake or a pizza?',m:'I think we will make a mango cake.'}
];
/* Chef Show: he is the TV chef and says each step */
const CHEFSHOW=[
 {s:[[['chefhat'],'arrow'],[['tomato','onion'],'arrow'],[['pizza'],'heart']],l:['First, I put on my chef hat.','Then, I chop the tomato and the onion.','Last, I put them on my pizza.']},
 {s:[[['banana','mango'],'arrow'],[['smoothie'],'bang'],[['smoothie'],'heart']],l:['First, I cut the banana and the mango.','Then, I blend them with cold milk.','Last, I pour my smoothie in a glass.']},
 {s:[[['potato'],'arrow'],[['samosa'],'arrow'],[['samosa'],'heart']],l:['First, I boil the potatoes.','Then, I fill the samosa with potato.','Last, I fry it until it is golden.']},
 {s:[[['cake'],'arrow'],[['cake'],'bang'],[['cake'],'heart']],l:['First, I bake a soft cake.','Then, I spread the pink icing.','Last, I add sprinkles and candles.']},
 {s:[[['dosa'],'arrow'],[['dosa'],'arrow'],[['dosa'],'heart']],l:['First, I pour the batter on the hot pan.','Then, I spread it round and thin.','Last, I fold my crispy dosa.']}
];
const CHEFNEXT=[
 {p:['chefhat','pizza'],q:'Welcome back to the Chef Show! What will you cook next?',ch:'Pizza or dosa?',m:'Next, I will cook a cheesy pizza.'},
 {p:['chefhat','cake'],q:'Our guest is having a birthday. What will you cook?',ch:'A cake or a samosa?',m:'I will bake a big birthday cake.'},
 {p:['chefhat','smoothie'],q:'It is a very hot day on the show. What will you make?',ch:'A smoothie or soup?',m:'I will make a cold mango smoothie.'}
];

/* chats: Food Chat, Food Feelings and the role-play worlds */
const FDCHATS=[
 {t:'Food today',i:'thali',turns:[
  {q:'What did you eat today?',st:'I ate ___.',ch:'Rice or bread?',cp:['thali','dosa'],m:'I ate rice and soup today.',r:a=>'Yum, sounds good!'},
  {q:'Was it hot or cold?',st:'It was ___.',ch:'Hot or cold?',m:'It was hot.',r:a=>'Nice and warm.'},
  {ask:'Your turn! Ask me: What did you eat?',st:'What did you eat?',reply:'I ate a crispy dosa with coconut chutney!'},
  {q:'What do you want to eat tomorrow?',st:'Tomorrow I want ___.',ch:'Pizza or pani puri?',cp:['pizza','panipuri'],m:'Tomorrow I want pizza.',r:a=>'Great plan!'}]},
 {t:'Snacks',i:'samosa',turns:[
  {q:'What is your favourite snack?',st:'My favourite snack is ___.',ch:'Samosa or chips?',cp:['samosa','momos'],m:'My favourite snack is a samosa.',r:a=>'Crunchy!'},
  {q:'When do you eat it?',st:'I eat it ___.',ch:'After school or at night?',m:'I eat it after school.',r:a=>'Good snack time.'},
  {ask:'Ask me about my snack! Try: What snack do you like?',st:'What snack do you like?',reply:'I like dumplings, with spicy red chutney!'},
  {q:'Do you like sweet snacks or salty snacks?',st:'I like ___ snacks.',ch:'Sweet or salty?',m:'I like salty snacks.',r:a=>'Me too!'}]},
 {t:'Lunchbox',i:'apple',turns:[
  {q:'What is in your lunchbox?',st:'In my lunchbox there is ___.',ch:'A sandwich or bread?',cp:['apple','banana'],m:'In my lunchbox there is bread and an apple.',r:a=>'Healthy lunch!'},
  {q:'What do you eat first?',st:'First I eat ___.',ch:'The fruit or the bread?',m:'First I eat the bread.',r:a=>'Okay!'},
  {ask:'Your turn! Ask me: What is in your lunchbox?',st:'What is in your lunchbox?',reply:'I have rice cakes and a banana in my lunchbox!'},
  {q:'If you could put any food in your lunchbox, what would it be?',st:'I would put ___.',ch:'Pizza or cake?',cp:['pizza','cake'],m:'I would put a big slice of pizza.',r:a=>'That would be the best lunch!'}]},
 {t:'Hot or cold',i:'icecream',turns:[
  {q:'Do you like hot food or cold food?',st:'I like ___ food.',ch:'Hot or cold?',cp:['momos','icecream'],m:'I like cold food.',r:a=>'Cool!'},
  {q:'What cold food do you like?',st:'I like ___.',ch:'Ice cream or a smoothie?',cp:['icecream','smoothie'],m:'I like ice cream.',r:a=>'Brr, yummy!'},
  {ask:'Ask me! Try: Do you like ice cream?',st:'Do you like ice cream?',reply:'Yes! I like chocolate ice cream the best.'},
  {q:'What do you drink when you are thirsty?',st:'I drink ___.',ch:'Water or juice?',cp:['water','smoothie'],m:'I drink cold water.',r:a=>'Good choice!'}]}
];
const FEELCHATS=[
 {t:'How food feels',i:'yes',turns:[
  {q:'Some food is crunchy, like crackers. Do you like crunchy food?',st:'Yes, I like crunchy food.',ch:'Yes, no or maybe?',cp:['yes','no','maybe'],m:'Yes, I like crunchy food.',r:a=>'Thanks for telling me.'},
  {q:'Some food is mushy, like banana. Do you like mushy food?',st:'I don’t like mushy food.',ch:'Yes, no or maybe?',cp:['yes','no','maybe'],m:'No, I don’t like mushy food.',r:a=>'That’s okay. You can always say so.'},
  {ask:'Your turn! Ask me: Do you like mushy food?',st:'Do you like mushy food?',reply:'Hmm, maybe. I like mushy mango, but not mushy peas!'},
  {q:'If food feels yucky, what can you say?',st:'I don’t like it, please.',ch:'Say it or push it away?',m:'I don’t like how it feels, please.',r:a=>'Great. Using words helps grown-ups help you.'}]},
 {t:'Smells and sounds',i:'onion',turns:[
  {q:'Onions have a strong smell. Do you like strong smells?',st:'I like it. / I don’t like it.',ch:'Yes, no or maybe?',cp:['yes','no','maybe'],m:'No, I don’t like strong smells.',r:a=>'Good to know!'},
  {q:'Which smell do you like?',st:'I like the smell of ___.',ch:'Cake or mango?',cp:['cake','mango'],m:'I like the smell of cake.',r:a=>'Mmm, sweet!'},
  {ask:'Ask me! Try: What smell do you like?',st:'What smell do you like?',reply:'I like the smell of hot bread!'},
  {q:'Kitchens can be loud. If it is too loud, what can you say?',st:'It is too loud, please.',ch:'Say it or cover ears?',m:'It is too loud, can I have a break, please?',r:a=>'Yes! Asking for a break is smart.'}]},
 {t:'Trying new food',i:'momos',turns:[
  {q:'Here are dumplings. Do you want to try one?',st:'Yes, please. / No, thank you.',ch:'Yes, no or maybe?',cp:['yes','no','maybe'],m:'Maybe, I can try a small bite.',r:a=>'A small bite is brave!'},
  {q:'How can you try new food slowly?',st:'I can ___.',ch:'Smell it or lick it?',m:'I can smell it first.',r:a=>'Smart idea.'},
  {ask:'Your turn! Ask me: Do you like new food?',st:'Do you like new food?',reply:'Sometimes! I like to try a tiny piece first.'},
  {q:'What new food do you want to try one day?',st:'I want to try ___.',ch:'Pani puri or a smoothie?',cp:['panipuri','smoothie'],m:'I want to try a mango smoothie.',r:a=>'Let’s try it one day!'}]}
];
const CUSTCHATS=[
 {t:'Dinner at a restaurant',i:'dosa',turns:[
  {q:'Welcome to the Little Chef Café! What would you like to eat?',st:'I would like ___, please.',ch:'Dosa or pizza?',cp:['dosa','pizza'],m:'I would like a potato dosa, please.',r:a=>'Coming right up!'},
  {q:'And what would you like to drink?',st:'Can I have ___, please?',ch:'Water or a smoothie?',cp:['water','smoothie'],m:'Can I have a glass of water, please?',r:a=>'Of course!'},
  {ask:'Ask the waiter about the price! Try: How much is it?',st:'How much is it?',reply:'It is one hundred rupees, please.'},
  {q:'You finished eating. What do you say to the waiter?',st:'Can I have the bill, please?',ch:'The bill or more food?',m:'Can I have the bill, please? Thank you!',r:a=>'Here you go. Thank you for coming!'}]},
 {t:'Something is wrong',i:'burger',turns:[
  {q:'Here is your burger. Oh no, it has onions! What can you say?',st:'Excuse me, ___.',ch:'Say it or eat it?',cp:['burger','onion'],m:'Excuse me, I said no onions, please.',r:a=>'Oh, sorry! I will fix it.'},
  {q:'The food is too spicy. What can you ask for?',st:'Can I have ___, please?',ch:'Water or more chilli?',cp:['water','samosa'],m:'Can I have some water, please?',r:a=>'Here is some cold water.'},
  {ask:'Ask the waiter! Try: Where is the washroom?',st:'Where is the washroom?',reply:'It is over there, next to the door.'},
  {q:'You want dessert. What do you say?',st:'Can I have ___, please?',ch:'Ice cream or cake?',cp:['icecream','cake'],m:'Can I have a chocolate ice cream, please?',r:a=>'Great choice!'}]}
];
const WAITCHATS=[
 {t:'Being the waiter',i:'chefhat',turns:[
  {ask:'A customer sits down. Ask: What would you like to eat?',st:'What would you like to eat?',reply:'I would like a cheese pizza, please.'},
  {ask:'Now ask about the drink. Try: What would you like to drink?',st:'What would you like to drink?',reply:'A mango smoothie, please.'},
  {q:'Tell the chef the order!',st:'One ___ and one ___, please.',ch:'Pizza or burger?',cp:['pizza','smoothie'],m:'One cheese pizza and one mango smoothie, please.',r:a=>'Chef: Got it, coming up!'},
  {q:'The food is ready. What do you say to the customer?',st:'Here is your ___. Enjoy!',ch:'Enjoy or go away?',m:'Here is your pizza. Enjoy your food!',r:a=>'Customer: Thank you, it looks yummy!'},
  {ask:'Check on the customer. Ask: Do you want anything else?',st:'Do you want anything else?',reply:'Yes, can I have an ice cream, please?'}]},
 {t:'A busy table',i:'thali',turns:[
  {ask:'A family comes in. Say: Hello! How many people?',st:'Hello! How many people?',reply:'We are four people.'},
  {q:'Show them the table. What do you say?',st:'Please sit ___.',ch:'Here or there?',m:'Please sit here, at this table.',r:a=>'Thank you!'},
  {ask:'Ask the family: Are you ready to order?',st:'Are you ready to order?',reply:'Yes! We want two lunches and two dosas.'},
  {q:'A child spilled water. What can you say?',st:'Don’t worry, ___.',ch:'I will clean it or go away?',m:'Don’t worry, I will clean it up.',r:a=>'What a kind waiter!'}]}
];
const MARKETCHATS=[
 {t:'Vegetable market',i:'tomato',turns:[
  {q:'Welcome to my vegetable shop! What do you need today?',st:'I need ___, please.',ch:'Tomatoes or potatoes?',cp:['tomato','potato'],m:'I need two tomatoes, please.',r:a=>'Here are two red tomatoes.'},
  {q:'How many potatoes do you want?',st:'I want ___ potatoes.',ch:'Two or five?',cp:['potato','onion'],m:'I want five potatoes, please.',r:a=>'One, two, three, four, five!'},
  {ask:'Ask the shopkeeper! Try: How much are the mangoes?',st:'How much are the mangoes?',reply:'Fifty rupees for one kilo!'},
  {q:'Do you want anything else?',st:'Yes, I want ___. / No, thank you.',ch:'Yes or no?',cp:['yes','no'],m:'Yes, I want one onion, please.',r:a=>'Here you go!'},
  {q:'You have everything. What do you say?',st:'Thank you, ___.',ch:'Thank you or bye?',m:'Thank you, sir. Bye!',r:a=>'Bye! Come again soon!'}]},
 {t:'Fruit shopping',i:'mango',turns:[
  {q:'We need fruit for a smoothie. What do we need?',st:'We need ___.',ch:'Mangoes or onions?',cp:['mango','banana'],m:'We need mangoes and bananas.',r:a=>'Good list!'},
  {ask:'Ask the shopkeeper: Do you have bananas?',st:'Do you have bananas?',reply:'Yes! Fresh yellow bananas, right here.'},
  {q:'How many bananas do you want?',st:'I want ___ bananas, please.',ch:'Three or six?',m:'I want six bananas, please.',r:a=>'Six bananas for you!'},
  {q:'This apple has a brown spot. What can you say?',st:'Can I have ___, please?',ch:'A new one or this one?',cp:['apple','no'],m:'Can I have a different apple, please?',r:a=>'Sure, here is a shiny red one.'}]}
];
const STREETCHATS=[
 {t:'Street food stall',i:'panipuri',turns:[
  {q:'Hello! Welcome to my food stall! What do you want?',st:'One plate ___, please.',ch:'Pani puri or dumplings?',cp:['panipuri','momos'],m:'One plate pani puri, please.',r:a=>'One plate, coming up!'},
  {q:'Do you want it spicy?',st:'___ spicy, please.',ch:'Less or more?',m:'Less spicy, please.',r:a=>'Okay, not too spicy.'},
  {q:'That was quick! Do you want more?',st:'One more, please. / I am full.',ch:'More or full?',m:'One more, please. It is so yummy!',r:a=>'Here, one more!'},
  {ask:'Ask the food seller: How much is it?',st:'How much is it?',reply:'Forty rupees, please.'}]},
 {t:'Dosa stall',i:'dosa',turns:[
  {q:'Hot dosas here! Which dosa do you want?',st:'I want ___ dosa, please.',ch:'Plain or potato?',cp:['dosa','potato'],m:'I want a potato dosa, please.',r:a=>'One potato dosa!'},
  {q:'Which chutney do you want?',st:'I want ___ chutney.',ch:'Coconut or tomato?',m:'I want coconut chutney.',r:a=>'Good choice.'},
  {ask:'Ask: Can I have extra chutney?',st:'Can I have extra chutney?',reply:'Of course! Here is extra chutney.'},
  {q:'The dosa is very hot. What can you say?',st:'It is hot, I will ___.',ch:'Wait or eat fast?',m:'It is very hot, I will wait a little.',r:a=>'Smart. Blow on it first!'}]}
];
/* Taste Test Judge: opinions with "because" */
const TASTEMK=(t,n)=>{const ks=shuffle(FOODS.filter(k=>k!=='onion'&&k!=='potato')).slice(0,Math.max(2,Math.ceil(n/2)));const out=[];
 ks.forEach((k,i)=>{const it=IT[k];
  const tm=fitPick(['So '+it.tw+'!','I like it.','Yummy, it’s '+it.tw+'.','I like it, so '+it.tw+'.','I like it because it’s '+it.tw+'.','I like it because it is '+it.tw+'.']);out.push({kind:'pic',pic:k,q:'Judge, please taste the '+it.n+'. Do you like it? Why?',ch:'Is it '+it.tw+' or yucky?',st:'I like it because ___.',m:tm,keys:[],goalWords:goalN(tm)});
  if(out.length<n)out.push({kind:'pic',pic:k,q:'How many stars do you give the '+it.n+'? One to five!',ch:'Five stars or one star?',st:'I give it ___ stars.',m:fitS('I give it five stars!'),keys:[],goalWords:goalN(fitS('I give it five stars!'))})});
 return out.slice(0,n)};
/* Fix the Kitchen Mistake: problem solving */
const FIXES=[
 {p:['pizza','chefhat'],q:'Oh no! The pizza is burnt and black. What should we do?',ch:'Make a new one or eat it?',m:'We should make a new pizza.'},
 {p:['thali','chefhat'],q:'The chef forgot the salt in the soup. What should we do?',ch:'Add salt or add sugar?',m:'We should add a little salt.'},
 {p:['icecream','chefhat'],q:'The ice cream is melting! What should we do?',ch:'Eat it fast or put it in the sun?',m:'We should eat it fast or put it in the freezer.'},
 {p:['smoothie','water'],q:'Oops! The smoothie spilled on the table. What should we do?',ch:'Wipe it or leave it?',m:'We should wipe it with a cloth.'},
 {p:['cake','chefhat'],q:'The cake fell on the floor! What should we do?',ch:'Make another one or cry?',m:'We should say oops and bake another cake.'},
 {p:['samosa','water'],q:'The samosa is too spicy! What should we do?',ch:'Drink water or eat more chilli?',m:'We should drink some water.'},
 {p:['burger','chefhat'],q:'The chef forgot the cheese in the burger. What should we say?',ch:'Ask nicely or shout?',m:'Excuse me, can I have cheese, please?'},
 {p:['dosa','chefhat'],q:'The dosa is stuck to the pan. What should we do?',ch:'Use a spatula or a spoon?',m:'We should use a flat spatula.'}
];
const FIXMK=(t,n)=>shuffle(FIXES).slice(0,n).map(x=>({kind:'multi',pics:x.p,q:x.q,ch:x.ch,st:x.m.startsWith('Excuse')?'Excuse me, ___.':'We should ___.',m:fitS(x.m),keys:[],goalWords:goalN(fitS(x.m))}));
/* chef build scenes; merged into BUILDS below */
const CHEFBUILDS={
 pizza:{steps:PZSTEPS,svg:chefSVG(PZSTEPS,PZ,PZBASE),icon:chefIcon(PZ,PZVB),bg:()=>chefScene('kitchen'),wide:1,done:[['Ding! The pizza is ready!','Wow, look at our pizza!'],'It smells so yummy!']},
 burger:{steps:BGSTEPS,svg:chefSVG(BGSTEPS,BG2,BGBASE),icon:chefIcon(BG2,BGVB),bg:()=>chefScene('kitchen'),wide:1,done:[['Wow! We built a giant burger!','Look how tall it is!'],'First, then, last. You did it in order!']},
 smoothie:{steps:SMSTEPS,svg:chefSVG(SMSTEPS,SM,SMBASE,SMOVER),icon:chefIcon(SM,SMVB),bg:()=>chefScene('kitchen'),wide:1,done:[['Slurp! The smoothie is ready!','It looks cold and pink!'],'Cheers! Let’s drink it.']},
 cake:{steps:CKSTEPS,svg:chefSVG(CKSTEPS,CK,CKBASE),icon:chefIcon(CK,CKVB),bg:()=>chefScene('party'),wide:1,done:[['Hip hip hooray!','What a beautiful cake!'],'Make a wish and blow the candles!']},
 thali:{steps:THSTEPS,svg:chefSVG(THSTEPS,TH,THBASE),icon:chefIcon(TH,THVB),bg:()=>chefScene('kitchen'),wide:1,done:[['Our lunch plate is full!','Lunch is ready!'],'Rice, soup, bread and more. Just like home!']},
 icecream:{steps:ICSTEPS,svg:chefSVG(ICSTEPS,IC,ICBASE),icon:chefIcon(IC,ICVB),bg:()=>chefScene('kitchen'),wide:1,done:[['Wow! Three scoops!','The tallest ice cream ever!'],'Quick, eat it before it melts!']}
};
/* the same steps in 2, 3, 4 and 5 words, for the words-per-sentence setting */
const CHEFLEN={
 pizza:{base:['Pizza base.','Roll the base.','Roll the pizza base.','First, roll the pizza base.'],sauce:['Red sauce.','Add red sauce.','I want red sauce.','Spread the red sauce, please.'],cheese:['Cheese, please.','I want cheese.','I want more cheese.','I want lots of cheese.'],tomato:['Tomatoes, please.','I want tomatoes.','Yes, I want tomatoes.','Yes please, I want tomatoes.'],olives:['More olives.','More olives, please.','I want more olives.','I want more olives, please.'],peppers:['Green peppers.','Add green peppers.','Add the green peppers.','Add some crunchy green peppers.'],noonion:['No onions.','No onions, thanks.','No onions, thank you.','No onions for me, thanks.'],bake:['Bake it.','Bake the pizza.','Put it in oven.','Put it in the oven.']},
 burger:{bottom:['Bottom bun.','First, bottom bun.','First, the bottom bun.','First, put the bottom bun.'],tikki:['Hot patty.','Then, the patty.','Then, the hot patty.','Then, put the hot patty.'],cheese:['Cheese slice.','Next, the cheese.','Next, add the cheese.','Next, add a cheese slice.'],lettuce:['Green lettuce.','Then, the lettuce.','Then, add green lettuce.','Then, add some green lettuce.'],tomato:['Tomato slices.','Next, the tomato.','Next, add tomato slices.','Next, add two tomato slices.'],sauce:['Squeeze sauce.','Now, the sauce.','Now, squeeze the sauce.','Now, squeeze the sauce on.'],top:['Top bun.','Last, top bun.','Last, the top bun.','Last, put the top bun.']},
 smoothie:{banana:['Add banana.','Add the banana.','Add the banana slices.','First, add the banana slices.'],strawberry:['Red strawberries.','Add the strawberries.','Add red strawberries, please.','Next, add the red strawberries.'],mango:['Juicy mango.','Add the mango.','Add the juicy mango.','Add the juicy mango, please.'],milk:['Pour milk.','Pour the milk.','Pour the cold milk.','Pour in the cold milk.'],ice:['Ice cubes.','Add the ice.','Add three ice cubes.','Add three cold ice cubes.'],blend:['Blend it!','Press the button.','Press it and blend.','Press the button and blend.'],glass:['Pour it.','Pour it out.','Pour it in glass.','Pour it in a glass.']},
 cake:{cake:['The cake.','Here’s the cake.','Here is the cake.','Put the cake down here.'],icing:['Pink icing.','Add pink icing.','Spread the pink icing.','Spread pink icing on top.'],sprinkles:['Add sprinkles.','Shake the sprinkles.','Shake colourful sprinkles on.','Shake the colourful sprinkles on.'],cherries:['Red cherries.','Add the cherries.','Add red cherries, please.','Put red cherries on top.'],candles:['Three candles.','Add the candles.','Add three blue candles.','Put three candles on it.'],light:['Light them.','Light the candles.','Light the candles, please.','Can you light the candles?'],banner:['Happy birthday!','Happy birthday, friend!','Happy birthday to you!','Happy birthday to you, friend!']},
 thali:{rice:['Rice, please.','I want rice.','I want rice, please.','Can I have rice, please?'],dal:['Soup, please.','I want soup.','I want soup, please.','Can I have soup, please?'],roti:['Hot bread.','Hot bread, please.','I want hot bread.','I want hot bread, please.'],sabzi:['Vegetables, please.','I want vegetables.','I want vegetables, please.','Can I have vegetables, please?'],raita:['Yogurt, please.','I want yogurt.','I want yogurt, please.','Can I have yogurt, please?'],papad:['One cracker.','One cracker, please.','I want one cracker.','I want one crunchy cracker.'],sweet:['Sweet, please.','I want sweets.','I want a sweet.','Can I have a sweet?']},
 icecream:{cone:['A cone.','A cone, please.','I want a cone.','I want a cone, please.'],vanilla:['Vanilla, please.','One vanilla scoop.','One vanilla scoop, please.','Can I have vanilla, please?'],chocolate:['Chocolate, please.','One chocolate scoop.','One chocolate scoop, please.','Can I have chocolate, please?'],strawberry:['Strawberry, please.','One more scoop.','One more pink scoop.','One more pink scoop, please.'],sauce:['Chocolate sauce.','Add the sauce.','Pour the chocolate sauce.','Pour chocolate sauce on top.'],sprinkles:['Rainbow sprinkles.','Rainbow sprinkles, please.','Add rainbow sprinkles, please.','Can I have rainbow sprinkles?'],cherry:['Cherry, please.','A cherry, please.','A cherry on top.','Put a cherry on top.']}
};
/* chef talk-world sentences in 2, 3, 4 and 5 words, for the words-per-sentence setting */
const CHEFTALKLEN={
'First, the pizza jumped out of the oven.':['Pizza jumped!','First, pizza jumped.','The pizza jumped out.','First, the pizza jumped out.'],
'Then, it rolled down the street.':['Pizza rolled.','Then, it rolled.','It rolled down fast.','Then, it rolled down fast.'],
'Last, the chef caught it and we ate it.':['Chef caught.','Last, chef caught.','The chef caught it.','Last, the chef caught it.'],
'First, the mango wanted to fly.':['Mango flying.','First, mango flew.','The mango wanted flying.','First, the mango wanted flying.'],
'Then, it jumped off the tree.':['Mango jumped.','Then, it jumped.','It jumped off fast.','Then, it jumped off fast.'],
'Last, it landed in my lunchbox.':['In lunchbox.','Last, in lunchbox.','It landed in lunchbox.','Last, it landed in lunchbox.'],
'First, the ice cream went to the beach.':['Beach trip.','First, the beach.','Ice cream went swimming.','First, ice cream went swimming.'],
'Then, it got too hot and melted.':['It melted.','Then, it melted.','It got too hot.','Then, it got too hot.'],
'Last, it turned into a smoothie.':['Smoothie now!','Last, a smoothie.','It became a smoothie.','Last, it became a smoothie.'],
'First, the banana went for a run.':['Banana ran.','First, banana ran.','The banana went running.','First, the banana went running.'],
'Then, it slipped on its own peel.':['Banana slipped.','Then, it slipped.','It slipped on peel.','Then, it slipped on peel.'],
'Last, the apple helped it get up.':['Apple helped.','Last, apple helped.','The apple helped it.','Last, the apple helped it.'],
'First, the samosa was lonely.':['Lonely samosa.','First, lonely samosa.','The samosa was lonely.','First, the samosa was lonely.'],
'Then, it met a long crispy dosa.':['Met dosa.','Then, met dosa.','It met a dosa.','Then, it met a dosa.'],
'Last, they became best friends.':['Best friends.','Last, best friends.','They became best friends.','Last, they became best friends.'],
'First, the cake had no candles.':['No candles.','First, no candles.','The cake had nothing.','First, the cake had nothing.'],
'Then, the chef dropped in three candles.':['Chef helped.','Then, three candles.','The chef added candles.','Then, the chef added candles.'],
'Last, everybody sang happy birthday.':['Happy birthday!','Last, everybody sang.','Everybody sang happy birthday.','Last, everybody sang happy birthday.'],
'First, I put on my chef hat.':['Chef hat.','First, chef hat.','I wear my hat.','First, I wear my hat.'],
'Then, I chop the tomato and the onion.':['Chop tomato.','Then, chop tomato.','I chop the tomato.','Then, I chop the tomato.'],
'Last, I put them on my pizza.':['On pizza.','Last, on pizza.','I put them on.','Last, I put them on.'],
'First, I cut the banana and the mango.':['Cut banana.','First, cut banana.','I cut the banana.','First, I cut the banana.'],
'Then, I blend them with cold milk.':['Blend it.','Then, blend it.','I blend with milk.','Then, I blend with milk.'],
'Last, I pour my smoothie in a glass.':['Pour it.','Last, pour it.','I pour my smoothie.','Last, I pour my smoothie.'],
'First, I boil the potatoes.':['Boil potatoes.','First, boil potatoes.','I boil the potatoes.','First, I boil the potatoes.'],
'Then, I fill the samosa with potato.':['Fill samosa.','Then, fill samosa.','I fill the samosa.','Then, I fill the samosa.'],
'Last, I fry it until it is golden.':['Fry it.','Last, fry it.','I fry it golden.','Last, I fry it golden.'],
'First, I bake a soft cake.':['Bake cake.','First, bake cake.','I bake a cake.','First, I bake a cake.'],
'Then, I spread the pink icing.':['Pink icing.','Then, pink icing.','I spread pink icing.','Then, I spread pink icing.'],
'Last, I add sprinkles and candles.':['Add sprinkles.','Last, add sprinkles.','I add the sprinkles.','Last, I add the sprinkles.'],
'First, I pour the batter on the hot pan.':['Pour batter.','First, pour batter.','I pour the batter.','First, I pour the batter.'],
'Then, I spread it round and thin.':['Spread it.','Then, spread it.','I spread it round.','Then, I spread it round.'],
'Last, I fold my crispy dosa.':['Fold dosa.','Last, fold dosa.','I fold my dosa.','Last, I fold my dosa.'],
'I think the pizza will win because it can roll.':['Pizza wins!','The pizza wins.','I think pizza wins.','I think the pizza wins.'],
'I think the ice cream will melt.':['It melts.','It will melt.','I think it melts.','I think it will melt.'],
'I think hot dumplings will come out.':['Hot dumplings!','Hot dumplings come.','I think hot dumplings.','I think dumplings come out.'],
'I think the chef will cry because of the onion.':['Chef cries.','The chef cries.','I think chef cries.','I think the chef cries.'],
'I think we will make a mango cake.':['Mango cake!','A mango cake.','We make mango cake.','We will make mango cake.'],
'Next, I will cook a cheesy pizza.':['Cheesy pizza!','I cook pizza.','I will cook pizza.','Next, I will cook pizza.'],
'I will bake a big birthday cake.':['Birthday cake!','I bake cake.','I will bake cake.','I will bake a cake.'],
'I will make a cold mango smoothie.':['Mango smoothie!','A mango smoothie.','I make a smoothie.','I will make a smoothie.'],
'I ate rice and soup today.':['Rice, soup.','I ate rice.','I ate rice, soup.','I ate rice and soup.'],
'It was hot.':['Very hot.','It was hot.','It was very hot.','It was very hot today.'],
'Tomorrow I want pizza.':['Pizza, please.','I want pizza.','Tomorrow I want pizza.','Tomorrow I want some pizza.'],
'My favourite snack is a samosa.':['Samosa, please.','I like samosas.','My favourite is samosa.','My favourite snack is samosa.'],
'I eat it after school.':['After school.','I eat it.','I eat after school.','I eat it after school.'],
'I like salty snacks.':['Salty snacks.','I like salty.','I like salty snacks.','I like the salty snacks.'],
'In my lunchbox there is bread and an apple.':['Bread, apple.','Bread and apple.','I have bread, apple.','I have bread and apple.'],
'First I eat the bread.':['Bread first.','First, the bread.','First I eat bread.','First I eat the bread.'],
'I would put a big slice of pizza.':['Pizza slice.','A pizza slice.','I would put pizza.','I would put some pizza.'],
'I like cold food.':['Cold food.','I like cold.','I like cold food.','I like the cold food.'],
'I like ice cream.':['Ice cream.','Ice cream, please.','I like ice cream.','I really like ice cream.'],
'I drink cold water.':['Cold water.','I drink water.','I drink cold water.','I drink some cold water.'],
'Yes, I like crunchy food.':['Yes, crunchy.','Yes, I like.','Yes, I like crunchy.','Yes, I like crunchy food.'],
'No, I don’t like mushy food.':['No, mushy.','No, not mushy.','No, I don’t like.','No, I don’t like mushy.'],
'I don’t like how it feels, please.':['Don’t like.','I don’t like.','I don’t like it.','I don’t like it, please.'],
'No, I don’t like strong smells.':['No, smelly.','No, too smelly.','No, I don’t like.','No, I don’t like smells.'],
'I like the smell of cake.':['Cake smell.','I like cake.','I like cake smell.','I like the cake smell.'],
'It is too loud, can I have a break, please?':['Break, please.','Too loud, please.','Can I have break?','Can I have a break?'],
'Maybe, I can try a small bite.':['Maybe, bite.','Maybe, small bite.','Maybe, I can try.','Maybe, I can try it.'],
'I can smell it first.':['Smell first.','I smell first.','I can smell it.','I can smell it first.'],
'I want to try a mango smoothie.':['Mango smoothie.','I want smoothie.','I want to try.','I want a mango smoothie.'],
'I would like a potato dosa, please.':['Dosa, please.','Potato dosa, please.','I want dosa, please.','I want potato dosa, please.'],
'Can I have a glass of water, please?':['Water, please.','Water for me.','Can I have water?','Can I have water, please?'],
'Can I have the bill, please? Thank you!':['Bill, please.','The bill, please.','Can I have bill?','Can I have the bill?'],
'Excuse me, I said no onions, please.':['No onions.','No onions, please.','Excuse me, no onions.','Excuse me, no onions, please.'],
'Can I have some water, please?':['Water, please.','Some water, please.','Can I have water?','Can I have water, please?'],
'Can I have a chocolate ice cream, please?':['Chocolate, please.','Chocolate one, please.','Can I have chocolate?','Can I have chocolate, please?'],
'One cheese pizza and one mango smoothie, please.':['Pizza, smoothie.','Pizza and smoothie.','One pizza, one smoothie.','One pizza and one smoothie.'],
'Here is your pizza. Enjoy your food!':['Enjoy, please.','Here’s your pizza.','Here is your pizza.','Here is your pizza. Enjoy!'],
'Please sit here, at this table.':['Sit here.','Please sit here.','Please sit here, friends.','Please sit at this table.'],
'Don’t worry, I will clean it up.':['Don’t worry.','I will clean.','Don’t worry, I’ll clean.','Don’t worry, I will clean.'],
'I need two tomatoes, please.':['Two tomatoes.','I need tomatoes.','I need two tomatoes.','I need two tomatoes, please.'],
'I want five potatoes, please.':['Five potatoes.','I want five.','I want five potatoes.','I want five potatoes, please.'],
'Yes, I want one onion, please.':['Yes, onion.','Yes, one onion.','Yes, one onion, please.','Yes, I want one onion.'],
'Thank you, sir. Bye!':['Thanks, bye!','Thank you, sir.','Thank you, sir. Bye!','Thank you so much, sir.'],
'We need mangoes and bananas.':['Mangoes, bananas.','We need mangoes.','We need mangoes, bananas.','We need mangoes and bananas.'],
'I want six bananas, please.':['Six bananas.','I want six.','I want six bananas.','I want six bananas, please.'],
'Can I have a different apple, please?':['Another apple.','Another apple, please.','Can I have another?','Can I have another apple?'],
'One plate pani puri, please.':['Pani puri.','Pani puri, please.','One pani puri, please.','One plate pani puri, please.'],
'Less spicy, please.':['Less spicy.','Less spicy, please.','Not too spicy, please.','Not too spicy for me.'],
'One more, please. It is so yummy!':['One more!','One more, please.','One more, so yummy.','One more, please. So yummy!'],
'I want a potato dosa, please.':['Potato dosa.','Potato dosa, please.','I want potato dosa.','I want a potato dosa.'],
'I want coconut chutney.':['Coconut chutney.','I want coconut.','I want coconut chutney.','I want the coconut chutney.'],
'It is very hot, I will wait a little.':['I’ll wait.','I will wait.','It’s hot, I’ll wait.','It is hot, I’ll wait.'],
'I give it five stars!':['Five stars!','Five stars, chef!','I give five stars!','I give it five stars!'],
'We should make a new pizza.':['New pizza.','Make new pizza.','We make new pizza.','We should make new pizza.'],
'We should add a little salt.':['Add salt.','Add some salt.','We should add salt.','We should add some salt.'],
'We should eat it fast or put it in the freezer.':['Eat fast!','Eat it fast!','We should eat fast.','We should eat it fast.'],
'We should wipe it with a cloth.':['Wipe it.','Wipe it up.','We should wipe it.','We should wipe it up.'],
'We should say oops and bake another cake.':['Bake again.','Bake another cake.','We should bake again.','We should bake another cake.'],
'We should drink some water.':['Drink water.','Drink some water.','We should drink water.','We should drink some water.'],
'Excuse me, can I have cheese, please?':['Cheese, please.','Some cheese, please.','Can I have cheese?','Can I have cheese, please?'],
'We should use a flat spatula.':['Use spatula.','Use a spatula.','We should use spatula.','We should use a spatula.'],
'What did you eat?':['What food?','What you ate?','What did you eat?','What did you eat today?'],
'What snack do you like?':['Which snack?','Your favourite snack?','What snack you like?','What snack do you like?'],
'What is in your lunchbox?':['Your lunchbox?','What’s in lunchbox?','What is in lunchbox?','What is in your lunchbox?'],
'Do you like ice cream?':['Ice cream?','Like ice cream?','You like ice cream?','Do you like ice cream?'],
'Do you like mushy food?':['Mushy food?','You like mushy?','Do you like mushy?','Do you like mushy food?'],
'What smell do you like?':['Favourite smell?','Which smell, please?','What smell you like?','What smell do you like?'],
'Do you like new food?':['New food?','You like new?','Do you like new?','Do you like new food?'],
'How much is it?':['How much?','How much, please?','How much is it?','How much is it, please?'],
'Where is the washroom?':['Washroom, please?','Where’s the washroom?','Where is the washroom?','Where is the washroom, please?'],
'What would you like to eat?':['What food?','What to eat?','What will you eat?','What would you like, please?'],
'What would you like to drink?':['Any drink?','What to drink?','What will you drink?','What would you like drinking?'],
'Do you want anything else?':['Anything else?','Want anything else?','Do you want more?','Do you want anything else?'],
'Hello! How many people?':['How many?','Hello! How many?','Hello! How many people?','Hello! How many people, please?'],
'Are you ready to order?':['Ready, please?','Ready to order?','Are you ready now?','Are you ready to order?'],
'How much are the mangoes?':['Mango price?','How much, mangoes?','How much are mangoes?','How much are the mangoes?'],
'Do you have bananas?':['Bananas, please?','Have any bananas?','Do you have bananas?','Do you have any bananas?'],
'Can I have extra chutney?':['More chutney?','Extra chutney, please?','Can I have chutney?','Can I have extra chutney?']
};
/* backgrounds: kitchen, café, market, party */
const CHEFSCN={};
function chefScene(k){if(CHEFSCN[k])return CHEFSCN[k];
 const tiles='<rect width="1600" height="1000" fill="#fff4e3"/><g stroke="#f3dcbc" stroke-width="4">'+[...Array(16)].map((_,i)=>'<path d="M'+(i*100+50)+' 0v640"/>').join('')+[...Array(7)].map((_,i)=>'<path d="M0 '+(i*100+40)+'h1600"/>').join('')+'</g>';
 const counter='<rect y="640" width="1600" height="360" fill="#c98a4a"/><rect y="630" width="1600" height="40" fill="#e9b072"/><g stroke="#a86b30" stroke-width="5" opacity=".5"><path d="M0 760h1600M0 880h1600"/></g>';
 const shelf=(x,y)=>'<rect x="'+x+'" y="'+y+'" width="360" height="18" rx="6" fill="#a86b30"/>'+[[30,'#ff6b5e'],[110,'#ffd23f'],[190,'#7cd957'],[270,'#7cc8ff']].map(([dx,c])=>'<rect x="'+(x+dx)+'" y="'+(y-80)+'" width="56" height="80" rx="12" fill="'+c+'" opacity=".85"/><rect x="'+(x+dx-4)+'" y="'+(y-92)+'" width="64" height="18" rx="6" fill="#8a5a2b"/>').join('');
 const pans='<g stroke="#5a6478" stroke-width="10" fill="none"><path d="M1210 80v60M1330 80v90M1450 80v60"/></g><circle cx="1210" cy="200" r="60" fill="#4a5378"/><circle cx="1330" cy="230" r="44" fill="#d98a3a"/><circle cx="1450" cy="200" r="58" fill="#4a5378"/><rect x="1180" y="70" width="300" height="16" rx="8" fill="#8a5a2b"/>';
 const win='<rect x="560" y="70" width="480" height="300" rx="24" fill="#bfe6ff" stroke="#fff" stroke-width="18"/><path d="M800 70v300M560 220h480" stroke="#fff" stroke-width="14"/><circle cx="950" cy="150" r="40" fill="#ffd23f"/>';
 const bunting=(c)=>'<path d="M0 40q400 80 800 0t800 0" stroke="#8a5a2b" stroke-width="5" fill="none"/>'+[...Array(16)].map((_,i)=>{const x=i*100+50,y=x<800?40+40*Math.sin(Math.PI*x/800):40-40*Math.sin(Math.PI*(x-800)/800);return '<path d="M'+(x-30)+' '+(y-4).toFixed(1)+'l30 60 30-60z" fill="'+c[i%c.length]+'"/>'}).join('');
 const tables='<g>'+[300,800,1300].map(x=>'<ellipse cx="'+x+'" cy="760" rx="190" ry="44" fill="#fff" stroke="#e2d6c2" stroke-width="6"/><path d="M'+(x-160)+' 768q160 60 320 0v40q-160 60-320 0z" fill="#ff6b5e"/><rect x="'+(x-14)+'" y="800" width="28" height="160" fill="#8a5a2b"/>').join('')+'</g>';
 const awning=(x,w)=>'<g>'+[...Array(Math.round(w/80))].map((_,i)=>'<path d="M'+(x+i*80)+' 220h80v70q-40 30-80 0z" fill="'+(i%2?'#fff':'#ff5d7a')+'"/>').join('')+'</g>';
 const crates=(x)=>'<g><rect x="'+x+'" y="640" width="300" height="120" rx="10" fill="#c98a4a" stroke="#8a5a2b" stroke-width="6"/>'+[...Array(9)].map((_,i)=>'<circle cx="'+(x+40+(i%5)*55)+'" cy="'+(640-(i<5?10:50))+'" r="30" fill="'+['#e8382f','#ffb02c','#7cd957','#b5527e','#c9965a'][i%5]+'"/>').join('')+'</g>';
 const S2={
  kitchen:tiles+win+shelf(80,330)+pans+counter,
  cafe:'<rect width="1600" height="1000" fill="#ffe9d6"/><g fill="#ffd9bd">'+[...Array(9)].map((_,i)=>'<rect x="'+(i*180)+'" y="0" width="90" height="620"/>').join('')+'</g><rect x="560" y="60" width="480" height="300" rx="22" fill="#2f3b33" stroke="#a86b30" stroke-width="16"/><text x="800" y="150" font-size="70" font-weight="800" text-anchor="middle" fill="#fff" font-family="Baloo 2,sans-serif">MENU</text><g fill="#fff" opacity=".85" font-size="34" font-family="Nunito,sans-serif" font-weight="700"><text x="620" y="220">Dosa ........ 60</text><text x="620" y="270">Pizza ....... 90</text><text x="620" y="320">Ice cream ... 40</text></g>'+[200,1400].map(x=>'<path d="M'+x+' 0v120" stroke="#6b4a2a" stroke-width="6"/><path d="M'+(x-70)+' 190q70-90 140 0z" fill="#ffd23f"/><circle cx="'+x+'" cy="200" r="20" fill="#fff6c2"/>').join('')+'<rect y="620" width="1600" height="380" fill="#e8c9a0"/>'+tables,
  market:'<rect width="1600" height="1000" fill="#bfe6ff"/><circle cx="1400" cy="120" r="70" fill="#ffd23f"/><rect y="600" width="1600" height="400" fill="#d9c3a0"/>'+[[60,440],[580,440],[1100,440]].map(([x,w])=>'<rect x="'+(x+20)+'" y="280" width="'+(w-40)+'" height="360" fill="#fff3e0"/>'+awning(x,w)+'<rect x="'+(x+20)+'" y="270" width="14" height="380" fill="#8a5a2b"/><rect x="'+(x+w-34)+'" y="270" width="14" height="380" fill="#8a5a2b"/>'+crates(x+70)).join(''),
  party:tiles+win+bunting(['#ff5d7a','#ffd23f','#3ec1ff','#7cd957','#b57cff'])+[[200,260,'#ff5d7a'],[1400,220,'#3ec1ff'],[1250,320,'#ffd23f']].map(([x,y,c])=>'<path d="M'+x+' '+(y+70)+'q-10 60 10 120" stroke="#888" stroke-width="3" fill="none"/><ellipse cx="'+x+'" cy="'+y+'" rx="56" ry="70" fill="'+c+'"/><ellipse cx="'+(x-18)+'" cy="'+(y-24)+'" rx="12" ry="20" fill="#fff" opacity=".5"/>').join('')+counter
 };
 return CHEFSCN[k]=SVGBG(S2[k]||S2.kitchen)}
const CWORLDS=[
 {id:'c1',b:'pizza',name:'Let’s Build a Pizza',goal:'Ask for each topping to make the pizza.',icon:'pizza',col:'--w1',free:1},
 {id:'c2',b:'burger',name:'Make a Burger',goal:'Stack it in order: first, then, last.',icon:'burger',col:'--w3',free:1},
 {id:'c3',b:'smoothie',name:'Smoothie Bar',goal:'Say each step to blend a smoothie.',icon:'smoothie',col:'--w4',free:1},
 {id:'c4',b:'cake',name:'Decorate a Cake',goal:'Say each sentence to decorate the cake.',icon:'cake',col:'--w5',free:1},
 {id:'c5',b:'thali',name:'Fill the Lunch Plate',goal:'Ask for each food to fill the plate.',icon:'thali',col:'--w2',free:1},
 {id:'c6',b:'icecream',name:'Ice Cream Shop',goal:'Ask for each scoop and topping.',icon:'icecream',col:'--w1',free:1},
 {id:'c7',t:'w2',th:'chef',name:'I Want, Please',goal:'Ask for food: I want, more, please.',icon:'samosa',col:'--w3'},
 {id:'c8',t:'w5',th:'chef',chats:FDCHATS,name:'Food Chat',goal:'Talk about what you eat every day.',icon:'thali',col:'--w4'},
 {id:'c9',t:'w3',th:'chef',name:'Describe a Food',goal:'Tell 2 or 3 things about a food.',icon:'mango',col:'--w5'},
 {id:'c10',t:'w5',th:'chef',scn:'cafe',chats:CUSTCHATS,name:'Restaurant: Be the Customer',goal:'Order food, ask for water and the bill.',icon:'dosa',col:'--w2'},
 {id:'c11',t:'w5',th:'chef',scn:'cafe',chats:WAITCHATS,name:'Restaurant: Be the Waiter',goal:'Ask the customer what they want.',icon:'chefhat',col:'--w1'},
 {id:'c12',t:'w5',th:'chef',scn:'market',chats:MARKETCHATS,name:'Vegetable Market',goal:'Shop with a list: I need, how much?',icon:'tomato',col:'--w3'},
 {id:'c13',t:'w5',th:'chef',scn:'market',chats:STREETCHATS,name:'Street Food Stall',goal:'Order pani puri, dosa and more.',icon:'panipuri',col:'--w4'},
 {id:'c14',th:'chef',mk:TASTEMK,name:'Taste Test Judge',goal:'Say if you like it, and why: because…',icon:'icecream',col:'--w5'},
 {id:'c15',t:'w4',th:'chef',sto:CHEFSHOW,pre:CHEFNEXT,name:'Chef Show',goal:'Be the TV chef: first, then, last.',icon:'chefhat',col:'--w2'},
 {id:'c16',th:'chef',mk:FIXMK,name:'Fix the Kitchen Mistake',goal:'Something went wrong! Say how to fix it.',icon:'cake',col:'--w1'},
 {id:'c17',t:'w4',th:'chef',sto:FDSTORIES,pre:FDPREDICT,name:'Food Stories',goal:'Tell a silly food story: first, then, last.',icon:'banana',col:'--w3'},
 {id:'c18',t:'w5',th:'chef',chats:FEELCHATS,name:'Food Feelings',goal:'Yes, no or maybe: say how food feels.',icon:'yes',col:'--w4',free:1}
];
/* optional kitchen sounds (made in the browser, kept quiet) */
function kitchenSnd(k){if(ST.sfx===false||ST.ksnd===false||!k)return;const c=fxCtx();if(!c)return;const t0=c.currentTime+.02,out=c.createGain();out.gain.value=ST.calm?.35:.7;out.connect(c.destination);
 const nz=(t,d,f,q,a,ty)=>{const s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=noiseBuf(c,d+.05);fl.type=ty||'bandpass';fl.frequency.value=f;fl.Q.value=q||1;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(fl);fl.connect(g);g.connect(out);s.start(t);s.stop(t+d+.05)};
 const tone=(t,f,d,a,ty,f2)=>{const o=c.createOscillator(),g=c.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)};
 if(k==='chop')[0,.16,.32].forEach(d=>{nz(t0+d,.07,2400,2,.12);tone(t0+d,180,.06,.06,'triangle',90)});
 if(k==='sizzle'){for(let i=0;i<10;i++)nz(t0+i*.08,.12,6000+Math.random()*2000,.7,.03+Math.random()*.02,'highpass')}
 if(k==='pop')[0,.12].forEach((d,i)=>tone(t0+d,400+i*200,.12,.08,'sine',900+i*300));
 if(k==='pour'){nz(t0,.9,900,1.5,.04);tone(t0,500,.9,.015,'sine',300)}
 if(k==='clink')[0,.14,.26].forEach((d,i)=>tone(t0+d,2400+i*300,.25,.04,'sine'));
 if(k==='blend'){const o=c.createOscillator(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(70,t0);o.frequency.linearRampToValueAtTime(140,t0+.3);o.frequency.setValueAtTime(140,t0+1);o.frequency.linearRampToValueAtTime(60,t0+1.3);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.025,t0+.2);g.gain.setValueAtTime(.025,t0+1.05);g.gain.exponentialRampToValueAtTime(.0005,t0+1.35);o.connect(g);g.connect(out);o.start(t0);o.stop(t0+1.4);nz(t0,1.3,1200,.8,.025)}
 if(k==='oven')[0,.5].forEach(d=>{tone(t0+d,1568,.9,.05,'sine');tone(t0+d,3136,.5,.01,'sine')});
 if(k==='ding')tone(t0,1318,1,.05,'sine');
 if(k==='whoosh')nz(t0,.55,900,.7,.09);
 if(k==='cheerup')[523,659,784,1047].forEach((f,i)=>tone(t0+i*.11,f,.35,.04,'triangle'));
 if(k==='choo')[[0,.22],[.32,.6]].forEach(([d,l])=>[311,370,466].forEach(f=>tone(t0+d,f,l,.03,'triangle')))}

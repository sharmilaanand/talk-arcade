/* Speech Mantra: Hero Academy build worlds: make your hero, build a hero base, design a gadget and the rescue mission
   Uses the scene helpers (OPIC, OTXT, oScene, oLayers, oIcon) of js/themes/ocean/builds.js and TSAY, TTREE of js/themes/train/builds.js, which load first.
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
const HARROWS=(x,y,c)=>'<g><path d="M'+x+' '+y+'v-34M'+(x-10)+' '+(y-22)+'l10-13 10 13" stroke="'+(c||'#6c4ad6')+'" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
const HSPARK=(x,y,s)=>'<g><path d="M'+x+' '+(y-s)+'l'+s*.3+' '+s*.7+' '+s*.7+' '+s*.3+' '+-s*.7+' '+s*.3+' '+-s*.3+' '+s*.7+' '+-s*.3+' '+-s*.7+' '+-s*.7+' '+-s*.3+' '+s*.7+' '+-s*.3+'z" fill="#ffd23f" stroke="#d99400" stroke-width="1.5"/></g>';
/* a round sign with a simple picture, for steps that are something he says or does */
const HSIGN=(c,x)=>'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="'+c+'" stroke="#fff" stroke-width="5"/>'+x+'</svg>';
const HTALK='<path d="M24 28h52q8 0 8 8v24q0 8-8 8H50L34 82V68H24q-8 0-8-8V36q0-8 8-8z" fill="#fff"/>';
const HHEART='<path d="M50 80C16 56 12 42 20 32q14-14 30 6q16-20 30-6c8 10 4 24-30 48z" fill="#fff"/>';
const HUP='<path d="M50 78V26M28 46l22-22 22 22" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',HDOWN='<g transform="rotate(180 50 50)">'+HUP+'</g>';

/* ---- Make Your Hero: a kid in everyday clothes turns into a hero. One 200-wide figure, drawn 1.4 times bigger in the middle ---- */
const HBIG=x=>'<g><g transform="translate(60 14) scale(1.4)">'+x+'</g></g>';
/* both arms bent, hands on hips, in one colour */
const HARMSUIT=(c,w)=>HARMS.hips.map(d=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>').join('');
const MH={
 suit:HBIG('<path d="M89 128v40M111 128v40" stroke="'+HEDGE.trBlue+'" stroke-width="20" stroke-linecap="round"/>')+HBIG(HARMSUIT(HEDGE.trBlue,15)+'<circle cx="76" cy="126" r="9.5" fill="#c98a5a"/><circle cx="124" cy="126" r="9.5" fill="#c98a5a"/>')+HBIG('<path d="M74 88q26-15 52 0l-3 50H77z" fill="url(#trBlue)"/><rect x="92" y="72" width="16" height="13" fill="#c98a5a"/>'),
 cape:HBIG('<path d="M78 82q22-8 44 0l34 86q-16 10-29 2q-13 10-27 2q-14 8-27-2q-13 8-29-2z" fill="url(#hrOrg)" stroke="#a84c04" stroke-width="2.5" stroke-linejoin="round"/>'),
 boots:HBIG('<path d="M78 148h20v31q0 5-5 5H74q-6 0-6-7t10-9z" fill="url(#trYel)" stroke="#a87708" stroke-width="2.5"/>')+HBIG('<path d="M122 148h-20v31q0 5 5 5h19q6 0 6-7t-10-9z" fill="url(#trYel)" stroke="#a87708" stroke-width="2.5"/>'),
 mask:HBIG('<path d="M72 47q28-9 56 0q1 16-12 16q-9 0-16-8q-7 8-16 8q-13 0-12-16z" fill="#6c4ad6"/><ellipse cx="88" cy="53" rx="6" ry="6.5" fill="#fff"/><ellipse cx="112" cy="53" rx="6" ry="6.5" fill="#fff"/><circle cx="89" cy="54" r="3.4" fill="#1b1f33"/><circle cx="111" cy="54" r="3.4" fill="#1b1f33"/>'),
 badge:HBIG(HSTAR(100,108,15)),
 power:'<g fill="#fff"><ellipse cx="200" cy="284" rx="74" ry="14"/><ellipse cx="146" cy="278" rx="34" ry="15"/><ellipse cx="252" cy="278" rx="36" ry="15"/></g>'+HARROWS(82,220)+HARROWS(318,220)+HARROWS(58,150)+HARROWS(342,150),
 hello:TSAY('I can help!',128,262,14)+HSPARK(86,56,15)+HSPARK(306,86,11)+HSPARK(56,96,9)
};
const MHSTEPS=[
 {id:'suit',k:['suit'],s:'pop',i:'Let’s make a hero! What will our hero wear first?',m:['A blue suit.','I want a blue suit.','My hero has a bright blue suit.']},
 {id:'cape',k:['cape'],s:'whoosh',i:'Something swooshes behind a hero! What is it?',m:['An orange cape.','Add a long orange cape.','My hero has a long orange cape.']},
 {id:'boots',k:['boots','boot'],s:'chop',i:'Our hero needs something on those feet!',m:['Two yellow boots.','Put on the yellow boots.','My hero needs two yellow boots.']},
 {id:'mask',k:['mask'],s:'pop',i:'Shh, nobody can know who it is! What do we need?',m:['A purple mask.','Put on a purple mask.','My hero has a secret purple mask.']},
 {id:'badge',k:['star'],s:'ding',i:'What goes on the front of the suit?',m:['A gold star.','Add a shiny gold star.','Put a gold star on the suit.']},
 {id:'power',k:['fly','flying','flies'],s:'whoosh',i:'Look, the feet are off the ground! What is our hero’s power?',m:['My hero can fly.','My hero can fly high.','My hero can fly over the city.']},
 {id:'hello',k:['help'],s:'ding',i:'Our hero is ready! What does our hero say?',m:['I can help!','I am here to help.','Don’t worry, I am here to help!']}
];
const MHVB={suit:'122 124 156 136',cape:'94 116 212 144',boots:'146 212 108 70',mask:'152 66 96 46',badge:'172 138 56 56'};
/* the cape is drawn behind the kid, whichever step it is */
const heroLayer=(steps,art,n,id)=>{const i=steps.findIndex(d=>d.id===id);return '<g class="dg'+(i<n?' on':'')+'" data-d="'+id+'">'+art[id]+'</g>'};
const MHKID=HFIG({suit:'trGrey',plain:1,arms:'hips',hair:'short'});
const makeheroSVG=n=>oScene('<ellipse cx="200" cy="276" rx="104" ry="13" fill="#000" opacity=".14"/>'+heroLayer(MHSTEPS,MH,n,'cape')+heroLayer(MHSTEPS,MH,n,'power')+
 '<g transform="translate(60 14) scale(1.4)">'+MHKID+'</g>'+MHSTEPS.filter(d=>d.id!=='cape'&&d.id!=='power').map(d=>heroLayer(MHSTEPS,MH,n,d.id)).join(''));
const mhIcon=id=>id==='power'?HSIGN('#3a86e0',HUP):id==='hello'?HSIGN('#6c4ad6',HTALK):oIcon(MH,MHVB)(id);

/* ---- Build a Hero Base ---- */
const HWINS=[[166,150],[210,150]].map(([x,y])=>'<rect x="'+x+'" y="'+y+'" width="24" height="24" rx="6" fill="#ffe48a" stroke="#40217d" stroke-width="3"/>').join('');
const BB={
 tower:'<g><rect x="146" y="110" width="108" height="146" fill="url(#trPur)" stroke="#40217d" stroke-width="3.5"/><path d="M146 140h108M146 184h108M146 224h108" stroke="#40217d" stroke-width="2.5" opacity=".4"/></g><g>'+HWINS+'</g>',
 lookout:'<g><path d="M118 64h164l-22 48H140z" fill="url(#trDark)" stroke="#1b2440" stroke-width="3" stroke-linejoin="round"/></g><g><path d="M136 72h128l-12 28H148z" fill="#8fe3ff"/><path d="M178 72l-4 28M222 72l4 28" stroke="#3b4a66" stroke-width="4"/><path d="M150 92l10-14" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><g><path d="M112 58h176v10H112z" fill="#ffc93c" stroke="#a87708" stroke-width="2.5"/></g>',
 door:'<g><path d="M178 256v-34a22 22 0 0 1 44 0v34z" fill="#ffc93c" stroke="#a87708" stroke-width="3.5"/><path d="M200 202v54" stroke="#a87708" stroke-width="2.5"/>'+HSTAR(200,226,10)+'</g><g><g fill="#3d9455"><circle cx="166" cy="248" r="14"/><circle cx="182" cy="254" r="11"/><circle cx="234" cy="248" r="14"/><circle cx="219" cy="254" r="10"/></g><g fill="#5bb873"><circle cx="163" cy="243" r="7"/><circle cx="231" cy="243" r="7"/></g></g>',
 slide:'<g><path d="M252 120q50 8 46 54t54 74" stroke="#b32f6c" stroke-width="25" fill="none" stroke-linecap="round"/><path d="M252 120q50 8 46 54t54 74" stroke="#ff8fc4" stroke-width="16" fill="none" stroke-linecap="round"/></g><g><path d="M300 194v62M332 236v20" stroke="#66738a" stroke-width="6"/></g>',
 screen:'<g><path d="M96 256v-34" stroke="#3b4a66" stroke-width="10"/><rect x="18" y="142" width="116" height="82" rx="10" fill="#2a2f66" stroke="#8a93a8" stroke-width="6"/></g><g><path d="M30 206l22-22 16 12 22-34 32 24" stroke="#7de8c0" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="90" cy="162" r="7" fill="#ff5d7a"/></g>',
 rocket:'<g>'+OPIC('rocket',28,22,88)+'</g><g><path d="M24 107h124v9H24z" fill="#66738a"/></g>',
 flag:'<g><path d="M200 58V8" stroke="#66738a" stroke-width="6" stroke-linecap="round"/></g><g><path d="M203 8l54 15-54 17z" fill="#ffd23f" stroke="#a87708" stroke-width="2.5" stroke-linejoin="round"/></g>',
 team:'<g>'+OPIC('fasthero',4,212,82)+'</g><g>'+OPIC('stronghero',70,212,82)+'</g><g>'+OPIC('icehero',236,212,82)+'</g>'
};
const BBSTEPS=[
 {id:'tower',k:['tower'],s:'chop',i:'Our heroes need a home! What do we build first?',m:['A tall tower.','Build a tall purple tower.','First, we build a tall purple tower.']},
 {id:'lookout',k:['lookout','look','window','windows'],s:'chop',i:'How will the heroes see the whole city?',m:['Add a lookout.','Put a lookout on top.','Put a lookout on top to see the city.']},
 {id:'door',k:['door'],s:'pop',i:'Shh! How do the heroes get in, so nobody sees?',m:['A secret door.','Hide a secret door here.','Hide a secret door behind the bushes.']},
 {id:'slide',k:['slide'],s:'whoosh',i:'The heroes must get out very fast!',m:['Add a slide.','Add a long pink slide.','They can go down the long pink slide.']},
 {id:'screen',k:['screen'],s:'ding',i:'How will they know when someone needs help?',m:['A big screen.','They need a big screen.','They can see it on the big screen.']},
 {id:'rocket',k:['rocket'],s:'blend',i:'Some places are far away! How do they get there?',m:['In a rocket.','They fly in a rocket.','They can fly there in a fast rocket.']},
 {id:'flag',k:['flag'],s:'pop',i:'What goes at the very top?',m:['A yellow flag.','Put a flag on top.','Put a yellow flag at the very top.']},
 {id:'team',k:['team','heroes','hero'],s:'cheerup',i:'The base is ready! Who is moving in?',m:['The hero team!','The hero team moves in.','The whole hero team is moving in!']}
];
const BBVB={tower:'136 100 128 162',lookout:'106 50 188 70',door:'148 196 104 66',slide:'240 106 126 156',screen:'10 134 132 128',rocket:'20 16 104 102',flag:'188 0 78 64'};
const buildbaseSVG=n=>oScene('<path d="M0 262q100-22 200-12t200 8v42H0z" fill="#7fc96c"/>'+oLayers(BBSTEPS,BB,n));

/* ---- Design a Gadget: a shield, jumping boots and a talking watch. For each one: what it is, then what it does ---- */
const GHERO='<g transform="translate(78 32) scale(1.22)">'+HFIG({suit:'hrTeal',mask:'#0d7468',glove:'#ffffff',skin:'#8a5a3a',hair:'long',hc:'#1f1512',arms:'out',badge:HSTAR(100,107,11)})+'</g>';
const GG={
 shield:'<g><path d="M104 104l38 12v36q0 36-38 52q-38-16-38-52v-36z" fill="url(#hrOrg)" stroke="#a84c04" stroke-width="5" stroke-linejoin="round"/></g><g><path d="M88 142q4 0 4 5M116 142q4 0 4 5" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M88 164q16 16 32 0" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/></g>',
 safe:'<g><circle cx="26" cy="104" r="13" fill="#5db4ee"/><path d="M44 112l18 12" stroke="#5db4ee" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9"/></g><g><circle cx="16" cy="158" r="13" fill="#5db4ee"/><path d="M34 158h22" stroke="#5db4ee" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9"/></g><g><path d="M60 98l-10-10M52 142l-14-4M58 188l-12 8" stroke="#ffc93c" stroke-width="6" stroke-linecap="round"/></g>',
 boots:'<g><path d="M172 212h26v36q0 6-6 6h-24q-8 0-8-9t12-10z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="3"/><path d="M230 212h-26v36q0 6 6 6h24q8 0 8-9t-12-10z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="3"/></g><g><path d="M168 258h24l-22 7h22l-22 7h22M210 258h24l-22 7h22l-22 7h22" stroke="#66738a" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g>',
 jump:HARROWS(140,262)+HARROWS(262,262)+'<g><path d="M284 262q24-86 48 0q12-40 24 0" stroke="#e8434f" stroke-width="5" stroke-dasharray="2 10" stroke-linecap="round" fill="none"/></g>',
 watch:'<g><path d="M262 138l6 30" stroke="#3b4a66" stroke-width="17"/><rect x="250" y="136" width="32" height="32" rx="8" fill="#ffc93c" stroke="#a87708" stroke-width="3.5"/></g><g><rect x="257" y="143" width="18" height="18" rx="4" fill="#2a2f66"/><path d="M261 152l4 4 7-8" stroke="#7de8c0" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>',
 call:'<g><path d="M288 142q6 10 0 20M298 136q9 16 0 32" stroke="#6c4ad6" stroke-width="5" fill="none" stroke-linecap="round"/></g><g><circle cx="346" cy="146" r="40" fill="#fff" stroke="#6c4ad6" stroke-width="5"/>'+OPIC('fasthero',306,110,76)+'</g>',
 ready:TSAY('I am ready!',134,12,18)+HSPARK(168,38,11)+HSPARK(270,40,13)+HSPARK(38,232,12)
};
const GGSTEPS=[
 {id:'shield',k:['shield'],s:'clink',i:'Welcome to the gadget lab! What can our hero hold in front?',m:['An orange shield.','Make a strong orange shield.','First, let’s make a strong orange shield.']},
 {id:'safe',k:['safe'],s:'pop',i:'Splat! Water balloons! What does the shield do?',m:['It keeps me safe.','The shield keeps me safe.','It keeps me safe from water balloons.']},
 {id:'boots',k:['boots','boot'],s:'chop',i:'Next gadget! What goes on the feet?',m:['Red jumping boots.','I want red jumping boots.','I want some red boots with springs.']},
 {id:'jump',k:['jump'],s:'whoosh',i:'Boing, boing! What do the boots do?',m:['They help me jump.','They help me jump high.','They help me jump over a high wall.']},
 {id:'watch',k:['watch'],s:'ding',i:'One more gadget! What goes on the arm?',m:['A yellow watch.','I want a yellow watch.','I want a yellow watch that can talk.']},
 {id:'call',k:['call','talk'],s:'ding',i:'Beep beep! What does the watch do?',m:['It calls my team.','I can call my team.','I can call my team when I need help.']},
 {id:'ready',k:['ready'],s:'cheerup',i:'All three gadgets are on! What does our hero say?',m:['I am ready!','I am ready to go.','I have my gadgets, so I am ready!']}
];
const GGVB={shield:'58 96 92 114',boots:'154 206 94 72',watch:'240 126 52 52'};
const gadgetsSVG=n=>oScene('<ellipse cx="200" cy="276" rx="120" ry="13" fill="#000" opacity=".14"/>'+GHERO+oLayers(GGSTEPS,GG,n));
const ggIcon=id=>id==='safe'?HSIGN('#2fae7a',HHEART):id==='jump'?HSIGN('#e8434f',HUP):id==='call'?HSIGN('#6c4ad6','<path d="M30 24q-10 4-8 16q8 30 38 38q12 2 16-8l-14-12-9 6q-12-6-17-17l6-9z" fill="#fff"/>'):id==='ready'?HSIGN('#6c4ad6',HTALK):oIcon(GG,GGVB)(id);

/* ---- Rescue Mission: a cat in a tree, then a kid in a stuck lift. Only one hero, one cat and one kid are ever on the picture:
   the ones that move in this step wait as a "ghost" and jump to their next place with the step's own layer ---- */
const RSPOS=[[192,222],[192,222],[166,100],[166,100],[166,222],[238,222],[238,222],[238,222],[238,222]];
const RHERO=(p,arms)=>'<g><g transform="translate('+(p[0]-46)+' '+(p[1]-46)+') scale(.46)">'+HFIG({suit:'trBlue',cape:'#ff9f43',mask:'#6c4ad6',glove:'#ffc93c',arms:arms||'wave',hair:'short',badge:HSTAR(100,106,11)})+'</g></g>';
const RCAT=(x,y)=>OPIC('cat',x,y,46);
const RKIDFIG=arms=>HFIG({suit:'hrPink',plain:1,skin:'#8a5a3a',hair:'bun',hc:'#1f1512',arms});
const RLIFTIN='<rect x="286" y="172" width="66" height="88" fill="#ffe9b0"/><g transform="translate(278 176) scale(.42)">'+RKIDFIG('down')+'</g>';
const RDOORS='<rect x="286" y="172" width="33" height="88" fill="url(#trGrey)" stroke="#66738a" stroke-width="2.5"/><rect x="319" y="172" width="33" height="88" fill="url(#trGrey)" stroke="#66738a" stroke-width="2.5"/>';
/* a round window in the doors, so he can see who is stuck */
const RFACE=calm=>'<circle cx="319" cy="206" r="21" fill="#ffe9b0" stroke="#3b4a66" stroke-width="4"/><circle cx="319" cy="209" r="13" fill="#8a5a3a"/><path d="M305 207q1-15 14-15t14 15q-14-9-28 0z" fill="#1f1512"/><circle cx="319" cy="191" r="4" fill="#1f1512"/><circle cx="314" cy="209" r="2" fill="#1b1f33"/><circle cx="324" cy="209" r="2" fill="#1b1f33"/><path d="'+(calm?'M314 215q5 4 10 0':'M314 217q5-5 10 0')+'" stroke="#3b1512" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
const ROPEN='<rect x="274" y="172" width="14" height="88" fill="url(#trGrey)" stroke="#66738a" stroke-width="2.5"/><rect x="350" y="172" width="14" height="88" fill="url(#trGrey)" stroke="#66738a" stroke-width="2.5"/>';
const RS={
 worry:TSAY('Don’t worry!',136,150,138),
 up:'<g><path d="M176 186v36M192 178v40M160 180v36" stroke="#7cc8ff" stroke-width="6" stroke-linecap="round"/></g>',
 hold:'<g><g>'+RCAT(116,76)+'</g></g>'+TSAY('Hold on to me!',150,150,8),
 down:'<g>'+RCAT(98,216)+'</g><g><path d="M132 130v44M122 162l10 13 10-13" stroke="#6c4ad6" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>',
 okay:TSAY('Are you okay?',142,136,126),
 breathe:'<g><path d="M288 240q8-8 16 0t16 0 16 0 14-2" stroke="#d8f1ff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M296 252q8-8 16 0t16 0 14 0" stroke="#d8f1ff" stroke-width="5" fill="none" stroke-linecap="round"/></g><g>'+RFACE(1)+'</g>'+TSAY('Breathe slowly',146,112,126),
 open:'<g>'+RLIFTIN+'</g><g>'+ROPEN+'</g>',
 safe:'<g><g transform="translate(268 180) scale(.46)">'+RKIDFIG('up')+'</g></g><g transform="translate(94 4)"><path d="M276 168C262 158 258 148 264 142q8-6 12 4q4-10 12-4q6 6 0 14z" fill="#ff5d7a"/></g>'+TSAY('You are safe!',134,130,120)
};
const RSSTEPS=[
 {id:'worry',k:['worry','help'],s:'pop',i:'Meow! A cat is stuck in a tree, and it is scared. What do you tell the cat?',m:['Don’t worry, cat!','Don’t worry, I will help.','Don’t worry, little cat, I will help you.']},
 {id:'up',k:['up','fly'],s:'whoosh',i:'The cat is so high up! How do you get there?',m:['I fly up.','I will fly up there.','I will fly up to the little cat.']},
 {id:'hold',k:['hold'],s:'pop',i:'You are next to the cat! What do you say, so it doesn’t fall?',m:['Hold on, cat!','Hold on to me, cat.','Hold on to me, and don’t let go.']},
 {id:'down',k:['down','ground'],s:'whoosh',i:'You have the cat! Where do you go now?',m:['We go down.','We go down very slowly.','We go down to the ground very slowly.']},
 {id:'okay',k:['okay','ok'],s:'ding',i:'Listen! A kid is stuck in the lift. What do you ask?',m:['Are you okay?','Are you okay in there?','Hello! Are you okay in the lift?']},
 {id:'breathe',k:['breath','breathe'],s:'pour',i:'The kid is scared and breathing very fast. What can help?',m:['Take slow breaths.','Take a slow, deep breath.','Let’s take a slow, deep breath together.']},
 {id:'open',k:['open','door','doors'],s:'chop',i:'Now let’s get the kid out! What do you do?',m:['Open the doors.','I will open the doors.','I am strong, so I will open the doors.']},
 {id:'safe',k:['safe'],s:'cheerup',i:'The kid is out! What do you say?',m:['You are safe.','You are safe now, friend.','It is okay, you are safe with me now.']}
];
const rescueSVG=(n,cur)=>{const i=cur?n:n-1,d=RSSTEPS[i],from=RSPOS[Math.max(0,i)],to=RSPOS[i+1]||from,moved=i>=0&&from.join()!==to.join();
 const catUp='<g>'+RCAT(84,84)+'</g>',catHeld='<g>'+RCAT(116,76)+'</g>';
 const wait=(moved?RHERO(from):'')+(i===2?catUp:i===3?catHeld:'')+(i===5?'<g>'+RFACE()+'</g>':'')+(i===6?'<g>'+RDOORS+RFACE(1)+'</g>':'')+(i===7?'<g>'+RLIFTIN+'</g>':'');
 return oScene('<rect width="400" height="300" rx="18" fill="#cdeeff"/><g fill="#fff"><ellipse cx="60" cy="34" rx="34" ry="11"/><ellipse cx="82" cy="27" rx="22" ry="12"/></g><path d="M0 262h400v20q0 18-18 18H18q-18 0-18-18z" fill="#8fd07e"/>'+
  '<g><path d="M66 266q8-60 2-118h24q-4 60 6 118z" fill="#9a6136"/><path d="M80 146q34-6 62-24" stroke="#9a6136" stroke-width="10" fill="none" stroke-linecap="round"/><g fill="#3d9455"><circle cx="50" cy="104" r="36"/><circle cx="88" cy="70" r="36"/><circle cx="34" cy="136" r="22"/></g><g fill="#5bb873"><circle cx="42" cy="92" r="18"/><circle cx="80" cy="56" r="18"/></g></g>'+
  '<g><rect x="262" y="44" width="116" height="218" fill="url(#trPur)" stroke="#40217d" stroke-width="3"/><rect x="254" y="36" width="132" height="13" rx="5" fill="#40217d"/>'+[[280,62],[336,62]].map(([x,y])=>'<rect x="'+x+'" y="'+y+'" width="24" height="26" rx="4" fill="#ffe48a" stroke="#40217d" stroke-width="3"/>').join('')+'<rect x="280" y="164" width="78" height="98" fill="#2a2550"/></g>'+
  (i<6?'<g>'+RDOORS+(i===5?'':RFACE())+'</g>':i===7?'<rect x="286" y="172" width="66" height="88" fill="#ffe9b0"/>'+ROPEN:'')+
  '<rect x="294" y="140" width="50" height="19" rx="5" fill="#1b2440"/>'+OTXT(319,154,'LIFT',14,'#ffd23f')+
  (i<2?catUp:i>3?'<g>'+RCAT(98,216)+'</g>':'')+(moved?'':RHERO(to))+
  (d?'<g class="dg'+(cur?'':' on')+'" data-d="'+d.id+'">'+(moved?RHERO(to):'')+RS[d.id]+'</g>':'')+
  (cur&&wait?'<g class="ghost still">'+wait+'</g>':''))};
const RSICON={worry:['#6c4ad6',HTALK],up:['#3a86e0',HUP],hold:['#2fae7a',HHEART],down:['#3a86e0',HDOWN],okay:['#6c4ad6',HTALK+OTXT(50,60,'?',36,'#6c4ad6')],
 breathe:['#3aa0d8','<path d="M20 40q12-12 22 0t22 0 18-2M20 60q12-12 22 0t22 0 18-2" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>'],open:DRSIGN.doors,safe:['#e8506a',HHEART]};
const rsIcon=id=>HSIGN(...RSICON[id]);

const HEROBUILDS={
 makehero:{steps:MHSTEPS,svg:makeheroSVG,icon:mhIcon,bg:()=>heroScene('city'),wide:1,done:[['Wow! Our hero is ready!','What a great hero!'],'The city is safe with you!']},
 buildbase:{steps:BBSTEPS,svg:buildbaseSVG,icon:id=>id==='team'?svg('heroteam'):oIcon(BB,BBVB)(id),bg:()=>heroScene('city'),wide:1,done:[['Our hero base is finished!','What a cool hero base!'],'Shh, don’t tell anyone about the door!']},
 gadgets:{steps:GGSTEPS,svg:gadgetsSVG,icon:ggIcon,bg:()=>heroScene('base'),wide:1,done:[['All the gadgets work!','You are a great inventor!'],'Shield, boots and watch. Ready to go!']},
 rescue:{steps:RSSTEPS,svg:rescueSVG,icon:rsIcon,bg:()=>heroScene('city'),wide:1,done:[['Hooray! Everyone is safe!','You saved the cat and the kid!'],'You were calm and kind, like a real hero!']}
};
/* the same steps in 2, 3, 4 and 5 words, for the words-per-sentence setting; each line keeps a word from the step's k list */
const HEROLEN={
 makehero:{suit:['Blue suit.','A blue suit.','A blue suit, please.','I want a blue suit.'],cape:['Orange cape.','An orange cape.','Add an orange cape.','Add a long orange cape.'],boots:['Yellow boots.','Two yellow boots.','Add two yellow boots.','Put on the yellow boots.'],mask:['Purple mask.','A purple mask.','Add a purple mask.','Put on a purple mask.'],badge:['Gold star.','A gold star.','Add a gold star.','Add a shiny gold star.'],power:['Fly high!','Heroes can fly.','My hero can fly.','My hero can fly high.'],hello:['I’ll help!','I can help!','I’m here to help.','I am here to help.']},
 buildbase:{tower:['Tall tower.','A tall tower.','Build a tall tower.','Build a tall purple tower.'],lookout:['A lookout.','Add a lookout.','Add a high lookout.','Put a lookout on top.'],door:['Secret door.','A secret door.','Add a secret door.','Hide a secret door here.'],slide:['Pink slide.','Add a slide.','Add a pink slide.','Add a long pink slide.'],screen:['Big screen.','A big screen.','Add a big screen.','They need a big screen.'],rocket:['A rocket!','In a rocket.','In a fast rocket.','They fly in a rocket.'],flag:['Yellow flag.','A yellow flag.','Add a yellow flag.','Put a flag on top.'],team:['Hero team!','The hero team!','It’s the hero team!','The hero team moves in.']},
 gadgets:{shield:['Orange shield.','An orange shield.','Make an orange shield.','Make a strong orange shield.'],safe:['I’m safe!','I am safe!','It keeps me safe.','The shield keeps me safe.'],boots:['Red boots.','Red jumping boots.','Add red jumping boots.','I want red jumping boots.'],jump:['Jump high!','I jump high!','They help me jump.','They help me jump high.'],watch:['Yellow watch.','A yellow watch.','Add a yellow watch.','I want a yellow watch.'],call:['Call them!','Call my team!','It calls my team.','I can call my team.'],ready:['I’m ready!','I am ready!','I am ready now!','I am ready to go.']},
 rescue:{worry:['Don’t worry!','Don’t worry, cat!','Don’t worry, little cat!','Don’t worry, I will help.'],up:['Fly up!','I fly up.','I will fly up.','I will fly up there.'],hold:['Hold on!','Hold on, cat!','Hold on to me.','Hold on to me, cat.'],down:['Go down.','We go down.','We go down slowly.','We go down very slowly.'],okay:['You okay?','Are you okay?','Are you okay, friend?','Are you okay in there?'],breathe:['Breathe slowly.','Let’s breathe slowly.','Take a deep breath.','Take a slow, deep breath.'],open:['Open up!','Open the doors.','I’ll open the doors.','I will open the doors.'],safe:['You’re safe!','You are safe!','You are safe now!','You are safe now, friend.']}
};

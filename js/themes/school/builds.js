/* Speech Mantra: School Day build worlds: pack my bag, design a classroom and the lunch tray
   Uses the scene helpers (OPIC, OTXT, oScene, oLayers, oIcon) of js/themes/ocean/builds.js, TSAY of js/themes/train/builds.js
   and HSIGN, HTALK, heroLayer of js/themes/hero/builds.js, which load first.
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */

/* ---- Pack My Bag: things go in at the top of an open bag and into its pockets, so each one is cut off at the edge it goes behind ---- */
const PBCLIP='<defs><clipPath id="schTop"><path d="M0 0H400V122H272A72 18 0 0 1 128 122H0z"/></clipPath><clipPath id="schFront"><path d="M0 0H400V204H0z"/></clipPath><clipPath id="schSide"><path d="M0 0H400V200H0z"/></clipPath></defs>';
const PB={
 bag:'<g><path d="M164 100q36-58 72 0" stroke="#8c1c28" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M120 126q0-28 36-28h88q36 0 36 28v118q0 24-24 24H144q-24 0-24-24z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="4"/></g><g><ellipse cx="200" cy="122" rx="72" ry="18" fill="#5c0f1a" stroke="#8c1c28" stroke-width="4"/></g>'+
  '<g><rect x="94" y="196" width="30" height="62" rx="10" fill="#c22f3d" stroke="#8c1c28" stroke-width="4"/><rect x="276" y="196" width="30" height="62" rx="10" fill="#c22f3d" stroke="#8c1c28" stroke-width="4"/><rect x="150" y="200" width="100" height="54" rx="12" fill="#c22f3d" stroke="#8c1c28" stroke-width="4"/></g>',
 book:'<g clip-path="url(#schTop)"><g>'+OPIC('mathsbook',124,48,94)+'</g></g>',
 pencils:'<g clip-path="url(#schFront)"><g transform="translate(166 158)"><g stroke-width="2.5" stroke-linejoin="round"><path d="M0 60V18l7-14 7 14v42z" fill="#3a86e0" stroke="#1a4585"/><path d="M20 60V12l7-14 7 14v48z" fill="#ffc93c" stroke="#a87708"/><path d="M40 60V18l7-14 7 14v42z" fill="#46ab5c" stroke="#1f5c2d"/><path d="M58 60V8h12v52z" fill="#ffe7a3" stroke="#a87708"/></g></g></g>',
 lunch:'<g clip-path="url(#schTop)"><g>'+OPIC('dinobox',192,58,82)+'</g></g>',
 bottle:'<g clip-path="url(#schSide)"><g>'+OPIC('bluebottle',250,128,82)+'</g></g>',
 umbrella:'<g clip-path="url(#schSide)"><g><path d="M109 142v-14q0-12 9-12t9 10" stroke="#66738a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M99 144q10-8 20 0l3 62H96z" fill="url(#hrPink)" stroke="#8f2453" stroke-width="3" stroke-linejoin="round"/><g fill="#fff"><circle cx="105" cy="158" r="3.5"/><circle cx="114" cy="170" r="3.5"/><circle cx="104" cy="184" r="3.5"/></g></g></g>',
 zip:'<g><path d="M118 134V82q0-40 40-40h84q40 0 40 40v52q0 26-28 26H146q-28 0-28-26z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="4"/><path d="M176 42q24-30 48 0" stroke="#8c1c28" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M136 82q64 20 128 0" stroke="#fff" stroke-width="4" stroke-dasharray="7 5" fill="none"/></g><g><rect x="186" y="142" width="28" height="34" rx="6" fill="#ffc93c" stroke="#a87708" stroke-width="3.5"/><path d="M194 160h12" stroke="#a87708" stroke-width="4" stroke-linecap="round"/></g>',
 bye:'<g>'+OPIC('schoolbus',0,196,94)+'</g><g>'+OPIC('schoolmum',302,170,104)+'</g>'+TSAY('Bye, Mum!',114,2,34)
};
const PBSTEPS=[
 {id:'bag',k:['bag'],s:'pop',i:'It is a school day! What do we need to carry our things?',m:['A red bag.','I need my red bag.','I need my big red school bag.']},
 {id:'book',k:['book'],s:'chop',i:'Today we have maths! What goes in the bag?',m:['My maths book.','I need my maths book.','I need my blue maths book today.']},
 {id:'pencils',k:['pencils','pencil'],s:'pop',i:'What do we need to write and draw?',m:['Some pencils.','I need some pencils.','I need some pencils to write with.']},
 {id:'lunch',k:['lunch','lunchbox'],s:'chop',i:'We will get hungry at break time! What do we need?',m:['My lunchbox.','Put in my lunchbox.','Put my dinosaur lunchbox in the bag.']},
 {id:'bottle',k:['bottle','water'],s:'pour',i:'And what if we get thirsty?',m:['My water bottle.','I need my water bottle.','My water bottle goes in the side pocket.']},
 {id:'umbrella',k:['umbrella'],s:'pop',i:'Look at those dark clouds! What should we take?',m:['An umbrella.','Take the pink umbrella.','I need an umbrella because it may rain.']},
 {id:'zip',k:['close','shut'],s:'clink',i:'Everything is in! What do we do with the bag now?',m:['Close the bag.','Now close the bag.','Now we can close the bag.']},
 {id:'bye',k:['bye','goodbye'],s:'cheerup',i:'Beep beep! The school bus is here. What do you say to Mum?',m:['Bye, Mum!','Bye, Mum! See you later!','Bye, Mum! See you after school!']}
];
/* the bag has a face: it opens its mouth for the next thing and smiles when it gets it (css/app.css, .pbFace) */
const PBFACE='<g class="pbFace"><g fill="#fff" stroke="#5c0f1a" stroke-width="2"><circle cx="180" cy="219" r="10"/><circle cx="220" cy="219" r="10"/></g><g class="pbEyes" fill="#1b1f33"><circle cx="181" cy="220" r="5"/><circle cx="221" cy="220" r="5"/></g><path class="pbSmile" d="M185 234q15 15 30 0" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/><g class="pbAah"><ellipse cx="200" cy="240" rx="12" ry="9.5" fill="#4a0a14" stroke="#fff" stroke-width="2.5"/><ellipse cx="200" cy="245" rx="7" ry="3.5" fill="#ff8fa0"/></g></g>';
/* cur = the thing he is asked for now: a faint picture of it blinks in the place where it will go */
const packbagSVG=(n,cur)=>oScene(PBCLIP+'<ellipse cx="200" cy="270" rx="120" ry="12" fill="#000" opacity=".14"/>'+oLayers(PBSTEPS,PB,n)+(cur&&cur!=='bye'?'<g class="ghost">'+PB[cur]+'</g>':'')+PBFACE);
const PBPIC={bag:'schoolbag',book:'mathsbook',lunch:'dinobox',bottle:'bluebottle',umbrella:'spotumbrella'};
const pbIcon=id=>PBPIC[id]?svg(PBPIC[id]):id==='pencils'?oIcon(PB,{pencils:'160 148 84 60'})(id):id==='zip'?HSIGN('#e8434f','<path d="M28 34h44q6 0 6 6v32q0 6-6 6H28q-6 0-6-6V40q0-6 6-6z" fill="#fff"/><path d="M38 34q12-22 24 0" stroke="#fff" stroke-width="6" fill="none"/><rect x="43" y="48" width="14" height="16" rx="3" fill="#ffc93c"/>'):HSIGN('#6c4ad6',HTALK);
/* a moving picture of why each thing is needed, in a thought bubble: it is the clue for what to say next */
const PBWHY={
 bag:'<g class="cwob">'+OPIC('dinobox',30,42,48)+OPIC('mathsbook',36,4,44)+OPIC('bluebottle',72,30,46)+'</g>'+OTXT(20,38,'?',30,'#e8434f'),
 book:'<rect x="8" y="12" width="104" height="64" rx="5" fill="#2f7a55" stroke="#9a6136" stroke-width="6"/>'+OTXT(50,52,'1 + 2 =',21,'#fff')+'<g class="chop">'+OTXT(97,53,'?',26,'#ffe99a')+'</g>',
 pencils:'<g transform="rotate(-4 60 45)"><rect x="24" y="5" width="72" height="80" rx="4" fill="#fff" stroke="#8a93a6" stroke-width="3"/><path d="M34 68h52M34 77h34" stroke="#b9d4f5" stroke-width="3"/><path class="cblink" d="'+OSTARP(60,36,22)+'" fill="none" stroke="#6c4ad6" stroke-width="3" stroke-dasharray="5 5"/></g>',
 lunch:'<path d="M14 18v16q0 8 6 8t6-8V18M20 18v58" stroke="#66738a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M102 76V18q-10 8-8 30h8" stroke="#66738a" stroke-width="4" fill="#c3cad6" stroke-linejoin="round"/><g class="cwob"><circle cx="60" cy="47" r="32" fill="#fff" stroke="#3a86e0" stroke-width="4"/><circle cx="60" cy="47" r="23" fill="#eef6ff"/><circle cx="51" cy="41" r="4" fill="#1b1f33"/><circle cx="69" cy="41" r="4" fill="#1b1f33"/><ellipse cx="60" cy="56" rx="9" ry="7" fill="#8c1c28"/><path d="M55 58h10v7q-5 5-10 0z" fill="#ff8fa0"/></g>',
 bottle:'<g class="cspin" stroke="#ff9f1c" stroke-width="5" stroke-linecap="round">'+[0,45,90,135,180,225,270,315].map(a=>'<path d="M94 5v-6" transform="rotate('+a+' 94 26)"/>').join('')+'</g><circle cx="94" cy="26" r="14" fill="#ffd23f" stroke="#ff9f1c" stroke-width="3"/><circle cx="46" cy="52" r="31" fill="#ffb38a" stroke="#c9683a" stroke-width="3"/><path d="M31 46q5-6 10 0M51 46q5-6 10 0" stroke="#1b1f33" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M34 58h24q-2 9-12 9t-12-9z" fill="#8c1c28"/><path d="M42 61h11v12q-5.5 6-11 0z" fill="#ff8fa0" stroke="#d85f74" stroke-width="1.5"/><g class="cdrip" fill="#5db4ee" stroke="#2f86c4" stroke-width="1.5"><path d="M20 28q7 9 0 13q-7-4 0-13z"/><path d="M76 48q7 9 0 13q-7-4 0-13z"/></g>',
 umbrella:'<g class="crain" stroke="#3a86e0" stroke-width="5" stroke-linecap="round"><path d="M32 54l-4 10M54 56l-4 10M76 54l-4 10M96 56l-4 10M42 70l-4 10M64 72l-4 10M86 70l-4 10"/></g><g fill="#66738a" stroke="#454f63" stroke-width="3"><path d="M26 50q-18 0-16-15t18-13q6-18 26-16t24 16q24-4 28 12t-16 16z"/></g>',
 zip:'<g transform="translate(-6 -8) scale(.33)"><g transform="translate(0 0)">'+PB.bag+'</g></g><g class="chop">'+OPIC('mathsbook',36,2,28)+'</g><g class="chop c2">'+OPIC('dinobox',60,6,26)+'</g><path class="cdrip" d="M104 18v38m-11-12l11 13l11-13" stroke="#46ab5c" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 bye:'<path d="M4 81h112" stroke="#8a93a6" stroke-width="5" stroke-linecap="round"/><g class="cdrive">'+OPIC('schoolbus',30,20,70)+'</g><g class="chop">'+OTXT(60,21,'Beep beep!',17,'#e8434f')+'</g>'
};
const pbPic=id=>id==='zip'?'<svg viewBox="104 14 192 176">'+PB.zip+'</svg>':id==='bye'?svg('schoolmum'):pbIcon(id);
const PBCUE={why:id=>'<svg viewBox="0 0 120 90" aria-hidden="true">'+PBWHY[id]+'</svg>',pic:pbPic};

/* ---- Design a Classroom ---- */
const CDDESK=(x,c)=>'<g><path d="M'+(x+10)+' 214v46M'+(x+82)+' 214v46" stroke="#633a1c" stroke-width="7" stroke-linecap="round"/><path d="M'+(x+6)+' 196h80l8 14H'+(x-2)+'z" fill="#e0a970" stroke="#633a1c" stroke-width="2.5" stroke-linejoin="round"/><rect x="'+(x-2)+'" y="209" width="96" height="12" rx="3" fill="url(#trBrn)" stroke="#633a1c" stroke-width="2.5"/><path d="M'+(x+28)+' 206l3-7h26l3 7z" fill="'+c+'" stroke="#fff" stroke-width="2"/></g>';
const CD={
 board:'<g><rect x="120" y="28" width="160" height="88" rx="5" fill="#2f7a55" stroke="#9a6136" stroke-width="8"/></g><g>'+OTXT(200,66,'Good morning!',20,'#fff')+OTXT(200,96,'1 + 2 = 3',19,'#ffe99a')+'</g><g><rect x="136" y="117" width="128" height="7" rx="3" fill="#c98a4a"/><rect x="150" y="112" width="16" height="5" rx="2" fill="#fff"/><rect x="172" y="112" width="12" height="5" rx="2" fill="#ffd0e4"/></g>',
 desks:CDDESK(106,'#3a86e0')+CDDESK(208,'#e8434f'),
 clock:'<g><circle cx="342" cy="52" r="27" fill="#fff" stroke="#3a86e0" stroke-width="7"/>'+[0,90,180,270].map(a=>'<path d="M342 31v5" stroke="#2a2550" stroke-width="3" transform="rotate('+a+' 342 52)"/>').join('')+'</g><g><path d="M342 52V38M342 52l-10 6" stroke="#2a2550" stroke-width="4" stroke-linecap="round"/></g>',
 books:'<g><rect x="306" y="98" width="84" height="106" rx="4" fill="#9a6136" stroke="#633a1c" stroke-width="3"/><rect x="313" y="105" width="70" height="42" fill="#633a1c"/><rect x="313" y="154" width="70" height="42" fill="#633a1c"/></g><g>'+[['#e8434f',316,34],['#ffc93c',327,30],['#3a86e0',338,36],['#46ab5c',349,28],['#8a5ce0',360,34],['#f0609f',371,31]].map(([c,x,h])=>'<rect x="'+x+'" y="'+(147-h)+'" width="9" height="'+h+'" fill="'+c+'"/>').join('')+'</g><g>'+[['#1fb5a3',316,32],['#ff8f2e',327,36],['#f0609f',338,29],['#3a86e0',349,35],['#ffc93c',360,30],['#e8434f',371,34]].map(([c,x,h])=>'<rect x="'+x+'" y="'+(196-h)+'" width="9" height="'+h+'" fill="'+c+'"/>').join('')+'</g>',
 corner:'<g><ellipse cx="346" cy="268" rx="50" ry="16" fill="#ffd0e4" stroke="#f0609f" stroke-width="4"/></g><g><path d="M310 264q-6-52 34-52t38 52q-36 14-72 0z" fill="url(#hrTeal)" stroke="#0d7468" stroke-width="3"/><path d="M322 236q22 14 46-2" stroke="#0d7468" stroke-width="3" fill="none"/></g>',
 fish:'<g><rect x="12" y="204" width="84" height="54" rx="4" fill="url(#trBrn)" stroke="#633a1c" stroke-width="3"/><path d="M54 206v50" stroke="#633a1c" stroke-width="3"/><circle cx="47" cy="230" r="3" fill="#ffc93c"/><circle cx="61" cy="230" r="3" fill="#ffc93c"/></g><g><rect x="16" y="142" width="76" height="62" rx="6" fill="#dff4ff" stroke="#66738a" stroke-width="4"/><path d="M19 156h70v42q0 4-4 4H23q-4 0-4-4z" fill="#5db4ee"/><path d="M20 196h68v6H20z" fill="#e6d3a0"/><path d="M30 196q-6-14 0-24M38 196q6-10 0-18" stroke="#3f9e54" stroke-width="4" fill="none" stroke-linecap="round"/></g><g>'+OPIC('clownfish',46,152,38)+'</g>',
 art:'<g><g transform="rotate(-4 56 54)">'+OPIC('rainbowart',8,28,48)+'</g></g><g><rect x="62" y="34" width="42" height="36" fill="#fff" stroke="#ffc93c" stroke-width="4"/>'+OPIC('cat',68,36,31)+'</g><g><rect x="30" y="82" width="46" height="36" fill="#fff" stroke="#46ab5c" stroke-width="4"/>'+OPIC('rocket',38,84,31)+'</g>',
 kids:'<g>'+SCHAT(94,122,.6,SCHFIG(Object.assign({},SCHA,{arms:'wave'})))+'</g><g>'+SCHAT(196,122,.6,SCHFIG(Object.assign({},SCHB,{arms:'wave'})))+'</g>'
};
const CDSTEPS=[
 {id:'board',k:['board'],s:'chop',i:'This classroom is empty! Where will the teacher write?',m:['On a board.','We need a green board.','We need a big green board here.']},
 {id:'desks',k:['desks','desk'],s:'chop',i:'Where will the kids do their work?',m:['Two desks.','We need two desks.','We need two desks for the kids.']},
 {id:'clock',k:['clock'],s:'ding',i:'Tick tock! How will we know it is lunch time?',m:['Add a clock.','Put a clock up there.','Put a round clock on the wall.']},
 {id:'books',k:['books','book','shelf'],s:'chop',i:'What do we put on the shelf, so we can read?',m:['Lots of books.','Put books on the shelf.','Put lots of books on the shelf.']},
 {id:'corner',k:['chair','seat'],s:'pop',i:'Reading is cosy when you sit on something soft! What do we need?',m:['A soft chair.','Add a big soft chair.','I want a soft chair to read in.']},
 {id:'fish',k:['fish'],s:'pour',i:'Blub, blub! Our class wants a pet. What pet can we have?',m:['A pet fish.','We can have a fish.','We can have an orange pet fish.']},
 {id:'art',k:['pictures','picture','paintings'],s:'pop',i:'That wall looks a bit boring! What can we put on it?',m:['Our pictures.','Put up our pictures.','Put our pictures up on the wall.']},
 {id:'kids',k:['come','in','inside'],s:'cheerup',i:'Knock knock! The kids are at the door. What do you say?',m:['Come in, everyone!','Hello, please come in!','Come in and see our new classroom!']}
];
const CDVB={board:'112 20 176 108',desks:'98 186 210 80',clock:'308 18 68 68',books:'300 92 96 118',corner:'292 206 108 82',fish:'8 136 92 126',art:'2 24 108 100'};
/* the kids sit behind their desks, so they are drawn first */
const classdesignSVG=n=>oScene('<rect width="400" height="300" rx="18" fill="#fff4d8"/><path d="M0 190h400v92q0 18-18 18H18q-18 0-18-18z" fill="#dcae78"/><path d="M0 190h400" stroke="#b9863a" stroke-width="5"/><path d="M0 226h400M0 262h400" stroke="#cb9a62" stroke-width="2.5"/>'+heroLayer(CDSTEPS,CD,n,'kids')+oLayers(CDSTEPS.filter(d=>d.id!=='kids'),CD,n));
const cdIcon=id=>id==='kids'?HSIGN('#6c4ad6',HTALK):oIcon(CD,CDVB)(id);

/* ---- Lunch Tray ---- */
const LTCHILLI='<path d="M34 40q30-8 40 14q4 12-2 24q-4-18-20-20q-16-2-18-18z" fill="#e8434f" stroke="#8c1c28" stroke-width="3" stroke-linejoin="round"/><path d="M36 40q-8-2-8-12" stroke="#3f9e54" stroke-width="6" fill="none" stroke-linecap="round"/>';
const LT={
 tray:'<g><rect x="44" y="86" width="250" height="184" rx="24" fill="url(#trBlue)" stroke="#1a4585" stroke-width="5"/></g><g fill="#d8ebff" stroke="#1a4585" stroke-width="3"><rect x="60" y="102" width="116" height="74" rx="16"/><circle cx="234" cy="140" r="41"/><rect x="60" y="188" width="92" height="66" rx="16"/><rect x="164" y="192" width="114" height="62" rx="16"/></g>',
 rice:'<g><path d="M70 166q2-54 48-54t48 54q-48 10-96 0z" fill="#fff" stroke="#c3cad6" stroke-width="3"/></g><g fill="none" stroke="#c3cad6" stroke-width="3" stroke-linecap="round"><path d="M92 146l6-4M110 130l7 2M126 148l6-4M140 138l5 4M104 158l6 1M124 122l6-1M84 158l5-3M144 158l6-2"/></g>',
 dal:'<g><circle cx="234" cy="140" r="33" fill="#f0a52e" stroke="#b9751a" stroke-width="3"/><path d="M212 130q10-12 24-12" stroke="#ffd98a" stroke-width="5" fill="none" stroke-linecap="round"/></g><g fill="#5bb873"><path d="M228 144q6-10 12 0q-6 8-12 0zM246 130q6-6 10 2q-6 6-10-2zM218 156q6-6 10 2q-6 6-10-2z"/></g>',
 roti:'<g><circle cx="106" cy="220" r="29" fill="#f3d6a0" stroke="#b9863a" stroke-width="3"/></g><g fill="#b9763a" opacity=".4"><ellipse cx="94" cy="209" rx="9" ry="5" transform="rotate(-25 94 209)"/><ellipse cx="116" cy="216" rx="6" ry="9" transform="rotate(20 116 216)"/><ellipse cx="102" cy="233" rx="10" ry="5" transform="rotate(12 102 233)"/><ellipse cx="85" cy="224" rx="4" ry="6"/></g>',
 chilli:'<g><circle cx="350" cy="122" r="33" fill="#fff" stroke="#e8434f" stroke-width="7"/><g transform="translate(318 90) scale(.62)">'+LTCHILLI+'</g><path d="M328 144l44-44" stroke="#e8434f" stroke-width="7" stroke-linecap="round"/></g>'+TSAY('No, thank you!',152,240,42),
 banana:'<g>'+OPIC('banana',182,177,78)+'</g>',
 water:'<g>'+OPIC('water',302,176,88)+'</g>',
 sit:'<g><rect x="2" y="2" width="396" height="80" rx="16" fill="#fff4e4" stroke="#f0b67c" stroke-width="3"/></g><g>'+SCHAT(296,4,.52,'<clipPath id="schSit"><path d="M0 0h200v146H0z"/></clipPath><g clip-path="url(#schSit)">'+SCHFIG(Object.assign({},SCHC,{arms:'wave'}))+'</g>')+'</g>'+'<g><rect x="268" y="66" width="126" height="12" rx="4" fill="url(#trBrn)" stroke="#633a1c" stroke-width="2.5"/></g>'+TSAY('Can I sit here?',164,30,22)
};
const LTSTEPS=[
 {id:'tray',k:['tray'],s:'clink',i:'It is lunch time in the canteen! What do we take first?',m:['Take a tray.','First, take a tray.','First, I take a blue tray.']},
 {id:'rice',k:['rice'],s:'pop',i:'The cook says: What would you like?',m:['Rice, please.','Can I have rice, please?','Can I have some white rice, please?']},
 {id:'dal',k:['dal','dhal','doll'],s:'pour',i:'Mmm, something hot and yellow! What do you ask for?',m:['Dal, please.','Can I have dal, please?','Can I have some hot dal, please?']},
 {id:'roti',k:['roti','rotis'],s:'pop',i:'It is round and flat, and you dip it in the dal! What is it?',m:['A roti, please.','I want a roti, please.','Can I have one soft roti, please?']},
 {id:'chilli',k:['no'],s:'ding',i:'Oh, those chillies are very hot! The cook says: Do you want some?',m:['No, thank you.','No chillies for me, please.','No, thank you, I don’t like chillies.']},
 {id:'banana',k:['banana'],s:'pop',i:'What fruit do you want?',m:['A banana, please.','I want a banana, please.','Can I have a yellow banana, please?']},
 {id:'water',k:['water','drink'],s:'pour',i:'And what do you want to drink?',m:['Some water, please.','I want some water, please.','Can I have a glass of water, please?']},
 {id:'sit',k:['sit'],s:'cheerup',i:'Your lunch is ready! Look, there is a kid at a table. What can you ask?',m:['Can I sit here?','Hi! Can I sit here?','Hi! Can I sit here with you?']}
];
const LTVB={tray:'38 80 262 196',rice:'62 104 112 72',dal:'196 102 76 76',roti:'72 186 68 68'};
const schoollunchSVG=n=>oScene('<ellipse cx="200" cy="276" rx="170" ry="13" fill="#000" opacity=".14"/>'+LTSTEPS.map((d,i)=>'<g class="dg'+(i<n?' on':'')+'" data-d="'+d.id+'">'+LT[d.id]+'</g>').join(''));
const ltIcon=id=>id==='chilli'?'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#fff" stroke="#e8434f" stroke-width="8"/>'+LTCHILLI+'<path d="M22 78L78 22" stroke="#e8434f" stroke-width="8"/></svg>':id==='banana'||id==='water'?svg(id):id==='sit'?HSIGN('#6c4ad6',HTALK+OTXT(50,60,'?',36,'#6c4ad6')):oIcon(LT,LTVB)(id);

const SCHOOLBUILDS={
 packbag:{steps:PBSTEPS,svg:packbagSVG,icon:pbIcon,cue:PBCUE,bg:()=>schoolScene('home'),wide:1,done:[['Hooray! You are ready for school!','Your bag is packed!'],'Have a great day at school!']},
 classdesign:{steps:CDSTEPS,svg:classdesignSVG,icon:cdIcon,bg:()=>schoolScene('class'),wide:1,done:[['Our classroom is ready!','What a lovely classroom!'],'I want to sit in the reading corner!']},
 schoollunch:{steps:LTSTEPS,svg:schoollunchSVG,icon:ltIcon,bg:()=>schoolScene('canteen'),wide:1,done:[['Yum! Your lunch is ready!','What a tasty lunch!'],'Yes, come and sit with me!']}
};
/* the same steps in 2, 3, 4 and 5 words, for the words-per-sentence setting; each line keeps a word from the step's k list */
const SCHOOLLEN={
 packbag:{bag:['Red bag.','My red bag.','I need my bag.','I need my red bag.'],book:['Maths book.','My maths book.','I need my book.','I need my maths book.'],pencils:['My pencils.','I need pencils.','I need some pencils.','I need my new pencils.'],lunch:['My lunchbox.','My dinosaur lunchbox.','I need my lunchbox.','I need my dinosaur lunchbox.'],bottle:['Water bottle.','My water bottle.','I need my bottle.','I need my water bottle.'],umbrella:['My umbrella.','My pink umbrella.','I need my umbrella.','I need my pink umbrella.'],zip:['Close it.','Close the bag.','Now close the bag.','I can close the bag.'],bye:['Bye, Mum!','Bye bye, Mum!','Bye, Mum! Love you!','Bye, Mum! See you later!']},
 classdesign:{board:['Green board.','A green board.','We need a board.','We need a green board.'],desks:['Two desks.','Add two desks.','We need two desks.','We need two big desks.'],clock:['A clock.','Add a clock.','Add a round clock.','Put a clock up there.'],books:['Some books.','Lots of books.','We need some books.','Put books on the shelf.'],corner:['Soft chair.','A soft chair.','Add a soft chair.','Add a big soft chair.'],fish:['A fish!','A pet fish!','We want a fish.','We can have a fish.'],art:['Our pictures.','Add our pictures.','Put up our pictures.','Put our pictures up there.'],kids:['Come in!','Come in, everyone!','Hello, please come in!','Hello, everyone, please come in!']},
 schoollunch:{tray:['A tray.','Take a tray.','Take a blue tray.','First, take a blue tray.'],rice:['Rice, please.','Some rice, please.','I want rice, please.','Can I have rice, please?'],dal:['Dal, please.','Some dal, please.','I want dal, please.','Can I have dal, please?'],roti:['Roti, please.','One roti, please.','I want roti, please.','Can I have roti, please?'],chilli:['No, thanks.','No, thank you.','No chillies for me.','No chillies for me, please.'],banana:['Banana, please.','A banana, please.','A yellow banana, please.','I want a banana, please.'],water:['Water, please.','Some water, please.','Some cold water, please.','I want some water, please.'],sit:['Sit here?','Can I sit?','Can I sit here?','Hi! Can I sit here?']}
};

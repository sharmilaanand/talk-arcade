/* Speech Mantra: Train Explorer build worlds: build a train, lay the tracks, build a station, train driver and metro map
   Uses the scene helpers (OPIC, OTXT, oScene, oLayers, oIcon) of js/themes/ocean/builds.js, which loads first.
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */

/* ---- Build a Train: the engine is at the front (left) and every coach joins at the back ---- */
const TCOACH=(x,w,paint,edge)=>'<g><path d="M'+(x-9)+' 232h12" stroke="#232d45" stroke-width="7" stroke-linecap="round"/><rect x="'+x+'" y="170" width="'+w+'" height="68" rx="8" fill="url(#'+paint+')" stroke="'+edge+'" stroke-width="2.5"/><rect x="'+(x-4)+'" y="162" width="'+(w+8)+'" height="12" rx="6" fill="#3b4a66"/><path d="M'+(x+2)+' 222h'+(w-4)+'" stroke="#fff" stroke-width="5" opacity=".7"/></g><g>'+[0,1,2].map(i=>TWIN(x+7+i*(w-12)/3,182,(w-12)/3-5,26)).join('')+'</g><g>'+TWHEEL(x+18,244,11)+TWHEEL(x+w-18,244,11)+'</g>';
const BT={
 engine:'<g><path d="M8 248l24-26v26z" fill="#ffc93c" stroke="#a87708" stroke-width="2.5" stroke-linejoin="round"/><path d="M44 172l-6-34h28l-6 34z" fill="url(#trDark)"/><rect x="33" y="132" width="38" height="9" rx="4" fill="#ffc93c"/><path d="M76 172q0-16 11-16t11 16z" fill="#ffc93c"/><rect x="24" y="168" width="86" height="58" rx="17" fill="url(#trRed)"/><path d="M52 170v54M80 170v54" stroke="#ffd76a" stroke-width="5"/></g><g><rect x="98" y="142" width="46" height="92" rx="5" fill="url(#trRed)"/><rect x="92" y="132" width="58" height="13" rx="6" fill="url(#trDark)"/><rect x="106" y="154" width="30" height="32" rx="5" fill="#cdeeff" stroke="#2a2550" stroke-width="2.5"/><rect x="24" y="222" width="122" height="13" rx="4" fill="#232d45"/></g><g>'+TWHEEL(46,244,13)+TWHEEL(80,244,13)+TWHEEL(122,240,18)+'<path d="M46 244h76" stroke="#ffd76a" stroke-width="5" stroke-linecap="round"/></g>',
 bluecoach:TCOACH(158,74,'trBlue','#1f56a8'),
 yellowcoach:TCOACH(242,74,'trYel','#b87c06'),
 wagon:'<g><path d="M317 232h12" stroke="#232d45" stroke-width="7" stroke-linecap="round"/><rect x="326" y="200" width="66" height="38" rx="5" fill="url(#trGrn)" stroke="#205c30" stroke-width="2.5"/><path d="M342 202v34M359 202v34M376 202v34" stroke="#205c30" stroke-width="2.5"/></g><g>'+TWHEEL(342,244,11)+TWHEEL(376,244,11)+'</g><g><g>'+OPIC('suitcase',327,162,40)+'</g><rect x="366" y="180" width="24" height="20" rx="4" fill="#c98a4a" stroke="#7a4c2b" stroke-width="2.5"/><path d="M378 180v20" stroke="#7a4c2b" stroke-width="2.5"/></g>',
 headlight:'<g><path d="M22 184L-2 164v52l24-20z" fill="#fff59a" opacity=".85"/></g><g><circle cx="26" cy="190" r="10" fill="#fffbd0" stroke="#d99400" stroke-width="4"/></g>',
 crew:'<g><path d="M108 186q0-13 13-13t13 13z" fill="#1f56a8"/><circle cx="121" cy="166" r="9" fill="#c98a5a"/><path d="M110 163q1-10 11-10t11 10z" fill="#1f3f7a"/><path d="M107 163h16" stroke="#1b2440" stroke-width="3" stroke-linecap="round"/><circle cx="117" cy="167" r="1.6" fill="#1b1f33"/><path d="M114 171q3 2 6 0" stroke="#7a2e2e" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>',
 choo:TPUFF(56,112,13)+TPUFF(80,88,17)+TPUFF(114,62,21)+'<g><path d="M152 58h120q12 0 12 12v28q0 12-12 12h-104l-20 14 6-18q-14-4-14-14V70q0-12 12-12z" fill="#fff" stroke="#6c4ad6" stroke-width="3.5"/>'+OTXT(214,93,'Choo choo!',23)+'</g>'
};
const BTSTEPS=[
 {id:'engine',k:['engine'],s:'chop',i:'Let’s build a train! What goes at the front?',m:['A red engine.','I want a red engine.','I want a red engine at the front.']},
 {id:'bluecoach',k:['blue','coach'],s:'clink',i:'Now the people need seats. What comes next?',m:['A blue coach.','Add a blue coach, please.','Next, please add a long blue coach.']},
 {id:'yellowcoach',k:['yellow','coach'],s:'clink',i:'More people are coming! We need one more.',m:['A yellow coach.','I want a yellow coach.','I want a yellow coach behind the blue one.']},
 {id:'wagon',k:['wagon','bags'],s:'chop',i:'Where do all the bags go?',m:['A green wagon.','Add a wagon for bags.','Add a green wagon for all the bags.']},
 {id:'headlight',k:['light','lights'],s:'ding',i:'It is getting dark. What does our train need?',m:['A bright light.','Add a light in front.','Add a bright light to see the track.']},
 {id:'crew',k:['driver'],s:'pop',i:'Our train is nearly ready. Who drives it?',m:['Here’s the driver.','The driver sits in front.','The driver sits in front and holds on.']},
 {id:'choo',k:['choo','choo choo','chew'],s:'choo',i:'All ready! What does our train say?',m:['Choo choo!','The train says choo choo!','Off we go! The train says choo choo!']}
];
const BTVB={engine:'0 126 156 136',bluecoach:'144 152 96 110',yellowcoach:'228 152 96 110',wagon:'312 156 88 104',headlight:'-6 158 46 64',crew:'100 148 42 42'};
const TRAILS='<path d="M0 266h400" stroke="#8a5a35" stroke-width="11" stroke-dasharray="11 11"/><path d="M0 258h400" stroke="#66738a" stroke-width="6"/>';
const buildtrainSVG=n=>oScene(TRAILS+oLayers(BTSTEPS,BT,n));

/* ---- Lay the Tracks: seen from above, from the village on the left to the station ---- */
const TLAY=d=>'<g><path d="'+d+'" stroke="#d9c49a" stroke-width="30" fill="none"/><path d="'+d+'" stroke="#66738a" stroke-width="17" fill="none"/><path d="'+d+'" stroke="#d9c49a" stroke-width="10" fill="none"/><path d="'+d+'" stroke="#8a5a35" stroke-width="22" stroke-dasharray="5 9" fill="none"/></g>';
const TTREE=(x,y,s)=>'<g><circle cx="'+x+'" cy="'+y+'" r="'+s+'" fill="#3d9455"/><circle cx="'+(x-s*.3)+'" cy="'+(y-s*.3)+'" r="'+(s*.55)+'" fill="#5bb873"/></g>';
/* a train seen from above: its nose points up at angle 0; extra coaches trail behind */
const TTOP=(x,y,a,extra)=>'<g><g transform="translate('+x+' '+y+') rotate('+a+')"><rect x="-10" y="12" width="20" height="26" rx="4" fill="url(#trYel)" stroke="#a87708" stroke-width="2"/><path d="M-5 17v16M5 17v16" stroke="#fff" stroke-width="2.5" opacity=".7"/><path d="M-11 8V-10Q-11-26 0-26T11-10V8z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="2.5"/><rect x="-7" y="-13" width="14" height="8" rx="3" fill="#cdeeff" stroke="#2a2550" stroke-width="1.5"/><circle cx="0" cy="-20" r="3" fill="#ffd23f"/>'+(extra||'')+'</g></g>';
const TK={
 straight:TLAY('M4 246H96'),
 curve:TLAY('M95 246q41 0 41-48q0-48 40-48'),
 bridge:'<g><path d="M172 150h92" stroke="#8c1c28" stroke-width="42"/><path d="M172 150h92" stroke="#e8434f" stroke-width="36"/></g>'+TLAY('M172 150h92').replace(/stroke-width="30"/,'stroke-width="24"')+'<g><path d="M176 130h84M176 170h84" stroke="#fff" stroke-width="4" stroke-dasharray="3 9"/></g>',
 tunnel:TLAY('M262 150h84')+'<g><path d="M268 184q-4-86 38-94q44 6 40 94z" fill="#6f8f7a" stroke="#4d6b58" stroke-width="3"/><path d="M290 104l16-14 18 16-10-1-8 8-8-9z" fill="#fff"/><path d="M268 184v-22a16 16 0 0 1 32 0v22z" fill="#141a30" stroke="#c3cad6" stroke-width="5"/></g>',
 signal:'<g><path d="M66 218v-34" stroke="#66738a" stroke-width="6"/><rect x="54" y="140" width="24" height="48" rx="9" fill="#232d45" stroke="#66738a" stroke-width="2.5"/></g><g><circle cx="66" cy="153" r="7.5" fill="#6b2430"/><circle cx="66" cy="174" r="8" fill="#3ddc6c"/></g>',
 station:TLAY('M345 150q24 0 24 30v56')+'<g>'+OPIC('station',256,194,96)+'</g>',
 go:'<g>'+TTOP(369,196,180)+'</g><g>'+[[352,120],[386,132],[338,176]].map(([x,y])=>'<path d="M'+x+' '+(y-9)+'l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#ffd23f" stroke="#d99400" stroke-width="1.2"/>').join('')+'</g>'
};
const TKSTEPS=[
 {id:'straight',k:['straight'],s:'chop',i:'Our train wants to go to the station! Which piece is first?',m:['A straight piece.','First, a straight piece.','First, we need a long straight piece.']},
 {id:'curve',k:['curve','curved','bend','turn'],s:'chop',i:'There is a pond in front! We have to go around it.',m:['Then, a curve.','Next, add a curved piece.','Next, a curved piece to go around the pond.']},
 {id:'bridge',k:['bridge'],s:'chop',i:'A river! How do we get across?',m:['Build a bridge.','Build a bridge over it.','We need a red bridge over the river.']},
 {id:'tunnel',k:['tunnel'],s:'blend',i:'A mountain is in the way! How do we get through?',m:['Dig a tunnel.','Dig a tunnel through it.','We need a dark tunnel through the mountain.']},
 {id:'signal',k:['signal','light'],s:'ding',i:'How does the driver know when to go?',m:['Add a signal.','Put a signal by the track.','The signal tells the driver when to go.']},
 {id:'station',k:['station'],s:'chop',i:'Where does our track end?',m:['At the station.','It ends at the station.','Last, the track ends at the station.']},
 {id:'go',k:['train','works','go','goes'],s:'choo',i:'The track is finished! What happens now?',m:['Here comes the train!','The train goes to the station.','The train goes all the way to the station!']}
];
const TKVB={straight:'0 226 100 40',curve:'90 126 92 140',bridge:'166 122 104 56',tunnel:'256 82 96 106',signal:'44 134 44 88',station:'250 190 108 104',go:'346 156 46 70'};
const tracksSVG=n=>oScene('<rect width="400" height="300" rx="18" fill="#a6dc8e"/><path d="M204 0q-14 40 6 80t2 80 0 80 4 60h34q-6-30 0-62t-2-78 2-80-8-80z" fill="#5db4ee"/><g stroke="#bfe6ff" stroke-width="3" fill="none" stroke-linecap="round"><path d="M216 60q6-5 12 0t12 0M222 214q6-5 12 0t10 0M214 280q6-5 12 0t12 0"/></g>'+
 '<ellipse cx="172" cy="236" rx="27" ry="19" fill="#5db4ee" stroke="#e6d3a0" stroke-width="4"/><path d="M162 236q5-4 10 0t10 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>'+
 '<g><path d="M20 206l22-20 22 20z" fill="#e8434f"/><rect x="26" y="205" width="32" height="18" fill="#fff1d6"/><rect x="37" y="210" width="10" height="13" fill="#8a5a35"/></g>'+
 TTREE(28,60,17)+TTREE(62,44,13)+TTREE(110,78,16)+TTREE(150,40,14)+TTREE(286,34,13)+TTREE(110,282,10)+TTREE(20,120,12)+
 /* the mountain waits in the way until the tunnel goes through it */
 (n<4?'<path d="M268 184q-4-86 38-94q44 6 40 94z" fill="#6f8f7a" stroke="#4d6b58" stroke-width="3"/><path d="M290 104l16-14 18 16-10-1-8 8-8-9z" fill="#fff"/>':'')+
 oLayers(TKSTEPS,TK,n)+(n<7?TTOP(44,246,90).replace('<g>','<g class="ghost still">'):''));

/* ---- Build a Station ---- */
const ST2={
 floor:'<g><rect x="6" y="222" width="388" height="38" rx="5" fill="url(#trGrey)"/><path d="M6 228h388" stroke="#ffd23f" stroke-width="7"/></g>',
 building:'<g><rect x="70" y="124" width="238" height="98" fill="#ffe3b3" stroke="#b9863a" stroke-width="3"/></g><g><path d="M48 128l36-46h210l36 46z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="3.5" stroke-linejoin="round"/><path d="M58 116h262M68 102h242" stroke="#8c1c28" stroke-width="2" opacity=".45"/></g><g><path d="M168 222v-40a21 21 0 0 1 42 0v40z" fill="#7a4c2b"/><path d="M189 162v60" stroke="#5f3714" stroke-width="3"/></g>',
 bigclock:'<g><rect x="164" y="38" width="50" height="64" rx="5" fill="#ffe3b3" stroke="#b9863a" stroke-width="3"/><path d="M156 42l33-28 33 28z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="3" stroke-linejoin="round"/></g><g><circle cx="189" cy="70" r="19" fill="#fff" stroke="#2a2550" stroke-width="4"/><path d="M189 70V58M189 70l8 5" stroke="#2a2550" stroke-width="3.5" stroke-linecap="round"/></g>',
 counter:'<g><rect x="82" y="146" width="70" height="76" rx="4" fill="#1f56a8"/><rect x="90" y="166" width="54" height="30" rx="4" fill="#fff6d6" stroke="#133a75" stroke-width="2.5"/><circle cx="117" cy="181" r="8" fill="#c98a5a"/><path d="M107 179q1-10 10-10t10 10q-10-4-20 0z" fill="#2a1d16"/><path d="M104 196q2-8 13-8t13 8z" fill="#46ab5c"/><rect x="78" y="196" width="78" height="8" rx="3" fill="#ffc93c"/></g><g>'+OTXT(117,161,'TICKETS',14,'#fff')+'</g>',
 benches:[222,272].map(x=>'<g><rect x="'+x+'" y="180" width="42" height="13" rx="4" fill="#3a86e0"/><rect x="'+(x-2)+'" y="198" width="46" height="9" rx="4" fill="#2a6ac0"/><path d="M'+(x+5)+' 206v17M'+(x+37)+' 206v17M'+(x+5)+' 192v8M'+(x+37)+' 192v8" stroke="#3b4a66" stroke-width="4.5"/></g>').join(''),
 namesign:'<g><path d="M340 222v-68M384 222v-68" stroke="#66738a" stroke-width="6"/></g><g><rect x="328" y="130" width="68" height="42" rx="6" fill="#ffd23f" stroke="#2a2550" stroke-width="3.5"/>'+OTXT(362,148,'TALK',15)+OTXT(362,165,'TOWN',15)+'</g>',
 train:'<g>'+OTRAINSIDE()+'</g>'
};
function OTRAINSIDE(){const c=(x,p,e)=>'<rect x="'+x+'" y="236" width="70" height="44" rx="6" fill="url(#'+p+')" stroke="'+e+'" stroke-width="2.5"/>'+[0,1,2].map(i=>TWIN(x+7+i*20,243,15,16)).join('')+TWHEEL(x+16,284,8)+TWHEEL(x+54,284,8);
 return '<rect x="26" y="236" width="68" height="42" rx="14" fill="url(#trRed)"/><rect x="72" y="222" width="36" height="58" rx="5" fill="url(#trRed)"/><rect x="67" y="216" width="46" height="9" rx="4" fill="#232d45"/>'+TWIN(80,232,20,18)+'<rect x="38" y="218" width="13" height="20" fill="#232d45"/><path d="M12 284l16-14v14z" fill="#ffc93c"/>'+TWHEEL(42,284,9)+TWHEEL(66,284,9)+TWHEEL(92,282,11)+c(120,'trBlue','#1f56a8')+c(198,'trYel','#b87c06')+c(276,'trGrn','#205c30')+'<path d="M106 276h16M188 276h12M266 276h12" stroke="#232d45" stroke-width="5"/>'}
const SNSTEPS=[
 {id:'floor',k:['platform'],s:'chop',i:'Let’s build a train station! Where will people stand?',m:['Add a platform.','First, add a long platform.','First, add a long platform for the people.']},
 {id:'building',k:['roof','building'],s:'chop',i:'Oh, it might rain! What do we need?',m:['Add a red roof.','Add a big red roof.','Build a house with a big red roof.']},
 {id:'bigclock',k:['clock'],s:'ding',i:'How do people know the time?',m:['Add a big clock.','Put a clock on top.','Put a big clock on top of the roof.']},
 {id:'counter',k:['ticket','tickets','counter'],s:'pop',i:'Where do people buy tickets?',m:['At the ticket counter.','We need a ticket counter.','People buy tickets at the ticket counter.']},
 {id:'benches',k:['bench','benches'],s:'chop',i:'Everyone is tired of standing!',m:['Add two benches.','Add two blue benches, please.','Add two blue benches so people can sit.']},
 {id:'namesign',k:['sign'],s:'pop',i:'How do people know which station this is?',m:['Put up a sign.','Put up a yellow sign.','The yellow sign says the station’s name.']},
 {id:'train',k:['train'],s:'choo',i:'Listen! What is that sound?',m:['A train is coming!','The first train is coming!','Look, the first train is coming to our station!']}
];
const SNVB={building:'42 74 294 154',bigclock:'150 8 78 98',counter:'74 138 86 90',benches:'214 172 108 56',namesign:'322 122 80 104'};
const stationSVG=n=>oScene('<path d="M0 276h400" stroke="#8a5a35" stroke-width="13" stroke-dasharray="11 11"/><path d="M0 270h400M0 292h400" stroke="#66738a" stroke-width="5"/>'+oLayers(SNSTEPS,ST2,n));

/* ---- scenes where something travels: only the newest step's marks show. The traveller waits, then jumps to its next place
   with that step's layer. pos has one more entry than steps: [x,y,angle] before the first step and after each one ---- */
const tMove=(steps,art,pos,at)=>(n,cur)=>{const i=cur?n:n-1,d=steps[i],moved=pos[i+1].join()!==pos[i].join();
 return '<g class="dg'+(cur?'':' on')+'" data-d="'+d.id+'">'+(art[d.id]||'')+(moved?at(pos[i+1]):'')+'</g>'+(moved?(cur?'<g class="ghost still">'+at(pos[i])+'</g>':''):at(pos[i]))};

/* ---- Train Driver ---- */
const DRPOS=[[74,84,90],[128,84,90],[196,84,90],[196,84,90],[286,84,90],[352,152,180],[272,232,270],[128,232,270],[128,232,270]];
const TSAY=(t,w,x,y)=>'<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="36" rx="14" fill="#fff" stroke="#6c4ad6" stroke-width="3.5"/>'+OTXT(x+w/2,y+25,t,19)+'</g>';
const TCOW=(x,y)=>'<g><g transform="translate('+x+' '+y+')"><path d="M-9 6v11M-3 7v11M7 7v11M13 5v11" stroke="#3b2a20" stroke-width="3.5"/><ellipse cx="2" cy="0" rx="17" ry="10" fill="#fff" stroke="#8fa3b8" stroke-width="1.5"/><path d="M-6-7q8-3 9 4t-8 5zM9-4q7 0 5 7t-8 0z" fill="#3b2a20"/><circle cx="-17" cy="-6" r="7.5" fill="#fff" stroke="#8fa3b8" stroke-width="1.5"/><ellipse cx="-22" cy="-3" rx="4.5" ry="3.5" fill="#ffb3a7"/><circle cx="-17" cy="-8" r="1.6" fill="#1b1f33"/><path d="M-20-13l-3-5M-13-13l2-5" stroke="#8a5a35" stroke-width="2.5" stroke-linecap="round"/></g></g>';
const TLAMP=(x,y,red)=>'<g><path d="M'+x+' '+(y+24)+'v20" stroke="#66738a" stroke-width="6"/><rect x="'+(x-13)+'" y="'+(y-28)+'" width="26" height="54" rx="10" fill="#232d45" stroke="#fff" stroke-width="2.5"/><circle cx="'+x+'" cy="'+(y-13)+'" r="8.5" fill="'+(red?'#ff4a57':'#5c1f28')+'"/><circle cx="'+x+'" cy="'+(y+11)+'" r="8.5" fill="'+(red?'#1d5c33':'#3ddc6c')+'"/></g>';
const TFAST=(x,y)=>'<g><path d="M'+x+' '+(y-12)+'h-34M'+(x-8)+' '+y+'h-40M'+x+' '+(y+12)+'h-34" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>';
const TFOLK=(x,y,c)=>'<g><rect x="'+(x-9)+'" y="'+y+'" width="18" height="22" rx="7" fill="'+c+'"/><circle cx="'+x+'" cy="'+(y-7)+'" r="9" fill="#c98a5a"/><path d="M'+(x-10)+' '+(y-8)+'q1-10 10-10t10 10q-10-5-20 0z" fill="#2a1d16"/></g>';
const DR={
 go:TSAY('Off we go!',114,12,10),
 faster:TFAST(142,84),
 horn:'<g><path d="M236 70q10 14 0 28M248 62q16 22 0 44M260 54q22 30 0 60" stroke="#6c4ad6" stroke-width="5" fill="none" stroke-linecap="round"/></g>'+TSAY('Toot toot!',112,140,14)+TCOW(306,28),
 slow:TSAY('Nice and slow',146,130,18),
 stop:'<g><path d="M306 128h22l15 15v22l-15 15h-22l-15-15v-22z" transform="translate(-58 0)" fill="#e2323f" stroke="#fff" stroke-width="4"/>'+OTXT(259,160,'STOP',16,'#fff')+'</g>',
 again:TSAY('Green! Go!',116,176,166),
 arrive:TSAY('We are here!',134,150,154),
 doors:TFOLK(92,181,'#e8434f')+TFOLK(122,181,'#46ab5c')+TFOLK(152,181,'#8a5ce0')+TSAY('Thank you!',114,176,150)
};
const DRSTEPS=[
 {id:'go',k:['go','start'],s:'choo',i:'Good morning, driver! The light is green. What do we do?',m:['Go, train, go!','Let’s start the train now.','The light is green, so let’s go!']},
 {id:'faster',k:['fast','faster'],s:'blend',i:'The track is long and straight!',m:['Let’s go faster.','Make the train go faster.','The track is straight, so let’s go faster!']},
 {id:'horn',k:['horn','toot'],s:'choo',i:'Oh no, a cow is on the track! What do we do?',m:['Blow the horn.','Please blow the loud horn.','Blow the loud horn so the cow moves.']},
 {id:'slow',k:['slow','slowly'],s:'pour',i:'The track is bending. Careful, driver!',m:['Slow down, please.','Slow down at the bend.','Slow down, because the track is bending.']},
 {id:'stop',k:['stop'],s:'ding',i:'The signal is red! What do we do?',m:['Stop the train.','Please stop at the signal.','The signal is red, so we have to stop.']},
 {id:'again',k:['go','green'],s:'choo',i:'Look at the signal now!',m:['We can go.','It’s green, so let’s go.','The signal is green, so we can go now.']},
 {id:'arrive',k:['stop','station'],s:'ding',i:'I can see the station! What now?',m:['Stop right here.','Stop slowly at the station.','Slow down and stop at the station, please.']},
 {id:'doors',k:['open','door','doors'],s:'pop',i:'We are here! Everyone wants to get off.',m:['Open the doors.','Please open all the doors.','Open the doors and let everyone get off.']}
];
const drMove=tMove(DRSTEPS,DR,DRPOS,p=>TTOP(p[0],p[1],p[2]));
const driverSVG=(n,cur)=>{const red=cur==='stop'||(!cur&&n===5)||cur==='slow';
 return oScene('<rect width="400" height="300" rx="18" fill="#a6dc8e"/>'+TLAY('M0 84H312Q352 84 352 124V192Q352 232 312 232H60')+TTREE(40,40,15)+TTREE(84,136,17)+TTREE(150,150,14)+TTREE(216,136,16)+TTREE(380,284,12)+TTREE(250,282,11)+
  '<g><rect x="50" y="200" width="164" height="14" rx="4" fill="#dfe5ee" stroke="#a3aec2" stroke-width="2"/><path d="M52 211h160" stroke="#ffd23f" stroke-width="4"/>'+OPIC('station',2,146,70)+'</g>'+
  TLAMP(316,152,red)+(cur==='horn'?'<g class="ghost still">'+TCOW(290,80)+'</g>':'')+drMove(n,cur))};
const DRSIGN={go:['#3aa85a','<path d="M38 28l34 22-34 22z" fill="#fff"/>'],faster:['#3a86e0','<path d="M24 30l24 20-24 20M50 30l24 20-24 20" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'],
 horn:['#8a5ce0','<path d="M22 42h14l22-16v48L36 58H22z" fill="#fff"/><path d="M68 38q8 12 0 24M77 30q14 20 0 40" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>'],
 slow:['#f0a020',OTXT(50,60,'SLOW',26,'#fff')],stop:['#e2323f',OTXT(50,60,'STOP',26,'#fff')],arrive:['#e2323f',OTXT(50,60,'STOP',26,'#fff')],
 doors:['#1f56a8','<rect x="28" y="26" width="44" height="50" rx="4" fill="#fff"/><path d="M50 26v50" stroke="#1f56a8" stroke-width="4"/><path d="M44 50H33M38 44l-6 6 6 6M56 50h11M62 44l6 6-6 6" stroke="#1f56a8" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>']};
DRSIGN.again=DRSIGN.go;
const drIcon=id=>'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="'+DRSIGN[id][0]+'" stroke="#fff" stroke-width="5"/>'+DRSIGN[id][1]+'</svg>';

/* ---- Metro Map: from home to the zoo and back. Green line, change at the market, blue line ---- */
const MTSTOP=(x,y,t,tx,ty,big)=>'<g><circle cx="'+x+'" cy="'+y+'" r="'+(big?13:9)+'" fill="#fff" stroke="#2a2550" stroke-width="'+(big?5:4)+'"/>'+OTXT(tx,ty,t,17)+'</g>';
const MTPOS=[[50,96,0],[130,96,0],[212,96,0],[212,96,0],[212,96,0],[346,236,0],[346,236,0],[50,96,0]];
/* the marker that travels on the map: the front of a small metro train */
const MTRAIN=p=>'<g><g transform="translate('+p[0]+' '+p[1]+')"><rect x="-19" y="-23" width="38" height="44" rx="11" fill="url(#trWht)" stroke="#2a2550" stroke-width="3.5"/><rect x="-13" y="-16" width="26" height="16" rx="5" fill="#2a3a5e"/><path d="M-19 7h38" stroke="#e8434f" stroke-width="6"/><circle cx="-10" cy="14" r="3" fill="#ffd23f"/><circle cx="10" cy="14" r="3" fill="#ffd23f"/></g></g>';
const MTGLOW=d=>'<g><path d="'+d+'" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 14"/></g>';
const MTGREEN='M50 96H212',MTBLUE='M212 96V212q0 24 24 24H346';
const MT={
 greenline:MTGLOW('M50 96H130'),
 keepgoing:MTGLOW('M130 96H212'),
 getoff:TFOLK(248,124,'#e8434f')+TSAY('Change here!',134,230,154),
 blueline:MTGLOW(MTBLUE),
 threestops:MTGLOW(MTBLUE)+[[212,166,1],[276,236,2],[346,236,3]].map(([x,y,n])=>'<g><circle cx="'+x+'" cy="'+y+'" r="13" fill="#ffd23f" stroke="#2a2550" stroke-width="3"/>'+OTXT(x,y+6,n,17)+'</g>').join(''),
 zoo:OPIC('elephant',296,126,74)+OPIC('giraffe',348,118,50,1),
 wayback:'<g><path d="M330 212H262q-24 0-24-24V122H70" stroke="#6c4ad6" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 12"/><path d="M82 110l-14 12 14 12" stroke="#6c4ad6" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'+TSAY('Home again!',130,14,8)
};
const MTSTEPS=[
 {id:'greenline',k:['green'],s:'pour',i:'We are at home. We want to go to the zoo! Which line is first?',m:['The green line.','First, take the green line.','First, we take the green line to the market.']},
 {id:'keepgoing',k:['going','go','more','no'],s:'blend',i:'This is the park. Do we get off here?',m:['No, keep going.','No, let’s keep on going.','No, we have to go one more stop.']},
 {id:'getoff',k:['off','market'],s:'ding',i:'This is the market. Two lines meet here! What do we do?',m:['Get off here.','Get off at the market.','Get off here, because we have to change.']},
 {id:'blueline',k:['blue'],s:'pop',i:'The green line doesn’t go to the zoo. Which line do we need?',m:['The blue line.','Change to the blue line.','Now we change from green to the blue line.']},
 {id:'threestops',k:['three','stop','stops'],s:'blend',i:'How many stops to the zoo? Let’s count!',m:['Three more stops.','It is three more stops.','The zoo is three more stops from here.']},
 {id:'zoo',k:['zoo'],s:'ding',i:'We are here! Where are we now?',m:['At the zoo!','We are at the zoo!','Hooray, we are at the zoo! I see animals.']},
 {id:'wayback',k:['blue','green','back'],s:'choo',i:'What a fun day! How do we get back home?',m:['Blue, then green.','Take blue, then take green.','First, take the blue line, then the green line.']}
];
const mtMove=tMove(MTSTEPS,MT,MTPOS,MTRAIN);
const metroSVG=(n,cur)=>oScene('<rect width="400" height="300" rx="18" fill="#fdfaf0"/><path d="M0 268q90-30 170-12t120 34q20 8 24 10H18q-18 0-18-18z" fill="#cfeaff"/>'+
 '<g fill="none" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path d="M130 96V212q0 24-24 24H50" stroke="#e8434f"/><path d="M50 96H300" stroke="#46ab5c"/><path d="'+MTBLUE+'" stroke="#3a86e0"/></g>'+
 MTSTOP(50,96,'Home',50,66)+MTSTOP(130,96,'Park',130,66)+MTSTOP(212,96,'Market',212,66,1)+MTSTOP(300,96,'School',300,126)+MTSTOP(50,236,'Beach',50,266)+
 MTSTOP(212,166,'Shop',174,172)+MTSTOP(276,236,'River',276,268)+MTSTOP(346,236,'Zoo',346,278)+mtMove(n,cur));
const MTLINE=(c,t)=>'<svg viewBox="0 0 100 100"><path d="M6 50h88" stroke="'+c+'" stroke-width="22" stroke-linecap="round"/><circle cx="26" cy="50" r="13" fill="#fff" stroke="#2a2550" stroke-width="5"/><circle cx="74" cy="50" r="13" fill="#fff" stroke="#2a2550" stroke-width="5"/></svg>';
const mtIcon=id=>id==='greenline'?MTLINE('#46ab5c'):id==='blueline'?MTLINE('#3a86e0'):id==='zoo'?svg('elephant'):
 id==='keepgoing'?'<svg viewBox="0 0 100 100"><path d="M14 50h62M52 24l28 26-28 26" stroke="#46ab5c" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>':
 id==='getoff'?drIcon('doors'):
 id==='threestops'?'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#ffd23f" stroke="#2a2550" stroke-width="6"/>'+OTXT(50,70,'3',58)+'</svg>':
 '<svg viewBox="0 0 100 100"><path d="M10 52L50 14l40 38" stroke="#d62839" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 52v36h56V52L50 26z" fill="#ffe0a8"/><rect x="42" y="60" width="17" height="28" fill="#8a5a35"/></svg>';

const TRAINBUILDS={
 buildtrain:{steps:BTSTEPS,svg:buildtrainSVG,icon:id=>id==='choo'?drIcon('horn'):oIcon(BT,BTVB)(id),bg:()=>trainScene('country'),wide:1,done:[['Wow! Our train is ready!','What a great train!'],'All aboard, everyone!']},
 tracks:{steps:TKSTEPS,svg:tracksSVG,icon:oIcon(TK,TKVB),bg:()=>trainScene('country'),wide:1,done:[['Hooray! The track works!','The train got to the station!'],'Over the bridge and through the tunnel!']},
 station:{steps:SNSTEPS,svg:stationSVG,icon:id=>id==='floor'?svg('platform'):id==='train'?svg('steamtrain'):oIcon(ST2,SNVB)(id),bg:()=>trainScene('country'),wide:1,done:[['Our station is open!','What a lovely station!'],'Welcome to Talk Town!']},
 driver:{steps:DRSTEPS,svg:driverSVG,icon:drIcon,bg:()=>trainScene('country'),wide:1,done:[['Great driving!','Everyone got there safely!'],'You are a super train driver!']},
 metro:{steps:MTSTEPS,svg:metroSVG,icon:mtIcon,bg:()=>trainScene('metro'),wide:1,done:[['We are home! You read the map!','You planned the whole trip!'],'First green, then blue. Well done!']}
};
/* the same steps in 2, 3, 4 and 5 words, for the words-per-sentence setting; each line keeps a word from the step's k list */
const TRAINLEN={
 buildtrain:{engine:['Red engine.','A red engine.','A red engine, please.','I want a red engine.'],bluecoach:['Blue coach.','A blue coach.','A blue coach, please.','Add a blue coach, please.'],yellowcoach:['Yellow coach.','A yellow coach.','Add a yellow coach.','I want a yellow coach.'],wagon:['Green wagon.','A green wagon.','Add a green wagon.','Add a wagon for bags.'],headlight:['Bright light.','A bright light.','Add a bright light.','Add a light in front.'],crew:['Train driver.','Here’s the driver.','The driver gets in.','The driver sits in front.'],choo:['Choo choo!','Choo choo, everyone!','It says choo choo!','The train says choo choo!']},
 tracks:{straight:['Straight piece.','A straight piece.','First, a straight piece.','First, add a straight piece.'],curve:['Curved piece.','A curved piece.','Next, a curved piece.','Next, add a curved piece.'],bridge:['Red bridge.','Build a bridge.','Build a red bridge.','Build a bridge over it.'],tunnel:['Dark tunnel.','Dig a tunnel.','Dig a dark tunnel.','Dig a tunnel through it.'],signal:['Green signal.','Add a signal.','Add a green signal.','Then, add a green signal.'],station:['The station.','At the station.','It’s at the station.','It ends at the station.'],go:['Train’s coming!','The train works!','Here comes the train!','The train goes there now!']},
 station:{floor:['Long platform.','Add a platform.','Add a long platform.','First, add a long platform.'],building:['Red roof.','Add a roof.','Add a red roof.','Add a big red roof.'],bigclock:['Big clock.','Add a clock.','Add a big clock.','Put a clock on top.'],counter:['Ticket counter.','A ticket counter.','At the ticket counter.','We need a ticket counter.'],benches:['Blue benches.','Add two benches.','Add two blue benches.','Add two blue benches, please.'],namesign:['Yellow sign.','Add a sign.','Put up a sign.','Put up a yellow sign.'],train:['A train!','A train’s coming!','A train is coming!','The first train is coming!']},
 driver:{go:['Let’s go!','Go, train, go!','Let’s start the train.','Let’s start the train now.'],faster:['Go faster!','Let’s go faster.','Make it go faster.','Make the train go faster.'],horn:['Loud horn!','Blow the horn.','Blow the loud horn.','Please blow the loud horn.'],slow:['Slow down.','Slow down, please.','Slow the train down.','Slow down at the bend.'],stop:['Stop here.','Stop the train.','Stop at the signal.','Please stop at the signal.'],again:['Go again!','We can go.','Now we can go.','It’s green, so let’s go.'],arrive:['Stop here.','Stop right here.','Stop at the station.','Stop slowly at the station.'],doors:['Open up!','Open the doors.','Please open the doors.','Please open all the doors.']},
 metro:{greenline:['Green line.','The green line.','Take the green line.','First, take the green line.'],keepgoing:['Keep going!','No, keep going.','No, let’s keep going.','No, let’s keep on going.'],getoff:['Get off.','Get off here.','Let’s get off here.','Get off at the market.'],blueline:['Blue line.','The blue line.','Take the blue line.','Change to the blue line.'],threestops:['Three stops.','Three more stops.','It’s three more stops.','It is three more stops.'],zoo:['The zoo!','At the zoo!','We’re at the zoo!','We are at the zoo!'],wayback:['Go back.','Blue, then green.','First blue, then green.','Take blue, then take green.']}
};

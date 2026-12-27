/* Speech Mantra: Ocean Explorer build worlds: aquarium, submarine, diver, feeding time, beach clean-up and fishing boat
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* a 200x200 picture placed in a scene: top left corner x,y, size s, optionally facing the other way */
const OPIC=(k,x,y,s,flip)=>'<g><g transform="translate('+(flip?x+s:x)+' '+y+') scale('+(flip?-s/200:s/200)+' '+(s/200)+')">'+D[k]+'</g></g>';
const OTXT=(x,y,t,sz,c)=>'<text x="'+x+'" y="'+y+'" font-size="'+sz+'" font-weight="800" text-anchor="middle" fill="'+(c||'#2a2550')+'" font-family="Baloo 2,Nunito,sans-serif">'+t+'</text>';
const oScene=x=>'<svg class="xtree xmap" viewBox="0 0 400 300" aria-hidden="true">'+x+'</svg>';
const oLayers=(steps,art,n)=>steps.map((d,i)=>'<g class="dg'+(i<n?' on':'')+'" data-d="'+d.id+'">'+art[d.id]+'</g>').join('');
/* wet: pictures drawn in white (bubbles, the dive arrow) get a sea-blue card behind them, so they show in the white "next" box */
const oIcon=(art,vb,wet)=>id=>'<svg viewBox="'+vb[id]+'"'+((wet||[]).includes(id)?' style="background:#3fa4e6;border-radius:12px"':'')+'>'+art[id]+'</svg>';

/* ---- Build an Aquarium ---- */
const OPLANT=(x,h,c)=>'<g><path d="M'+x+' 246q-12-'+(h*.25)+' 0-'+(h*.5)+'t0-'+(h*.5)+'M'+(x+10)+' 246q12-'+(h*.2)+' 0-'+(h*.4)+'t2-'+(h*.3)+'M'+(x-10)+' 246q-10-'+(h*.16)+' -2-'+(h*.3)+'t-4-'+(h*.24)+'" stroke="'+c+'" stroke-width="7" fill="none" stroke-linecap="round"/></g>';
const AQ={
 sand:'<g><path d="M52 262v-22q50-16 100-4t100-4 96 6v24z" fill="url(#ocSand)"/></g><g fill="#d9a860"><circle cx="90" cy="250" r="4"/><circle cx="160" cy="254" r="3"/><circle cx="230" cy="248" r="4"/><circle cx="310" cy="252" r="3"/></g>',
 plants:OPLANT(82,110,'#38a55c')+OPLANT(322,130,'#2f9660')+OPLANT(286,74,'#6cc24a'),
 bluefish:OPIC('bluefish',92,78,78),
 orange:OPIC('clownfish',206,64,62,1)+OPIC('clownfish',232,122,54),
 chest:OPIC('chest',140,182,70),
 bubbles:OBUB(190,166,8)+OBUB(204,140,6)+OBUB(184,116,9)+OBUB(200,88,6)+OBUB(188,66,8),
 light:'<g><path d="M100 50h200l40 200H60z" fill="#fff7b0" opacity=".16"/></g><g><rect x="110" y="26" width="180" height="16" rx="8" fill="#ffe34d" stroke="#d99400" stroke-width="3"/></g>'
};
const AQSTEPS=[
 {id:'sand',k:['sand'],s:'pour',i:'Let’s fill the fish tank! First, the sand.',m:['Add the sand.','Pour the yellow sand in.','First, pour the yellow sand in the tank.']},
 {id:'plants',k:['plant','plants','green'],s:'pop',i:'What will the fish hide in?',m:['Add green plants.','I want some green plants.','I want some tall green plants, please.']},
 {id:'bluefish',k:['fish','blue'],s:'pour',i:'Now a fish! Which one do you want?',m:['A blue fish.','I want a blue fish.','Can I have a blue fish, please?']},
 {id:'orange',k:['fish','orange'],s:'pour',i:'That fish wants friends!',m:['Two orange fish.','I want two orange fish.','Can I have two orange fish, please?']},
 {id:'chest',k:['treasure','chest','gold'],s:'chop',i:'Ooh, is that treasure?',m:['Add the treasure chest.','Put the treasure chest in.','Put the treasure chest on the sand.']},
 {id:'bubbles',k:['bubble','bubbles','more'],s:'pop',i:'The tank needs more bubbles!',m:['More bubbles, please.','I want more bubbles, please.','Can I have lots more bubbles, please?']},
 {id:'light',k:['light','lights'],s:'ding',i:'Last, it’s a bit dark in there!',m:['Turn on the light.','Turn on the light, please.','Can you turn on the light, please?']}
];
const AQVB={sand:'48 214 304 52',plants:'262 108 84 146',bluefish:'88 74 86 86',orange:'200 58 100 124',chest:'136 184 78 68',bubbles:'166 52 56 130',light:'100 14 200 60'};
const AQBACK='<ellipse cx="200" cy="280" rx="170" ry="10" fill="#0003"/><rect x="60" y="264" width="280" height="16" rx="5" fill="#3b4a66"/><rect x="50" y="44" width="300" height="222" rx="14" fill="#8fd6f7"/><path d="M50 66h300v186q0 14-14 14H64q-14 0-14-14z" fill="#4fb2ea" opacity=".75"/>';
const AQFRONT='<rect x="50" y="44" width="300" height="222" rx="14" fill="none" stroke="#e9f7ff" stroke-width="8"/><rect x="50" y="44" width="300" height="222" rx="14" fill="none" stroke="#5a7fa3" stroke-width="2.5"/><path d="M68 74v110M80 74v52" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/><rect x="44" y="36" width="312" height="14" rx="6" fill="#3b4a66"/>';
const aqSVG=n=>oScene(AQBACK+oLayers(AQSTEPS,AQ,n)+AQFRONT);

/* ---- Build a Submarine ---- */
const OWIN=(x,y)=>'<g><circle cx="'+x+'" cy="'+y+'" r="19" fill="#bfeaff" stroke="#66738a" stroke-width="7"/><path d="M'+(x-10)+' '+(y-6)+'q5-8 13-7" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>';
const SB={
 body:'<g><path d="M158 112q0-28 22-28h36q24 0 24 28z" fill="#f2b51c"/><rect x="94" y="102" width="206" height="98" rx="49" fill="url(#ocSub)"/><path d="M106 178q92 24 182 0q-16 22-46 22h-92q-30 0-44-22z" fill="#d99400" opacity=".7"/><ellipse cx="176" cy="116" rx="54" ry="6" fill="#fff" opacity=".6"/></g>',
 windows:OWIN(140,150)+OWIN(196,150)+OWIN(250,150),
 periscope:'<g><path d="M198 86V42h26" stroke="#66738a" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="228" cy="42" r="9" fill="#bfeaff" stroke="#66738a" stroke-width="4"/></g>',
 propeller:'<g><path d="M290 150l30-24v48z" fill="#d99400"/></g><g><ellipse cx="324" cy="130" rx="9" ry="21" fill="#66738a"/><ellipse cx="324" cy="170" rx="9" ry="21" fill="#66738a"/><circle cx="322" cy="150" r="8" fill="#3b4a66"/></g>',
 lights:'<g><path d="M96 138L10 112v44z" fill="#fff59a" opacity=".6"/><circle cx="98" cy="138" r="9" fill="#fffbd0" stroke="#d99400" stroke-width="4"/></g><g><path d="M98 164L12 166v44z" fill="#fff59a" opacity=".6"/><circle cx="100" cy="166" r="9" fill="#fffbd0" stroke="#d99400" stroke-width="4"/></g>',
 dive:OBUB(300,96,8)+OBUB(322,78,6)+OBUB(306,58,9)+'<g><path d="M352 96v66M330 142l22 26 22-26" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>',
 octopus:OPIC('octopus',18,188,96)+'<g>'+OPIC('starfish',300,240,44)+'</g>'
};
const SBSTEPS=[
 {id:'body',k:['submarine','sub'],s:'chop',i:'Let’s build something that goes under the sea!',m:['Build the submarine.','Build a yellow submarine.','First, let’s build a big yellow submarine.']},
 {id:'windows',k:['window','windows'],s:'pop',i:'We need to see out!',m:['Add round windows.','Add three round windows.','Next, let’s add three round windows.']},
 {id:'periscope',k:['periscope','scope'],s:'chop',i:'Now the periscope, so we can look up!',m:['Add a periscope.','Add the tall periscope.','Put the tall periscope on the top.']},
 {id:'propeller',k:['propeller','spins'],s:'blend',i:'What makes it go?',m:['Add a propeller.','Add a propeller that spins.','Add a big propeller at the back.']},
 {id:'lights',k:['light','lights'],s:'ding',i:'It’s dark down there!',m:['Add bright lights.','Add two bright lights.','Then, add two bright lights at the front.']},
 {id:'dive',k:['dive','down'],s:'pour',i:'We are ready! What do we do first?',m:['We dive down.','First, we dive down.','First, we dive down under the waves.']},
 {id:'octopus',k:['octopus'],s:'pop',i:'Then, look out of the window! What do we see?',m:['See the octopus!','Then, we see an octopus.','Then, we see a friendly purple octopus.']}
];
const SBVB={body:'88 78 218 128',windows:'114 124 162 52',periscope:'184 28 60 62',propeller:'284 104 56 92',lights:'6 104 108 110',dive:'288 44 92 134',octopus:'18 188 96 96'};
/* the submarine floats at the top until "dive", then sits lower under the waves */
const subSVG=n=>{const dy=n>=6?26:0,wave=y=>'<path d="M0 '+y+'q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0V300H0z"';
 return oScene('<rect width="400" height="300" rx="18" fill="#c6ecff"/>'+(dy?wave(26)+' fill="#4fb2ea"/>':wave(118)+' fill="#4fb2ea"/>')+'<path d="M0 262q100-26 200-6t200-8v34q0 18-18 18H18q-18 0-18-18z" fill="#f0d08a"/>'+
  '<g transform="translate(0 '+dy+')">'+oLayers(SBSTEPS.slice(0,5),SB,n)+'</g>'+(dy?'':'<g opacity=".32">'+wave(178)+' fill="#1f7fc4"/></g>')+oLayers(SBSTEPS.slice(5),SB,n-5))};

/* ---- Dress the Diver ---- */
const DV={
 suit:'<g><path d="M152 192l6 70h34l8-46 8 46h34l6-70z" fill="#1f3f7a"/><rect x="154" y="112" width="92" height="96" rx="24" fill="#2b57a5"/></g><g><path d="M164 124q-32 20-40 64" stroke="#2b57a5" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M236 124q32 20 40 64" stroke="#2b57a5" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M200 114v86" stroke="#7cc8ff" stroke-width="6"/><path d="M160 150q-4 24 0 40M240 150q4 24 0 40" stroke="#7cc8ff" stroke-width="5" fill="none"/></g>',
 flippers:'<g><path d="M156 256h36l2 16-24 16h-40q-6-6 0-12z" fill="#ffcf33" stroke="#d99400" stroke-width="3"/><path d="M142 282l22-14M154 284l20-14" stroke="#d99400" stroke-width="2.5"/></g><g><path d="M208 256h36l26 20q6 6 0 12h-40l-24-16z" fill="#ffcf33" stroke="#d99400" stroke-width="3"/><path d="M258 282l-22-14M246 284l-20-14" stroke="#d99400" stroke-width="2.5"/></g>',
 gloves:'<g><circle cx="122" cy="196" r="16" fill="#ff8c1a"/><circle cx="136" cy="188" r="7" fill="#ff8c1a"/><path d="M110 182h26" stroke="#c96200" stroke-width="6" stroke-linecap="round"/></g><g><circle cx="278" cy="196" r="16" fill="#ff8c1a"/><circle cx="264" cy="188" r="7" fill="#ff8c1a"/><path d="M264 182h26" stroke="#c96200" stroke-width="6" stroke-linecap="round"/></g>',
 tank:'<g><path d="M166 116q-10 40 0 84M234 116q10 40 0 84" stroke="#1b1f33" stroke-width="8" fill="none"/><path d="M160 178h80" stroke="#1b1f33" stroke-width="9"/><rect x="190" y="170" width="20" height="16" rx="4" fill="#ffcf33"/></g><g><rect x="250" y="82" width="30" height="86" rx="14" fill="#b9c4d6" stroke="#66738a" stroke-width="4"/><rect x="258" y="70" width="14" height="14" rx="3" fill="#66738a"/><path d="M250 112h30" stroke="#ff5d7a" stroke-width="9"/><path d="M264 72q-20-14-40 20" stroke="#1b1f33" stroke-width="6" fill="none" stroke-linecap="round"/></g>',
 mask:'<g><path d="M158 64h84" stroke="#1b1f33" stroke-width="9"/><rect x="166" y="48" width="68" height="36" rx="15" fill="#bfeaff" fill-opacity=".6" stroke="#ff8c1a" stroke-width="7"/><path d="M178 60q4-6 12-6" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></g>',
 torch:'<g><path d="M106 192L22 142v84z" fill="#fff59a" opacity=".75"/><rect x="100" y="184" width="30" height="15" rx="5" fill="#3b4a66"/><rect x="94" y="180" width="12" height="23" rx="4" fill="#ffcf33"/></g>',
 jump:'<g><path d="M30 292q18-46 44-10q14-60 40-6M370 292q-18-46-44-10q-14-60-40-6" stroke="#4fb2ea" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'+OBUB(52,224,9)+OBUB(344,226,11)+OBUB(326,196,7)+'<g><path d="M276 20h104q9 0 9 9v26q0 9-9 9h-78l-16 14 2-14h-12q-9 0-9-9V29q0-9 9-9z" fill="#fff" stroke="#1fa3b8" stroke-width="3.5"/>'+OTXT(328,50,'Splash!',21)+'</g>'
};
const DVSTEPS=[
 {id:'suit',k:['wetsuit','suit','wet'],s:'chop',i:'The diver needs to keep warm. What goes on first?',m:['Zip up the wetsuit.','First, zip up the wetsuit.','First, zip up the warm blue wetsuit.']},
 {id:'flippers',k:['flipper','flippers','fins'],s:'pop',i:'What helps the diver swim fast?',m:['Put on the flippers.','Next, put on the flippers.','Next, put the yellow flippers on both feet.']},
 {id:'gloves',k:['glove','gloves'],s:'pop',i:'The diver’s hands are cold!',m:['Put on the gloves.','Put gloves on both hands.','Then, put the orange gloves on both hands.']},
 {id:'tank',k:['tank','air'],s:'clink',i:'How will the diver breathe?',m:['Add the air tank.','Put the air tank on.','The air tank helps the diver breathe.']},
 {id:'mask',k:['mask'],s:'pop',i:'What goes over the eyes?',m:['Put on the mask.','Then, put on the mask.','Put the mask on to see under water.']},
 {id:'torch',k:['torch','light'],s:'ding',i:'It might be dark down there!',m:['Hold the bright torch.','Hold the torch up high.','Hold the bright torch to see the fish.']},
 {id:'jump',k:['jump'],s:'pour',i:'All dressed! What does the diver do last?',m:['Jump into the sea.','Last, jump into the sea.','Last, jump into the sea with a splash.']}
];
const DVVB={suit:'106 106 188 160',flippers:'122 250 156 44',gloves:'98 172 204 44',tank:'222 60 72 112',mask:'150 38 100 56',torch:'16 136 120 96',jump:'262 12 134 72'};
const diverSVG=n=>oScene('<rect x="8" y="270" width="384" height="26" rx="10" fill="#b07a4a"/><path d="M104 270v26M200 270v26M296 270v26" stroke="#8a5a35" stroke-width="4"/>'+
 '<g><path d="M182 200l-6 58h20l6-50 4 50h20l-6-58z" fill="#c98a5a"/><path d="M160 190h80l4 22h-88z" fill="#ff5d7a"/><path d="M170 120q-34 20-44 70M230 120q34 20 44 70" stroke="#c98a5a" stroke-width="18" fill="none" stroke-linecap="round"/><rect x="162" y="112" width="76" height="92" rx="20" fill="#fff"/><path d="M164 136h72M164 160h72M164 184h72" stroke="#7cc8ff" stroke-width="7"/><path d="M164 262h30M206 262h30" stroke="#c98a5a" stroke-width="16" stroke-linecap="round"/><rect x="190" y="96" width="20" height="22" fill="#b87a4b"/><ellipse cx="200" cy="66" rx="38" ry="42" fill="#c98a5a"/><path d="M160 62q-2-42 40-44 42 2 40 44-8-20-24-22-10 10-28 8-18-2-28 14z" fill="#2a1d16"/><circle cx="186" cy="68" r="5" fill="#1b1f33"/><circle cx="214" cy="68" r="5" fill="#1b1f33"/>'+OSMILE(200,88,10,'#7a2e2e')+'</g>'+oLayers(DVSTEPS,DV,n));

/* ---- Feed the Sea Animals: six animals, each asks for its food ---- */
const SFPOS={turtle:[8,8],seal:[140,4],octopus:[272,4],shark:[8,150],whale:[140,152],starfish:[272,152]};
const SFFOOD={turtle:'jellyfish',seal:'bluefish',octopus:'crab',shark:'squid',whale:'shrimp',starfish:'clam'};
const OHEART=(x,y)=>'<g><path d="M'+x+' '+(y+9)+'c-14-9-10-20-3-19q3 1 3 4q0-3 3-4c7-1 11 10-3 19z" fill="#ff5d7a" stroke="#fff" stroke-width="1.5"/></g>';
const SF={};
Object.keys(SFPOS).forEach(k=>{const [x,y]=SFPOS[k],f=SFFOOD[k],two=k==='seal'||k==='whale'||k==='turtle';
 SF[k]=OPIC(f,x+2,y+88,46)+(two?OPIC(f,x+42,y+94,40):'')+OHEART(x+104,y+16)});
const SFSTEPS=[
 {id:'turtle',k:['jellyfish','jelly'],s:'pop',i:'The turtle is hungry! What does it want?',m:['It wants jellyfish.','The turtle wants jellyfish.','The turtle wants to eat some jellyfish.']},
 {id:'seal',k:['fish'],s:'pop',i:'The seal is clapping! What does it want?',m:['It wants fish.','The seal wants two fish.','The seal wants two little blue fish.']},
 {id:'octopus',k:['crab','crabs'],s:'pop',i:'The octopus is waving! What does it want?',m:['It wants crabs.','The octopus wants a crab.','The octopus wants a crunchy red crab.']},
 {id:'shark',k:['squid'],s:'pop',i:'Here comes the shark! What does it want?',m:['It wants squid.','The shark wants some squid.','The shark wants some squid for lunch.']},
 {id:'whale',k:['shrimp','shrimps','prawn'],s:'pop',i:'The whale’s mouth is open! What does it want?',m:['It wants shrimp.','The whale wants tiny shrimp.','The whale wants lots of tiny shrimp.']},
 {id:'starfish',k:['clam','clams'],s:'ding',i:'Last, the little starfish! What does it want?',m:['It wants clams.','The starfish wants a clam.','The starfish wants a clam to eat.']}
];
const feedSVG=(n,cur)=>oScene('<rect width="400" height="300" rx="18" fill="#6cc3f0" opacity=".85"/>'+
 Object.keys(SFPOS).map((k,i)=>{const [x,y]=SFPOS[k],on=k===cur;return '<rect x="'+x+'" y="'+y+'" width="120" height="142" rx="16" fill="'+(on?'#fffbe0':'#ffffff')+'" opacity="'+(on||i<n?1:.6)+'"'+(on?' stroke="#ffc93c" stroke-width="5"':'')+'/>'+OPIC(k,x+14,y+4,88)+
  (on?'<g class="ghost"><circle cx="'+(x+60)+'" cy="'+(y+116)+'" r="20" fill="#fff" stroke="#6c4ad6" stroke-width="3" stroke-dasharray="6 5"/>'+OTXT(x+60,y+126,'?',28,'#6c4ad6')+'</g>':'')}).join('')+oLayers(SFSTEPS,SF,n));

/* ---- Beach Clean-up: rubbish lies on the sand until he says it, then it is in a bin ---- */
const OCAN=(x,y,r)=>'<g><g transform="rotate('+r+' '+x+' '+y+')"><rect x="'+(x-13)+'" y="'+(y-19)+'" width="26" height="38" rx="5" fill="#e8434f"/><rect x="'+(x-13)+'" y="'+(y-19)+'" width="26" height="6" rx="3" fill="#c9d2e0"/><rect x="'+(x-13)+'" y="'+(y+13)+'" width="26" height="6" rx="3" fill="#c9d2e0"/><path d="M'+(x-13)+' '+y+'q13-10 26 0" stroke="#fff" stroke-width="4" fill="none"/></g></g>';
const OPAPER=(x,y,r)=>'<g><g transform="rotate('+r+' '+x+' '+y+')"><rect x="'+(x-20)+'" y="'+(y-24)+'" width="40" height="46" rx="2" fill="#fdfdf6" stroke="#9aa3b2" stroke-width="2"/>'+OTXT(x,y-12,'NEWS',11)+'<path d="M'+(x-15)+' '+(y-5)+'h30M'+(x-15)+' '+(y+2)+'h30M'+(x-15)+' '+(y+9)+'h30M'+(x-15)+' '+(y+16)+'h18" stroke="#9aa3b2" stroke-width="2.5"/></g></g>';
const OPEEL=(x,y)=>'<g><path d="M'+x+' '+(y-18)+'q-6 14-28 20q8 8 24 2q-4 12 2 20q8-6 8-20q14 8 26 0q-22-6-26-22z" fill="#ffd94a" stroke="#c99a1e" stroke-width="2.5" stroke-linejoin="round"/><path d="M'+x+' '+(y-24)+'l5 8" stroke="#7a5a1a" stroke-width="6" stroke-linecap="round"/></g>';
const OBAG=(x,y)=>'<g><path d="M'+(x-20)+' '+(y-10)+'q-2-18 8-18q8 0 8 14h8q0-14 8-14q10 0 8 18l4 34q-24 8-48 0z" fill="#ffffff" stroke="#8fa3b8" stroke-width="3" stroke-linejoin="round"/>'+OTXT(x,y+14,'BAG',12,'#e2506a')+'</g>';
const OFNET=(x,y)=>'<g><g transform="rotate(-8 '+x+' '+y+')"><path d="M'+(x-30)+' '+(y-14)+'q30-14 60 0l-6 32q-24 10-48 0z" fill="#2f7d6d33" stroke="#205a4e" stroke-width="4"/><path d="M'+(x-18)+' '+(y-18)+'l4 38M'+x+' '+(y-20)+'v42M'+(x+18)+' '+(y-18)+'l-4 38M'+(x-28)+' '+(y-4)+'h56M'+(x-26)+' '+(y+9)+'h52" stroke="#2f7d6d" stroke-width="3"/><circle cx="'+(x-30)+'" cy="'+(y-14)+'" r="5" fill="#ff8c1a"/><circle cx="'+(x+30)+'" cy="'+(y-14)+'" r="5" fill="#ff8c1a"/></g></g>';
const TRASH={bottle:(x,y)=>OPIC('bottle',x-27,y-27,54),can:(x,y)=>OCAN(x,y,14),paper:(x,y)=>OPAPER(x,y,-10),peel:OPEEL,bag:OBAG,net:OFNET};
/* where each piece lies on the sand, and which bin it ends in */
const TRASHAT={bottle:[52,252],can:[116,262],paper:[180,248],peel:[236,264],bag:[294,252],net:[356,264]};
const TRASHIN={bottle:[70,112],can:[104,116],paper:[136,112],peel:[200,116],bag:[288,112],net:[328,116]};
const CL={};Object.keys(TRASH).forEach(k=>{CL[k]=TRASH[k](...TRASHIN[k])});
CL.clean=OPIC('turtle',60,214,84)+OPIC('crab',176,222,66)+OPIC('starfish',276,226,56)+[[40,214],[164,216],[262,214],[356,222],[352,272]].map(([x,y])=>'<g><path d="M'+x+' '+(y-12)+'l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="#fff59a" stroke="#ffc22e" stroke-width="1.5"/></g>').join('');
const CLSTEPS=[
 {id:'bottle',k:['bottle','plastic'],s:'chop',i:'Oh no, the beach is messy! What is this?',m:['Pick up the bottle.','The bottle goes in recycling.','The plastic bottle goes in the recycling bin.']},
 {id:'can',k:['can','metal','tin'],s:'clink',i:'Something shiny! What is it?',m:['Pick up the can.','The can goes in recycling.','The metal can goes in the recycling bin.']},
 {id:'paper',k:['newspaper','paper','news'],s:'chop',i:'This is wet and floppy. What is it?',m:['Pick up the newspaper.','The newspaper goes in recycling.','The old newspaper goes in the recycling bin.']},
 {id:'peel',k:['banana','peel'],s:'pop',i:'Careful, don’t slip! What is it?',m:['Pick up the peel.','The peel goes in compost.','The banana peel goes in the compost bin.']},
 {id:'bag',k:['bag'],s:'chop',i:'A turtle could eat this! What is it?',m:['Pick up the bag.','The bag is just rubbish.','The plastic bag goes in the rubbish bin.']},
 {id:'net',k:['net'],s:'chop',i:'Animals get stuck in this. What is it?',m:['Pick up the net.','The net can hurt turtles.','Pick up the net because it hurts turtles.']},
 {id:'clean',k:['clean','beach'],s:'ding',i:'Look at the beach now!',m:['The beach is clean.','The beach is clean now.','The beach is clean and the animals are happy.']}
];
const CLVB={bottle:'44 84 54 56',can:'84 92 40 48',paper:'112 84 48 56',peel:'166 86 70 56',bag:'260 78 56 66',net:'290 90 76 52',clean:'56 206 280 88'};
const OBIN=(x,w,c,d,t)=>'<path d="M'+x+' 128h'+w+'l-8 74h-'+(w-16)+'z" fill="'+c+'"/><rect x="'+(x-5)+'" y="122" width="'+(w+10)+'" height="13" rx="6" fill="'+d+'"/>'+OTXT(x+w/2,172,t,w<90?15:17,'#fff');
const cleanSVG=(n,cur)=>oScene('<path d="M0 206q100-16 200-4t200-6v84q0 18-18 18H18q-18 0-18-18z" fill="#f6dfa6" opacity=".95"/>'+oLayers(CLSTEPS.slice(0,6),CL,n)+
 OBIN(44,118,'#2f7fe0','#1f5fb0','Recycling')+OBIN(168,84,'#3aa85a','#28803f','Compost')+OBIN(258,100,'#66738a','#475269','Rubbish')+
 CLSTEPS.slice(0,6).map((d,i)=>i<n?'':(d.id===cur?'<g class="ghost">':'<g>')+TRASH[d.id](...TRASHAT[d.id])+'</g>').join('')+oLayers(CLSTEPS.slice(6),CL,n-6));

/* ---- Fishing Boat Captain: the boat seen from above moves as he gives directions ---- */
const OBOAT=(x,y,a,extra)=>'<g><g transform="translate('+x+' '+y+') rotate('+a+')"><path d="M0-34q20 14 20 38v22q0 6-6 6h-28q-6 0-6-6V4q0-24 20-38z" fill="#e8434f" stroke="#9b1f2b" stroke-width="3"/><path d="M0-24q13 10 13 28v16h-26V4q0-18 13-28z" fill="#f3d6a4"/><rect x="-9" y="0" width="18" height="18" rx="4" fill="#fff" stroke="#8fa3b8" stroke-width="2.5"/><rect x="-6" y="2" width="12" height="6" rx="2" fill="#7cc8ff"/>'+(extra||'')+'</g></g>';
/* position and angle after each step */
const CPPOS=[[200,254,0],[200,254,0],[200,196,0],[118,150,-55],[204,72,50],[204,72,50],[204,72,50],[204,72,50],[334,214,130]];
const CPARR=(p,x,y,a)=>'<g><path d="'+p+'" stroke="#ffe34d" stroke-width="11" fill="none" stroke-linecap="round" stroke-dasharray="1 17"/></g><g><path d="M-12 10L0-10 12 10" transform="translate('+x+' '+y+') rotate('+a+')" stroke="#ffe34d" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
const CPSAY=(t,w)=>'<g><rect x="12" y="12" width="'+w+'" height="38" rx="14" fill="#fff" stroke="#6c4ad6" stroke-width="3.5"/>'+OTXT(12+w/2,38,t,20)+'</g>';
const CPFISH=OPIC('bluefish',232,30,40)+OPIC('clownfish',262,54,36)+OPIC('bluefish',226,62,34,1);
const CP={
 start:'<g><path d="M188 292q-10 6-4 12M212 292q10 6 4 12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="180" cy="290" r="6" fill="#fff"/><circle cx="220" cy="290" r="6" fill="#fff"/></g>'+CPSAY('Brrrm!',92),
 straight:CPARR('M200 250V214',200,150,0),
 left:CPARR('M196 176q-20-14-50-18',74,122,-55),
 right:CPARR('M136 128q24-26 48-34',246,56,50),
 stop:'<g><path d="M306 84h24l17 17v24l-17 17h-24l-17-17v-24z" fill="#e2323f" stroke="#fff" stroke-width="5"/>'+OTXT(318,120,'STOP',18,'#fff')+'</g>',
 drop:'<g><path d="M222 72q34-54 78-34q24 34-14 62q-34 16-64-28z" fill="#ffffff33" stroke="#fff" stroke-width="4"/><path d="M236 58l44 46M252 44l46 40M244 92l46-58M264 100l38-46" stroke="#fff" stroke-width="2.5" opacity=".85"/></g>',
 pull:OPIC('bluefish',176,64,32)+OPIC('clownfish',200,78,30)+OPIC('bluefish',196,56,28,1)+CPSAY('So many fish!',142),
 home:CPARR('M236 116q50 30 78 62',362,186,140)+OHEART(376,150)
};
const CPSTEPS=[
 {id:'start',k:['start','engine'],s:'blend',i:'Good morning, captain! What do we do first?',m:['Start the engine.','Start the engine now, please.','Good morning, crew. Please start the engine.']},
 {id:'straight',k:['straight','ahead'],s:'pour',i:'Which way, captain? The sea is clear in front.',m:['Go straight ahead.','Please go straight ahead, crew.','Go straight ahead, out to the open sea.']},
 {id:'left',k:['left'],s:'pour',i:'Rocks in front! Which way now?',m:['Turn left now.','Please turn the boat left.','Turn left now, so we miss the rocks.']},
 {id:'right',k:['right'],s:'pour',i:'I see fish on the other side! Which way?',m:['Turn right now.','Please turn the boat right.','Now turn right, because the fish are there.']},
 {id:'stop',k:['stop'],s:'ding',i:'The fish are right here, captain!',m:['Stop the boat.','Please stop the boat here.','Stop the boat here, next to the fish.']},
 {id:'drop',k:['net','drop'],s:'pour',i:'How do we catch them?',m:['Drop the net.','Now drop the big net.','Now drop the big net in the water.']},
 {id:'pull',k:['pull','net'],s:'chop',i:'The net is full and heavy!',m:['Pull the net.','Pull up the heavy net.','Everybody, pull up the heavy net together.']},
 {id:'home',k:['home','back'],s:'ding',i:'We have enough fish. What now, captain?',m:['Let’s go home.','Last, let’s sail back home.','Great job, crew. Let’s sail back home.']}
];
const CPSIGN={straight:'M50 84V22M28 44l22-24 22 24',left:'M78 84V54q0-14-14-14H24M42 18L20 40l22 22',right:'M22 84V54q0-14 14-14h40M58 18l22 22-22 22'};
const CPVB={start:'',stop:'284 78 68 70',drop:'214 24 100 88',pull:'170 50 66 62',home:''};
const cpIcon=id=>CPSIGN[id]?'<svg viewBox="0 0 100 100"><path d="'+CPSIGN[id]+'" stroke="#6c4ad6" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>':
 id==='start'?'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#3aa85a" stroke="#28803f" stroke-width="6"/><path d="M40 30l32 20-32 20z" fill="#fff"/></svg>':
 id==='home'?'<svg viewBox="0 0 100 100"><path d="M10 52L50 14l40 38" stroke="#d62839" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 52v36h56V52L50 26z" fill="#ffe0a8"/><rect x="42" y="60" width="17" height="28" fill="#8a5a35"/></svg>':
 id==='drop'?'<svg viewBox="0 0 80 60"><rect width="80" height="60" fill="#4fb2ea"/><g transform="translate(-216 -30)">'+CP.drop+'</g></svg>':'<svg viewBox="'+CPVB[id]+'">'+(id==='pull'?OPIC('bluefish',176,64,32)+OPIC('clownfish',200,78,30)+OPIC('bluefish',196,56,28,1):CP[id])+'</svg>';
const capSVG=(n,cur)=>{const P=CPPOS[n],at=p=>OBOAT(p[0],p[1],p[2]);
 /* only the newest step's marks show; the boat waits (ghost) and then jumps to its new place with that step's layer */
 const i=cur?n:n-1,d=CPSTEPS[i],moved=CPPOS[i+1]!==undefined&&CPPOS[i+1].join()!==CPPOS[i].join();
 return oScene('<rect width="400" height="300" rx="18" fill="#3fa4e6"/><g stroke="#8fd0f7" stroke-width="4" fill="none" stroke-linecap="round">'+[[40,60],[330,60],[60,220],[270,250],[150,40],[320,160],[90,96]].map(([x,y])=>'<path d="M'+x+' '+y+'q9-7 18 0t18 0"/>').join('')+'</g>'+
  '<path d="M150 300v-16h34v16zM216 300v-16h34v16z" fill="#8a5a35"/><g fill="#7f8aa0" stroke="#566178" stroke-width="3"><path d="M172 142q4-30 26-26q26-10 34 18q4 16-14 18h-36q-12 0-10-10z"/><path d="M236 150q2-16 16-14q14 0 12 16z"/></g>'+
  '<path d="M318 300q-6-62 40-66q42-2 42 20v28q0 18-18 18z" fill="#f6dfa6"/><path d="M352 262l20-18 20 18v24h-40z" fill="#fff"/><rect x="366" y="268" width="13" height="18" fill="#8a5a35"/><path d="M348 264l24-22 24 22" stroke="#d62839" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'+
  (n<6||cur==='drop'?CPFISH:'')+
  '<g class="dg'+(cur?'':' on')+'" data-d="'+d.id+'">'+CP[d.id]+(moved?at(CPPOS[i+1]):'')+'</g>'+
  (moved?(cur?'<g class="ghost still">'+at(CPPOS[i])+'</g>':''):at(CPPOS[i])))};

const OCEANBUILDS={
 aquarium:{steps:AQSTEPS,svg:aqSVG,icon:oIcon(AQ,AQVB,['bubbles']),bg:()=>oceanScene('vet'),wide:1,done:[['Wow! Our aquarium is ready!','Look at the fish swim!'],'They love their new home!']},
 submarine:{steps:SBSTEPS,svg:subSVG,icon:oIcon(SB,SBVB,['dive']),bg:()=>oceanScene('beach'),wide:1,done:[['Hooray! Our submarine works!','We are under the sea!'],'First we went down, then we saw an octopus!']},
 diver:{steps:DVSTEPS,svg:diverSVG,icon:oIcon(DV,DVVB),bg:()=>oceanScene('beach'),wide:1,done:[['Splash! The diver is ready!','The diver has everything!'],'You did it all in order!']},
 seafeed:{steps:SFSTEPS,svg:feedSVG,icon:id=>svg(SFFOOD[id]),bg:()=>oceanScene('reef'),wide:1,done:[['Yum! Everyone is full!','All the animals say thank you!'],'You knew what each one wanted!']},
 cleanup:{steps:CLSTEPS,svg:cleanSVG,icon:id=>id==='clean'?svg('crab'):oIcon(CL,CLVB)(id),bg:()=>oceanScene('beach'),wide:1,done:[['Wow! The beach is so clean!','The turtles are happy!'],'You are a sea hero!']},
 captain:{steps:CPSTEPS,svg:capSVG,icon:cpIcon,bg:()=>oceanScene('deck'),wide:1,done:[['We are home! Great job, captain!','What a big catch!'],'The crew followed all your directions!']}
};
/* the same steps in 2, 3, 4 and 5 words, for the words-per-sentence setting; each line keeps a word from the step's k list */
const OCEANLEN={
 aquarium:{sand:['Yellow sand.','Add the sand.','Add the yellow sand.','Pour the yellow sand in.'],plants:['Green plants.','Add green plants.','Add some green plants.','I want some green plants.'],bluefish:['Blue fish.','A blue fish.','A blue fish, please.','I want a blue fish.'],orange:['Orange fish.','Two orange fish.','Two orange fish, please.','I want two orange fish.'],chest:['Treasure chest.','Add the treasure.','Add the treasure chest.','Put the treasure chest in.'],bubbles:['More bubbles.','More bubbles, please.','I want more bubbles.','I want more bubbles, please.'],light:['Light on.','Lights on, please.','Turn on the light.','Turn on the light, please.']},
 submarine:{body:['Yellow submarine.','Build the submarine.','Build a yellow submarine.','First, build a yellow submarine.'],windows:['Round windows.','Add round windows.','Add three round windows.','Next, add three round windows.'],periscope:['Tall periscope.','Add a periscope.','Add the tall periscope.','Next, add the tall periscope.'],propeller:['Big propeller.','Add a propeller.','Add the big propeller.','Add a propeller that spins.'],lights:['Bright lights.','Add bright lights.','Add two bright lights.','Then, add two bright lights.'],dive:['Dive down!','We dive down.','First, we dive down.','First, we dive down slowly.'],octopus:['An octopus!','See the octopus!','We see an octopus.','Then, we see an octopus.']},
 diver:{suit:['Blue wetsuit.','Zip the wetsuit.','Zip up the wetsuit.','First, zip up the wetsuit.'],flippers:['Yellow flippers.','Add the flippers.','Put on the flippers.','Next, put on the flippers.'],gloves:['Orange gloves.','Add the gloves.','Put on the gloves.','Put gloves on both hands.'],tank:['Air tank.','Add the tank.','Add the air tank.','Put the air tank on.'],mask:['Diving mask.','Add the mask.','Put on the mask.','Then, put on the mask.'],torch:['Bright torch.','Hold the torch.','Hold the bright torch.','Hold the torch up high.'],jump:['Jump in!','Jump in, diver!','Jump into the sea.','Last, jump into the sea.']},
 seafeed:{turtle:['Jellyfish, please.','It wants jellyfish.','The turtle wants jellyfish.','The turtle wants some jellyfish.'],seal:['Fish, please.','It wants fish.','The seal wants fish.','The seal wants two fish.'],octopus:['Crab, please.','It wants crabs.','The octopus wants crabs.','The octopus wants a crab.'],shark:['Squid, please.','It wants squid.','The shark wants squid.','The shark wants some squid.'],whale:['Shrimp, please.','It wants shrimp.','The whale wants shrimp.','The whale wants tiny shrimp.'],starfish:['Clams, please.','It wants clams.','The starfish wants clams.','The starfish wants a clam.']},
 cleanup:{bottle:['Plastic bottle.','It’s a bottle.','Pick up the bottle.','The bottle goes in recycling.'],can:['Metal can.','It’s a can.','Pick up the can.','The can goes in recycling.'],paper:['Old newspaper.','It’s a newspaper.','Pick up the newspaper.','The newspaper goes in recycling.'],peel:['Banana peel.','It’s a peel.','Pick up the peel.','The peel goes in compost.'],bag:['Plastic bag.','It’s a bag.','Pick up the bag.','The bag is just rubbish.'],net:['Fishing net.','It’s a net.','Pick up the net.','The net can hurt turtles.'],clean:['All clean!','It’s all clean.','The beach is clean.','The beach is clean now.']},
 captain:{start:['Start engine.','Start the engine.','Start the engine, crew.','Start the engine now, please.'],straight:['Go straight.','Go straight ahead.','Go straight ahead, crew.','Please go straight ahead, crew.'],left:['Turn left.','Turn left now.','Turn the boat left.','Please turn the boat left.'],right:['Turn right.','Turn right now.','Turn the boat right.','Please turn the boat right.'],stop:['Stop here.','Stop the boat.','Stop the boat here.','Please stop the boat here.'],drop:['Net down.','Drop the net.','Drop the big net.','Now drop the big net.'],pull:['Pull hard!','Pull the net.','Pull the net up.','Pull up the heavy net.'],home:['Go home.','Let’s go home.','Let’s sail back home.','Last, let’s sail back home.']}
};

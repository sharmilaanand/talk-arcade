/* Speech Mantra: Feelings build worlds: the face for each feeling, what the body feels, and a calm corner
   Uses the scene helpers (OPIC, OTXT, oScene, oLayers, oIcon) of js/themes/ocean/builds.js, which loads first.
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */

/* the feelings worlds show one thing at a time: only the step he has just done, and never the ones before it */
const FELAST=(steps,art,n)=>steps.map((d,i)=>'<g class="dg'+(i===n-1?' on':'')+'" data-d="'+d.id+'">'+art[d.id]+'</g>').join('');

/* ---- Feelings Chart: something happens, and he adds the face that goes with it. One big face at a time ---- */
const FCAT=[['happy','girl'],['excited','boy'],['sad','girl'],['angry','boy'],['scared','girl'],['tired','boy'],['worried','girl'],['calm','boy']];
const FC={};
FCAT.forEach(([f,who])=>{FC[f]='<g>'+OPIC(f+who,106,48,188)+'</g><g><rect x="130" y="242" width="140" height="42" rx="21" fill="#fff" stroke="#8a7bc8" stroke-width="3"/>'+OTXT(200,273,f,30)+'</g>'});
const FCSTEPS=[
 {id:'happy',k:['happy'],s:'pop',i:'Her grandma gave her a present! Which face do we need?',m:['The happy face.','Add the happy face.','We need the happy face.']},
 {id:'excited',k:['excited'],s:'pop',i:'He is going to a theme park today! Which face do we need?',m:['The excited face.','Add the excited face.','We need the excited face.']},
 {id:'sad',k:['sad'],s:'pop',i:'Her best friend moved far away. Which face do we need?',m:['The sad face.','Add the sad face.','We need the sad face.']},
 {id:'angry',k:['angry'],s:'pop',i:'Somebody knocked down his tower of blocks. Which face do we need?',m:['The angry face.','Add the angry face.','We need the angry face.']},
 {id:'scared',k:['scared'],s:'pop',i:'It is dark, and there is loud thunder. Which face do we need?',m:['The scared face.','Add the scared face.','We need the scared face.']},
 {id:'tired',k:['tired'],s:'pop',i:'It is very late, and he is still awake. Which face do we need?',m:['The tired face.','Add the tired face.','We need the tired face.']},
 {id:'worried',k:['worried'],s:'pop',i:'She can’t find her school bag. Which face do we need?',m:['The worried face.','Add the worried face.','We need the worried face.']},
 {id:'calm',k:['calm'],s:'ding',i:'He is resting and listening to soft music. Which face do we need?',m:['The calm face.','Add the calm face.','We need the calm face.']}
];
/* cur: the step he is on, when its face is not there yet. Then the place for the face is empty */
const feelchartSVG=(n,cur)=>oScene('<rect x="4" y="4" width="392" height="292" rx="20" fill="#fffaf0" stroke="#a99bd6" stroke-width="6"/>'+OTXT(200,36,'How do I feel?',25,'#5a4a9c')+
 '<circle cx="200" cy="140" r="88" fill="#f1edf9" stroke="#c3b7e8" stroke-width="4" stroke-dasharray="10 10"/>'+FELAST(FCSTEPS,FC,cur?0:n)).replace('class="xtree','class="xtree oneface');

/* ---- Body Clues: a boy, and what each part of his body feels ---- */
const BCK=[60,12,1.4],BCON=d=>'<g>'+SCHAT(BCK[0],BCK[1],BCK[2],d)+'</g>';
/* a word beside the body, on his left or right side */
const BCBUB=(side,y,t)=>{const w=t.length*12+24,x=side==='L'?136-w:266;return '<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="38" rx="16" fill="#fff" stroke="#8a7bc8" stroke-width="3"/>'+OTXT(x+w/2,y+27,t,24)+'</g>'};
const BCEYES='<path d="M80 45h40v17H80z" fill="'+SCHA.skin+'"/>';
const BC={
 heart:BCON('<path d="M106 116C94 107 90 100 95 94q6-5 11 2q5-7 11-2c5 6 1 13-11 22z" fill="#e8636b" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><path d="M84 96q-6 9 0 18M128 96q6 9 0 18" stroke="#e8636b" stroke-width="3.5" fill="none" stroke-linecap="round"/>')+BCBUB('R',150,'so fast'),
 face:BCON('<g fill="#e8434f" opacity=".45"><circle cx="81" cy="64" r="7"/><circle cx="119" cy="64" r="7"/></g>')+BCBUB('R',100,'hot'),
 ears:BCON('<path d="M66 40q-9 11 0 22M58 34q-14 17 0 34M134 40q9 11 0 22M142 34q14 17 0 34" stroke="#f08224" stroke-width="4.5" fill="none" stroke-linecap="round"/>')+BCBUB('R',50,'too loud'),
 hands:BCON('<g fill="'+SCHA.skin+'" stroke="#7a4a28" stroke-width="2.5"><circle cx="66" cy="129" r="11.5"/><circle cx="134" cy="129" r="11.5"/></g><path d="M60 126v7M66 125v9M72 126v7M128 126v7M134 125v9M140 126v7" stroke="#7a4a28" stroke-width="2.2" stroke-linecap="round"/>')+BCBUB('L',206,'tight'),
 tummy:BCON('<path d="M100 127m-9 0a9 7 0 1 1 9 7a5 4 0 1 1 1-8" stroke="#7d50d0" stroke-width="4" fill="none" stroke-linecap="round"/>')+BCBUB('L',152,'tight'),
 legs:BCON('<path d="M64 148q-9 9 0 18M136 148q9 9 0 18M56 142q-14 15 0 30M144 142q14 15 0 30" stroke="#3f9e54" stroke-width="4.5" fill="none" stroke-linecap="round"/>')+BCBUB('R',212,'jump!'),
 eyes:BCON(BCEYES+'<path d="M81 53q7 6 14 0M105 53q7 6 14 0" stroke="#2a1d16" stroke-width="3.5" fill="none" stroke-linecap="round"/>')+BCBUB('L',92,'sleepy'),
 breath:BCON('<ellipse cx="100" cy="68" rx="15" ry="8" fill="'+SCHA.skin+'"/><path d="M90 66q10 9 20 0" stroke="#7a2e2e" stroke-width="3" fill="none" stroke-linecap="round"/>')+'<g><path d="M262 24q22-20 44-4t44-4M270 40q20-14 38-2t36-4" stroke="#5ba6cc" stroke-width="5" fill="none" stroke-linecap="round"/></g>'+BCBUB('L',16,'slowly')
};
const BCSTEPS=[
 {id:'heart',k:['heart'],s:'pop',i:'You ran a race, and something in your chest goes bump, bump, bump! What is so fast?',m:['My fast heart.','My heart is fast.','My heart is beating so fast.']},
 {id:'face',k:['hot','face'],s:'pop',i:'You are angry, and your cheeks are red. How does your face feel?',m:['I feel hot.','My face feels hot.','My face feels hot and red.']},
 {id:'ears',k:['ears','ear'],s:'pop',i:'Everybody is shouting. What hurts?',m:['My ears hurt.','My ears really hurt.','My ears hurt because it is loud.']},
 {id:'hands',k:['hands','hand','tight'],s:'pop',i:'You are upset, and you squeeze your hands. How do your hands feel?',m:['They feel tight.','My hands feel tight.','My hands feel tight when I’m upset.']},
 {id:'tummy',k:['tummy'],s:'pop',i:'You are worried about something new. What feels tight now?',m:['My tight tummy.','My tummy feels tight.','My tummy feels tight when I’m worried.']},
 {id:'legs',k:['legs','jump','jumping'],s:'pop',i:'You are so excited that you can’t sit still! What do your legs want to do?',m:['They want to jump.','My legs want to jump.','My legs want to jump up and down.']},
 {id:'eyes',k:['eyes','eye','sleepy'],s:'pop',i:'It is late, and you want to go to bed. How do your eyes feel?',m:['My sleepy eyes.','My eyes feel sleepy.','My eyes feel sleepy and heavy.']},
 {id:'breath',k:['breath','breaths','breathe'],s:'ding',i:'Now let’s help your body feel calm. What can you take?',m:['Take slow breaths.','I take slow breaths.','I can take three slow breaths.']}
];
const bodycluesSVG=(n,cur)=>oScene('<rect x="1" y="1" width="398" height="298" rx="18" fill="#eef6f8"/><path d="M1 240h398v41q0 18-18 18H19q-18 0-18-18z" fill="#cfe3dc"/><ellipse cx="200" cy="268" rx="84" ry="13" fill="#b9d3ca"/>'+SCHAT(BCK[0],BCK[1],BCK[2],HFIG(Object.assign({suit:'trBlue',plain:1,arms:'down'},SCHA)))+FELAST(BCSTEPS,BC,cur?0:n));
/* a cut-out of the boy for the "what comes next" card */
const BCVB={heart:'130 124 140 90',face:'144 32 112 108',ears:'122 32 156 108',hands:'122 150 156 74',tummy:'136 148 128 84',legs:'120 190 160 90',eyes:'150 48 100 76',breath:'254 4 104 46'};
const bcIcon=id=>id==='breath'?'<svg viewBox="'+BCVB.breath+'">'+BC.breath+'</svg>':'<svg viewBox="'+BCVB[id]+'">'+SCHAT(BCK[0],BCK[1],BCK[2],HFIG(Object.assign({suit:'trBlue',plain:1,arms:'down'},SCHA)))+BC[id].replace(/<g><rect.*$/,'')+'</svg>';

/* ---- My Calm Corner: he asks for each thing that helps, and it goes into the corner ---- */
const CSLAMP='<path d="M352 246V120" stroke="#9a7a52" stroke-width="7"/><path d="M328 250h48" stroke="#9a7a52" stroke-width="8" stroke-linecap="round"/>';
const CS={
 tent:'<g><path d="M200 34L78 246h244z" fill="url(#hrTeal)" stroke="#0d7468" stroke-width="5" stroke-linejoin="round"/><path d="M200 78L128 246h144z" fill="#fff3d0"/><path d="M200 78q-8 104-76 168h-26zM200 78q8 104 76 168h26z" fill="#d6f5ef" stroke="#0d7468" stroke-width="3" stroke-linejoin="round"/></g>',
 pillow:'<g>'+OPIC('softpillow',150,176,100)+'</g>',
 light:'<g><rect x="1" y="1" width="398" height="298" rx="18" fill="#2f3d78" opacity=".2"/></g><g><path d="M322 126l16-46h28l16 46z" fill="#ffe08a" stroke="#c99a1e" stroke-width="4" stroke-linejoin="round"/><circle cx="352" cy="130" r="26" fill="#ffe9a8" opacity=".45"/></g>',
 headphones:'<g>'+OPIC('headphones',14,170,78)+'</g>',
 water:'<g>'+OPIC('water',318,186,72)+'</g>',
 ball:'<g>'+OPIC('softball',92,212,60)+'</g>',
 timer:'<g>'+OPIC('sandtimer',252,206,64)+'</g>',
 calm:'<g>'+OPIC('calmboy',158,122,84)+'</g><g><path d="M42 44h70q12 0 12 12v14q0 12-12 12H82L68 96V82H42q-12 0-12-12V56q0-12 12-12z" fill="#fff" stroke="#1f8a4c" stroke-width="3.5" stroke-linejoin="round"/>'+OTXT(77,71,'Calm',22,'#1f8a4c')+'</g>'
};
const CSSTEPS=[
 {id:'tent',k:['quiet','place'],s:'pop',i:'You feel angry, and everything is too much. What can you ask for?',m:['A quiet place.','I need a quiet place.','I need to go to a quiet place.']},
 {id:'pillow',k:['pillow'],s:'pop',i:'The floor is hard, and you want to sit down. What do you need?',m:['A soft pillow.','I need a pillow.','I need a soft pillow, please.']},
 {id:'light',k:['light','lights'],s:'clink',i:'The light is too bright for your eyes. What can you ask?',m:['Lights off, please.','Turn the light off.','Can you turn off the light, please?']},
 {id:'headphones',k:['headphones','headphone'],s:'pop',i:'You can still hear a lot of noise. What do you need?',m:['My headphones, please.','I need my headphones.','I need my headphones for my ears.']},
 {id:'water',k:['water'],s:'pour',i:'Your mouth is dry. What can you ask for?',m:['Some water, please.','I need some water.','Can I have some cold water, please?']},
 {id:'ball',k:['ball'],s:'pop',i:'Your hands want to squeeze something. What do you need?',m:['The soft ball.','I need the ball.','I need the soft ball to squeeze.']},
 {id:'timer',k:['five','minutes','5'],s:'pop',i:'How long do you want to stay here? You can ask for time.',m:['Five minutes, please.','I need five minutes.','Can I have five more minutes, please?']},
 {id:'calm',k:['calm','calmer'],s:'ding',i:'You had a good rest, and your body feels soft. How do you feel now?',m:['I feel calm.','I feel calm now.','I feel calm now, thank you.']}
];
const calmspaceSVG=n=>oScene('<rect x="1" y="1" width="398" height="298" rx="18" fill="#e3e9f7"/><path d="M1 236h398v45q0 18-18 18H19q-18 0-18-18z" fill="#c9bfe6"/><ellipse cx="200" cy="262" rx="176" ry="26" fill="#ddd5f1"/>'+CSLAMP+'<path d="M322 126l16-46h28l16 46z" fill="#fff" stroke="#c9b48a" stroke-width="4" stroke-linejoin="round"/>'+oLayers(CSSTEPS,CS,n));
const CSPIC={tent:'calmcorner',pillow:'softpillow',headphones:'headphones',water:'water',ball:'softball',timer:'sandtimer',calm:'calmboy'};
const csIcon=id=>CSPIC[id]?svg(CSPIC[id]):oIcon(CS,{light:'314 70 76 92'})(id);

const FEELBUILDS={
 feelchart:{steps:FCSTEPS,svg:feelchartSVG,icon:id=>svg(id+FCAT.find(x=>x[0]===id)[1]),bg:()=>feelScene('room'),wide:1,done:[['We finished the feelings chart!','You found a face for every feeling!'],'All of these feelings are okay.']},
 bodyclues:{steps:BCSTEPS,svg:bodycluesSVG,icon:bcIcon,bg:()=>feelScene('garden'),wide:1,done:[['You listened to your whole body!','Your body told us so much!'],'Slow breaths help us feel calm.']},
 calmspace:{steps:CSSTEPS,svg:calmspaceSVG,icon:csIcon,bg:()=>feelScene('corner'),wide:1,done:[['Your calm corner is ready!','What a nice, quiet place!'],'You can ask for a break any time.']}
};
/* the same steps in 2, 3, 4 and 5 words, for the words-per-sentence setting; each line keeps a word from the step's k list */
const FEELLEN={
 feelchart:Object.fromEntries(FCAT.map(([f])=>[f,[Cap(f)+' face.','The '+f+' face.','Add the '+f+' face.','We need the '+f+' face.']])),
 bodyclues:{heart:['My heart!','My fast heart.','My heart is fast.','My heart is so fast.'],face:['Hot face.','I feel hot.','My face feels hot.','My face feels very hot.'],ears:['My ears!','My ears hurt.','My ears really hurt.','Loud noise hurts my ears.'],hands:['Tight hands.','They feel tight.','My hands feel tight.','My hands feel very tight.'],tummy:['My tummy.','My tight tummy.','My tummy feels tight.','My tummy feels very tight.'],legs:['Jumping legs.','My jumping legs.','They want to jump.','My legs want to jump.'],eyes:['Sleepy eyes.','My sleepy eyes.','My eyes feel sleepy.','My eyes feel very sleepy.'],breath:['Slow breaths.','Take slow breaths.','I take slow breaths.','I can take slow breaths.']},
 calmspace:{tent:['Quiet place.','A quiet place.','A quiet place, please.','I need a quiet place.'],pillow:['A pillow.','A soft pillow.','I need a pillow.','I need a soft pillow.'],light:['Lights off.','Lights off, please.','Turn the light off.','Please turn the light off.'],headphones:['My headphones.','My headphones, please.','I need my headphones.','Can I have my headphones?'],water:['Some water.','Some water, please.','I need some water.','Can I have some water?'],ball:['Soft ball.','The soft ball.','I need the ball.','I need the soft ball.'],timer:['Five minutes.','Five minutes, please.','I need five minutes.','I need five more minutes.'],calm:['I’m calm.','I feel calm.','I feel calm now.','I feel very calm now.']}
};

/* Speech Mantra: Feelings theme: faces, backgrounds, questions, stories, chats and worlds
   Three steps, in the order of the worlds:
   1. Name it: He is sad.   2. Say why: I feel happy because I love this game.   3. Ask for help: I feel angry. I need a break.
   The first two worlds (Feelings Chart, Name the Feeling) are free: they are listed in FREE_WORLDS in js/core/pro.js. The other nine are Pro.
   No feeling is ever called bad or wrong, and nothing here flashes or moves by itself, so it stays gentle in calm mode too.
   Uses the drawing and card helpers of the ocean (seaMulti, seaPeer), train (TT), hero (HFIG, HHAIR, HMOUTH, HSTAR) and school (SCHA, SCHB, SCHAT)
   themes, whose content.js files load first.
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */

/* ---- the faces: every feeling can be drawn on the boy and on the girl ----
   bg: the soft circle behind the face, m: mouth, b: eyebrows, e: eyes (when they are not the usual ones), x: extras */
const FEEYES=(dx,dy,r)=>'<ellipse cx="77" cy="92" rx="11" ry="12" fill="#fff"/><ellipse cx="123" cy="92" rx="11" ry="12" fill="#fff"/><circle cx="'+(77+dx)+'" cy="'+(92+dy)+'" r="'+(r||6)+'" fill="#1b1f33"/><circle cx="'+(123+dx)+'" cy="'+(92+dy)+'" r="'+(r||6)+'" fill="#1b1f33"/>';
const FELID=d=>'<path d="'+d+'" stroke="#2a1d16" stroke-width="5" fill="none" stroke-linecap="round"/>';
const FECHEEK=(c,o)=>'<g fill="'+c+'" opacity="'+o+'"><circle cx="59" cy="116" r="10"/><circle cx="141" cy="116" r="10"/></g>';
const FEDROP='<path d="M158 50q12 16 0 22q-12-6 0-22z" fill="#5db4ee"/>';
const FEPARTS={
 happy:{bg:'#ffefb0',m:HMOUTH('M78 118q22 20 44 0',6),b:'M62 68q12-8 26-2M138 68q-12-8-26-2'},
 sad:{bg:'#cfe4fa',m:HMOUTH('M82 130q18-16 36 0'),b:'M60 74l24-12M140 74l-24-12',e:FEEYES(0,4),x:'<path d="M66 106q14 20 0 28q-14-8 0-28z" fill="#5db4ee" stroke="#fff" stroke-width="2"/>'},
 angry:{bg:'#fad2cd',m:HMOUTH('M80 128q20-14 40 0',6),b:'M58 66l30 12M142 66l-30 12',x:FECHEEK('#e8434f',.4)},
 scared:{bg:'#e1d6f7',m:'<ellipse cx="100" cy="126" rx="16" ry="9" fill="#7a2e2e"/><path d="M87 123h26" stroke="#fff" stroke-width="4"/>',b:'M62 66l22-10M138 66l-22-10',e:'<circle cx="77" cy="92" r="14" fill="#fff"/><circle cx="123" cy="92" r="14" fill="#fff"/><circle cx="77" cy="92" r="4.5" fill="#1b1f33"/><circle cx="123" cy="92" r="4.5" fill="#1b1f33"/>'},
 tired:{bg:'#dde2ef',m:'<ellipse cx="100" cy="126" rx="12" ry="11" fill="#7a2e2e"/>',b:'M62 72h24M138 72h-24',e:FELID('M66 92q11 8 22 0M112 92q11 8 22 0'),x:TT(166,52,'z',32,'#3a6fb0')+TT(184,32,'z',22,'#3a6fb0')},
 excited:{bg:'#ffdfbd',m:'<path d="M72 112q28 38 56 0z" fill="#7a2e2e"/><path d="M76 114h48l-6 8H82z" fill="#fff"/>',b:'M60 62q14-12 28-2M140 62q-14-12-28-2',x:FECHEEK('#ff8fa8',.6)+HSTAR(24,44,12)+HSTAR(176,44,12)},
 worried:{bg:'#d9ecec',m:HMOUTH('M80 126q7-8 13 0t13 0 14 0'),b:'M62 74l22-11M138 74l-22-11',e:FEEYES(5,-2),x:FEDROP},
 calm:{bg:'#cdf0dd',m:HMOUTH('M84 120q16 10 32 0'),b:'M62 72q12-5 24 0M138 72q-12-5-24 0',e:FELID('M66 92q11 7 22 0M112 92q11 7 22 0'),x:'<path d="M160 60q22-26 30-6q0 18-30 6z" fill="#5bb873"/><path d="M160 60l22-10" stroke="#1f5c2d" stroke-width="3" stroke-linecap="round"/>'},
 proud:{bg:'#ffe9a0',m:'<path d="M78 114q22 24 44 0z" fill="#7a2e2e"/><path d="M82 116h36l-5 6H87z" fill="#fff"/>',b:'M62 66q12-10 26-3M138 66q-12-10-26-3',x:HSTAR(144,164,18)},
 bored:{bg:'#e4e2dc',m:HMOUTH('M84 126h30'),b:'M62 70h24M138 70h-24',e:FEEYES(5,4)+'<path d="M64 88h26M110 88h26" stroke="#2a1d16" stroke-width="5" stroke-linecap="round"/>'},
 surprised:{bg:'#d3f0fb',m:'<ellipse cx="100" cy="127" rx="11" ry="14" fill="#7a2e2e"/>',b:'M62 58q12-10 24 0M138 58q-12-10-24 0',e:'<circle cx="77" cy="92" r="13" fill="#fff"/><circle cx="123" cy="92" r="13" fill="#fff"/><circle cx="77" cy="92" r="6" fill="#1b1f33"/><circle cx="123" cy="92" r="6" fill="#1b1f33"/>'},
 shy:{bg:'#fbdce8',m:HMOUTH('M88 122q10 7 22 1'),b:'M62 70q12-6 24 0M138 70q-12-6-24 0',e:FEEYES(-3,7),x:FECHEEK('#ff6f8f',.65)}
};
const FEFACE=(o,f)=>{const p=FEPARTS[f];return '<circle cx="100" cy="98" r="96" fill="'+p.bg+'"/>'+
 (o.hair==='long'?'<path d="M44 74q-14 52-4 72h120q10-20-4-72z" fill="'+o.hc+'"/>':'')+
 '<path d="M30 164q10-26 42-28h56q32 2 42 28a96 96 0 0 1-140 0z" fill="url(#'+o.tee+')"/><path d="M78 136q22 20 44 0z" fill="'+o.skin+'"/>'+
 '<ellipse cx="100" cy="86" rx="54" ry="56" fill="'+o.skin+'"/><g transform="translate(-93 -15) scale(1.93)">'+HHAIR[o.hair](o.hc)+'</g>'+
 (p.e||FEEYES(1,1))+'<path d="'+p.b+'" stroke="#2a1d16" stroke-width="6" fill="none" stroke-linecap="round"/>'+p.m+(p.x||'')};
const FEBOY=Object.assign({tee:'trBlue'},SCHA),FEGIRL=Object.assign({tee:'hrTeal'},SCHB);

/* the words for each feeling: the words that count as naming it, what the face shows, and what helps */
const FEWORDS={
 happy:[['happy','glad'],['smiling'],'sad','laugh and play'],
 sad:[['sad','unhappy','upset'],['a tear'],'happy','ask for a hug'],
 angry:[['angry','mad','cross'],['red cheeks'],'sleepy','ask for a break'],
 scared:[['scared','afraid','frightened'],['big eyes'],'bored','ask a grown-up to stay'],
 tired:[['tired','sleepy'],['sleepy eyes'],'excited','have a rest'],
 excited:[['excited'],['a big smile'],'tired','jump up and down'],
 worried:[['worried','nervous'],['thinking'],'proud','talk to someone'],
 calm:[['calm','relaxed'],['a soft face'],'angry','take slow breaths'],
 proud:[['proud'],['a gold star'],'scared','show a friend'],
 bored:[['bored'],['a flat mouth'],'excited','find a new game'],
 surprised:[['surprised'],['a round mouth'],'sleepy','say wow'],
 shy:[['shy'],['pink cheeks'],'angry','wave hello']
};
for(const f in FEWORDS)for(const [who,o] of [['boy',FEBOY],['girl',FEGIRL]]){const [k,w,not,can]=FEWORDS[f],a=/^[aeiou]/.test(f)?'an ':'a ';
 D[f+who]=FEFACE(o,f);
 IT[f+who]={n:f+' '+who,a:a+f+' '+who,k,w,ch:Cap(f)+' or '+not+'?',m:'The '+who+' is '+f+'.',can,o:1}}

Object.assign(D,{
feelings:'<g transform="translate(0 0) scale(.62)">'+FEFACE(FEBOY,'happy')+'</g><g transform="translate(78 4) scale(.6)">'+FEFACE(FEGIRL,'sad')+'</g><g transform="translate(38 80) scale(.6)">'+FEFACE(FEBOY,'calm')+'</g>',
calmcorner:S+'<path d="M100 18L20 172h160z" fill="url(#hrTeal)" stroke="#0d7468" stroke-width="5" stroke-linejoin="round"/><path d="M100 60L58 172h84z" fill="#fff3d0"/><path d="M100 60q-6 70-42 112h-14zM100 60q6 70 42 112h14z" fill="#d6f5ef" stroke="#0d7468" stroke-width="3" stroke-linejoin="round"/><path d="M100 18V6" stroke="#9a6136" stroke-width="6" stroke-linecap="round"/><ellipse cx="100" cy="164" rx="30" ry="12" fill="url(#trPur)"/>'+HSTAR(100,104,12)+'<path d="M10 180q90-14 180 0" stroke="#b8a6e8" stroke-width="9" fill="none" stroke-linecap="round"/>',
softpillow:S+'<path d="M26 60q74 18 148 0q14 0 10 14q-12 38 0 76q4 14-10 14q-74-16-148 0q-14 0-10-14q12-38 0-76q-4-14 10-14z" fill="url(#hrIce)" stroke="#5ba6cc" stroke-width="5" stroke-linejoin="round"/><path d="M52 90q48 10 96 0M52 134q48-10 96 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>',
softball:S+'<circle cx="100" cy="102" r="70" fill="url(#hrOrg)" stroke="#a84c04" stroke-width="5"/><path d="M58 88q10 12 0 28M142 88q-10 12 0 28M88 62q12 8 24 0M88 144q12-8 24 0" stroke="#a84c04" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="76" cy="66" rx="15" ry="9" fill="#fff" opacity=".6" transform="rotate(-30 76 66)"/>',
sandtimer:S+'<rect x="44" y="14" width="112" height="18" rx="7" fill="url(#trBrn)" stroke="#633a1c" stroke-width="4"/><rect x="44" y="166" width="112" height="18" rx="7" fill="url(#trBrn)" stroke="#633a1c" stroke-width="4"/><path d="M60 32h80q2 44-32 68q34 24 32 66H60q-2-42 32-66q-34-24-32-68z" fill="#eaf6ff" stroke="#8fa3b8" stroke-width="5" stroke-linejoin="round"/><path d="M69 58h62q-6 22-31 38q-25-16-31-38z" fill="#ffc93c"/><path d="M100 96v50" stroke="#ffc93c" stroke-width="4"/><path d="M68 164q4-22 32-26q28 4 32 26z" fill="#ffc93c"/>',
storm:'<g fill="#7f8fb0"><circle cx="62" cy="82" r="38"/><circle cx="106" cy="62" r="46"/><circle cx="148" cy="86" r="34"/><rect x="40" y="80" width="126" height="42" rx="21"/></g><path d="M106 110l-26 40h22l-12 38 42-50h-24l14-28z" fill="#ffd23f" stroke="#a87708" stroke-width="4" stroke-linejoin="round"/><path d="M52 134l-8 22M156 134l-8 22M72 140l-6 18" stroke="#5db4ee" stroke-width="7" stroke-linecap="round"/>'
});
const FEIT=(n,a,k,w,ch,m,can)=>({n,a,k,w,ch,m,can,o:1});
Object.assign(IT,{
feelings:FEIT('feelings','some feelings',['feelings','faces'],['happy','sad','calm'],'Are they faces or shoes?','The faces show three feelings.','change every day'),
calmcorner:FEIT('calm corner','a calm corner',['calm','corner','tent','break'],['green','quiet'],'Is it quiet or loud?','The calm corner is a quiet place.','help you rest'),
softpillow:FEIT('pillow','a pillow',['pillow'],['blue','soft'],'Is it soft or hard?','The pillow is blue and soft.','help you rest'),
softball:FEIT('soft ball','a soft ball',['ball'],['orange','soft'],'Do you squeeze it or eat it?','The soft ball is good to squeeze.','keep your hands busy'),
sandtimer:FEIT('sand timer','a sand timer',['timer','sand'],['yellow sand'],'Does it show time or food?','The sand timer has yellow sand.','show how long to wait'),
storm:FEIT('storm','a storm',['storm','thunder'],['a dark cloud','rain'],'Is it a storm or a rainbow?','The storm has a dark cloud.','be very loud')
});
/* feelings stickers for the gift shelf */
const FEELTHINGS=['happyboy','excitedgirl','proudboy','calmgirl','surprisedboy','happygirl','calmcorner','softpillow','softball','sandtimer'];

/* ================= STEP 1: NAME IT ================= */
/* In every list, n is the sentence in 2, 3, 4 and 5 words, for the words-per-sentence setting. Every line is a natural thing to say. */
/* ---- Name the Feeling: one face, one short sentence ---- */
const FENAME=[
 {a:'happyboy',q:'Look, he has a smile. How does he feel?',ch:'Is he happy or sad?',m:'He is happy.'},
 {a:'sadgirl',q:'There is a tear on her face. How does she feel?',ch:'Is she sad or excited?',m:'She is sad.'},
 {a:'angryboy',q:'His eyebrows go down, and his cheeks are red. How does he feel?',ch:'Is he angry or sleepy?',m:'He is angry.'},
 {a:'scaredgirl',q:'Her eyes are very big. How does she feel?',ch:'Is she scared or bored?',m:'She is scared.'},
 {a:'tiredboy',q:'His eyes are closing, and his mouth is open. How does he feel?',ch:'Is he tired or angry?',m:'He is tired.'},
 {a:'excitedgirl',q:'Something fun is coming, and she can’t wait! How does she feel?',ch:'Is she excited or tired?',m:'She is excited.'},
 {a:'worriedboy',q:'He is thinking about a problem. How does he feel?',ch:'Is he worried or proud?',m:'He is worried.'},
 {a:'calmgirl',q:'Her face is soft, and she breathes slowly. How does she feel?',ch:'Is she calm or angry?',m:'She is calm.'},
 {a:'proudboy',q:'He did something hard all by himself. How does he feel?',ch:'Is he proud or scared?',m:'He is proud.'},
 {a:'boredgirl',q:'She has nothing to do. How does she feel?',ch:'Is she bored or excited?',m:'She is bored.'},
 {a:'surprisedboy',q:'His mouth is round, and his eyebrows go up. How does he feel?',ch:'Is he surprised or sleepy?',m:'He is surprised.'},
 {a:'shygirl',q:'She is looking down, and her cheeks are pink. How does she feel?',ch:'Is she shy or angry?',m:'She is shy.'}
];
FENAME.forEach(x=>{const [w,,f]=x.m.replace('.','').split(' ');x.n=[w+'’s '+f+'.',x.m,w+' is very '+f+'.',w+' is feeling very '+f+'.']});
/* the first visits stay with the eight feelings of the chart; the other four come later */
const FENAMEMK=(t,n)=>shuffle(FENAME.slice(0,t>1?12:8)).slice(0,n).map(x=>seaPeer(x,x.a));

/* ---- Which Face?: something happens, and he picks the face that fits ---- */
const FEPICK=[
 {a:'happygirl',p:['happygirl','angrygirl'],q:'Her friend wants to play with her. How does she feel?',ch:'Happy or angry?',m:'I think she feels happy.',r:()=>'Playing with a friend is nice.'},
 {a:'sadboy',p:['excitedboy','sadboy'],q:'His balloon flew away. How does he feel?',ch:'Excited or sad?',m:'I think he feels sad.',r:()=>'It is hard to lose something.'},
 {a:'angrygirl',p:['angrygirl','calmgirl'],q:'Somebody drew on her book. How does she feel?',ch:'Angry or calm?',m:'I think she feels angry.',r:()=>'It is okay to feel angry.'},
 {a:'scaredboy',p:['boredboy','scaredboy'],q:'A big dog is barking at him. How does he feel?',ch:'Bored or scared?',m:'I think he feels scared.',r:()=>'A loud bark can be scary.'},
 {a:'tiredgirl',p:['tiredgirl','surprisedgirl'],q:'She did not sleep last night. How does she feel?',ch:'Tired or surprised?',m:'I think she feels tired.',r:()=>'She needs a good rest.'},
 {a:'excitedboy',p:['tiredboy','excitedboy'],q:'He is going to the water park today! How does he feel?',ch:'Tired or excited?',m:'I think he feels excited.',r:()=>'He can’t wait to go!'},
 {a:'worriedgirl',p:['worriedgirl','proudgirl'],q:'She can’t find her homework. How does she feel?',ch:'Worried or proud?',m:'I think she feels worried.',r:()=>'Someone can help her look for it.'},
 {a:'calmboy',p:['angryboy','calmboy'],q:'He is lying on the grass and looking at the clouds. How does he feel?',ch:'Angry or calm?',m:'I think he feels calm.',r:()=>'It is so quiet there.'},
 {a:'surprisedgirl',p:['boredgirl','surprisedgirl'],q:'Her friends jumped out and said: Happy birthday! How does she feel?',ch:'Bored or surprised?',m:'I think she feels surprised.',r:()=>'She did not know they were there!'},
 {a:'proudboy',p:['proudboy','shyboy'],q:'He learned to ride a bike today. How does he feel?',ch:'Proud or shy?',m:'I think he feels proud.',r:()=>'He tried again and again.'}
];
FEPICK.forEach(x=>{const w=x.m.split(' ')[2],f=x.m.replace('.','').split(' ')[4];x.n=[Cap(w)+'’s '+f+'.',Cap(w)+' feels '+f+'.','I think '+w+'’s '+f+'.',x.m]});
const FEPICKMK=(t,n)=>shuffle(FEPICK).slice(0,n).map(x=>seaMulti(x,'I think '+x.m.split(' ')[2]+' feels ___.'));

/* ================= STEP 2: SAY WHY ================= */
/* ---- Tell Me Why: first about someone else, then about himself with the same feeling ---- */
const FEWHY=[
 {f:'happy',a:'happyboy',p:['happyboy','dog'],q:'His dog is playing with him. How does he feel, and why?',ch:'Is he happy or angry?',m:'He feels happy because his dog is playing.',n:['He’s happy.','He feels happy.','He loves his dog.','He’s happy with his dog.'],r:()=>'Dogs can be so much fun.'},
 {f:'sad',a:'sadgirl',p:['sadgirl','icecream'],q:'Her ice cream fell on the ground. How does she feel, and why?',ch:'Is she sad or proud?',m:'She feels sad because her ice cream fell.',n:['She’s sad.','She feels sad.','Her ice cream fell.','She’s sad because it fell.'],r:()=>'It is okay to feel sad.'},
 {f:'angry',a:'angryboy',p:['angryboy','brokencar'],q:'His little brother broke his toy car. How does he feel, and why?',ch:'Is he angry or excited?',m:'He feels angry because his car is broken.',n:['He’s angry.','He feels angry.','His car is broken.','He’s angry because it broke.'],r:()=>'Everybody feels angry sometimes.'},
 {f:'scared',a:'scaredgirl',p:['scaredgirl','storm'],q:'There is loud thunder outside. How does she feel, and why?',ch:'Is she scared or bored?',m:'She feels scared because the thunder is loud.',n:['She’s scared.','She feels scared.','The thunder is loud.','She’s scared of the thunder.'],r:()=>'Thunder is loud, but she is safe inside.'},
 {f:'tired',a:'tiredboy',p:['tiredboy','football'],q:'He played football all day long. How does he feel, and why?',ch:'Is he tired or shy?',m:'He feels tired because he played all day.',n:['He’s tired.','He feels tired.','He played all day.','He’s tired because he played.'],r:()=>'His body needs a rest now.'},
 {f:'excited',a:'excitedgirl',p:['excitedgirl','cake'],q:'Tomorrow is her birthday! How does she feel, and why?',ch:'Is she excited or angry?',m:'She feels excited because her birthday is tomorrow.',n:['She’s excited.','She feels excited.','Her birthday is tomorrow.','She’s excited for her birthday.'],r:()=>'Only one more sleep!'},
 {f:'worried',a:'worriedboy',p:['worriedboy','doctor'],q:'He is going to see a new doctor. How does he feel, and why?',ch:'Is he worried or bored?',m:'He feels worried because the doctor is new.',n:['He’s worried.','He feels worried.','The doctor is new.','He’s worried about the doctor.'],r:()=>'New things can feel hard at first.'},
 {f:'calm',a:'calmgirl',p:['calmgirl','storybook'],q:'She is in a quiet room with a good book. How does she feel, and why?',ch:'Is she calm or scared?',m:'She feels calm because the room is quiet.',n:['She’s calm.','She feels calm.','The room is quiet.','She’s calm because it’s quiet.'],r:()=>'A quiet place can feel so good.'},
 {f:'proud',a:'proudboy',p:['proudboy','rainbowart'],q:'He painted this big picture all by himself. How does he feel, and why?',ch:'Is he proud or sad?',m:'He feels proud because he painted it himself.',n:['He’s proud.','He feels proud.','He painted it himself.','He’s proud of his painting.'],r:()=>'He worked hard on it.'},
 {f:'bored',a:'boredgirl',p:['boredgirl','sandtimer'],q:'She has been waiting for a very long time. How does she feel, and why?',ch:'Is she bored or surprised?',m:'She feels bored because the wait is long.',n:['She’s bored.','She feels bored.','The wait is long.','She’s bored because she’s waiting.'],r:()=>'Waiting is not easy.'}
];
const FEME=[
 {f:'happy',a:'happyboy',q:'Now it is about you. You are playing your favourite game! How do you feel, and why?',m:'I feel happy because I love this game.',n:['I’m happy.','I feel happy.','I love this game.','I’m happy because I’m playing.']},
 {f:'sad',a:'sadgirl',q:'Now it is about you. Your best friend had to go home. How do you feel, and why?',m:'I feel sad because my friend went home.',n:['I’m sad.','I feel sad.','My friend went home.','I’m sad without my friend.']},
 {f:'angry',a:'angryboy',q:'Now it is about you. Somebody pushed you in the line. How do you feel, and why?',m:'I feel angry because somebody pushed me.',n:['I’m angry.','I feel angry.','Somebody just pushed me.','I’m angry because they pushed.']},
 {f:'scared',a:'scaredgirl',q:'Now it is about you. The lights went out! How do you feel, and why?',m:'I feel scared because it is so dark.',n:['I’m scared.','I feel scared.','It is so dark.','I’m scared because it’s dark.']},
 {f:'tired',a:'tiredboy',q:'Now it is about you. You woke up very early today. How do you feel, and why?',m:'I feel tired because I woke up early.',n:['I’m tired.','I feel tired.','I woke up early.','I woke up too early.']},
 {f:'excited',a:'excitedgirl',q:'Now it is about you. We are going to the beach today! How do you feel, and why?',m:'I feel excited because I love the beach.',n:['I’m excited.','I feel excited.','I love the beach.','I’m excited about the beach.']},
 {f:'worried',a:'worriedboy',q:'Now it is about you. You can’t find your school bag. How do you feel, and why?',m:'I feel worried because my bag is lost.',n:['I’m worried.','I feel worried.','My bag is lost.','I’m worried about my bag.']},
 {f:'calm',a:'calmgirl',q:'Now it is about you. You are listening to soft music. How do you feel, and why?',m:'I feel calm because the music is soft.',n:['I’m calm.','I feel calm.','The music is soft.','This music makes me calm.']},
 {f:'proud',a:'proudboy',q:'Now it is about you. You made your own breakfast today! How do you feel, and why?',m:'I feel proud because I made it myself.',n:['I’m proud.','I feel proud.','I made it myself.','I’m proud of my breakfast.']},
 {f:'bored',a:'boredgirl',q:'Now it is about you. You read the same book ten times. How do you feel, and why?',m:'I feel bored because I know this book.',n:['I’m bored.','I feel bored.','I know this book.','I’m bored with this book.']}
];
const FEWHYMK=(t,n)=>shuffle(FEWHY).flatMap(x=>[seaMulti(x,(/^She/.test(x.m)?'She':'He')+' feels ___ because ___.'),seaPeer(FEME.find(c=>c.f===x.f),x.a)]).slice(0,n);

/* ---- Talk About Me: his own feelings. Every answer is fine, so the replies never say he is right or wrong ---- */
const MYFEELCHATS=[
 {t:'Being happy',i:'happyboy',turns:[
  {q:'I feel happy because it is sunny. What makes you happy?',st:'I feel happy because ___.',ch:'Playing a game, or seeing a friend?',m:'I feel happy because I can play.',n:['I’m happy.','I feel happy.','Games make me happy.','I’m happy when I play.'],r:a=>'Thank you for telling me.'},
  {ask:'Now ask me: What makes you happy?',st:'What makes you happy?',n:['Happy too?','Are you happy?','What makes you happy?','What makes you feel happy?'],reply:'Music makes me happy. I like to sing.'},
  {q:'What does your body do when you are happy?',st:'I ___.',ch:'Do you jump, or do you smile?',m:'I jump up and down and smile.',n:['I jump.','I jump around.','I jump and smile.','I jump up and down.'],r:a=>'Everybody shows happy in their own way.'},
  {q:'Who do you like to tell when you are happy?',st:'I tell ___.',ch:'Your mum or your friend?',m:'I like to tell my mum about it.',n:['My mum.','Tell my mum.','I tell my mum.','I like telling my mum.'],r:a=>'It feels good to share happy news.'}]},
 {t:'Being sad',i:'sadgirl',turns:[
  {q:'I feel sad because my toy broke. When do you feel sad?',st:'I feel sad when ___.',ch:'When a game ends, or when a friend goes home?',m:'I feel sad when my game ends.',n:['Game over.','I feel sad.','Sometimes I feel sad.','I’m sad when games end.'],r:a=>'Thank you for telling me. It is okay to feel sad.'},
  {q:'What helps you when you are sad?',st:'___ helps me.',ch:'A hug, or some quiet time?',m:'A big hug from my mum helps me.',n:['A hug.','A big hug.','Mum’s hugs help me.','A hug from Mum helps.'],r:a=>'It is good to know what helps you.'},
  {ask:'I am still a bit sad. Ask me: Why do you feel sad?',st:'Why do you feel sad?',n:['Why sad?','What is wrong?','Why are you sad?','Why do you feel sad?'],reply:'I miss my grandma. Thank you for asking me.'},
  {q:'What can you say to help me feel better?',st:'It’s okay, ___.',ch:'It’s okay, or go away?',m:'It’s okay. I am here with you.',n:['It’s okay.','It’ll be okay.','I am right here.','I am here with you.'],r:a=>'Thank you for talking to me.'}]},
 {t:'Being worried',i:'worriedboy',turns:[
  {q:'I feel worried because I have a test. What makes you worried?',st:'I feel worried ___.',ch:'New places, or big tests?',m:'I feel worried when I go to new places.',n:['New places.','I feel worried.','New places worry me.','I’m worried in new places.'],r:a=>'Thank you for telling me. Lots of people feel worried.'},
  {q:'How big is your worry today?',st:'It is ___.',ch:'Is it big or small?',m:'It is only a small worry today.',n:['It’s small.','It’s very small.','It’s a small worry.','It is a small worry.'],r:a=>'Okay. Now I know how you feel.'},
  {q:'Who can you talk to when you are worried?',st:'I can talk to ___.',ch:'Your dad or a chair?',m:'I can talk to my dad about it.',n:['My dad.','Talk to Dad.','I tell my dad.','I can tell my dad.'],r:a=>'Talking can make a worry smaller.'},
  {ask:'Now ask me: What helps you feel better?',st:'What helps you feel better?',n:['What helps?','What helps you?','What helps you most?','What helps you feel better?'],reply:'Slow breaths help me. In, and out.'}]}
];

/* ---- Feelings Stories ---- */
const FESTORIES=[
 {s:[[['angryboy'],'bang'],[['calmcorner'],'arrow'],[['calmboy'],'heart']],l:['First, my tower fell and I felt angry.','Then, I took a break in the calm corner.','Last, I felt calm and built it again.'],
  n:[['I’m angry!','My tower fell.','First, my tower fell.','First, I felt very angry.'],['I rested.','I just rested.','I took a break.','Then, I took a break.'],['Calm again.','I felt calm.','Last, I felt calm.','Last, I felt calm again.']]},
 {s:[[['worriedgirl','school'],'q'],[['worriedgirl','teacher'],'arrow'],[['happygirl'],'heart']],l:['First, I felt worried about my new school.','Then, I told my new teacher about it.','Last, she helped me and I felt happy.'],
  n:[['I’m worried.','I felt worried.','First, I felt worried.','First, I felt very worried.'],['Told teacher.','I told her.','I told my teacher.','Then, I told my teacher.'],['I’m happy!','She helped me.','Last, I felt happy.','Last, she helped me smile.']]},
 {s:[[['sadboy','ball'],'bang'],[['classmates'],'q'],[['happyboy','ball'],'heart']],l:['First, I lost my ball and felt sad.','Then, I asked my friends to help me.','Last, we found the ball and I felt happy.'],
  n:[['Lost ball.','I felt sad.','I lost my ball.','First, I lost my ball.'],['Help me!','My friends helped.','I asked my friends.','Then, I asked my friends.'],['Found it!','We found it!','Last, we found it!','Last, we found my ball!']]},
 {s:[[['storm','scaredgirl'],'bang'],[['schoolmum'],'heart'],[['calmgirl','softpillow'],'heart']],l:['First, there was loud thunder and I felt scared.','Then, my mum came and sat with me.','Last, I felt calm and went to sleep.'],
  n:[['Loud thunder!','I felt scared.','The thunder scared me.','First, the thunder scared me.'],['Mum came.','My mum came.','Then, my mum came.','Then, Mum sat with me.'],['I slept.','I felt better.','Last, I fell asleep.','Last, I felt calm again.']]}
];
const FEPREDICT=[
 {p:['angryboy','calmcorner'],q:'He is angry, and he wants to shout. What can he do?',ch:'Take a break or break a chair?',st:'He can ___.',m:'I think he can take a break.',n:['A break.','Take a break.','He takes a break.','He can take a break.'],keys:[]},
 {p:['sadgirl','classmates'],q:'She is sad and alone. What will help her?',ch:'A friend or a rock?',st:'___ will help her.',m:'I think a friend will help her.',n:['A friend.','A good friend.','A friend will help.','A friend will help her.'],keys:[]},
 {p:['scaredgirl','torch'],q:'She is scared of the dark. What will she do?',ch:'Turn on a light or eat a sock?',st:'She will ___.',m:'I think she will turn on a light.',n:['A light.','Some more light.','She needs a light.','She will find a light.'],keys:[]},
 {p:['tiredboy','softpillow'],q:'He is so tired after school. What will he do?',ch:'Have a rest or run ten miles?',st:'He will ___.',m:'I think he will have a rest.',n:['He’ll rest.','He will rest.','He needs a rest.','He will have a rest.'],keys:[]}
];

/* ================= STEP 3: ASK FOR HELP ================= */
/* ---- What Helps?: choose what helps someone, then say the feeling and ask for what he needs himself ---- */
const FEHELP=[
 {f:'angry',a:'calmcorner',p:['calmcorner','bell'],q:'He is angry, and he wants to shout. What can help him?',ch:'A break or a loud bell?',m:'A quiet break can help him.',n:['A break.','A quiet break.','A break helps him.','A break can help him.'],r:()=>'A quiet place can help.'},
 {f:'scared',a:'schoolmum',p:['duck','schoolmum'],q:'She is scared of the thunder. Who can help her?',ch:'A duck or her mum?',m:'Her mum can sit with her.',n:['Her mum.','Tell her mum.','Her mum can help.','Her mum can help her.'],r:()=>'It is good to have someone near.'},
 {f:'sad',a:'classmates',p:['classmates','icepack'],q:'She is sad today. Who can give her a hug?',ch:'Her friend or an ice pack?',m:'Her friend can give her a hug.',n:['Her friend.','Ask her friend.','Her friend hugs her.','Her friend can hug her.'],r:()=>'A hug can feel nice, if you want one.'},
 {f:'tired',a:'softpillow',p:['football','softpillow'],q:'He is so tired. What does he need?',ch:'A football or a soft pillow?',m:'He needs to rest on a soft pillow.',n:['A pillow.','A soft pillow.','He needs a pillow.','He needs a soft pillow.'],r:()=>'Rest helps a tired body.'},
 {f:'worried',a:'teacher',p:['teacher','duck'],q:'He is worried about a test. Who can he talk to?',ch:'His teacher or a duck?',m:'He can talk to his kind teacher.',n:['His teacher.','Tell his teacher.','He tells his teacher.','He can tell his teacher.'],r:()=>'Talking can make a worry smaller.'},
 {f:'bored',a:'paintbox',p:['tissue','paintbox'],q:'She is bored at home. What can she do?',ch:'Look at a tissue or paint a picture?',m:'She can paint a big picture.',n:['Paint something.','Paint a picture.','She paints a picture.','She can paint a picture.'],r:()=>'There are so many things to try.'},
 {f:'excited',a:'swing',p:['swing','storybook'],q:'He is so excited that he can’t sit still. Where can he move?',ch:'On the swing or on a book?',m:'He can play outside on the swing.',n:['The swing.','On the swing.','Play on the swing.','He can use the swing.'],r:()=>'Moving feels good when you are excited.'},
 {f:'shy',a:'newkid',p:['rocket','newkid'],q:'She feels shy at a party. What can she do first?',ch:'Fly away in a rocket or wave hello?',m:'She can wave and say hello.',n:['Wave hello.','She can wave.','She can wave hello.','She can smile and wave.'],r:()=>'A little wave is a good start.'}
];
const FENEED=[
 {f:'angry',a:'angryboy',q:'Now it is about you. You feel angry. What can you tell me?',m:'I feel angry. I need a break.',n:['Break, please.','A break, please.','I need a break.','I’m angry. A break, please.']},
 {f:'scared',a:'scaredgirl',q:'Now it is about you. You feel scared. What can you tell me?',m:'I feel scared. Please stay with me.',n:['Stay, please.','Stay with me.','Please stay with me.','I’m scared. Stay with me.']},
 {f:'sad',a:'sadgirl',q:'Now it is about you. You feel sad. What can you tell me?',m:'I feel sad. I want a hug.',n:['Hug, please.','A hug, please.','I want a hug.','I’m sad. A hug, please.']},
 {f:'tired',a:'tiredboy',q:'Now it is about you. You feel tired. What can you tell me?',m:'I feel tired. I need to rest.',n:['Rest, please.','A rest, please.','I need to rest.','I’m tired. A rest, please.']},
 {f:'worried',a:'worriedboy',q:'Now it is about you. You feel worried. What can you ask me?',m:'I feel worried. Can we talk about it?',n:['Talk, please?','Can we talk?','Can we talk, please?','I’m worried. Can we talk?']},
 {f:'bored',a:'boredgirl',q:'Now it is about you. You feel bored. What can you ask me?',m:'I feel bored. Can we play something?',n:['Play, please?','Can we play?','Can we play, please?','I’m bored. Can we play?']},
 {f:'excited',a:'excitedboy',q:'Now it is about you. You feel excited, and you want to move. What can you ask me?',m:'I feel excited. Can we go and jump?',n:['Jump, please?','Can we jump?','Can we jump, please?','I’m excited. Can we jump?']},
 {f:'shy',a:'shygirl',q:'Now it is about you. You feel shy. What can you ask me?',m:'I feel shy. Can you come with me?',n:['Come, please?','Come with me?','Please come with me.','I’m shy. Come with me?']}
];
const FEHELPMK=(t,n)=>{const f=FEHELP[0],l=[f].concat(shuffle(FEHELP.slice(1)));/* asking for a break always comes first */
 return l.flatMap(x=>{const me=FENEED.find(c=>c.f===x.f);return [seaMulti(x,'___ can help.'),seaPeer(me,me.a)]}).slice(0,n)};

/* ---- I Need a Break: stop, say the feeling, ask for what helps, and say when he is ready ---- */
const BREAKCHATS=[
 {t:'Feeling angry',i:'angryboy',turns:[
  {q:'Oh no, your tower of blocks fell down! How do you feel?',st:'I feel ___.',ch:'Angry or sleepy?',m:'I feel angry because my tower fell.',n:['So angry!','I’m so angry!','I feel really angry.','I’m angry that it fell.'],r:a=>'Thank you for telling me. All feelings are okay.'},
  {ask:'You can ask me: Can I take a break?',st:'Can I take a break?',n:['Break, please?','A break, please?','Can I stop now?','Can I take a break?'],reply:'Yes, of course. You can go to the calm corner.'},
  {q:'What do you want to do in the calm corner?',st:'I want to ___.',ch:'Take slow breaths, or squeeze a soft ball?',cp:['softball','softpillow'],m:'I want to squeeze the soft ball.',n:['Soft ball.','The soft ball.','The soft ball, please.','I want the soft ball.'],r:a=>'Okay. I will wait for you here.'},
  {q:'Your break is over. How do you feel now?',st:'I feel ___.',ch:'Calm, or do you need more time?',m:'I feel much calmer now, thank you.',n:['Calm now.','I’m calm now.','I feel calm now.','I feel much calmer now.'],r:a=>'Okay. You can always ask for more time.'}]},
 {t:'A party that is too loud',i:'kidloud',turns:[
  {q:'We are at a party, and the music is so loud! How is it for you?',st:'It is ___.',ch:'Too loud, or just right?',m:'It is too loud for me in here.',n:['Too loud.','It’s too loud.','It is too loud.','It’s too loud in here.'],r:a=>'Thank you for telling me.'},
  {ask:'You can ask me: Can we go outside, please?',st:'Can we go outside, please?',n:['Outside, please?','Go outside, please?','Can we go outside?','Can we go outside, please?'],reply:'Yes. Let’s go to the garden. It is quiet there.'},
  {q:'We are outside now. What do you need?',st:'I need ___.',ch:'Some water or more noise?',cp:['water','bell'],m:'I need some water and a quiet minute.',n:['Water, please.','Some water, please.','I need some water.','I need some cold water.'],r:a=>'Okay. We can do that.'},
  {q:'Do you want to go back to the party, or stay here?',st:'I want to ___.',ch:'Go back or stay here?',m:'I want to stay here a bit longer.',n:['Stay here.','Stay here, please.','I want to stay.','I want to stay here.'],r:a=>'Okay. Thank you for telling me.'}]},
 {t:'Homework that is too hard',i:'schoolmum',turns:[
  {q:'I am Mum. You stopped writing your homework. What is wrong?',st:'It is ___.',ch:'Is it too hard, or too yummy?',m:'This homework is too hard for me.',n:['Too hard.','It’s too hard.','It is too hard.','It’s too hard for me.'],r:a=>'Thank you for telling me.'},
  {q:'How does it make you feel?',st:'I feel ___.',ch:'Upset or excited?',m:'I feel upset because I can’t do it.',n:['I’m upset.','I feel upset.','I feel really upset.','I’m upset because it’s hard.'],r:a=>'I understand. Some work is really hard.'},
  {ask:'You can ask me: Can you help me with this?',st:'Can you help me with this?',n:['Help, please?','Help me, please?','Can you help me?','Can you help with this?'],reply:'Yes. Let’s do the first one together.'},
  {q:'Do you want to start now, or rest first?',st:'I want to ___.',ch:'Start now or rest first?',m:'I want to rest first, then start again.',n:['Rest first.','A rest first.','I’ll have a rest.','I want to rest first.'],r:a=>'Okay, we can do that.'}]}
];

/* ---- Check on a Friend: seeing how someone else feels, and what to say ---- */
const FRIENDCHATS=[
 {t:'A sad friend',i:'sadboy',turns:[
  {q:'My cat is sick, and I feel sad. What can you say to me?',st:'I’m sorry ___.',ch:'I’m sorry, or happy birthday?',m:'I’m sorry that your cat is sick.',n:['I’m sorry.','I’m so sorry.','I’m sorry about that.','I’m sorry about your cat.'],r:a=>'Thank you for talking to me.'},
  {ask:'Now ask me: Do you want a hug?',st:'Do you want a hug?',n:['A hug?','Want a hug?','Would a hug help?','Do you want a hug?'],reply:'Yes, please. Thank you for asking me first.'},
  {q:'What can we do together?',st:'We can ___.',ch:'Draw a card or shout?',m:'We can draw a card for your cat.',n:['Draw something.','Draw a card.','We can draw together.','We can draw a card.'],r:a=>'Okay. That makes me feel a little better.'},
  {q:'I have to go home now. What do you say to me?',st:'I hope ___.',ch:'I hope your cat gets better, or good morning?',m:'I hope your cat gets better soon.',n:['Bye! Smile!','Get well soon!','I hope she’s better.','I hope your cat’s better.'],r:a=>'Thank you. See you tomorrow!'}]},
 {t:'An angry friend',i:'angrygirl',turns:[
  {q:'I feel angry! You took my pencil and did not ask me. What can you say?',st:'I’m sorry, ___.',ch:'I’m sorry, or good night?',m:'I’m sorry. I will ask you next time.',n:['Sorry, friend.','I’m really sorry.','I’m sorry I did.','I’m sorry I took it.'],r:a=>'Thank you for talking to me about it.'},
  {q:'What can you do with my pencil now?',st:'I can ___.',ch:'Give it back or eat it?',m:'I can give your pencil back to you.',n:['Your pencil.','Here’s your pencil.','Take your pencil back.','I can give it back.'],r:a=>'Okay, thank you.'},
  {ask:'I took some slow breaths. Now ask me: Are you okay now?',st:'Are you okay now?',n:['You okay?','Are you okay?','Are you okay now?','Are you feeling okay now?'],reply:'Yes, I feel calm now. Let’s draw together.'},
  {q:'We both want the red pencil. What can we do?',st:'We can ___.',ch:'Take turns or run away?',m:'We can take turns with the red pencil.',n:['Take turns.','Let’s take turns.','We can take turns.','We can both take turns.'],r:a=>'Okay, let’s try that.'}]},
 {t:'An excited friend',i:'excitedboy',turns:[
  {q:'Guess what! I got a new puppy today! How do I feel?',st:'You feel ___.',ch:'Excited or angry?',m:'You feel excited about your new puppy.',n:['You’re excited!','You feel excited!','You are so excited!','You’re excited about your puppy!'],r:a=>'I can’t stop smiling!'},
  {ask:'Now ask me: What is his name?',st:'What is his name?',n:['His name?','What’s his name?','What is his name?','What is your puppy’s name?'],reply:'His name is Biscuit. He is very small.'},
  {q:'What nice thing can you say to me?',st:'I’m happy ___.',ch:'I’m happy for you, or go to bed?',m:'I’m very happy for you and your puppy!',n:['That’s great!','I’m so happy!','I’m happy for you!','I’m very happy for you!'],r:a=>'Thank you, my friend!'},
  {q:'Do you want to come and see him?',st:'Yes, ___. / No, ___.',ch:'Yes, please, or not today?',m:'Yes, please. I want to meet him.',n:['Yes, please!','Yes, I do!','I want to come!','Yes, I want to come!'],r:a=>'Okay, thank you for telling me.'}]}
];
const FEELINGCHATS=[MYFEELCHATS,BREAKCHATS,FRIENDCHATS];
/* every sentence above, each with its versions in 2, 3, 4 and 5 words */
const FEELTALKLEN={};
[FENAME,FEPICK,FEWHY,FEME,FEPREDICT,FEHELP,FENEED].flat().concat(FEELINGCHATS.flat().flatMap(c=>c.turns)).forEach(x=>{if(x.n)FEELTALKLEN[x.ask?x.st:x.m]=x.n});
FESTORIES.forEach(s=>s.l.forEach((l,i)=>{FEELTALKLEN[l]=s.n[i]}));

/* ---- backgrounds: soft colours and few things to look at ---- */
const FEELSCN={};
function feelScene(k){if(FEELSCN[k])return FEELSCN[k];
 const win='<rect x="640" y="130" width="320" height="270" rx="20" fill="#cfeaf7" stroke="#fff" stroke-width="18"/><path d="M800 130v270M640 265h320" stroke="#fff" stroke-width="12"/>';
 const B={
  room:()=>'<rect width="1600" height="1000" fill="#e6f1f5"/>'+win+'<g><rect x="150" y="330" width="260" height="370" rx="12" fill="#d3b48c"/><path d="M150 450h260M150 570h260" stroke="#b3926a" stroke-width="12"/><rect x="180" y="370" width="40" height="76" fill="#9fc6e8"/><rect x="226" y="360" width="34" height="86" fill="#f3c6a5"/><rect x="290" y="490" width="80" height="76" rx="12" fill="#b9dfc6"/></g><g><path d="M1300 700V360" stroke="#b3926a" stroke-width="16"/><path d="M1210 370l40-120h100l40 120z" fill="#ffe6ad"/></g><rect y="700" width="1600" height="300" fill="#d8cdeb"/><path d="M0 704h1600" stroke="#bcaedb" stroke-width="16"/><ellipse cx="800" cy="860" rx="560" ry="86" fill="#e8e0f5"/>',
  garden:()=>'<rect width="1600" height="1000" fill="#d5ecf7"/><g fill="#fff"><ellipse cx="320" cy="170" rx="130" ry="40"/><ellipse cx="390" cy="140" rx="80" ry="42"/><ellipse cx="1180" cy="130" rx="120" ry="36"/></g><path d="M0 620q400-120 800-20t800-20V1000H0z" fill="#bfdfb6"/>'+[190,1410].map(x=>'<rect x="'+(x-16)+'" y="500" width="32" height="210" fill="#a37c58"/><circle cx="'+x+'" cy="440" r="124" fill="#86bd8d"/>').join('')+'<rect y="700" width="1600" height="300" fill="#a9d3a0"/><ellipse cx="800" cy="860" rx="600" ry="90" fill="#bbdfb2"/>',
  corner:()=>'<rect width="1600" height="1000" fill="#d9e4f2"/><path d="M0 0h1600v120H0z" fill="#c9d7ea"/><g stroke="#fff" stroke-width="5" fill="none"><path d="M0 150q200 70 400 0t400 0 400 0 400 0"/></g><g fill="#fff0bd">'+[100,300,500,700,900,1100,1300,1500].map((x,i)=>'<circle cx="'+x+'" cy="'+(i%2?142:196)+'" r="17"/>').join('')+'</g><rect y="700" width="1600" height="300" fill="#c6d8cf"/><path d="M0 704h1600" stroke="#a9c2b6" stroke-width="16"/><ellipse cx="800" cy="860" rx="600" ry="92" fill="#dbe8e1"/>'
 };
 return FEELSCN[k]=SVGBG((B[k]||B.room)())}
/* what single pictures stand on in this theme: a flat, soft cushion */
const FEELSTAND='<svg class="stand" viewBox="0 0 400 120" aria-hidden="true"><path d="M52 44q148-26 296 0q34 8 30 34q-4 26-34 30q-144 14-288 0q-30-4-34-30q-4-26 30-34z" fill="#a99bd6"/><path d="M58 40q142-24 284 0q26 6 22 24q-164 22-328 0q-4-18 22-24z" fill="#c3b7e8"/></svg>';

const FEELWORLDS=[
 {id:'e1',b:'feelchart',name:'Feelings Chart',goal:'Step 1: Find the face for each feeling.',icon:'feelings',col:'--w1'},
 {id:'e2',th:'feelings',scn:'room',mk:FENAMEMK,qs:[FENAME],name:'Name the Feeling',goal:'Step 1: Look at a face and name the feeling.',icon:'happyboy',col:'--w4'},
 {id:'e3',th:'feelings',scn:'garden',mk:FEPICKMK,qs:[FEPICK],name:'Which Face?',goal:'Step 1: Something happens. How do they feel?',icon:'surprisedgirl',col:'--w2'},
 {id:'e4',b:'bodyclues',name:'Body Clues',goal:'Step 2: Say what your body feels.',icon:'scaredgirl',col:'--w3'},
 {id:'e5',th:'feelings',scn:'garden',mk:FEWHYMK,qs:[FEWHY,FEME],name:'Tell Me Why',goal:'Step 2: Say the feeling, and say why.',icon:'proudboy',col:'--w5'},
 {id:'e6',t:'w5',th:'feelings',scn:'room',chats:MYFEELCHATS,name:'Talk About Me',goal:'Step 2: Say what makes you happy, sad or worried.',icon:'excitedboy',col:'--w1'},
 {id:'e7',t:'w4',th:'feelings',scn:'room',sto:FESTORIES,pre:FEPREDICT,name:'Feelings Stories',goal:'Step 2: Tell how a feeling changes: first, then, last.',icon:'storybook',col:'--w4'},
 {id:'e8',b:'calmspace',name:'My Calm Corner',goal:'Step 3: Ask for the things that help you feel calm.',icon:'calmcorner',col:'--w2'},
 {id:'e9',th:'feelings',scn:'corner',mk:FEHELPMK,qs:[FEHELP,FENEED],name:'What Helps?',goal:'Step 3: Say how you feel and what you need.',icon:'softball',col:'--w3'},
 {id:'e10',t:'w5',th:'feelings',scn:'corner',chats:BREAKCHATS,name:'I Need a Break',goal:'Step 3: Say it is too much, and ask for a break.',icon:'angryboy',col:'--w5'},
 {id:'e11',t:'w5',th:'feelings',scn:'garden',chats:FRIENDCHATS,name:'Check on a Friend',goal:'Step 3: Ask how a friend feels, and help.',icon:'classmates',col:'--w1'}
];

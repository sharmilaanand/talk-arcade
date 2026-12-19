/* Speech Mantra: First Aid theme: stories, predictions, chats and worlds
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
const FASTORIES=[
 {s:[[['teddy'],'arrow'],[['teddy'],'bang'],[['plaster'],'heart']],l:['First, I was running in the park.','Then, I fell and hurt my knee.','Last, I told Mom and she put on a plaster.']},
 {s:[[['thermometer'],'q'],[['thermometer'],'ring'],[['water'],'zz']],l:['First, I felt hot and tired.','Then, Dad checked my temperature.','Last, I drank some water and had a rest.']},
 {s:[[['ball'],'bang'],[['icepack'],'arrow'],[['icepack'],'heart']],l:['First, a ball hit my head.','Then, my teacher got an ice pack.','Last, the bump felt better.']},
 {s:[[['tissue'],'q'],[['tissue'],'arrow'],[['teddy'],'zz']],l:['First, my nose was runny.','Then, I asked for a tissue.','Last, I had a cosy nap with my teddy.']},
 {s:[[['kit'],'bang'],[['kit'],'arrow'],[['bandage'],'heart']],l:['First, my friend hurt his arm.','Then, I ran to tell a grown-up.','Last, the grown-up wrapped a bandage on it.']}
];
const FAPREDICT=[
 {p:['teddy','icepack'],q:'Teddy bumped his head. What will help?',ch:'An ice pack or a sweet?',m:'I think an ice pack will help the bump.'},
 {p:['kit','plaster'],q:'Your friend has a small cut. What will you do?',ch:'Tell a grown-up or walk away?',m:'I think I will tell a grown-up.'},
 {p:['thermometer','water'],q:'You feel very hot. What will Mom do?',ch:'Check your temperature or go shopping?',m:'I think Mom will check my temperature.'},
 {p:['tissue','teddy'],q:'Teddy keeps sneezing. What does he need?',ch:'A tissue or a ball?',m:'I think Teddy needs a tissue.'},
 {p:['dog','kit'],q:'The dog has a sore paw. What will happen?',ch:'Will we help it or ignore it?',m:'I think we will take the dog to the vet.'}
];
const FACHATS=[
 {t:'Feelings',i:'teddy',turns:[
  {q:'How are you feeling today?',st:'I feel ___.',ch:'Good or not good?',m:'I feel good today.',r:a=>'Thank you for telling me.'},
  {q:'If your tummy hurts, what can you say?',st:'My ___ hurts.',ch:'My tummy or my head?',m:'My tummy hurts. I need help.',r:a=>'Yes! Now a grown-up knows what is wrong.'},
  {ask:'Your turn! Ask me: How are you feeling?',st:'How are you feeling?',reply:'I feel a bit tired, so I will have a rest.'},
  {q:'What helps you feel better?',st:'___ helps me feel better.',ch:'A rest or a hug?',cp:['teddy','water'],m:'A big hug helps me feel better.',r:a=>'That sounds lovely.'}]},
 {t:'Getting hurt',i:'plaster',turns:[
  {q:'Pretend you fell down. What can you say?',st:'I fell down. ___.',ch:'I need help, or I am okay?',m:'I fell down. I need help.',r:a=>'Great! A grown-up will come to help.'},
  {q:'Where does it hurt?',st:'My ___ hurts.',ch:'Your knee or your hand?',m:'My knee hurts.',r:a=>'Thanks for telling me.'},
  {ask:'Your turn! Ask me: Are you okay?',st:'Are you okay?',reply:'I am okay now. Thank you for asking!'},
  {q:'What do we put on a small cut?',st:'We put on ___.',ch:'A plaster or a sock?',cp:['plaster','kit'],m:'We put on a plaster.',r:a=>'Yes, all covered!'}]},
 {t:'Asking for help',i:'kit',turns:[
  {q:'Your friend is hurt. Who can you tell?',st:'I can tell ___.',ch:'A teacher or nobody?',m:'I can tell my teacher.',r:a=>'Yes, that is the right thing to do.'},
  {q:'What will you say to the teacher?',st:'Please help, ___.',ch:'My friend is hurt?',m:'Please help, my friend is hurt.',r:a=>'Clear and calm. Well done!'},
  {ask:'Your turn! Ask me: Can you help me?',st:'Can you help me?',reply:'Yes, of course I can help you!'},
  {q:'What is inside a first aid kit?',st:'It has ___.',ch:'Plasters or toys?',cp:['plaster','bandage'],m:'It has plasters and bandages.',r:a=>'You know your kit!'}]},
 {t:'Feeling sick',i:'tissue',turns:[
  {q:'When you have a cold, what is your nose like?',st:'My nose is ___.',ch:'Runny or dry?',m:'My nose is runny.',r:a=>'Achoo! Tissues help.'},
  {q:'What can you ask for?',st:'Can I have ___, please?',ch:'A tissue or a drink?',cp:['tissue','water'],m:'Can I have a tissue, please?',r:a=>'Very polite!'},
  {ask:'Your turn! Ask me: Do you feel sick?',st:'Do you feel sick?',reply:'No, I feel fine today. Thank you for asking!'},
  {q:'What helps when you have a cold?',st:'___ helps.',ch:'Rest or running?',m:'Rest and warm drinks help.',r:a=>'Yes, rest is best.'}]}
];
const FWORLDS=[
 {id:'f1',name:'Let’s Help Teddy',goal:'Say each sentence to help Teddy feel better.',icon:'teddy',col:'--w3',free:1},
 {id:'f2',t:'w2',th:'firstaid',name:'What I Need',goal:'Use a sentence starter to say more.',icon:'kit',col:'--w1'},
 {id:'f3',t:'w3',th:'firstaid',name:'Describe the Kit',goal:'Tell 2 or 3 things about a picture.',icon:'icepack',col:'--w4'},
 {id:'f4',t:'w4',th:'firstaid',name:'Ouch Stories',goal:'Tell what happens first, then, last.',icon:'plaster',col:'--w5'},
 {id:'f5',t:'w5',th:'firstaid',name:'Help Chat',goal:'Take turns in a real conversation.',icon:'thermometer',col:'--w2'}
];

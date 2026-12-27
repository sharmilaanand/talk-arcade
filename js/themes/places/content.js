/* Speech Mantra: World Explorer (places) theme: stories, predictions, chats and worlds
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
const PLSTORIES=[
 {s:[[['globe'],'arrow'],[['eiffel'],'q'],[['eiffel'],'heart']],l:['First, we spun the globe.','Then, my finger landed on France.','Last, we flew to Paris to see the Eiffel Tower.']},
 {s:[[['taj'],'arrow'],[['taj'],'q'],[['taj'],'heart']],l:['First, we woke up early in Agra.','Then, we walked to the Taj Mahal.','Last, we watched it glow in the sunrise.']},
 {s:[[['pyramid'],'arrow'],[['pyramid'],'bang'],[['pyramid'],'heart']],l:['First, we rode a camel in Egypt.','Then, the camel sat down in the sand.','Last, we walked to the pyramids.']},
 {s:[[['bigben'],'ring'],[['bigben'],'arrow'],[['eiffel'],'heart']],l:['First, Big Ben rang in London.','Then, we got on a fast train.','Last, we arrived in Paris.']},
 {s:[[['liberty'],'arrow'],[['liberty'],'bang'],[['liberty'],'heart']],l:['First, we took a boat in New York.','Then, a big wave splashed us.','Last, we saw the Statue of Liberty.']},
 {s:[[['wall'],'arrow'],[['wall'],'zz'],[['wall'],'heart']],l:['First, we climbed the Great Wall.','Then, we got tired and sat down.','Last, we saw the mountains from the top.']}
];
const PLPREDICT=[
 {p:['globe','opera'],q:'We spin the globe and it stops on Australia. What will we see?',ch:'The Opera House or a pyramid?',m:'I think we will see the Sydney Opera House.'},
 {p:['eiffel','drone'],q:'A drone flies up the Eiffel Tower. What will it see?',ch:'The city or the sea?',m:'I think the drone will see all of Paris.'},
 {p:['pyramid','robot'],q:'A robot goes inside the pyramid. What will it find?',ch:'Gold or sand?',m:'I think the robot will find old gold treasure.'},
 {p:['bigben','owl'],q:'An owl sits on Big Ben at night. What happens when the bell rings?',ch:'Will it fly or sleep?',m:'I think the owl will fly away because the bell is loud.'},
 {p:['colosseum','monkey'],q:'A monkey visits the Colosseum. What will it do?',ch:'Climb or run?',m:'I think the monkey will climb up the old arches.'}
];
const PLCHATS=[
 {t:'Travel',i:'globe',turns:[
  {q:'If you could fly anywhere, which country would you visit?',st:'I would visit ___.',ch:'France or Japan?',cp:['eiffel','taj'],m:'I would visit France.',r:a=>'Bon voyage!'},
  {q:'What would you see there?',st:'I would see ___.',ch:'A tower or a palace?',m:'I would see the Eiffel Tower.',r:a=>'So tall!'},
  {ask:'Your turn! Ask me: Where do you want to go?',st:'Where do you want to go?',reply:'I want to go to Egypt to see the pyramids!'},
  {q:'How would you get there?',st:'I would go by ___.',ch:'Plane or ship?',m:'I would go by plane.',r:a=>'Up in the clouds!'}]},
 {t:'Maps',i:'globe',turns:[
  {q:'Do you like maps? What is your favourite country?',st:'My favourite country is ___.',ch:'India or Australia?',cp:['taj','opera'],m:'My favourite country is India.',r:a=>'Great choice!'},
  {q:'Which continent is it in?',st:'It is in ___.',ch:'Asia or Europe?',m:'It is in Asia.',r:a=>'You know your map!'},
  {ask:'Ask me a map question! Try: What is the biggest country?',st:'What is the biggest country?',reply:'Russia is the biggest country in the world!'},
  {q:'What is the capital city of India?',st:'The capital is ___.',ch:'Delhi or Paris?',m:'The capital of India is New Delhi.',r:a=>'Correct, map star!'}]},
 {t:'Landmarks',i:'liberty',turns:[
  {q:'Which famous place would you like to see?',st:'I would like to see ___.',ch:'The Great Wall or the Colosseum?',cp:['wall','colosseum'],m:'I would like to see the Great Wall.',r:a=>'Wow, it is so long!'},
  {q:'What would you do there?',st:'I would ___.',ch:'Walk or take photos?',m:'I would walk on it and take photos.',r:a=>'Say cheese!'},
  {ask:'Your turn! Ask me: Which place do you like?',st:'Which place do you like?',reply:'I like the Sydney Opera House. The roofs look like sails!'},
  {q:'Who would you take with you?',st:'I would take ___.',ch:'Family or friends?',m:'I would take my family.',r:a=>'Lovely trip!'}]}
];
const PWORLDS=[
 {id:'p1',name:'Let’s Build a World Map',goal:'Say each sentence to pin a famous place on the map.',icon:'globe',col:'--w4',free:1},
 {id:'p2',t:'w2',th:'places',name:'Around the World',goal:'Use a sentence starter to say more.',icon:'eiffel',col:'--w1'},
 {id:'p3',t:'w3',th:'places',name:'Describe a Landmark',goal:'Tell 2 or 3 things about a picture.',icon:'taj',col:'--w3'},
 {id:'p4',t:'w4',th:'places',name:'Travel Stories',goal:'Tell what happens first, then, last.',icon:'pyramid',col:'--w5'},
 {id:'p5',t:'w5',th:'places',name:'Explorer Chat',goal:'Take turns in a real conversation.',icon:'liberty',col:'--w2'}
];

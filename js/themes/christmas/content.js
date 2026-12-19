/* Speech Mantra: Christmas theme: stories, predictions, chats and worlds
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
const STORIES=[
 {s:[[['gift'],'q'],[['gift','robot'],'bang'],[['robot'],'heart']],l:['First, I found a surprise gift.','Then, I opened it and a robot jumped out.','Last, I played with my new robot.']},
 {s:[[['snowman'],'arrow'],[['snowman','reindeer'],'bang'],[['snowman','reindeer'],'heart']],l:['First, we built a snowman.','Then, a reindeer ate its carrot nose.','Last, the snowman and the reindeer became friends.']},
 {s:[[['tree'],'arrow'],[['tree','dog'],'bang'],[['tree','dog'],'heart']],l:['First, we put lights on the Christmas tree.','Then, the dog knocked off a shiny ball.','Last, we fixed the tree together.']},
 {s:[[['phone'],'ring'],[['dog'],'bang'],[['dog','phone'],'heart']],l:['First, the phone started ringing.','Then, the dog heard it and barked.','Last, the dog carried the phone to me.']},
 {s:[[['robot'],'arrow'],[['robot','dog'],'bang'],[['dog','robot'],'arrow']],l:['First, the robot was cleaning the floor.','Then, it bumped into the dog.','Last, the dog chased the robot.']},
 {s:[[['owl'],'zz'],[['owl','phone'],'ring'],[['owl'],'bang']],l:['First, the owl was sleeping.','Then, a phone rang really loudly.','Last, the owl woke up and flew away.']},
 {s:[[['monkey'],'arrow'],[['monkey','tablet'],'bang'],[['monkey','tablet'],'heart']],l:['First, the monkey found a tablet.','Then, it pressed all the buttons.','Last, it watched funny animal videos.']},
 {s:[[['shark'],'arrow'],[['shark','phone'],'bang'],[['phone'],'zz']],l:['First, a shark swam near a boat.','Then, a phone fell into the water.','Last, the phone stopped working.']},
 {s:[[['giraffe'],'arrow'],[['giraffe','drone'],'bang'],[['giraffe','drone'],'heart']],l:['First, the giraffe was eating leaves.','Then, a drone got stuck in the tree.','Last, the giraffe pulled the drone out.']},
 {s:[[['penguin'],'arrow'],[['penguin','watch'],'ring'],[['penguin'],'heart']],l:['First, the penguin went for a swim.','Then, its watch beeped.','Last, it got out to eat fish.']}
];
const PREDICT=[
 {p:['gift','phone'],q:'The gift is buzzing! What is inside?',ch:'Is it a phone or a robot?',m:'I think there is a new phone inside because it is buzzing.'},
 {p:['reindeer','drone'],q:'The reindeer sees a drone in the sky. What happens next?',ch:'Will it chase it or hide?',m:'I think the reindeer will chase the drone across the snow.'},
 {p:['snowman','headphones'],q:'The snowman puts on headphones. What will he do?',ch:'Will he dance or sleep?',m:'I think the snowman will dance to Christmas music.'},
 {p:['monkey','phone'],q:'The monkey grabs a phone. What happens next?',ch:'Will it run away or give it back?',m:'I think the monkey will climb a tree and take a selfie.'},
 {p:['penguin','headphones'],q:'The penguin hears music. What will it do?',ch:'Will it dance or sleep?',m:'I think the penguin will start dancing.'},
 {p:['drone','giraffe'],q:'The drone flies near the giraffe. What happens?',ch:'Will the giraffe run or lick it?',m:'Maybe the giraffe will think it is a bug and lick it.'},
 {p:['elephant','headphones'],q:'The elephant tries on headphones. What happens?',ch:'Will they fit or be too small?',m:'I think the headphones will be too small for its big ears.'},
 {p:['dog','watch'],q:'The dog’s watch is beeping. Why?',ch:'Is it time to eat or time to walk?',m:'I think it is beeping because it is time for a walk.'},
 {p:['robot','penguin'],q:'A robot visits the penguins. What happens?',ch:'Will they follow it or hide?',m:'I think the penguins will follow the robot.'}
];
const CHATS=[
 {t:'Christmas',i:'tree',turns:[
  {q:'Christmas is coming! What gift do you want this year?',st:'I want ___.',ch:'A gadget or a toy?',cp:['phone','robot'],m:'I want a new phone for Christmas.',r:a=>'Ooh, great wish!'},
  {q:'Why do you want that?',st:'Because ___.',ch:'Is it fun or useful?',m:'Because I can play games and take photos.',r:a=>'That makes sense.'},
  {ask:'Ask me about my wish! Try: What do you want for Christmas?',st:'What do you want for Christmas?',reply:'I want a drone that takes photos from the sky!'},
  {q:'How will you decorate the tree?',st:'I will put ___ on the tree.',ch:'Lights or a star?',cp:['tree','bell'],m:'I will put lights and a gold star on the tree.',r:a=>'It will look amazing.'}]},
 {t:'Snow day',i:'snowman',turns:[
  {q:'If it snowed today, what would you build?',st:'I would build ___.',ch:'A snowman or a snow robot?',cp:['snowman','robot'],m:'I would build a giant snowman.',r:a=>'Brr, cool idea!'},
  {q:'What would you give it?',st:'I would give it ___.',ch:'A hat or headphones?',cp:['snowman','headphones'],m:'I would give it a hat and a scarf.',r:a=>'Stylish!'},
  {ask:'Your turn to ask me! Try: Do you like snow?',st:'Do you like snow?',reply:'I love snow, but my hands get really cold!'},
  {q:'What would you drink after playing in the snow?',st:'I would drink ___.',ch:'Hot chocolate or cold juice?',m:'I would drink hot chocolate.',r:a=>'Yum, warm and cosy.'}]},
 {t:'Phones',i:'phone',turns:[
  {q:'Hi! Let’s talk about phones. What phone do you like best?',st:'I like ___.',ch:'A big phone or a small phone?',cp:['tablet','phone'],m:'I like the newest phone.',r:a=>'Cool choice!'},
  {q:'What is the best thing about it?',st:'The best thing is ___.',ch:'The camera or the games?',m:'The best thing is the camera.',r:a=>'Nice, that sounds amazing.'},
  {ask:'Now you ask me a question! Try: What phone do you like?',st:'What phone do you like?',reply:'I like folding phones, because the screen opens up big!'},
  {q:'If you could add one new button to a phone, what would it do?',st:'It would ___.',ch:'Make it fly or make it a robot?',cp:['drone','robot'],m:'It would turn the phone into a robot.',r:a=>'Ha! I want that phone too.'}]},
 {t:'Weekend',i:'dog',turns:[
  {q:'What do you like to do on the weekend?',st:'I like to ___.',ch:'Play games or go outside?',cp:['tablet','dog'],m:'I like to play games on the weekend.',r:a=>'That sounds fun.'},
  {q:'Who do you do that with?',st:'I do it with ___.',ch:'With your family or by yourself?',m:'I do it with my mom.',r:a=>'Nice!'},
  {ask:'Your turn to ask me! Try: What do you do on the weekend?',st:'What do you do on the weekend?',reply:'I play cricket with my cousins!'},
  {q:'What is one thing you want to do this weekend?',st:'I want to ___.',ch:'Go to the park or the shop?',m:'I want to go to the park.',r:a=>'Great plan!'}]},
 {t:'Food',i:'monkey',turns:[
  {q:'What is your favourite food?',st:'My favourite food is ___.',ch:'Pizza or noodles?',m:'My favourite food is pizza.',r:a=>'Yum!'},
  {q:'What does it taste like?',st:'It tastes ___.',ch:'Spicy or sweet?',m:'It tastes cheesy and yummy.',r:a=>'Now I am hungry!'},
  {ask:'Ask me about my food! Try: What do you eat?',st:'What do you eat?',reply:'I eat dosa! It is crispy and yummy.'},
  {q:'What food do you not like?',st:'I don’t like ___.',ch:'Vegetables or fish?',m:'I don’t like bitter vegetables.',r:a=>'That’s okay, everyone has foods they don’t like.'}]},
 {t:'Animals',i:'shark',turns:[
  {q:'If you could have any animal as a pet, what would it be?',st:'I would have ___.',ch:'A shark or a dog?',cp:['shark','dog'],m:'I would have a baby shark.',r:a=>'Wow, that would be wild.'},
  {q:'What would you call it?',st:'I would call it ___.',m:'I would call it Chomp.',r:a=>'Great name!'},
  {ask:'Your turn! Ask me: What animal do you like?',st:'What animal do you like?',reply:'I like owls, because they can turn their heads right around!'},
  {q:'Where would your pet sleep?',st:'It would sleep ___.',ch:'In a tank or on your bed?',m:'It would sleep in a big tank.',r:a=>'Good thinking.'}]},
 {t:'Inventions',i:'robot',turns:[
  {q:'Let’s invent a gadget! What should it do?',st:'It should ___.',ch:'Clean your room or do homework?',m:'It should clean my room.',r:a=>'Brilliant idea.'},
  {q:'What does it look like?',st:'It looks like ___.',ch:'A robot or a drone?',cp:['robot','drone'],m:'It looks like a small blue robot.',r:a=>'I can picture it.'},
  {ask:'Ask me what I would invent! Try: What would you invent?',st:'What would you invent?',reply:'I would invent a sock finder that beeps!'},
  {q:'What name will you give your gadget?',st:'I will call it ___.',m:'I will call it the Room Bot 3000.',r:a=>'Best name ever.'}]},
 {t:'School',i:'tablet',turns:[
  {q:'What was the best part of today?',st:'The best part was ___.',ch:'Lunch or break time?',m:'The best part was break time.',r:a=>'Nice!'},
  {q:'What did you do then?',st:'I ___.',ch:'Did you play or talk?',m:'I played with my friend.',r:a=>'That sounds good.'},
  {ask:'Now ask me! Try: How was your day?',st:'How was your day?',reply:'My day was great, because we had art class!'},
  {q:'Was anything tricky today?',st:'The tricky part was ___.',ch:'Yes or no?',m:'The tricky part was maths.',r:a=>'Thanks for telling me. Tricky things get easier.'}]}
];

const WORLDS=[
 {id:'w6',name:'Let’s Build a Christmas Tree',goal:'Say each sentence to decorate the tree.',icon:'tree',col:'--w1',free:1},
 {id:'w7',name:'Let’s Build a Snowman',goal:'Say each sentence to build the snowman.',icon:'snowman',col:'--w3',free:1},
 {id:'w2',name:'Sentence Builder',goal:'Use a sentence starter to say more.',icon:'gift',col:'--w2'},
 {id:'w3',name:'Describe It',goal:'Tell 2 or 3 things about a picture.',icon:'snowman',col:'--w3'},
 {id:'w4',name:'Story Maker',goal:'Tell what happens first, then, last.',icon:'reindeer',col:'--w4'},
 {id:'w5',name:'Chat Mode',goal:'Take turns in a real conversation.',icon:'tree',col:'--w5'}
];

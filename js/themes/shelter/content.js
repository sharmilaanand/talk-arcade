/* Speech Mantra: Animal Shelter theme: stories, predictions, chats and worlds
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
const SHSTORIES=[
 {s:[[['dog'],'zz'],[['dog','ball'],'bang'],[['dog','ball'],'heart']],l:['First, the shelter dog was sleeping.','Then, a ball bounced into its kennel.','Last, the dog played fetch all day.']},
 {s:[[['cat'],'q'],[['cat','bowl'],'arrow'],[['cat'],'zz']],l:['First, the cat was very hungry.','Then, it ran to the food bowl.','Last, it had a nap after eating.']},
 {s:[[['rabbit'],'arrow'],[['rabbit','kennel'],'bang'],[['rabbit','dog'],'heart']],l:['First, the rabbit hopped out of its cage.','Then, it hid inside the kennel.','Last, the rabbit and the dog became friends.']},
 {s:[[['kennel'],'q'],[['dog','kennel'],'heart'],[['dog'],'heart']],l:['First, a new family came to the shelter.','Then, they picked the dog from the kennel.','Last, the dog went to its new home.']},
 {s:[[['cat'],'arrow'],[['cat','ball'],'bang'],[['cat','ball'],'heart']],l:['First, the kitten saw a ball.','Then, it chased the ball under the bed.','Last, it played with the ball happily.']}
];
const SHPREDICT=[
 {p:['dog','ball'],q:'The dog sees a ball. What will it do?',ch:'Will it chase it or ignore it?',m:'I think the dog will chase the ball.'},
 {p:['cat','bowl'],q:'The cat’s bowl is empty. What will it do?',ch:'Will it meow or sleep?',m:'I think the cat will meow because it is hungry.'},
 {p:['rabbit','kennel'],q:'The rabbit finds a kennel. What happens next?',ch:'Will it hop inside or run away?',m:'I think the rabbit will hop inside the kennel.'},
 {p:['dog','cat'],q:'A new cat meets the shelter dog. What happens?',ch:'Will they play or hide?',m:'I think they will sniff each other and play.'}
];
const SHCHATS=[
 {t:'Adopting a pet',i:'dog',turns:[
  {q:'Welcome to the shelter! Which pet would you take home?',st:'I would take ___.',ch:'A dog or a cat?',cp:['dog','cat'],m:'I would take the dog home.',r:a=>'Aww, good choice!'},
  {q:'What would you name it?',st:'I would name it ___.',m:'I would name it Buddy.',r:a=>'What a great name!'},
  {ask:'Your turn to ask me! Try: Which pet do you like?',st:'Which pet do you like?',reply:'I like the rabbit, because its ears are so long!'},
  {q:'Where would your pet sleep?',st:'It would sleep ___.',ch:'In a kennel or on your bed?',cp:['kennel','dog'],m:'It would sleep in a cosy kennel.',r:a=>'So cosy!'}]},
 {t:'Feeding time',i:'bowl',turns:[
  {q:'It is feeding time! Who should eat first?',st:'The ___ should eat first.',ch:'The cat or the rabbit?',cp:['cat','rabbit'],m:'The cat should eat first.',r:a=>'Good idea.'},
  {q:'What does a rabbit like to eat?',st:'A rabbit likes ___.',ch:'Carrots or fish?',m:'A rabbit likes carrots.',r:a=>'Crunch crunch!'},
  {ask:'Ask me about food! Try: What does a dog eat?',st:'What does a dog eat?',reply:'A dog eats dog food, and sometimes a yummy bone!'},
  {q:'How can you help at feeding time?',st:'I can ___.',ch:'Fill the bowl or wash the bowl?',m:'I can fill the food bowl.',r:a=>'What a helper!'}]},
 {t:'Playtime',i:'ball',turns:[
  {q:'Let’s play with the shelter dogs! What game should we play?',st:'We should play ___.',ch:'Fetch or tug?',m:'We should play fetch with a ball.',r:a=>'Fun!'},
  {q:'How do you throw a ball?',st:'I throw it ___.',ch:'High or far?',m:'I throw it really far.',r:a=>'Wow, far!'},
  {ask:'Your turn! Ask me: Do you like dogs?',st:'Do you like dogs?',reply:'I love dogs! They are always happy to see me.'},
  {q:'What does a dog do when it is happy?',st:'It ___.',ch:'Wags its tail or hides?',m:'It wags its tail and jumps.',r:a=>'Yes, waggy tails!'}]}
];
const SWORLDS=[
 {id:'s1',name:'Let’s Feed the Duck',goal:'Say each sentence to feed the hungry duck.',icon:'duck',col:'--w3',free:1},
 {id:'s2',t:'w2',th:'shelter',name:'Pet Talk',goal:'Use a sentence starter to say more.',icon:'dog',col:'--w1'},
 {id:'s3',t:'w3',th:'shelter',name:'Describe a Pet',goal:'Tell 2 or 3 things about a picture.',icon:'cat',col:'--w3'},
 {id:'s4',t:'w4',th:'shelter',name:'Pet Stories',goal:'Tell what happens first, then, last.',icon:'rabbit',col:'--w4'},
 {id:'s5',t:'w5',th:'shelter',name:'Shelter Chat',goal:'Take turns in a real conversation.',icon:'kennel',col:'--w2'}
];

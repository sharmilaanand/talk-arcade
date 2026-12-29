/* Speech Mantra: words per sentence: every line in 2 to 5 words
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* ---------- sentence length: target words per sentence, set per child (1 to 5, default 3) ---------- */
/* At 1 word the kids still show and model the 2-word line; one clear word from it counts as a full answer,
   then a kid adds one word back ("Star! Red star!"). So every list of lines starts at 2 words (LMIN). */
const WMIN=1,WMAX=5,LMIN=2;
const WC=s=>(String(s).replace(/[’']/g,'').match(/[A-Za-z0-9]+/g)||[]).length;
function wantN(){const n=+ST.words;return n>=WMIN&&n<=WMAX?n:3}
const oneWord=()=>wantN()===1;
/* length of the line the kids show and model */
const modelN=()=>Math.max(LMIN,wantN());
/* pick the candidate whose word count is nearest the target (longer wins a tie, so he stretches) */
function fitPick(cands){const N=modelN(),c=cands.filter(Boolean),d=s=>Math.abs(WC(s)-N)+(WC(s)<N?.5:0);let best=1e9;c.forEach(s=>{best=Math.min(best,d(s))});return pick(c.filter(s=>d(s)===best))}
const byLen=a=>a[modelN()-LMIN];
function wordsSel(id,v){v=+v>=WMIN&&+v<=WMAX?+v:3;
 return '<label>Target words per sentence<select id="'+id+'">'+[1,2,3,4,5].map(n=>'<option value="'+n+'"'+(v===n?' selected':'')+'>'+(n===1?'1 word (single words)':n+(n===3?' (default)':' words'))+'</option>').join('')+'</select></label><p class="note" style="margin:-4px 0 0">Every world’s sentences change to this length, like “Red star.” (2), “Add the star.” (3), “Add the red star.” (4). At 1 word, one clear word like “Star!” wins full stars, then the kids add one word back: “Star! Red star!” Go up one when it feels easy.</p>'}
const goalN=m=>Math.max(1,Math.min(wantN(),WC(m)));
/* build scenes: one sentence per length [2,3,4,5 words] for each step */
const BUILDLEN={
 teddy:{tell:['You okay?','Are you okay?','Are you okay, Teddy?','Where does it hurt, Teddy?'],wash:['Wash it.','Wash the cut.','Wash the cut gently.','Wash the cut with water.'],plaster:['Add plaster.','Add a plaster.','Plaster on his knee.','Put plaster on his knee.'],ice:['Ice pack.','Ice on head.','Put ice on head.','Put ice on his head.'],bandage:['Wrap bandage.','Wrap his arm.','Wrap the sore arm.','Wrap a bandage on it.'],tissue:['A tissue.','Give a tissue.','Give Teddy a tissue.','Give Teddy a soft tissue.'],hug:['Big hug!','Give a hug.','Give Teddy a hug.','Give Teddy a big hug.']},
 tree:{lights:['Add lights.','Add the lights.','Add the shiny lights.','Wrap lights around the tree.'],balls:['Red balls.','Hang red balls.','Hang the red balls.','Hang the red balls up.'],bells:['Gold bells.','Add gold bells.','Add the gold bells.','Put gold bells on it.'],canes:['Candy canes.','Hang candy canes.','Hang the candy canes.','Hang candy canes on it.'],tinsel:['Silver tinsel.','Add silver tinsel.','Add the silver tinsel.','Wrap tinsel around the tree.'],gifts:['Add presents.','Add the presents.','Presents under the tree.','Put presents under the tree.'],star:['Red star.','Add the star.','Add the red star.','Put the star on top.']},
 snowman:{base:['Big snowball.','Roll a snowball.','Roll a big snowball.','Roll a big round snowball.'],mid:['Middle snowball.','Add the middle.','Add the middle snowball.','Put the middle snowball on.'],head:['Add head.','Add his head.','Put his head on.','Put his head on top.'],eyes:['Two eyes.','Add two eyes.','Add two black eyes.','Give him two black eyes.'],nose:['Carrot nose.','Add carrot nose.','Add the carrot nose.','Give him a carrot nose.'],buttons:['Three buttons.','Add three buttons.','Add three black buttons.','Put buttons on his tummy.'],arms:['Stick arms.','Add stick arms.','Add two stick arms.','Give him two stick arms.'],scarf:['Red scarf.','Add the scarf.','Wrap the red scarf.','Wrap the scarf around him.'],hat:['Black hat.','Add the hat.','Add the black hat.','Put on his black hat.']},
 duck:{peas:['Some peas.','Give some peas.','Give the duck peas.','Give the duck some peas.'],corn:['Some corn.','Give some corn.','Give the duck corn.','Give the duck some corn.'],oats:['Some oats.','Throw some oats.','Throw the duck oats.','Throw the duck some oats.'],lettuce:['Green lettuce.','Give some lettuce.','Give the duck lettuce.','Give the duck some lettuce.'],seeds:['Tiny seeds.','Sprinkle some seeds.','Sprinkle the tiny seeds.','Sprinkle seeds for the duck.'],grapes:['Cut grapes.','Give cut grapes.','Give the duck grapes.','Give the duck some grapes.'],babies:['Come, ducklings!','Come here, ducklings!','Come here, little ducklings!','Come and eat, little ducklings!']},
 map:{taj:['Taj Mahal.','Pin Taj Mahal.','Pin the Taj Mahal.','Pin Taj Mahal on India.'],eiffel:['Eiffel Tower.','Pin Eiffel Tower.','Pin the Eiffel Tower.','Pin Eiffel Tower on France.'],bigben:['Big Ben.','Pin Big Ben.','Fly to Big Ben.','Pin Big Ben on England.'],liberty:['Liberty statue.','Pin the statue.','Pin the Liberty statue.','Pin the statue on America.'],pyramid:['The pyramid.','Pin the pyramid.','Pin the Great Pyramid.','Pin the pyramid on Egypt.'],wall:['Great Wall.','Pin Great Wall.','Pin the Great Wall.','Pin Great Wall on China.'],opera:['Opera House.','Pin Opera House.','Pin the Opera House.','Pin Opera House on Australia.'],colosseum:['The Colosseum.','Pin the Colosseum.','Pin Colosseum on Italy.','Pin the Colosseum on Italy.']}
};
const buildLine=(b,d)=>{const r=BUILDLEN[b]&&BUILDLEN[b][d.id];return r?byLen(r):d.m[Math.min(2,modelN()-LMIN)]};
/* stories, predictions and chats: the original sentence -> [2,3,4,5 words] */
Object.assign(BUILDLEN,CHEFLEN,OCEANLEN,TRAINLEN,HEROLEN,SCHOOLLEN,TOWNLEN,FEELLEN);
const LEN={
'First, I was running in the park.':['Running fast.','First, I ran.','I was running fast.','First, I was running outside.'],
'Then, I fell and hurt my knee.':['Hurt knee.','Then, I fell.','I hurt my knee.','Then, I hurt my knee.'],
'Last, I told Mom and she put on a plaster.':['Told Mom.','I told Mom.','Mom added a plaster.','Last, Mom added a plaster.'],
'First, I felt hot and tired.':['Felt hot.','I felt hot.','I felt very hot.','First, I felt very hot.'],
'Then, Dad checked my temperature.':['Dad checked.','Dad checked temperature.','Dad checked my temperature.','Then, Dad checked my temperature.'],
'Last, I drank some water and had a rest.':['I rested.','I drank water.','I had a rest.','Last, I had a rest.'],
'First, a ball hit my head.':['Head bump.','Ball hit me.','A ball hit me.','First, a ball hit me.'],
'Then, my teacher got an ice pack.':['Ice pack.','Teacher got ice.','My teacher got ice.','Teacher got an ice pack.'],
'Last, the bump felt better.':['Felt better.','Bump felt better.','The bump felt better.','Last, the bump felt better.'],
'First, my nose was runny.':['Runny nose.','Nose was runny.','My nose was runny.','First, my nose was runny.'],
'Then, I asked for a tissue.':['Tissue, please.','Then, I asked.','I asked for tissues.','Then, I asked for tissues.'],
'Last, I had a cosy nap with my teddy.':['Cosy nap.','Nap with teddy.','I napped with teddy.','Last, I napped with teddy.'],
'First, my friend hurt his arm.':['Friend hurt.','Friend hurt arm.','My friend hurt himself.','First, my friend hurt himself.'],
'Then, I ran to tell a grown-up.':['Get help!','I got help.','I told a teacher.','Then, I told a teacher.'],
'Last, the grown-up wrapped a bandage on it.':['Bandage on.','Teacher wrapped it.','She wrapped a bandage.','Last, she wrapped a bandage.'],
'I think an ice pack will help the bump.':['Ice pack.','An ice pack.','Ice pack will help.','An ice pack will help.'],
'I think I will tell a grown-up.':['Tell teacher.','I’ll tell teacher.','I will tell Mom.','I will tell a teacher.'],
'I think Mom will check my temperature.':['Check temperature.','Mom will check.','Mom checks my temperature.','Mom will check my temperature.'],
'I think Teddy needs a tissue.':['A tissue.','He needs tissues.','Teddy needs a tissue.','I think Teddy needs tissues.'],
'I think we will take the dog to the vet.':['The vet.','Go to vet.','Go to the vet.','We go to the vet.'],
'I feel good today.':['Feel good.','I feel good.','I feel good today.','I feel really good today.'],
'My tummy hurts. I need help.':['Tummy hurts.','My tummy hurts.','My tummy hurts. Help!','My tummy hurts. Help, please.'],
'A big hug helps me feel better.':['A hug.','Hugs help me.','A hug helps me.','A big hug helps me.'],
'I fell down. I need help.':['Need help.','I need help.','I fell. Help, please.','I fell down. Need help.'],
'My knee hurts.':['Knee hurts.','My knee hurts.','My knee really hurts.','My knee hurts a lot.'],
'We put on a plaster.':['A plaster.','Put a plaster.','We put a plaster.','We put on a plaster.'],
'I can tell my teacher.':['My teacher.','Tell my teacher.','I tell my teacher.','I can tell my teacher.'],
'Please help, my friend is hurt.':['Please help!','Help, friend hurt.','Please help, friend hurt.','Please help, he is hurt.'],
'It has plasters and bandages.':['Plasters, bandages.','Plasters and bandages.','It has plasters inside.','It has plasters and bandages.'],
'My nose is runny.':['Runny nose.','Nose is runny.','My nose is runny.','My nose is very runny.'],
'Can I have a tissue, please?':['Tissue, please?','A tissue, please?','Can I have tissue?','Can I have a tissue?'],
'Rest and warm drinks help.':['Rest helps.','Rest is best.','Rest and drinks help.','Rest and warm drinks help.'],
'How are you feeling?':['Feeling okay?','How are you?','How are you feeling?','How are you feeling today?'],
'Are you okay?':['You okay?','Are you okay?','Are you okay now?','Are you feeling okay now?'],
'Can you help me?':['Help me?','Can you help?','Can you help me?','Can you help me, please?'],
'Do you feel sick?':['Feeling sick?','You feel sick?','Do you feel sick?','Do you feel sick today?'],
'First, I found a surprise gift.':['Found gift.','First, a gift.','I found a gift.','First, I found a gift.'],
'Then, I opened it and a robot jumped out.':['Robot jumped!','Then, robot jumped.','A robot jumped out.','Then, a robot jumped out.'],
'Last, I played with my new robot.':['Played together.','Last, I played.','I played with it.','Last, I played with it.'],
'First, we built a snowman.':['Built snowman.','First, a snowman.','We built a snowman.','First, we built a snowman.'],
'Then, a reindeer ate its carrot nose.':['Reindeer ate.','Then, reindeer ate.','Reindeer ate the nose.','Then, reindeer ate the nose.'],
'Last, the snowman and the reindeer became friends.':['Became friends.','Last, they’re friends.','They became good friends.','Last, they became good friends.'],
'First, we put lights on the Christmas tree.':['Tree lights.','First, tree lights.','We put on lights.','First, we put lights up.'],
'Then, the dog knocked off a shiny ball.':['Dog knocked.','Then, dog knocked.','The dog knocked it.','Then, the dog knocked it.'],
'Last, we fixed the tree together.':['Fixed tree.','Last, tree fixed.','We fixed the tree.','Last, we fixed the tree.'],
'First, the phone started ringing.':['Phone ringing.','First, phone rang.','The phone was ringing.','First, the phone was ringing.'],
'Then, the dog heard it and barked.':['Dog barked.','Then, dog barked.','The dog barked loudly.','Then, the dog barked loudly.'],
'Last, the dog carried the phone to me.':['Dog helped.','Last, dog helped.','The dog brought it.','Last, the dog brought it.'],
'First, the robot was cleaning the floor.':['Robot cleaning.','First, robot cleaned.','The robot was cleaning.','First, the robot was cleaning.'],
'Then, it bumped into the dog.':['Robot bumped.','Then, it bumped.','It bumped the dog.','Then, it bumped the dog.'],
'Last, the dog chased the robot.':['Dog chased.','Last, dog chased.','The dog chased it.','Last, the dog chased it.'],
'First, the owl was sleeping.':['Owl sleeping.','First, owl slept.','The owl was sleeping.','First, the owl was sleeping.'],
'Then, a phone rang really loudly.':['Phone rang.','Then, phone rang.','A phone rang loudly.','Then, a phone rang loudly.'],
'Last, the owl woke up and flew away.':['Owl flew.','Last, owl flew.','The owl flew away.','Last, the owl flew away.'],
'First, the monkey found a tablet.':['Found tablet.','First, a tablet.','Monkey found a tablet.','First, monkey found a tablet.'],
'Then, it pressed all the buttons.':['Pressed buttons.','Then, pressed buttons.','It pressed the buttons.','Then, it pressed the buttons.'],
'Last, it watched funny animal videos.':['Watched videos.','Last, watched videos.','It watched funny videos.','Last, it watched funny videos.'],
'First, a shark swam near a boat.':['Shark swam.','First, shark swam.','A shark swam by.','First, a shark swam by.'],
'Then, a phone fell into the water.':['Phone fell.','Then, phone fell.','A phone fell in.','Then, a phone fell in.'],
'Last, the phone stopped working.':['Phone broke.','Last, phone broke.','The phone stopped working.','Last, the phone stopped working.'],
'First, the giraffe was eating leaves.':['Giraffe eating.','First, giraffe ate.','The giraffe ate leaves.','First, the giraffe ate leaves.'],
'Then, a drone got stuck in the tree.':['Drone stuck.','Then, drone stuck.','A drone got stuck.','Then, a drone got stuck.'],
'Last, the giraffe pulled the drone out.':['Giraffe helped.','Last, giraffe helped.','The giraffe pulled it.','Last, the giraffe pulled it.'],
'First, the penguin went for a swim.':['Penguin swam.','First, penguin swam.','The penguin went swimming.','First, the penguin went swimming.'],
'Then, its watch beeped.':['Watch beeped.','Then, watch beeped.','Its watch beeped loudly.','Then, its watch beeped loudly.'],
'Last, it got out to eat fish.':['Ate fish.','Last, ate fish.','It ate some fish.','Last, it ate some fish.'],
'First, the shelter dog was sleeping.':['Dog sleeping.','First, dog slept.','The dog was sleeping.','First, the dog was sleeping.'],
'Then, a ball bounced into its kennel.':['Ball bounced.','Then, ball bounced.','A ball bounced in.','Then, a ball bounced in.'],
'Last, the dog played fetch all day.':['Played fetch.','Last, dog played.','The dog played fetch.','Last, the dog played fetch.'],
'First, the cat was very hungry.':['Hungry cat.','First, hungry cat.','The cat was hungry.','First, the cat was hungry.'],
'Then, it ran to the food bowl.':['Cat ran.','Then, cat ran.','It ran to eat.','Then, it ran to eat.'],
'Last, it had a nap after eating.':['Cat napped.','Last, cat napped.','It had a nap.','Last, it had a nap.'],
'First, the rabbit hopped out of its cage.':['Rabbit hopped.','First, rabbit hopped.','The rabbit hopped out.','First, the rabbit hopped out.'],
'Then, it hid inside the kennel.':['Rabbit hid.','Then, rabbit hid.','It hid in there.','Then, it hid in there.'],
'Last, the rabbit and the dog became friends.':['Became friends.','Last, they’re friends.','They became good friends.','Last, they became good friends.'],
'First, a new family came to the shelter.':['Family came.','First, family came.','A new family came.','First, a new family came.'],
'Then, they picked the dog from the kennel.':['Picked dog.','Then, picked dog.','They picked the dog.','Then, they picked the dog.'],
'Last, the dog went to its new home.':['Going home.','Last, going home.','The dog went home.','Last, the dog went home.'],
'First, the kitten saw a ball.':['Saw ball.','First, kitten looked.','Kitten saw a ball.','First, kitten saw a ball.'],
'Then, it chased the ball under the bed.':['Chased ball.','Then, it chased.','It chased the ball.','Then, it chased the ball.'],
'Last, it played with the ball happily.':['Played happily.','Last, it played.','It played so happily.','Last, it played so happily.'],
'First, we spun the globe.':['Spun globe.','First, spun globe.','We spun the globe.','First, we spun the globe.'],
'Then, my finger landed on France.':['Found France.','Then, found France.','It landed on France.','Then, it landed on France.'],
'Last, we flew to Paris to see the Eiffel Tower.':['To Paris!','Last, to Paris.','We flew to Paris.','Last, we flew to Paris.'],
'First, we woke up early in Agra.':['Woke early.','First, woke early.','We woke up early.','First, we woke up early.'],
'Then, we walked to the Taj Mahal.':['Taj Mahal!','Then, Taj Mahal.','We saw Taj Mahal.','Then, we saw Taj Mahal.'],
'Last, we watched it glow in the sunrise.':['It glowed.','Last, it glowed.','We watched it glow.','Last, we watched it glow.'],
'First, we rode a camel in Egypt.':['Rode camel.','First, rode camel.','We rode a camel.','First, we rode a camel.'],
'Then, the camel sat down in the sand.':['Camel sat.','Then, camel sat.','The camel sat down.','Then, the camel sat down.'],
'Last, we walked to the pyramids.':['Saw pyramids.','Last, saw pyramids.','We saw the pyramids.','Last, we saw the pyramids.'],
'First, Big Ben rang in London.':['Bell rang.','First, Big Ben.','Big Ben rang loudly.','First, Big Ben rang loudly.'],
'Then, we got on a fast train.':['Fast train.','Then, fast train.','We took a train.','Then, we took a train.'],
'Last, we arrived in Paris.':['Reached Paris.','Last, reached Paris.','We arrived in Paris.','Last, we arrived in Paris.'],
'First, we took a boat in New York.':['Took boat.','First, a boat.','We took a boat.','First, we took a boat.'],
'Then, a big wave splashed us.':['Wave splashed.','Then, wave splashed.','A wave splashed us.','Then, a wave splashed us.'],
'Last, we saw the Statue of Liberty.':['Saw statue.','Last, saw statue.','We saw the statue.','Last, we saw the statue.'],
'First, we climbed the Great Wall.':['Climbed wall.','First, climbed wall.','We climbed the wall.','First, we climbed the wall.'],
'Then, we got tired and sat down.':['Got tired.','Then, got tired.','We got very tired.','Then, we got very tired.'],
'Last, we saw the mountains from the top.':['Saw mountains.','Last, saw mountains.','We saw the mountains.','Last, we saw the mountains.'],
'I think there is a new phone inside because it is buzzing.':['A phone.','It’s a phone.','A phone is inside.','I think it’s a phone.'],
'I think the reindeer will chase the drone across the snow.':['Chase it.','It will chase.','Reindeer will chase it.','I think it will chase.'],
'I think the snowman will dance to Christmas music.':['He’ll dance.','He will dance.','The snowman will dance.','I think he will dance.'],
'I think the monkey will climb a tree and take a selfie.':['Take selfie.','It takes selfies.','It will take selfies.','It will take a selfie.'],
'I think the penguin will start dancing.':['Start dancing.','It will dance.','The penguin will dance.','I think it will dance.'],
'Maybe the giraffe will think it is a bug and lick it.':['Lick it.','It will lick.','It will lick it.','The giraffe will lick it.'],
'I think the headphones will be too small for its big ears.':['Too small.','They’re too small.','They are too small.','I think they’re too small.'],
'I think it is beeping because it is time for a walk.':['Walk time.','Time to walk.','It is walk time.','It is time to walk.'],
'I think the penguins will follow the robot.':['Follow it.','They will follow.','They will follow it.','The penguins will follow it.'],
'I think the dog will chase the ball.':['Chase ball.','It will chase.','The dog will chase.','I think it will chase.'],
'I think the cat will meow because it is hungry.':['Cat meows.','It will meow.','The cat will meow.','I think it will meow.'],
'I think the rabbit will hop inside the kennel.':['Hop inside.','It will hop.','It will hop inside.','I think it will hop.'],
'I think they will sniff each other and play.':['They play.','They will play.','They will play together.','I think they will play.'],
'I think we will see the Sydney Opera House.':['Opera House.','The Opera House.','See the Opera House.','We will see Opera House.'],
'I think the drone will see all of Paris.':['See Paris.','It sees Paris.','It will see Paris.','I think it sees Paris.'],
'I think the robot will find old gold treasure.':['Gold treasure.','It finds gold.','It will find gold.','I think it finds gold.'],
'I think the owl will fly away because the bell is loud.':['Fly away.','It will fly.','It will fly away.','I think it will fly.'],
'I think the monkey will climb up the old arches.':['Climb up.','It will climb.','It will climb up.','I think it will climb.'],
'Hello! I am ready.':['Hello, friend!','Hello! I’m ready.','Hello! I am ready.','Hello there! I am ready.'],
'I want a new phone for Christmas.':['A phone.','A new phone.','I want a phone.','I want a new phone.'],
'Because I can play games and take photos.':['Play games.','I play games.','I can play games.','Because I can play games.'],
'I will put lights and a gold star on the tree.':['Gold star.','Lights and star.','I will put lights.','I will put on lights.'],
'I would build a giant snowman.':['A snowman.','A giant snowman.','I’d build a snowman.','I would build a snowman.'],
'I would give it a hat and a scarf.':['A hat.','Hat and scarf.','A hat and scarf.','I would give a hat.'],
'I would drink hot chocolate.':['Hot chocolate.','Hot chocolate, please.','I’d drink hot chocolate.','I would drink hot chocolate.'],
'I like the newest phone.':['Newest phone.','The newest phone.','I like new phones.','I like the newest phone.'],
'The best thing is the camera.':['The camera.','The cool camera.','The camera is best.','The camera is the best.'],
'It would turn the phone into a robot.':['Robot phone.','A robot phone.','Turn into a robot.','It turns into a robot.'],
'I like to play games on the weekend.':['Play games.','I play games.','I like playing games.','I like to play games.'],
'I do it with my mom.':['My mom.','With my mom.','I go with Mom.','I do it with Mom.'],
'I want to go to the park.':['The park.','To the park.','Go to the park.','I will visit the park.'],
'My favourite food is pizza.':['Pizza, yum!','I love pizza.','I really love pizza.','My favourite food is pizza.'],
'It tastes cheesy and yummy.':['Cheesy, yummy.','Cheesy and yummy.','It tastes very cheesy.','It tastes cheesy and yummy.'],
'I don’t like bitter vegetables.':['No vegetables.','I hate vegetables.','I don’t like vegetables.','I don’t like bitter vegetables.'],
'I would have a baby shark.':['A shark.','A baby shark.','I want a shark.','I would have a shark.'],
'I would call it Chomp.':['Called Chomp.','Call it Chomp.','I’d call it Chomp.','I would call it Chomp.'],
'It would sleep in a big tank.':['Big tank.','In a tank.','In a big tank.','It sleeps in a tank.'],
'It should clean my room.':['Clean room.','Clean my room.','It cleans my room.','It should clean my room.'],
'It looks like a small blue robot.':['Blue robot.','A blue robot.','A small blue robot.','It looks like a robot.'],
'I will call it the Room Bot 3000.':['Room Bot.','The Room Bot.','It is Room Bot.','I’ll call it Room Bot.'],
'The best part was break time.':['Break time.','Break was best.','Break time was best.','The best part was break.'],
'I played with my friend.':['My friend.','With my friend.','I played with friends.','I played with my friend.'],
'The tricky part was maths.':['Tricky maths.','Maths was tricky.','Maths was very tricky.','The tricky part was maths.'],
'I would take the dog home.':['The dog.','The cute dog.','I’d take the dog.','I would take the dog.'],
'I would name it Buddy.':['Named Buddy.','Name it Buddy.','I’d name it Buddy.','I would name it Buddy.'],
'It would sleep in a cosy kennel.':['Cosy kennel.','In a kennel.','In a cosy kennel.','It sleeps in a kennel.'],
'The cat should eat first.':['The cat.','The cat first.','The cat eats first.','The cat should eat first.'],
'A rabbit likes carrots.':['Eats carrots.','Rabbits like carrots.','A rabbit likes carrots.','A rabbit likes crunchy carrots.'],
'I can fill the food bowl.':['Fill bowl.','Fill the bowl.','I fill the bowl.','I can fill the bowl.'],
'We should play fetch with a ball.':['Play fetch.','Let’s play fetch.','We should play fetch.','We can play fetch together.'],
'I throw it really far.':['Really far.','I throw far.','I throw it far.','I throw it really far.'],
'It wags its tail and jumps.':['Wags tail.','It wags happily.','It wags its tail.','It wags its tail happily.'],
'I would visit France.':['Visit France.','I’d visit France.','I would visit France.','I would visit France first.'],
'I would see the Eiffel Tower.':['Eiffel Tower.','The Eiffel Tower.','See the Eiffel Tower.','I would see the tower.'],
'I would go by plane.':['By plane.','I’d fly there.','I would fly there.','I would go by plane.'],
'My favourite country is India.':['Definitely India.','I love India.','I really love India.','My favourite country is India.'],
'It is in Asia.':['In Asia.','It’s in Asia.','It is in Asia.','I think it is Asia.'],
'The capital of India is New Delhi.':['New Delhi.','It’s New Delhi.','It is New Delhi.','The capital is New Delhi.'],
'I would like to see the Great Wall.':['Great Wall.','The Great Wall.','See the Great Wall.','I’d like the Great Wall.'],
'I would walk on it and take photos.':['Take photos.','I take photos.','I would take photos.','I would walk on it.'],
'I would take my family.':['My family.','With my family.','I’d take my family.','I would take my family.'],
'What do you want for Christmas?':['Your wish?','What’s your wish?','What do you want?','What gift do you want?'],
'Do you like snow?':['Like snow?','You like snow?','Do you like snow?','Do you like the snow?'],
'What phone do you like?':['Which phone?','Your favourite phone?','Which phone is best?','What phone do you like?'],
'What do you do on the weekend?':['Weekend plans?','Your weekend plans?','What about your weekend?','What do you do weekends?'],
'What do you eat?':['Favourite food?','Your favourite food?','What do you eat?','What do you like eating?'],
'What animal do you like?':['Favourite animal?','Your favourite animal?','Which animal is best?','What animal do you like?'],
'What would you invent?':['Your invention?','What’s your invention?','What would you invent?','What would you invent next?'],
'How was your day?':['Your day?','How was today?','How was your day?','How was your day today?'],
'Which pet do you like?':['Which pet?','Your favourite pet?','Which pet is best?','Which pet do you like?'],
'What does a dog eat?':['Dog food?','Dogs eat what?','What do dogs eat?','What does a dog eat?'],
'Do you like dogs?':['Like dogs?','You like dogs?','Do you like dogs?','Do you like dogs too?'],
'Where do you want to go?':['Where to?','Where to go?','Where will you go?','Where would you go next?'],
'What is the biggest country?':['Biggest country?','Which country’s biggest?','Which country is biggest?','What is the biggest country?'],
'Which place do you like?':['Which place?','Your favourite place?','Which place is best?','Which place do you like?']
};
Object.assign(LEN,CHEFTALKLEN,OCEANTALKLEN,TRAINTALKLEN,HEROTALKLEN,SCHOOLTALKLEN,TOWNTALKLEN,FEELTALKLEN);
const fitS=m=>LEN[m]?byLen(LEN[m]):m;
/* Sentence Builder: sentence starters for a picture, picked to fit the length */
function frameFit(k){const it=IT[k],a=it.a,n=it.n,C=CapA,c=[];
 if(it.fd)c.push(['___, please.',C(n)+', please.'],['I want ___.','I want '+a+'.'],['More ___, please.','More '+n+', please.'],['I want more ___.','I want more '+n+'.'],['Can I have ___?','Can I have '+a+'?'],['I want ___, please.','I want '+a+', please.'],['Can I have ___, please?','Can I have '+a+', please?'],['I am hungry, I want ___.','I am hungry, I want '+a+'.'],['I like ___ because it is ___.','I like '+n+' because it is '+(it.tw||it.w[0])+'.']);
 else if(it.f)c.push(['___, please.',C(it.sh||n)+', please.'],['Get ___.','Get '+a+'.'],['I need ___.','I need '+a+'.'],['Please get ___.','Please get '+a+'.'],['Can I have ___?','Can I have '+a+'?'],['I need ___, please.','I need '+a+', please.'],['Can I have ___, please?','Can I have '+a+', please?'],['I need ___ because ___.','I need '+a+' because '+it.why+'.']);
 else if(it.p)c.push(['___.',C(a)+'.'],['In ___.','In '+it.co+'.'],['Fly to ___.','Fly to '+it.city+'.'],['This is ___.','This is '+a+'.'],['I see ___.','I see '+a+'.'],['It is in ___.','It is in '+it.co+'.'],['Let’s fly to ___.','Let’s fly to '+it.city+'.'],['I want to see ___.','I want to see '+a+'.'],['I want to visit ___.','I want to visit '+it.co+'.'],['___ is in ___.',C(a)+' is in '+it.co+'.'],['Can we fly to ___?','Can we fly to '+it.city+'?'],['Can we visit ___, please?','Can we visit '+a+', please?']);
 else c.push(['___.',C(a)+'.'],['Look, ___.','Look, '+a+'.'],['I like ___.','I like '+a+'.'],['I see ___.','I see '+a+'.'],['I want ___.','I want '+a+'.'],['I like the ___.','I like the '+n+'.'],['I can see ___.','I can see '+a+'.'],['Can I have ___?','Can I have '+a+'?'],['The ___ can ___.','The '+n+' can '+it.can+'.'],['Look, I see ___.','Look, I see '+a+'.'],['My favourite is the ___.','My favourite is the '+n+'.'],['Can I have the ___, please?','Can I have the '+n+', please?']);
 const m=fitPick(c.map(x=>x[1]));return {f:c.find(x=>x[1]===m)[0],m}}
/* Describe It: three facts per picture, said as a sentence that fits the length */
const FACTS={kit:['has a green cross','has a handle','has plasters'],plaster:['is small','is sticky','covers a cut'],bandage:['is white','is long','wraps an arm'],icepack:['is cold','is blue','helps a bump'],thermometer:['is thin','beeps','checks your temperature'],water:['is cool','is clear','is for drinking'],tissue:['is soft','is white','wipes your nose'],teddy:['is soft','is brown','gives cosy hugs'],elephant:['is huge','has a long trunk','sprays water'],giraffe:['is tall','has a long neck','eats leaves'],penguin:['is black and white','swims in cold water','waddles'],dog:['is friendly','has floppy ears','barks'],monkey:['is cheeky','climbs trees','eats bananas'],owl:['has big eyes','hoots','flies at night'],shark:['has sharp teeth','lives in the ocean','swims fast'],phone:['has a big screen','has a camera','makes calls'],fold:['folds in half','is thin','has a big screen'],watch:['goes on your wrist','tells the time','counts steps'],headphones:['are red','go over your ears','play music'],drone:['has propellers','flies up high','takes videos'],robot:['is made of metal','has glowing eyes','beeps'],tree:['is green','is tall','has a gold star'],gift:['is red','has a gold ribbon','hides a surprise'],snowman:['is white','is cold','has a carrot nose'],reindeer:['is brown','has big antlers','has a red nose'],bell:['is gold','is shiny','rings'],tablet:['is flat','has a big screen','plays videos'],cat:['is orange','has long whiskers','purrs'],rabbit:['has long ears','has a fluffy tail','hops'],bowl:['is blue','is round','holds food'],ball:['is green','is round','bounces'],globe:['is round','shows the world','spins'],taj:['is white','has a big dome','is in India'],eiffel:['is very tall','is made of iron','is in Paris'],liberty:['is green','holds a torch','is in New York'],bigben:['is a clock tower','has a big clock','is in London'],pyramid:['is made of stone','has a pointy top','is in Egypt'],wall:['is very long','is made of stone','is in China'],opera:['is white','has roofs like sails','is in Sydney'],colosseum:['is round','has lots of arches','is in Rome'],duck:['is yellow','has an orange beak','quacks'],kennel:['has a red roof','is cosy','is for a dog']};
Object.assign(FACTS,{pizza:['is round','is cheesy','tastes hot and yummy'],burger:['has a soft bun','has a crispy patty','tastes crunchy'],smoothie:['is pink','is cold','tastes sweet'],cake:['has pink icing','has three candles','tastes sweet'],icecream:['has three scoops','is cold','tastes sweet'],thali:['is on a plate','has rice and soup','tastes like home'],dosa:['is long','is crispy','comes with chutney'],samosa:['is a triangle','has potato inside','tastes spicy'],panipuri:['is small and round','has tangy water','tastes spicy'],momos:['are soft','are hot','taste yummy'],mango:['is orange','is juicy','tastes sweet'],banana:['is yellow','is long','tastes soft and sweet'],apple:['is red','is crunchy','tastes sweet'],tomato:['is red','is juicy','tastes a bit sour'],potato:['is brown','is bumpy','tastes soft when cooked'],onion:['is purple','has lots of layers','smells strong']});
function factFit(k,p){const it=IT[k],pl=k==='headphones'||k==='momos',S=it.p?CapA(it.a):'The '+it.n,s=pl?'They':'It',last=it.n.split(' ').pop();
 const rest=p.replace(/^(is|are|has|have)\s+/,'').replace(/^(a|an|the)\s+/,''),verb=/^(is|are|has|have)\s/.test(p);
 const c=[CapA(rest)+'.',s+' '+p+'.',S+' '+p+'.','Look, '+s.toLowerCase()+' '+p+'.','Look, '+(it.p?it.a:'the '+it.n)+' '+p+'.'];
 if(!pl&&/^is /.test(p))c.push('It’s '+p.slice(3)+'.');
 if(/^(has|have) (a|an) /.test(p))c.push(CapA(p.replace(/^(has|have)\s+/,''))+'.','Look, '+p.replace(/^(has|have)\s+/,'')+'.');
 if(/^(is|are) \w+$/.test(p))c.push(CapA(rest)+' '+last+'.',s+' '+p.split(' ')[0]+' so '+rest+'.');
 return fitPick(c)}


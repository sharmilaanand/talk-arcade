/* Speech Mantra: picture clues for every world: why something is needed (build worlds) and what to say (all other worlds)
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. How they play is in js/core/play.js. */

/* pictures that bring their own colours (duck, train window): keep the colours in one place that is never hidden,
   because a browser drops them when the first copy on the page is on a hidden screen */
{let defs='';const take=s=>s.replace(/<defs>.*?<\/defs>/g,m=>{defs+=m;return ''});
 for(const k in D)D[k]=take(D[k]);take(BUILDS.duck.icon('peas'));
 document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+defs+'</svg>')}

/* one clue picture: the name of an app picture (D), an emoji, or "=short text" */
const cuePic=t=>D[t]?svg(t):t[0]==='='?'<svg class="txt" viewBox="0 0 '+Math.max(44,t.length*24-20)+' 56" aria-hidden="true"><text x="50%" y="30" text-anchor="middle" dominant-baseline="central">'+esc(t.slice(1))+'</text></svg>':'<svg viewBox="0 0 100 100" aria-hidden="true"><text x="50" y="52" font-size="78" text-anchor="middle" dominant-baseline="central">'+t+'</text></svg>';
const cuePics=a=>'<div class="cpics n'+a.length+'">'+a.map((t,i)=>'<span class="'+(t==='❓'?'chop':i===0?'cwob':'')+'" style="--i:'+i+'">'+cuePic(t)+'</span>').join('')+'</div>';

/* ---------- build worlds: the clue for each step, by step id. It shows the reason or the problem, not the answer. ---------- */
const WHY={
 tree:{lights:'🌙 tree ❓',balls:'tree 🔴 ❓',bells:'🔔 🎵 ❓',canes:'😋 🍭 ❓',tinsel:'✨ tree ❓',gifts:'🎅 👉 ❓',star:'tree 👆 ❓'},
 snowman:{base:'❄️ 🧤 ❓',mid:'⚪ 👆 ❓',head:'⚪ 👆 ❓',eyes:'🙈 ❓',nose:'👃 ❓',buttons:'🧥 ❓',arms:'👋 ❓',scarf:'🥶 ❓',hat:'🥶 👆 ❓'},
 duck:{peas:'duck 😋 🟢',corn:'duck 😋 🟡',oats:'duck 😋 🥣',lettuce:'duck 😋 🥬',seeds:'duck 😋 🌻',grapes:'duck 😋 🍇',babies:'duck 📢 🐥'},
 teddy:{tell:'teddy 💥 ❓',wash:'🩸 💧 ❓',plaster:'🩸 👉 ❓',ice:'🤕 🔥 ❓',bandage:'💪 😣 ❓',tissue:'😢 💧 ❓',hug:'teddy 🥺 ❓'},
 map:{taj:'✈️ 🇮🇳 ❓',eiffel:'✈️ 🇫🇷 ❓',bigben:'✈️ 🇬🇧 ❓',liberty:'✈️ 🇺🇸 ❓',pyramid:'☀️ 🐫 ❓',wall:'✈️ 🇨🇳 ❓',opera:'✈️ 🇦🇺 ❓',colosseum:'✈️ 🇮🇹 ❓'},
 pizza:{base:'👐 ⚪ ❓',sauce:'🍅 🥄 ❓',cheese:'😋 🧀 ❓',tomato:'🔴 😋 ❓',olives:'⚫ 😋 ❓',peppers:'🟢 😋 ❓',noonion:'onion 😖 ❓',bake:'🥶 pizza 🔥'},
 burger:{bottom:'🍽️ 👇 ❓',tikki:'🔥 😋 ❓',cheese:'🟨 😋 ❓',lettuce:'🟢 😋 ❓',tomato:'🔴 😋 ❓',sauce:'✊ 💦 ❓',top:'burger 👆 ❓'},
 smoothie:{banana:'🐒 😋 ❓',strawberry:'🔴 😋 ❓',mango:'🟠 😋 ❓',milk:'🐄 🥛 ❓',ice:'🥵 🧊 ❓',blend:'👆 🌀 ❓',glass:'😋 👉 ❓'},
 cake:{cake:'🎂 🎉 ❓',icing:'💗 🥄 ❓',sprinkles:'🌈 ✨ ❓',cherries:'🔴 👆 ❓',candles:'🎂 👆 ❓',light:'🕯️ 🔥 ❓',banner:'🎂 🎵 🎉'},
 thali:{rice:'😋 ⚪ ❓',dal:'🥣 🟡 ❓',roti:'🔥 ⚪ ❓',sabzi:'🥕 🥦 ❓',raita:'🌶️ 🥵 ❓',papad:'👂 💥 ❓',sweet:'😋 🍬 ❓'},
 icecream:{cone:'👋 icecream ❓',vanilla:'🤍 🥄 ❓',chocolate:'🍫 🥄 ❓',strawberry:'🍓 🥄 ❓',sauce:'🍫 💧 ❓',sprinkles:'🌈 ✨ ❓',cherry:'icecream 👆 ❓'},
 aquarium:{sand:'🏖️ 👇 ❓',plants:'🐟 🙈 ❓',bluefish:'🔵 💧 ❓',orange:'🐟 🥺 ❓',chest:'✨ 👀 ❓',bubbles:'🐟 💨 ❓',light:'🌑 🐟 ❓'},
 submarine:{body:'🌊 👇 ❓',windows:'👀 🐟 ❓',periscope:'👀 👆 ❓',propeller:'🌀 💨 ❓',lights:'🌑 🌊 ❓',dive:'🌊 👇 ❓',octopus:'👀 💪 ❓'},
 diver:{suit:'🥶 🌊 ❓',flippers:'🦶 💨 ❓',gloves:'✋ 🥶 ❓',tank:'💭 😮 ❓',mask:'👀 💧 ❓',torch:'🌑 👀 ❓',jump:'diver 🌊 ❓'},
 seafeed:{turtle:'turtle 😋 ❓',seal:'seal 👏 😋',octopus:'octopus 👋 😋',shark:'shark 😋 ❓',whale:'whale 😮 😋',starfish:'starfish 😋 ❓'},
 cleanup:{bottle:'🏖️ 😟 ❓',can:'✨ 🥤 ❓',paper:'💧 📄 ❓',peel:'⚠️ 🐒 ❓',bag:'turtle 😟 ❓',net:'seal 😟 ❓',clean:'🏖️ ✨ 😀'},
 captain:{start:'boat 😴 🔑',straight:'🌊 👀 ⬆️',left:'⛰️ ⚠️ ⬅️',right:'🐟 👀 ➡️',stop:'🐟 👇 ✋',drop:'🐟 🐟 ❓',pull:'🐟 💪 ⬆️',home:'🐟 👍 🏠'},
 buildtrain:{engine:'🛤️ 💨 ❓',bluecoach:'👨‍👩‍👧 💺 🔵',yellowcoach:'👨‍👩‍👧 💺 🟡',wagon:'🧳 🧳 🟢',headlight:'🌙 👀 ❓',crew:'steamtrain 🧑 ❓',choo:'steamtrain 📢 ❓'},
 tracks:{straight:'toytrain 👉 ❓',curve:'🦆 💧 ↪️',bridge:'🌊 toytrain ❓',tunnel:'⛰️ toytrain ❓',signal:'🔴 🟢 ❓',station:'toytrain 🏁 ❓',go:'toytrain 💨 🎉'},
 station:{floor:'🧍 🧍 ❓',building:'🌧️ 🧍 ❓',bigclock:'=12:00 🤔 ❓',counter:'ticket 💰 ❓',benches:'🧍 😫 ❓',namesign:'🤔 📍 ❓',train:'👂 =Choo! ❓'},
 driver:{go:'🟢 steamtrain ❓',faster:'🛤️ ⬆️ 💨',horn:'🐄 🛤️ ⚠️',slow:'↪️ ⚠️ 🐢',stop:'🔴 ✋ ❓',again:'🟢 👍 ❓',arrive:'station 👀 ✋',doors:'🧍 🚪 ❓'},
 metro:{greenline:'🏠 👉 🦁',keepgoing:'🌳 🤔 ❓',getoff:'🛒 🤔 ❓',blueline:'🦁 👉 ❓',threestops:'=1 =2 ❓',zoo:'🦁 🐘 🎉',wayback:'😴 🏠 ❓'},
 makehero:{suit:'👕 🤔 🔵',cape:'💨 🟠 ❓',boots:'🦶 🟡 ❓',mask:'🤫 👀 🟣',badge:'👕 ✨ ❓',power:'🦶 ☁️ ❓',hello:'🆘 📢 ❓'},
 buildbase:{tower:'🏠 ⬆️ ❓',lookout:'👀 🌆 ❓',door:'🤫 🚪 ❓',slide:'🏃 💨 👇',screen:'🆘 👀 ❓',rocket:'🌍 💨 ❓',flag:'👆 🟡 ❓',team:'🏠 👋 ❓'},
 gadgets:{shield:'✋ 🟠 ❓',safe:'🎈 💦 😀',boots:'🦶 🔴 ❓',jump:'🦘 ⬆️ ❓',watch:'💪 ⏰ 🟡',call:'⌚ 📞 ❓',ready:'💪 👍 📢'},
 rescue:{worry:'cat 🌳 😿',up:'🌳 ⬆️ ❓',hold:'cat 😿 ✋',down:'cat 👇 ❓',okay:'🏢 😟 ❓',breathe:'😰 💨 ❓',open:'🚪 🔒 ❓',safe:'🚪 🧒 😀'},
 classdesign:{board:'👩‍🏫 ✍️ ❓',desks:'🧒 ✏️ ❓',clock:'🤔 🍽️ ❓',books:'🧒 👀 ❓',corner:'🧍 😫 ❓',fish:'💭 💧 ❓',art:'🧱 😐 ❓',kids:'🚪 ✊ 👋'},
 schoollunch:{tray:'🍽️ 👐 ❓',rice:'👩‍🍳 ⚪ ❓',dal:'🥣 🟡 🔥',roti:'⚪ 🥣 ❓',chilli:'🌶️ 🔥 🥵',banana:'🐒 🟡 ❓',water:'🥵 💧 ❓',sit:'🧒 🪑 ❓'},
 grocery:{trolley:'🍎 🥛 🍞',milk:'🥛 👀 ❓',bread:'🍞 ⬆️ 🙋',apples:'🍎 😋 ❓',eggs:'🥚 =6 ❓',rice:'ricebag 😫 🆘',juice:'🧃 💰 ❓',bag:'🍎 🥛 👐'},
 shoeshop:{shoes:'🦶 👀 ❓',size:'🦶 📏 ❓',blue:'redshoes 👈 👉 blueshoes',try:'🦶 👉 blueshoes',tight:'🦶 😣 💥',bigger:'👟 ↔️ ❓',fit:'🦶 😀 👍',buy:'blueshoes 💰 ❓'},
 bakery:{muffin:'👃 😋 ❓',what:'🤔 👉 croissant',nuts:'🥜 🤢 ❓',two:'🧒 🧒 =2',juice:'🥵 🍊 ❓',away:'🪑 🤔 🛍️',price:'👛 💰 ❓',thanks:'📦 😀 👋'},
 billing:{line:'🧍 🧍 ❓',all:'🛒 👍 ❓',total:'💰 🤔 ❓',pay:'=80 👉 =100',change:'=100 👉 =20',bill:'📄 🤔 ❓',bag:'🍎 🥛 ❓',bye:'👍 😀 👋'},
 feelchart:{happy:'👵 🎁 ❓',excited:'🎢 🎟️ ❓',sad:'👋 🚚 ❓',angry:'🧱 👋 💥',scared:'🌑 storm ❓',tired:'🌙 🕚 ❓',worried:'🎒 🔍 ❓',calm:'🎵 🛋️ ❓'},
 bodyclues:{heart:'🏃 💨 ❓',face:'😠 🔴 ❓',ears:'📢 📢 ❓',hands:'😠 ✊ ❓',tummy:'😟 🏫 ❓',legs:'🤩 🎉 ❓',eyes:'🌙 🕚 ❓',breath:'👃 💨 ❓'},
 calmspace:{tent:'😠 📢 ❓',pillow:'🪑 😣 ❓',light:'💡 😖 ❓',headphones:'📢 👂 ❓',water:'🥵 👄 ❓',ball:'✊ ✊ ❓',timer:'🤔 ⏰ ❓',calm:'🛋️ 🎵 ❓'},
 postoffice:{parcel:'🎁 👵 ❓',tape:'📦 😮 ❓',grandma:'📦 👉 👵',pen:'📝 ✋ ❓',stamp:'parcel 👆 ❓',when:'🎂 📅 ❓',careful:'🥛 💥 ⚠️',thanks:'postvan 😀 👋'}
};
for(const b in BUILDS)if(!BUILDS[b].cue)BUILDS[b].cue={why:id=>cuePics((WHY[b][id]||'🤔 ❓').split(' ')),pic:BUILDS[b].icon};

/* ---------- all other worlds: his sentence as 1 to 4 pictures, made from its words ----------
   A picture word of the app (IT) shows its own picture; other words use this list. It works from the words, so it follows any sentence
   a therapist changes. Longer phrases win over single words. */
const SAYSRC='🤲:i want,can i have,may i have,i need,i would like,i’d like,need;👍:i like,like,likes,good,yes,okay,ok,great,fine,sure,idea;❤️:love,favourite,favorite,best,cute;👎:don’t like,bad;🙏:please;😀:happy,glad,fun,smile,happily,enjoy;😢:sad,cry,cried,cries,sorry,upset;😠:angry,mad;😨:scared,scary,afraid,nervous;😴:tired,sleep,sleeping,sleeper,slept,rested,rest,nap,napped,bed,beds,sleepy;🤩:excited,wow,super,clever,surprise;🤔:think,know,guess,understand,confused,wrong,tricky,puzzled,explain,maybe,idea what;'
+'👀:see,saw,sees,watch,watched,find,finds,found,show,shows,showed,view,look at,look like,looks like,it’s like,it like,looks,looked,visit,visits;👂:hear,hears,listen,loud,loudly,noise,noises,noisy;📢:shout,shouting,tell,tells,told,say,said,says,talk,asks,ask,asked,call out;👋:hello,hi,bye,goodbye,welcome,waved,meet,meets,met,greet;🤝:help,helps,helped,helping,together,share,shared,team up,us;🤗:hug,hugs,cuddle,cuddles,cuddly;👫:friend,friends,buddy;👨‍👩‍👧:family,people,everyone,everybody;👩:mum,mom;👨:dad;👵:grandma;👶:baby;👩‍🏫:class;👨‍🚒:firefighter,firefighters;'
+'💨:fast,faster,run,ran,running,quick,hurry,flew away,chase,chased,race;🐢:slow,slower,slowly;⬆️:up,high,higher,tall,taller,tallest,climb,climbs,climbed;⬇️:down,fell,fall,drop,low,under,deep,deeper;⬅️:left;➡️:next,forward;🚶:walk,went,go,goes,going,visited,come,came,arrived,reached;✈️:fly,flies,flying,flew,plane,trip,travel;⤴️:jump,jumps,jumped,hop,hops,hopped,bounce,bounces,bounced;🏊:swim,swims,swam,swimming;💃:dance,danced,dancing;🎮:play,plays,played,playing,game,games;✋:stop,stopped,stops,wait,waited,no more,hold,holds;⏩:push,pushed,pull,pulled;'
+'😋:eat,eats,ate,eating,yummy,tasty,taste,tastes,hungry,food,delicious,snack,snacks,lick;🥤:drink,drinks,drank,thirsty;🔥:hot,fire,fires,burnt,warm,steam,smoke,bake,cooked,fry,boil;❄️:cold,colder,ice,snow,freeze,frozen,cool;🌶️:spicy,chilli;🍬:sweet;🍋:sour,tangy;🧂:salt,salty;👃:nose,smell,smells,smelly;🥕:carrot,carrots;🥦:vegetables;🥚:egg,eggs;🥥:coconut;🍫:chocolate;🍽️:plate,table,lunch,dinner,restaurant,menu;👩‍🍳:cook,chef,stir,blend,chop;🍴:hungry now;🥪:sandwich;'
+'🐘:elephants;🐒:monkeys;🐾:paw,pet,pets,animal,animals;🦴:bones,bone;🐫:camel;🐄:cow,cows;🐶:dogs,barks,barked,puppy;🐱:cats,meow,purrs;🐦:beak,bird;🐻:bear;🦌:antlers;🦷:teeth,bite,bitten;👁️:eyes;👣:legs,feet,flippers;💪:arms,arm,strong,stronger,heavy,heavier,claws,tentacles,carry,muscles,brave;🧠:brain;✌️:two;'
+'🔴:red;🔵:blue;🟢:green;🟡:yellow;🟠:orange;🟣:purple;💗:pink;⚫:black;⚪:white;🟤:brown;🌟:gold,golden,shiny,silver;🌈:rainbow,colour,colours,stripes,stripy,stripe,spotty,spots;💡:light,lights,bright,brighter,brightly,glow,glowed,glowing,glows,shine;🌑:dark,night,moon;'
+'=BIG:big,bigger,biggest,huge,giant,longest,large;=small:small,smaller,tiny,little,short,shorter;📏:long,longer,thin,size;⭕:round,wheel,wheels;🔺:pointy,sharp;☁️:soft,softer,fluffy,cosy;🧸:toy,toys,cuddly toy;🧱:hard,rock,rocks,stone;💥:crunchy,crispy,broken,broke,break,bumped,crash,knocked,hit;💦:melting,melted,melt,melts,sticky,mushy;'
+'💧:wet,water,wash,washed,washes,spilled,squirt,spray;🧼:clean,cleaned,wipe,wipes,soap;🌧️:rain,rained,rainy;☀️:sun,sunny,summer;🌊:sea,ocean,wave,waves,splash,splashed;🏖️:beach,sand,holiday;🌳:park,trees,garden,leaves,playground;⛰️:mountain,mountains;🏠:home,house,inside,live,lives;🌍:world,country;🇮🇳:india,delhi,mumbai,agra;🇫🇷:france,paris;🇬🇧:england,london;🇺🇸:america,new york;🇪🇬:egypt,giza;🇨🇳:china,beijing;🇦🇺:australia,sydney;🇮🇹:italy,rome;'
+'🩹:hurt,hurts,sore,knee,bump;🤒:sick,temperature,ache,headache,cough;💊:medicine;👨‍⚕️:doctor,vet;🛌:lie down;🤧:sneezing,runny;🤢:tummy,stomach;🌬️:breathe,breaths,breath;🚻:toilet,washroom;'
+'🔋:charge,battery;📱:videos,selfie,selfies,screen,buttons,beeps,beeping;📷:camera,photo,photos,picture,pictures;🎵:music,song,sing,sang,sound,sounds,hoots;🎧:listening to music;📞:call,calls,called,calling;🔔:ring,rings,rang,ringing;💰:how much,money,pay,cost,price,rupees,bill,cash,change;🎫:tickets;🧳:bag is,bags;🎂:birthday,candles;🎁:gift,gifts,present,presents;🎉:yay,party,win,wins,won,hooray;'
+'❓:what,which one,which,why,who,how,question,when;📍:where,where’s,here,there,place,station,platform;⏰:time,late,early,o’clock,minutes,morning,today,tomorrow,again,once more;🕒:how long;🔢:how many,count,counts;=1:one;=3:three;=4:four;=5:five;=6:six;=7:seven;=8:eight;=10:ten;=100:hundred;'
+'📖:book,books,read,reading,story;✏️:pencil,pencils,write,draw,drew,writing,drawing;🖍️:paint,painting,painted;📝:form,paper,note;➕:maths,sum,add;🏫:classroom;⚽:football;🪁:fly a kite;🧢:hat,cap;👕:shirt,jumper,clothes,wear,wears;👟:shoe,shoes;🔑:key,lock,locked;🚪:door,doors,open,opened,opens,out,room;🖼️:window,windows;🪑:sit,sits,seat,seats,chair;✂️:cut,cuts,hair,haircut,scissors;🗑️:rubbish,bin;🙋:turn,my turn;🔍:lost,lose,missing;🎒:pack,packed;🗺️:map;🌉:bridges;🚂:trains,engine,choo;🚌:bus,buses;🚗:car,cars;🌪️:spin,spun,wobbly;🤫:quiet,quietly,secret,hide,hides,hid,invisible;🧍:standing,stand,alone,stuck;🔧:fix,fixed;⬆️:ladder;🏗️:build,built,make,made;👐:give,gives,gave,bring,brought,take,took,takes,put,pick,picked,use,uses,borrow,share the;🛒:buy,shop;🦸:hero,heroes,save,saved,mission,power;🌤️:sky,cloud,clouds;🌸:flower,flowers;🎨:poster;👍:ready,better,safe;😊:thank you,thanks,friendly,kind,nice;💪:try;👂:ears,ear;🥣:chutney,soup,dal,fill,pour,poured,batter,bowl;🍚:rice;🐠:tank;🕒:clock;📅:weekend,day,weeks,week;👉:follow,this,that;😜:cheeky,funny;🚁:propellers;💦:juicy;🧀:cheese,cheesy;🏠:roof;🔺:triangle;⚠️:slipped,careful,danger;🏋️:lift;🦖:dinosaur;😖:itchy,scratchy,bitter;✋:hands,hand,stay;🦒:neck;🏰:tower,arches;📛:name;⚡:sting;✨:pretty,new,special;🤷:forgot,forget;🍽️:canteen;🎉:did it;✍️:sign;➕:more,another,anything else;👷:job;😂:laughed,laugh;📞:answer;✌️:both,half;🔩:metal;⚖️:fair;🐾:tail;🐑:wool;👮:guard;🌬️:wind;🤐:zip;🍦:layers;➖:flat,floppy;📢:quacks,beeped;🚶:move,moves,waddles,away,trunk;🥛:drinking,cup,handle;🌏:asia;〰️:curly,curls,bumpy;💡:invention,plans;⭐:wish;🔎:clear;💎:treasure'
+';😌:calm,calmer,relaxed;🥱:bored;😳:shy;😟:worried,worry;⏸️:a break,quiet break,a rest;⚡:thunder;🏆:proud;😲:surprised;💓:heart;😣:too hard,it’s hard,so hard';
const SAY=new Map();SAYSRC.split(';').forEach(g=>{const i=g.lastIndexOf(':');g.slice(i+1).split(',').forEach(w=>{w=w.trim().toLowerCase();if(w&&!SAY.has(w))SAY.set(w,g.slice(0,i))})});
{const own={};for(const k in IT)if(D[k]&&!/^(yes|no|maybe)$/.test(k)&&IT[k].n){const n=IT[k].n.toLowerCase();if(!own[n])own[n]=k}
 for(const n in own)SAY.set(n,own[n]);Object.entries({'taj mahal':'taj','eiffel tower':'eiffel','big ben':'bigben','great wall':'wall','opera house':'opera',statue:'liberty',tablet:'tablet',phone:'phone',smartwatch:'watch',robot:'robot',lunchbox:'dinobox',drone:'drone',dosas:'dosa','potato dosa':'dosa','masala dosa':'dosa',potatoes:'potato',tomatoes:'tomato',mangoes:'mango',camel:'🐫',turtle:'turtle',shell:'seashell',shells:'seashell',train:'steamtrain','life jacket':'🦺',plough:'🚜'}).forEach(([w,k])=>{if(k.length>2&&!D[k])return;SAY.set(w,k)})}
/* I don't like, no, not: a cross in front of the next picture */
const SAYNO=/^(no|not|don’t|doesn’t|didn’t|can’t|isn’t|without|never|nothing|nobody)$/;
function sayPics(t){const ws=String(t||'').toLowerCase().replace(/'/g,'’').replace(/[^\p{L}\p{N}’ ]+/gu,' ').split(/\s+/).filter(Boolean),out=[];
 const one=w=>{if(w==='his')return '';/* not "hi" with an s */for(const x of [w,w.replace(/’(s|re|m|ll|d|ve)$/,''),w.replace(/s$/,''),w.replace(/es$/,'')])if(SAY.has(x))return SAY.get(x);return ''};
 for(let i=0;i<ws.length;){let hit='',n=1;for(const l of [3,2]){const p=ws.slice(i,i+l).join(' ');if(ws.length>=i+l&&SAY.has(p)){hit=SAY.get(p);n=l;break}}
  if(!hit)hit=SAYNO.test(ws[i])?'❌':one(ws[i]);if(hit&&!out.includes(hit))out.push(hit);i+=n}
 return out.slice(0,4)}
/* a question with pictures to choose from: the one picture that is the right answer, or -1 when the pictures are only about the question */
function rightPic(c){if(c.kind!=='multi'||c.need)return -1;const hit=c.pics.map((k,i)=>IT[k]&&(keyHit(c.m,[IT[k].n])||(c.keys===IT[k].k))?i:-1).filter(i=>i>=0);
 if(hit.length===1)return hit[0];const f=hit.map(i=>[String(c.m).toLowerCase().indexOf(IT[c.pics[i]].n.toLowerCase()),i]).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0]);return f.length?f[0][1]:-1}
/* the clue for a card: his sentence in pictures, or the question in pictures when he has to choose the answer himself */
const cardPics=c=>{const a=sayPics(rightPic(c)>=0?c.q:c.m);return a.length?a:['💬']};
/* the small picture for a card in the top row and on the "?" card of what comes next */
const slotPic=(c,p)=>c.kind==='story'&&c.hl>=0?c.sto.s[c.hl][0].slice(-1)[0]:c.kind==='multi'?c.pics[Math.max(0,rightPic(c))]:c.kind==='chat'||p&&p.pic===c.pic?cardPics(c).find(t=>t!=='❓'&&t!==(p&&p.pic))||'💬':c.pic||cardPics(c)[0];

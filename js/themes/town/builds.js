/* Speech Mantra: My Town build worlds: grocery store, shoe shop, bakery café, billing counter and post office
   Uses the scene helpers (OPIC, OTXT, oScene, oLayers, oIcon) of js/themes/ocean/builds.js, TSAY of js/themes/train/builds.js
   and HSIGN, HTALK of js/themes/hero/builds.js, which load first.
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
const TWTALK=()=>HSIGN('#6c4ad6',HTALK);
/* a next-thing picture: pics maps a step to a picture, art and vb cut it out of the scene, own is a drawing of its own, anything else is a speech bubble */
const twIcon=(pics,art,vb,own)=>id=>own&&own[id]?own[id]:pics[id]?svg(pics[id]):vb[id]?oIcon(art,vb)(id):TWTALK();
/* the shop counter the baker, the cashier and the post office lady stand behind */
const TWCOUNTER=(y,f,e)=>'<rect x="6" y="'+(y+12)+'" width="388" height="'+(284-y)+'" rx="6" fill="'+f+'" stroke="'+e+'" stroke-width="3"/><rect x="0" y="'+y+'" width="400" height="16" rx="6" fill="url(#trBrn)" stroke="#633a1c" stroke-width="3"/>';
/* a person cut off at the counter top */
const TWBEHIND=(id,x,y,s,cut,d)=>'<clipPath id="'+id+'"><path d="M0 0H400V'+cut+'H0z"/></clipPath><g clip-path="url(#'+id+')">'+SCHAT(x,y,s,d)+'</g>';

/* ---- Grocery Store: things go into the trolley, so each one is cut off at its edge ---- */
const GRIN=(k,x)=>'<g clip-path="url(#twBasket)">'+OPIC(k,x,86,92)+'</g>';
const GR={
 trolley:'<g><path d="M74 92h26l34 146h150" stroke="#66738a" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M70 92h28" stroke="#2a2550" stroke-width="13" stroke-linecap="round"/></g><g><path d="M108 158h204l-20 66H126z" fill="url(#trRed)" stroke="#8c1c28" stroke-width="4" stroke-linejoin="round"/><path d="M114 180h192M120 202h178M150 160l8 62M190 160l4 62M230 160l-2 62M270 160l-8 62" stroke="#fff" stroke-width="3.5" opacity=".7"/></g><g><circle cx="150" cy="258" r="15" fill="#2a2f45"/><circle cx="150" cy="258" r="6" fill="#c3cad6"/><circle cx="268" cy="258" r="15" fill="#2a2f45"/><circle cx="268" cy="258" r="6" fill="#c3cad6"/></g>',
 milk:GRIN('milk',92),bread:GRIN('bread',134),eggs:GRIN('eggs',222),
 apples:'<g clip-path="url(#twBasket)">'+OPIC('apple',176,104,62)+'</g><g clip-path="url(#twBasket)">'+OPIC('apple',206,112,56)+'</g>',
 rice:'<g>'+OPIC('ricebag',296,166,108)+'</g>',
 juice:'<g><rect x="306" y="36" width="88" height="112" rx="10" fill="#fff" stroke="#46ab5c" stroke-width="4"/></g><g>'+OPIC('juice',316,38,70)+'</g><g><rect x="316" y="112" width="68" height="28" rx="7" fill="#ffc93c" stroke="#a87708" stroke-width="3"/>'+OTXT(350,133,'₹40',20)+'</g>',
 bag:'<g>'+OPIC('shopbag',0,166,110)+'</g>'
};
const GRSTEPS=[
 {id:'trolley',k:['trolley','cart'],s:'clink',i:'We are at the grocery store! What do we need for all our shopping?',m:['A trolley, please.','I need a trolley.','Can I take a trolley?']},
 {id:'milk',k:['milk'],s:'pop',i:'We need milk, but we can’t see it! What can we ask the shop lady?',m:['Where’s the milk?','Where is the milk?','Excuse me, where is the milk?']},
 {id:'bread',k:['bread'],s:'pop',i:'The bread is up on the top shelf! What can we ask?',m:['The bread, please.','Can I have bread?','Can you reach the bread, please?']},
 {id:'apples',k:['apples','apple'],s:'pop',i:'Yum, red apples! The shop lady asks: What would you like?',m:['Some apples, please.','I want some apples.','Can I have some apples, please?']},
 {id:'eggs',k:['eggs','egg'],s:'clink',i:'She asks: How many eggs do you need?',m:['Six eggs, please.','I need six eggs.','I need six eggs, please.']},
 {id:'rice',k:['help'],s:'chop',i:'Oof! The rice bag is too heavy for you. What can you say?',m:['Please help me!','Can you help me?','Excuse me, can you help me?']},
 {id:'juice',k:['much'],s:'ding',i:'We like orange juice! How do we ask for the price?',m:['How much, please?','How much is it?','How much is the orange juice?']},
 {id:'bag',k:['bag'],s:'cheerup',i:'We have so many things to carry! What can we ask for?',m:['A bag, please.','I need a bag.','Can I have a bag, please?']}
];
const grocerySVG=n=>oScene('<defs><clipPath id="twBasket"><path d="M0 0H400V160H0z"/></clipPath></defs><ellipse cx="204" cy="276" rx="150" ry="11" fill="#000" opacity=".12"/>'+oLayers(GRSTEPS,GR,n));
const grIcon=twIcon({trolley:'trolley',milk:'milk',bread:'bread',apples:'apple',eggs:'eggs',rice:'ricebag',juice:'juice',bag:'shopbag'},GR,{});

/* ---- Shoe Shop: the boy tries the blue shoes, which are too tight, and then a bigger pair ---- */
const SHKID=[104,66,.96],SHFEET=(f,e)=>SCHAT(SHKID[0],SHKID[1],SHKID[2],'<path d="M78 158h22v20q0 7-6 7H70q-9 0-8-9t16-9zM122 158h-22v20q0 7 6 7h24q9 0 8-9t-16-9z" fill="'+f+'" stroke="'+e+'" stroke-width="3" stroke-linejoin="round"/><path d="M62 181h38M100 181h38" stroke="#fff" stroke-width="5"/>');
const SHMOUTH=d=>SCHAT(SHKID[0],SHKID[1],SHKID[2],'<ellipse cx="100" cy="69" rx="13" ry="7" fill="'+SCHA.skin+'"/>'+HMOUTH(d,3));
const SHBUB=(t,c)=>'<g><path d="M146 26h108q14 0 14 14v14q0 14-14 14h-40l-14 13-6-13h-48q-14 0-14-14V40q0-14 14-14z" fill="#fff" stroke="'+c+'" stroke-width="4" stroke-linejoin="round"/>'+OTXT(200,55,t,23,c)+'</g>';
const SHBOX=(x,y,n,f,e)=>'<g><rect x="'+x+'" y="'+(y+14)+'" width="82" height="46" rx="4" fill="'+f+'" stroke="'+e+'" stroke-width="3.5"/><rect x="'+(x-5)+'" y="'+y+'" width="92" height="18" rx="4" fill="'+f+'" stroke="'+e+'" stroke-width="3.5"/><rect x="'+(x+22)+'" y="'+(y+24)+'" width="38" height="28" rx="5" fill="#fff"/>'+OTXT(x+41,y+46,n,23)+'</g>';
const SH={
 shoes:'<g fill="#c98a4a" stroke="#633a1c" stroke-width="3"><rect x="6" y="84" width="124" height="10" rx="3"/><rect x="6" y="150" width="124" height="10" rx="3"/></g><g>'+OPIC('redshoes',8,28,58)+'</g><g>'+OPIC('blueshoes',70,28,58)+'</g><g>'+SCHAT(12,96,.36,TWSHOE('url(#trYel)','#a87708'))+'</g><g>'+SCHAT(72,96,.36,TWSHOE('url(#trGrn)','#1f5c2d'))+'</g>',
 size:'<g><rect x="8" y="180" width="122" height="96" rx="12" fill="#ffc93c" stroke="#a87708" stroke-width="4"/></g><g><path d="M36 262q-14-16-2-34q8-14 2-24q-2-14 12-14q16 2 16 26q0 14-6 26q-4 22-22 20z" fill="#fff" stroke="#a87708" stroke-width="3"/></g><g>'+OTXT(97,216,'SIZE',18)+OTXT(97,258,'5',42)+'</g>',
 blue:'<g>'+OPIC('blueshoes',302,210,86)+'</g>',
 try:SHFEET('url(#trBlue)','#1a4585'),
 tight:SHMOUTH('M91 71q9-8 18 0')+SHBUB('Too tight!','#e8434f'),
 bigger:'<g>'+SCHAT(258,82,.84,TWMAN({arms:'hold'}))+'</g>'+SHBOX(301,158,'6','url(#hrTeal)','#0d7468'),
 fit:SHFEET('url(#hrTeal)','#0d7468')+SHMOUTH('M91 67q9 8 18 0')+SHBUB('They fit!','#1f8a4c'),
 buy:'<g>'+OPIC('shopbag',222,204,76)+'</g>'
};
const SHSTEPS=[
 {id:'shoes',k:['shoes','shoe'],s:'pop',i:'We are at the shoe shop! The man asks: What are you looking for?',m:['New shoes, please.','I need new shoes.','I’m looking for some new shoes.']},
 {id:'size',k:['size'],s:'clink',i:'You need shoes for your feet! What can you ask him?',m:['Size five, please.','I am size five.','Do you have size five, please?']},
 {id:'blue',k:['blue'],s:'pop',i:'He shows you red shoes and blue shoes. Which ones do you want?',m:['The blue ones.','The blue ones, please.','I would like the blue ones, please.']},
 {id:'try',k:['try'],s:'pop',i:'You want to put them on. What can you ask?',m:['Can I try?','Can I try them?','Can I try these on, please?']},
 {id:'tight',k:['tight'],s:'ding',i:'Ouch! Your toes are squashed. What do you tell him?',m:['They’re too tight.','They are too tight.','These shoes are too tight for me.']},
 {id:'bigger',k:['bigger'],s:'chop',i:'He wants to help you. What can you ask for?',m:['Bigger ones, please.','I need bigger shoes.','Do you have a bigger size, please?']},
 {id:'fit',k:['fit','fits'],s:'ding',i:'You try size six. Your toes can wiggle! What do you tell him?',m:['These ones fit.','These shoes fit me.','These shoes fit me very well.']},
 {id:'buy',k:['take','buy'],s:'cheerup',i:'He asks: Do you want to buy these shoes?',m:['I’ll take these.','I’ll take these, please.','Yes, I will take these, please.']}
];
const shoeshopSVG=n=>oScene('<rect x="1" y="1" width="398" height="298" rx="18" fill="#fff6ea"/><path d="M1 236h398v45q0 18-18 18H19q-18 0-18-18z" fill="#e5c49a"/><path d="M1 236h398" stroke="#c99a63" stroke-width="4"/><ellipse cx="200" cy="250" rx="66" ry="15" fill="#c9b8f0"/>'+SCHAT(SHKID[0],SHKID[1],SHKID[2],SCHFIG(Object.assign({},SCHA,{suit:'trYel',badge:''})))+oLayers(SHSTEPS,SH,n));
const shIcon=twIcon({shoes:'redshoes',blue:'blueshoes',buy:'shopbag'},SH,{size:'4 176 130 104',try:'154 208 92 46',bigger:'290 152 102 72'},{tight:HSIGN('#e8434f','<circle cx="35" cy="40" r="6" fill="#fff"/><circle cx="65" cy="40" r="6" fill="#fff"/><path d="M30 72q20-20 40 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>'),fit:HSIGN('#46ab5c','<path d="M28 52l16 16 30-34" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')});

/* ---- Bakery Café ---- */
const BK={
 muffin:'<g>'+OPIC('muffin',6,120,76)+'</g>',
 what:'<g>'+OPIC('croissant',316,122,76)+'</g><g><circle cx="354" cy="104" r="20" fill="#8a5ce0" stroke="#fff" stroke-width="4"/>'+OTXT(354,113,'?',27,'#fff')+'</g>',
 nuts:'<g><rect x="12" y="14" width="100" height="88" rx="10" fill="#fff" stroke="#a87708" stroke-width="4"/>'+OTXT(62,38,'NUTS?',21)+'</g><g><path d="M34 74q0-16 14-16q8 0 14 5q6-5 14-5q14 0 14 16t-14 16q-8 0-14-5q-6 5-14 5q-14 0-14-16z" fill="#e3b27a" stroke="#8a5a28" stroke-width="3.5"/><path d="M46 68v12M78 68v12M40 74h12M72 74h12" stroke="#8a5a28" stroke-width="2.5"/></g>',
 two:'<g>'+OPIC('muffin',70,120,76)+'</g>',
 juice:'<g>'+OPIC('juice',250,118,76)+'</g>',
 away:'<g><path d="M138 214h124v64q0 8-8 8H146q-8 0-8-8z" fill="#fff" stroke="#8f2453" stroke-width="4"/><path d="M130 200h140v20H130z" fill="url(#hrPink)" stroke="#8f2453" stroke-width="4" stroke-linejoin="round"/></g><g><path d="M176 200v-12q0-10 10-10h28q10 0 10 10v12" stroke="#8f2453" stroke-width="6" fill="none"/></g><g>'+OPIC('muffin',172,222,56)+'</g>',
 price:'<g><path d="M302 14h84q8 0 8 8v34q0 8-8 8h-84l-20-25z" fill="#ffc93c" stroke="#a87708" stroke-width="4" stroke-linejoin="round"/><circle cx="302" cy="39" r="5" fill="#fff" stroke="#a87708" stroke-width="3"/>'+OTXT(348,48,'₹90',25)+'</g>',
 thanks:TSAY('Thank you!',122,128,2)
};
const BKSTEPS=[
 {id:'muffin',k:['muffin'],s:'pop',i:'Mmm, it smells so good in here! The baker asks: What would you like?',m:['One muffin, please.','One chocolate muffin, please.','Can I have one chocolate muffin, please?']},
 {id:'what',k:['what','this'],s:'ding',i:'That one looks yummy too, but you don’t know its name. What can you ask?',m:['What is this?','What is this, please?','Excuse me, what is this one?']},
 {id:'nuts',k:['nuts','nut'],s:'ding',i:'Some people get sick from nuts. What can you ask before you eat?',m:['Any nuts inside?','Are there any nuts?','Does it have any nuts in it?']},
 {id:'two',k:['two','to','too','2'],s:'pop',i:'Your friend wants a muffin too! How many do you ask for?',m:['Two muffins, please.','Can I have two?','Can I have two muffins, please?']},
 {id:'juice',k:['juice'],s:'pour',i:'The baker asks: Anything to drink?',m:['Orange juice, please.','Some orange juice, please.','Can I have some orange juice, please?']},
 {id:'away',k:['away','takeaway','home'],s:'chop',i:'She asks: Eat here, or take away?',m:['Take away, please.','We’ll take it away.','Can we take it away, please?']},
 {id:'price',k:['much'],s:'ding',i:'Now it is time to pay! What do you ask?',m:['How much, please?','How much is it?','Excuse me, how much is it?']},
 {id:'thanks',k:['thank','thanks'],s:'cheerup',i:'The baker gives you the box. What do you say?',m:['Thank you! Bye!','Thank you very much!','Thank you very much! See you soon!']}
];
const bakerySVG=n=>oScene('<rect x="1" y="1" width="398" height="298" rx="18" fill="#fff3e2"/>'+TWBEHIND('twBaker',90,45,1.1,190,TWLADY({suit:'trWht',badge:TWAPRON('#ff8f2e','#a84c04')})+SCHAT(60,-52,.4,D.chefhat.replace(S,'')))+TWCOUNTER(188,'#ffe0bd','#c08f5c')+oLayers(BKSTEPS,BK,n));
const bkIcon=twIcon({muffin:'muffin',juice:'juice'},BK,{what:'310 80 88 122',nuts:'6 8 112 100',two:'70 116 76 80',away:'124 172 152 118',price:'278 6 120 66'});

/* ---- Billing Counter ---- */
const BL={
 line:'<g>'+SCHAT(-22,122,.86,SCHFIG(Object.assign({},SCHC,{arms:'down',suit:'hrPink',badge:''})))+'</g><g><rect x="12" y="66" width="102" height="36" rx="8" fill="#46ab5c" stroke="#1f5c2d" stroke-width="3"/>'+OTXT(48,91,'LINE',21,'#fff')+'<path d="M80 84h20M92 76l9 8-9 8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>',
 all:'<g>'+OPIC('milk',108,116,64)+'</g><g>'+OPIC('bread',144,122,58)+'</g>',
 total:'<g><rect x="292" y="58" width="92" height="42" rx="6" fill="#1b1f33" stroke="#1a4585" stroke-width="4"/>'+OTXT(338,89,'₹80',28,'#8fe39a')+'</g>',
 pay:'<g>'+OPIC('money',156,176,96)+'</g>',
 change:'<g>'+OPIC('coins',250,186,80)+'</g>',
 bill:'<g>'+OPIC('billpaper',318,184,96)+'</g>',
 bag:'<g>'+OPIC('shopbag',98,192,92)+'</g>',
 bye:TSAY('Thank you! Bye!',164,14,12)
};
const BLSTEPS=[
 {id:'line',k:['line'],s:'pop',i:'We want to pay. Some people are waiting. What can you ask them?',m:['This line, please?','Is this the line?','Excuse me, is this the line?']},
 {id:'all',k:['all','everything'],s:'clink',i:'It is our turn! The man asks: Anything else?',m:['That’s all, thanks.','No, that is all.','No, that is all, thank you.']},
 {id:'total',k:['much'],s:'ding',i:'We don’t know how much to pay. What can you ask him?',m:['How much, please?','How much is it?','How much is it for everything?']},
 {id:'pay',k:['money'],s:'pop',i:'It is eighty rupees. You have a hundred rupees! What do you say when you give it?',m:['Here’s the money.','Here is the money.','Here is the money. Thank you!']},
 {id:'change',k:['change'],s:'clink',i:'You gave too much, so he has to give some back. What can you ask for?',m:['My change, please.','Can I have change?','Can I have my change, please?']},
 {id:'bill',k:['bill'],s:'pop',i:'We need the paper that shows what we paid. What can you ask for?',m:['The bill, please.','I need the bill.','Can I have the bill, please?']},
 {id:'bag',k:['bag'],s:'chop',i:'He asks: Do you need a bag, or do you have one?',m:['Here’s my bag.','Here is my bag.','Yes, I have my own bag.']},
 {id:'bye',k:['thank','thanks','bye'],s:'cheerup',i:'All done! What do you say to the man before you go?',m:['Thank you! Bye!','Thank you! Bye bye!','Thank you! Have a good day!']}
];
const billingSVG=n=>oScene('<rect x="1" y="1" width="398" height="298" rx="18" fill="#eaf4ff"/>'+TWBEHIND('twCash',108,36,1.08,180,TWMAN({skin:'#e0a878',hc:'#2a1d16',suit:'trPur',badge:TWAPRON('#46ab5c','#1f5c2d')}))+TWCOUNTER(178,'#d5e6fb','#8fb0dc')+'<path d="M298 100h84l12 44H286z" fill="url(#trBlue)" stroke="#1a4585" stroke-width="4" stroke-linejoin="round"/><g fill="#fff">'+[0,1].map(r=>[0,1,2,3].map(c=>'<rect x="'+(308-r*3+c*(17+r))+'" y="'+(108+r*15)+'" width="12" height="9" rx="3"/>').join('')).join('')+'</g><rect x="280" y="144" width="118" height="34" rx="6" fill="#347bd2" stroke="#1a4585" stroke-width="4"/><rect x="326" y="156" width="28" height="9" rx="4" fill="#ffc93c"/><rect x="292" y="58" width="92" height="42" rx="6" fill="#1b1f33" stroke="#1a4585" stroke-width="4"/>'+oLayers(BLSTEPS,BL,n));
const blIcon=twIcon({all:'milk',total:'till',pay:'money',change:'coins',bill:'billpaper',bag:'shopbag'},BL,{line:'8 62 110 160'});

/* ---- Post Office: the parcel gets closed, addressed and stamped ---- */
const PO={
 parcel:'<g><path d="M126 160h148v118q0 6-6 6H132q-6 0-6-6z" fill="#cf9560" stroke="#8a5a28" stroke-width="4" stroke-linejoin="round"/><path d="M126 160l-20-24h48l16 24zM274 160l20-24h-48l-16 24z" fill="#e9c08a" stroke="#8a5a28" stroke-width="4" stroke-linejoin="round"/></g><g><path d="M156 160v-18q0-6 6-6h76q6 0 6 6v18z" fill="#f0609f" stroke="#8f2453" stroke-width="3.5"/><path d="M200 136v24" stroke="#ffc93c" stroke-width="9"/><path d="M200 136q-22-20-24-5t24 5q22-20 24-5t-24 5z" fill="#ffc93c" stroke="#a87708" stroke-width="3"/></g>',
 tape:'<g><rect x="103" y="110" width="194" height="51" fill="#fbeecf"/><path d="M118 146h164l-6 20H124z" fill="#e9c08a" stroke="#8a5a28" stroke-width="4" stroke-linejoin="round"/></g><g><path d="M188 145h24v36h-24z" fill="#ffe7a3" stroke="#c9a24a" stroke-width="2.5"/></g>',
 grandma:'<g><rect x="136" y="188" width="82" height="50" rx="5" fill="#fff" stroke="#8fa3b8" stroke-width="3"/>'+OTXT(177,208,'To:',17)+OTXT(177,229,'Grandma',15,'#8f2453')+'</g>',
 pen:'<g>'+OPIC('formpaper',4,180,108)+'</g>',
 stamp:'<g>'+OPIC('stamp',222,174,50)+'</g>',
 when:'<g><rect x="304" y="22" width="84" height="84" rx="8" fill="#fff" stroke="#66738a" stroke-width="4"/><path d="M304 44V30q0-8 8-8h68q8 0 8 8v14z" fill="#e8434f"/><path d="M322 14v16M370 14v16" stroke="#66738a" stroke-width="6" stroke-linecap="round"/>'+OTXT(346,78,'3',34)+OTXT(346,98,'days',18)+'</g>',
 careful:'<g><rect x="136" y="246" width="128" height="30" rx="5" fill="#e8434f" stroke="#fff" stroke-width="3"/>'+OTXT(200,268,'CAREFUL!',20,'#fff')+'</g>',
 thanks:'<g>'+OPIC('postvan',284,176,114)+'</g>'+TSAY('Thank you!',122,132,8)
};
const POSTEPS=[
 {id:'parcel',k:['parcel'],s:'chop',i:'We have a gift for Grandma, and she lives far away! What do you tell the post office lady?',m:['Send this parcel.','Send this parcel, please.','I want to send this parcel.']},
 {id:'tape',k:['tape'],s:'pop',i:'Uh-oh, the box is still open! What can you ask for?',m:['Some tape, please.','I need some tape.','Can I have some tape, please?']},
 {id:'grandma',k:['grandma','grandmother','granny'],s:'pop',i:'The lady asks: Who is it for?',m:['For my grandma.','It’s for my grandma.','It is for my grandma in Chennai.']},
 {id:'pen',k:['pen'],s:'clink',i:'There is a form to fill, but you have nothing to write with! What can you ask?',m:['A pen, please.','I need a pen.','Can I borrow a pen, please?']},
 {id:'stamp',k:['stamp'],s:'ding',i:'Every parcel needs a stamp. What can you ask her?',m:['One stamp, please.','I need a stamp.','How much is the stamp, please?']},
 {id:'when',k:['when','long'],s:'ding',i:'Grandma’s birthday is soon! What can you ask?',m:['How long, please?','When will it arrive?','When will it get to Grandma?']},
 {id:'careful',k:['careful'],s:'pop',i:'There is a glass cup inside. It can break! What do you tell her?',m:['Please be careful.','Be careful with it.','Please be careful. It is glass.']},
 {id:'thanks',k:['thank','thanks'],s:'cheerup',i:'Vroom! The post van is taking your parcel. What do you say to the lady?',m:['Thank you! Bye!','Thank you for helping!','Thank you very much for helping me!']}
];
const postofficeSVG=n=>oScene('<rect x="1" y="1" width="398" height="298" rx="18" fill="#fbeecf"/><rect x="12" y="12" width="98" height="30" rx="7" fill="#e8434f"/>'+OTXT(61,34,'POST',22,'#fff')+TWBEHIND('twPost',-43,47,.95,172,TWLADY({suit:'trBlue',arms:'hips',skin:'#c98a5a',hair:'long',badge:''}))+TWCOUNTER(170,'#f0d9a8','#c9a24a')+oLayers(POSTEPS,PO,n));
const poIcon=twIcon({parcel:'parcel',pen:'formpaper',stamp:'stamp',thanks:'postvan'},PO,{grandma:'130 182 94 62',when:'298 8 96 104'},{tape:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#ffe7a3" stroke="#c9a24a" stroke-width="4"/><circle cx="50" cy="50" r="20" fill="#fff" stroke="#8a5a28" stroke-width="7"/><path d="M50 92h46" stroke="#e0bf6a" stroke-width="9"/></svg>',careful:HSIGN('#e8434f','<path d="M50 24v32" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="50" cy="75" r="7" fill="#fff"/>')});

const TOWNBUILDS={
 grocery:{steps:GRSTEPS,svg:grocerySVG,icon:grIcon,bg:()=>townScene('grocery'),wide:1,done:[['Hooray! We found everything!','Our shopping is done!'],'You asked for everything we need!']},
 shoeshop:{steps:SHSTEPS,svg:shoeshopSVG,icon:shIcon,bg:()=>townScene('shop:'),wide:1,done:[['Wow, your new shoes look great!','You got new shoes!'],'Let’s go for a run!']},
 bakery:{steps:BKSTEPS,svg:bakerySVG,icon:bkIcon,bg:()=>townScene('cafe:'),wide:1,done:[['Yum! Our treats are ready!','Mmm, muffins for everyone!'],'Come back soon!']},
 billing:{steps:BLSTEPS,svg:billingSVG,icon:blIcon,bg:()=>townScene('grocery:'),wide:1,done:[['We did it! Everything is paid!','You paid for the shopping!'],'Thank you, come again!']},
 postoffice:{steps:POSTEPS,svg:postofficeSVG,icon:poIcon,bg:()=>townScene('office:'),wide:1,done:[['Hooray! The parcel is on its way!','You sent the parcel!'],'Grandma will be so happy!']}
};
/* the same steps in 2, 3, 4 and 5 words, for the words-per-sentence setting; each line keeps a word from the step's k list */
const TOWNLEN={
 grocery:{trolley:['A trolley.','A trolley, please.','I need a trolley.','Can I take a trolley?'],milk:['Milk, please?','Where’s the milk?','Where is the milk?','Excuse me, where’s the milk?'],bread:['Bread, please.','The bread, please.','Can I have bread?','Can you reach the bread?'],apples:['Apples, please.','Some apples, please.','I want some apples.','Can I have some apples?'],eggs:['Six eggs.','Six eggs, please.','I need six eggs.','I need six eggs, please.'],rice:['Help, please!','Please help me!','Can you help me?','Can you help me, please?'],juice:['How much?','How much, please?','How much is it?','How much is the juice?'],bag:['Bag, please.','A bag, please.','I need a bag.','Can I have a bag?']},
 shoeshop:{shoes:['New shoes.','New shoes, please.','I need new shoes.','I need some new shoes.'],size:['Size five.','Size five, please.','I am size five.','Do you have size five?'],blue:['Blue ones.','The blue ones.','The blue ones, please.','I want the blue ones.'],try:['Try them?','Can I try?','Can I try them?','Can I try them on?'],tight:['Too tight!','They’re too tight.','They are too tight.','These shoes are too tight.'],bigger:['Bigger, please.','Bigger ones, please.','I need bigger shoes.','Can I have bigger shoes?'],fit:['They fit!','These ones fit.','These shoes fit me.','These shoes fit me well.'],buy:['Take these.','I’ll take these.','I’ll take these, please.','Yes, I’ll take these, please.']},
 bakery:{muffin:['Muffin, please.','One muffin, please.','One chocolate muffin, please.','Can I have a muffin?'],what:['What’s this?','What is this?','What is this, please?','Excuse me, what is this?'],nuts:['Any nuts?','Any nuts inside?','Are there any nuts?','Does it have any nuts?'],two:['Two, please.','Two muffins, please.','Can I have two?','Can I have two, please?'],juice:['Juice, please.','Orange juice, please.','Some orange juice, please.','Can I have some juice?'],away:['Take away.','Take away, please.','We’ll take it away.','Can we take it away?'],price:['How much?','How much, please?','How much is it?','How much is it, please?'],thanks:['Thank you!','Thank you! Bye!','Thank you very much!','Thank you! See you soon!']},
 billing:{line:['This line?','This line, please?','Is this the line?','Sorry, is this the line?'],all:['That’s all.','That’s all, thanks.','No, that is all.','No, that is all, thanks.'],total:['How much?','How much, please?','How much is it?','How much is it all?'],pay:['The money.','Here’s the money.','Here is the money.','Okay, here is the money.'],change:['Change, please.','My change, please.','Can I have change?','Can I have my change?'],bill:['Bill, please.','The bill, please.','I need the bill.','Can I have the bill?'],bag:['My bag.','Here’s my bag.','Here is my bag.','Yes, here is my bag.'],bye:['Thank you!','Thank you! Bye!','Thank you! Bye bye!','Thanks! Have a good day!']},
 postoffice:{parcel:['This parcel.','Send this parcel.','Send this parcel, please.','Can I send this parcel?'],tape:['Tape, please.','Some tape, please.','I need some tape.','Can I have some tape?'],grandma:['My grandma.','For my grandma.','It’s for my grandma.','It is for my grandma.'],pen:['Pen, please.','A pen, please.','I need a pen.','Can I borrow a pen?'],stamp:['One stamp.','One stamp, please.','I need a stamp.','How much is the stamp?'],when:['How long?','How long, please?','When will it arrive?','When will it get there?'],careful:['Be careful!','Please be careful.','Be careful with it.','Please be careful with it.'],thanks:['Thank you!','Thank you! Bye!','Thank you for helping!','Thank you for helping me!']}
};

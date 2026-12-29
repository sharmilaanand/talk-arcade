/* Speech Mantra: theme list, stickers, ranks and describe cues
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
const THEMES={xmas:{name:'Christmas',worlds:WORLDS,icon:'tree',tc:'#ff5d7a',tb:'#fff0f3'},shelter:{name:'Animal Shelter',worlds:SWORLDS,icon:'dog',tc:'#ffa21f',tb:'#fff6e6'},places:{name:'World Explorer',worlds:PWORLDS,icon:'globe',tc:'#3d9bff',tb:'#eaf4ff'},firstaid:{name:'First Aid',worlds:FWORLDS,icon:'kit',tc:'#2fae7a',tb:'#e9f8f1'},chef:{name:'My Little Chef',worlds:CWORLDS,icon:'chefhat',tc:'#ff7a3d',tb:'#fff1e8'},ocean:{name:'Ocean Explorer',worlds:OWORLDS,icon:'dolphin',tc:'#1fa3b8',tb:'#e4f8fb'},train:{name:'Train Explorer',worlds:TWORLDS,icon:'steamtrain',tc:'#e8434f',tb:'#fff1ea'},hero:{name:'Hero Academy',worlds:HWORLDS,icon:'flyhero',tc:'#7a4fe0',tb:'#f1ebff'},school:{name:'School Day',worlds:SCHOOLWORLDS,icon:'schoolbag',tc:'#d99400',tb:'#fff7d9'},town:{name:'My Town',worlds:TOWNWORLDS,icon:'mytown',tc:'#e0569b',tb:'#ffeef7'},feelings:{name:'Feelings',worlds:FEELWORLDS,icon:'feelings',tc:'#7a68c9',tb:'#f0ecfb'}};
const ALLW=WORLDS.concat(SWORLDS,PWORLDS,FWORLDS,CWORLDS,OWORLDS,TWORLDS,HWORLDS,SCHOOLWORLDS,TOWNWORLDS,FEELWORLDS);
const WL=()=>(THEMES[ST.theme]||THEMES.xmas).worlds;
const STICKERS=['tree','snowman','reindeer','bell','phone','robot','headphones','drone','watch','fold','tablet','dog','monkey','owl','penguin','shark','giraffe','elephant','cat','rabbit','bowl','ball','kennel','duck','globe','taj','eiffel','liberty','bigben','pyramid','wall','opera','colosseum','kit','plaster','bandage','icepack','thermometer','water','tissue','teddy','chefhat'].concat(FOODS,SEA,TRAINS,HEROES,SCHOOLTHINGS,TOWNTHINGS,FEELTHINGS);
const RANKS=[[0,'Rookie'],[25,'Talker'],[70,'Speaker'],[150,'Storyteller'],[280,'Chat Pro'],[450,'Legend']];
const CUE={
 col:{l:'Colour',i:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4C10 4 4 11 4 19c0 8 6 13 12 13 3 0 3-3 2-5s0-4 3-4h6c5 0 9-3 9-8C36 9 29 4 20 4z" fill="#f1e2c4" stroke="#8a6a3a" stroke-width="2"/><circle cx="12" cy="17" r="3.2" fill="#d62839"/><circle cx="18" cy="10" r="3.2" fill="#f5c542"/><circle cx="27" cy="11" r="3.2" fill="#1f8a4c"/><circle cx="30" cy="19" r="3.2" fill="#3a8fe0"/></svg>',q:c=>'What colour is the '+IT[c.pic].n+'?'},
 size:{l:'Size',i:'<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="3" y="12" width="20" height="24" rx="3" fill="#3a8fe0"/><rect x="27" y="26" width="10" height="10" rx="2" fill="#f5c542"/></svg>',q:c=>'Is the '+IT[c.pic].n+' big or small?'},
 has:{l:'Has',i:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M10 36V18a3 3 0 0 1 6 0v-6a3 3 0 0 1 6 0v4a3 3 0 0 1 6 0v3a3 3 0 0 1 6 0v9c0 5-4 8-9 8z" fill="#f2c79b" stroke="#8a5a35" stroke-width="2"/></svg>',q:c=>'What does the '+IT[c.pic].n+' have?'},
 can:{l:'Can do',i:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M22 2L8 22h10l-4 16 18-22H21z" fill="#f5c542" stroke="#c99a1e" stroke-width="2" stroke-linejoin="round"/></svg>',q:c=>'What can the '+IT[c.pic].n+' do?'},
 where:{l:'Where',i:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 20L20 6l16 14" stroke="#d62839" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="9" y="19" width="22" height="17" fill="#f1e2c4" stroke="#8a6a3a" stroke-width="2"/><rect x="17" y="26" width="7" height="10" fill="#8a5a35"/></svg>',q:c=>'Where do you find '+IT[c.pic].a+'?'}
};
const PRAISE=['Nice talking!','Great try!','Love it!','Boom! Good one.','You said it!','Brilliant!','Great job using your voice!'];

/* Order of the theme cards on the home screen: play themes on top, real-life themes below. A phone shows the first two of each row without a swipe.
   'town' is My Town; a key with no theme yet is skipped, and a theme missing from here goes at the end of the shorter row. */
const THEME_ROWS=[['xmas','shelter','hero','ocean','train'],['town','school','firstaid','feelings','chef','places']];
function themeRows(){
 const rows=THEME_ROWS.map(r=>r.filter(k=>THEMES[k]));
 Object.keys(THEMES).filter(k=>!THEME_ROWS.flat().includes(k)).forEach(k=>rows[rows[1].length<rows[0].length?1:0].push(k));
 return rows;
}

/* Speech Mantra: all build worlds in one list
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
const BUILDS={
 teddy:{steps:TEDSTEPS,svg:tedSVG,icon:id=>TEDICON[id]||svg({ice:'icepack'}[id]||id),bg:()=>SCN.firstaid,done:[['Yay! Teddy feels much better!','Thank you for helping me!'],'You are a great helper!']},
 duck:{steps:DUCKSTEPS,svg:duckSVG,icon:id=>'<svg viewBox="'+DUCKVB[id]+'"><defs><radialGradient id="dkBody" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff7b0"/><stop offset=".6" stop-color="#ffd23f"/><stop offset="1" stop-color="#e0a000"/></radialGradient></defs>'+DUCKSVG[id]+'</svg>',bg:()=>SCN.park,done:[['Yay! The duck is full and happy!','Quack quack! Thank you!'],'Look, the ducklings came to eat too!']},
 map:{steps:MAPSTEPS,svg:mapSVG,icon:id=>svg(id),bg:()=>SCN.world,done:[['Wow! We built a world map!','Look at all the places we visited!'],'You are a real explorer!']},
 tree:{steps:DECO,svg:(n,g)=>treeSVG(n,g==='star'?'star':''),icon:id=>DECOICON[id],bg:()=>BG,done:[['Wow! We built a Christmas tree!','Look! Our tree is finished!'],'It looks so beautiful!']},
 snowman:{steps:SNOWSTEPS,svg:snowSVG,icon:id=>'<svg viewBox="'+SNOWVB[id]+'">'+SNOWSVG[id]+'</svg>',bg:()=>SCN.snow,done:[['Yay! We built a snowman!','Look! Our snowman is finished!'],'He looks so happy and cold!']}
};
Object.assign(BUILDS,CHEFBUILDS,OCEANBUILDS,TRAINBUILDS,HEROBUILDS,SCHOOLBUILDS,TOWNBUILDS,FEELBUILDS);


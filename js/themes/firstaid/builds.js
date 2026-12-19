/* Speech Mantra: First Aid build world: help Teddy
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* ---- Let's Help Teddy (First Aid) ---- */
const TEDSTEPS=[
 {id:'tell',k:['okay','ok','hurt'],i:'Oh no, Teddy fell down! Let’s check on him.',m:['Are you okay, Teddy?','Are you okay? Where does it hurt?','Are you okay, Teddy? Please show me where it hurts.']},
 {id:'wash',k:['wash','clean','water'],i:'His knee has a little cut. First, wash it.',m:['Wash the cut.','Wash the cut with water.','Let’s gently wash the cut with clean water.']},
 {id:'plaster',k:['plaster','band'],i:'Now, a plaster!',m:['Put on a plaster.','Put a plaster on his knee.','Let’s put a sticky plaster on his sore knee.']},
 {id:'ice',k:['ice','pack','cold'],i:'He has a bump on his head too.',m:['Get the ice pack.','Put the ice pack on his head.','Let’s hold a cold ice pack on the bump.']},
 {id:'bandage',k:['bandage','wrap'],i:'His arm is a bit sore.',m:['Wrap the bandage.','Wrap a bandage on his arm.','Let’s wrap a soft bandage around his sore arm.']},
 {id:'tissue',k:['tissue'],i:'Teddy has a little tear.',m:['Give him a tissue.','Give Teddy a soft tissue.','Let’s give Teddy a soft tissue to wipe his tears.']},
 {id:'hug',k:['hug'],i:'Last, a big hug!',m:['Give Teddy a hug.','Give Teddy a big hug.','Last, let’s give Teddy a big warm hug.']}
];
const TDROP=(x,y)=>'<path d="M'+x+' '+(y-8)+'C'+(x+6)+' '+(y-1)+' '+(x+6)+' '+(y+5)+' '+x+' '+(y+5)+'C'+(x-6)+' '+(y+5)+' '+(x-6)+' '+(y-1)+' '+x+' '+(y-8)+'z" fill="#7cc4ff" stroke="#3d8fd6" stroke-width="1.5"/>';
const THEART=(x,y,r)=>'<path d="M'+x+' '+(y+r)+'C'+(x-r*1.6)+' '+(y)+' '+(x-r)+' '+(y-r*1.1)+' '+x+' '+(y-r*.35)+'C'+(x+r)+' '+(y-r*1.1)+' '+(x+r*1.6)+' '+y+' '+x+' '+(y+r)+'z" fill="#ff8fab" stroke="#e2506a" stroke-width="1.5"/>';
const TEDSVG={
 tell:'<g><path d="M-50 4h96q8 0 8 8v24q0 8-8 8H20l-4 10-10-10h-48q-8 0-8-8V12q0-8 8-8z" fill="#fff" stroke="#2fae7a" stroke-width="3"/><text x="-2" y="30" font-size="13" font-weight="800" text-anchor="middle" fill="#2a2550" font-family="Baloo 2,Nunito,sans-serif">Ouch, my knee!</text></g>',
 wash:TDROP(116,146)+TDROP(132,140)+TDROP(144,152),
 plaster:'<g transform="rotate(-20 124 164)"><rect x="106" y="158" width="36" height="13" rx="6.5" fill="#f2c79b" stroke="#d9a46f" stroke-width="1.5"/><rect x="118" y="159" width="12" height="11" rx="2" fill="#fbe3c8"/></g>',
 ice:'<g transform="rotate(18 106 34)"><rect x="90" y="23" width="32" height="21" rx="7" fill="#7cc4ff" stroke="#3d8fd6" stroke-width="2"/><path d="M106 27v13M100 30l12 7M100 37l12-7" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>',
 bandage:[114,124,134].map(y=>'<g transform="rotate(25 54 124)"><rect x="38" y="'+y+'" width="32" height="8" rx="3" fill="#fff" stroke="#d0d0d0" stroke-width="1.5"/></g>').join(''),
 tissue:'<path d="M152 128q-6-16 8-24q4 10 14 8q-8 10-4 22q-10 2-18-6z" fill="#fff" stroke="#c9d6e2" stroke-width="2"/>',
 hug:'<g><path d="M-50 4h96q8 0 8 8v24q0 8-8 8H20l-4 10-10-10h-48q-8 0-8-8V12q0-8 8-8z" fill="#fff" stroke="#ff8fab" stroke-width="3"/><text x="-2" y="30" font-size="13" font-weight="800" text-anchor="middle" fill="#2a2550" font-family="Baloo 2,Nunito,sans-serif">I feel better!</text></g><g><ellipse cx="100" cy="62" rx="32" ry="16" fill="#c98b52"/><ellipse cx="100" cy="84" rx="18" ry="13" fill="#f0cfa0"/><ellipse cx="100" cy="78" rx="7" ry="5" fill="#5a3418"/><path d="M80 64q6-7 12 0M108 64q6-7 12 0" stroke="#2a1a10" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M91 89q9 9 18 0" stroke="#5a3418" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#ff9a8a" opacity=".6"><ellipse cx="76" cy="78" rx="7" ry="4"/><ellipse cx="124" cy="78" rx="7" ry="4"/></g></g>'+THEART(24,70,9)+THEART(180,46,11)+THEART(176,110,8)
};
const TEDICON={tell:'<svg viewBox="-62 0 120 58">'+TEDSVG.tell+'</svg>',wash:'<svg viewBox="104 130 52 32">'+TEDSVG.wash+'</svg>',hug:'<svg viewBox="0 0 60 60">'+M.heart+'</svg>'};
function tedSVG(n){
 return '<svg class="xtree xmap" viewBox="0 0 400 300" aria-hidden="true"><ellipse cx="210" cy="258" rx="150" ry="16" fill="#2fae7a" opacity=".25"/><g transform="translate(80 6) scale(1.3)">'+TEDDY('sad')+'<circle cx="104" cy="32" r="5" fill="#e8a07a"/><ellipse cx="124" cy="164" rx="7" ry="5" fill="#e07a6a" opacity=".85"/>'+
  TEDSTEPS.map((d,i)=>'<g class="dg'+(i<n?' on':'')+'" data-d="'+d.id+'">'+TEDSVG[d.id]+'</g>').join('')+'</g></svg>'}

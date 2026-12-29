/* Speech Mantra: builds the cards for one practice session
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
let SES_TREE=0;
function buildSession(wd){
 const w=wd.t||wd.id,th=wd.th||'xmas',n=ST.len,t=tier(wd.id),out=[];
 if(w==='w1'){
  const pool=shuffle(KEYS).slice(0,n);
  pool.forEach((k,i)=>{
   if(t>=2&&i===n-1){const cat=Math.random()<.5?'animals':'gadgets';const ks=shuffle(cat==='animals'?ANIMALS:GADGETS).slice(0,4);out.push({kind:'multi',pics:ks,q:'Name two '+cat+' you can see.',ch:'Is this '+IT[ks[0]].a+' or '+IT[ks[1]].a+'?',st:'I see ___ and ___.',m:'I see '+IT[ks[0]].a+' and '+IT[ks[1]].a+'.',keys:ks.flatMap(x=>IT[x].k),goalWords:t,need:2});return}
   out.push({kind:'pic',pic:k,q:pick(['What is this?','What do you see?','Name this one!']),ch:IT[k].ch.replace(/^.*$/,'Is it '+IT[k].a+' or '+IT[pick(KEYS.filter(x=>x!==k))].a+'?'),st:'It is ___.',m:t===1?Cap(IT[k].n)+'.':'It is '+IT[k].a+'.',keys:IT[k].k,goalWords:t===1?1:2,bank:[]})
  });
 }
 if(wd.b&&BUILDS[wd.b]){
  BUILDS[wd.b].steps.forEach((d,i)=>{const m=buildLine(wd.b,d);out.push({kind:'tree',b:wd.b,step:i,peer:true,intro:d.i,q:d.i,st:'',m,keys:d.k,goalWords:goalN(m),bank:[]})});
 }
 if(wd.mk)out.push(...wd.mk(t,n));
 if(w==='w6'){
  DECO.forEach((d,i)=>{const m=buildLine('tree',d);out.push({kind:'tree',b:'tree',step:i,peer:true,intro:d.i,q:d.i,st:'',m,keys:d.k,goalWords:goalN(m),bank:[]})});
 }
 if(w==='s1'){
  DUCKSTEPS.forEach((d,i)=>{const m=buildLine('duck',d);out.push({kind:'tree',b:'duck',step:i,peer:true,intro:d.i,q:d.i,st:'',m,keys:d.k,goalWords:goalN(m),bank:[]})});
 }
 if(w==='f1'){
  TEDSTEPS.forEach((d,i)=>{const m=buildLine('teddy',d);out.push({kind:'tree',b:'teddy',step:i,peer:true,intro:d.i,q:d.i,st:'',m,keys:d.k,goalWords:goalN(m),bank:[]})});
 }
 if(w==='p1'){
  MAPSTEPS.forEach((d,i)=>{const m=buildLine('map',d);out.push({kind:'tree',b:'map',step:i,peer:true,intro:d.i,q:d.i,st:'',m,keys:d.k,goalWords:goalN(m),bank:[]})});
 }
 if(w==='w7'){
  SNOWSTEPS.forEach((d,i)=>{const m=buildLine('snowman',d);out.push({kind:'tree',b:'snowman',step:i,peer:true,intro:d.i,q:d.i,st:'',m,keys:d.k,goalWords:goalN(m),bank:[]})});
 }
 if(w==='w2'){
  mixPool(n,th).forEach(k=>{const fr=frameFit(k),m=fr.m;const intro=pick(IT[k].fd?['Look, '+IT[k].a+'!','Yum, '+IT[k].a+'!','The chef made '+IT[k].a+'!']:IT[k].f?['Look, '+IT[k].a+'!','Here is '+IT[k].a+'.','Let’s open the kit. It’s '+IT[k].a+'!']:IT[k].p?['Look, it’s '+IT[k].a+'!','Wow, '+IT[k].a+'!','We flew to '+IT[k].co+'!']:['Look, '+IT[k].a+'!','Wow, '+IT[k].a+'!','Hey, I found '+IT[k].a+'!']);out.push({kind:'pic',pic:k,peer:true,intro,q:intro,ch:IT[k].ch,st:fr.f,m,keys:IT[k].k,goalWords:goalN(m),bank:IT[k].w.slice(0,3),cues:t>=2?['col','has','can']:null})});
 }
 if(w==='w3'){
  /* one sentence at a time: each picture gets 2-3 short describing sentences, one per turn */
  const items=mixPool(Math.ceil(n/3)+1,th);let left=n;
  for(const k of items){if(left<=0)break;const it=IT[k],pl=k==='headphones';
   const parts=(FACTS[k]||[]).map(f=>factFit(k,f));
   const qs=['What '+(pl?'are':'is')+' the '+it.n+' like?',pl?'What else about them?':'What else about it?',it.fd?'What does it taste like?':'What can '+(pl?'they':'it')+' do?'];
   const intros=['Look at '+it.a+'!','Let’s say one more thing.','And one more!'];
   parts.slice(0,Math.min(3,left)).forEach((m,i)=>{out.push({kind:'pic',pic:k,peer:true,intro:i===0?intros[0]+' '+qs[0]:intros[i]+' '+qs[i],q:qs[i],ch:it.ch,st:m,m,keys:[],goalWords:goalN(m),desc:1})});
   left-=Math.min(3,parts.length)}
 }
 if(w==='w4'){
  const sto=pick(wd.sto||(th==='shelter'?SHSTORIES:th==='places'?PLSTORIES:th==='firstaid'?FASTORIES:STORIES));
  const sl=sto.l.map(fitS);
  sl.forEach((line,i)=>out.push({kind:'story',sto,hl:i,q:(wd.ask||['Picture 1. What happens first?','Picture 2. What happens next?','Picture 3. What happens at the end?'])[i],st:['First, ___.','Then, ___.','Last, ___.'][i],m:line,keys:[],goalWords:goalN(line)}));
  if(t>=2)out.push({kind:'story',sto,hl:-1,q:wd.all||'Now tell the whole story!',st:'First… Then… Last…',m:sl.join(' '),keys:['first','then','last'],goalWords:sl.reduce((a,x)=>a+goalN(x),0)});
  const pr=pick(wd.pre||(th==='shelter'?SHPREDICT:th==='places'?PLPREDICT:th==='firstaid'?FAPREDICT:PREDICT));out.push({kind:'multi',pics:pr.p,q:pr.q,ch:pr.ch,st:pr.st||'I think ___.',m:fitS(pr.m),keys:pr.keys||['think','because','will'],goalWords:goalN(fitS(pr.m))});
 }
 if(w==='w5'){
  const c=pick(wd.chats||(th==='shelter'?SHCHATS:th==='places'?PLCHATS:th==='firstaid'?FACHATS:CHATS));
  const pc=c.who||c.i;
  c.turns.forEach(tu=>{if(tu.ask)out.push({kind:'chat',pic:pc,ask:true,q:tu.ask.replace(tu.st,fitS(tu.st)),st:tu.st,m:fitS(tu.st),reply:tu.reply,keys:['what','how','who','where','do you','why','which'],goalWords:goalN(fitS(tu.st))});else out.push({kind:'chat',pic:pc,q:tu.q,st:tu.st,ch:tu.ch,cp:tu.cp,m:fitS(tu.m),r:tu.r,keys:[],goalWords:goalN(fitS(tu.m))})});
  out.unshift({kind:'chat',pic:c.i,q:'Today we are chatting about '+c.t.toLowerCase()+'. Say hello to start!',st:'Hello!',m:fitS('Hello! I am ready.'),keys:['hi','hello','hey','hii'],goalWords:Math.min(2,wantN()),warm:true});
 }
 return out;
}


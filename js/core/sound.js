/* Speech Mantra: music, cheers and sound effects made in the browser
   Loaded by index.html as a classic script; all files share one global scope, in the order index.html lists them. */
/* ---------- soft background music (made in the browser) ---------- */
const MUS={ctx:null,g:null,t:0,step:0,iv:null};
const PROG=[[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,67]];
const mtof=m=>440*2**((m-69)/12);
function mnote(f,t,d,v,type){const c=MUS.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(MUS.g);o.start(t);o.stop(t+d+.05)}
function msched(){const c=MUS.ctx;if(!c)return;while(MUS.t<c.currentTime+.7){const bar=Math.floor(MUS.step/8)%4,i=MUS.step%8,ch=PROG[bar],pat=[0,1,2,3,2,1,2,1];
 mnote(mtof(ch[pat[i]]+12),MUS.t,1.6,.45,'sine');if(i===0){mnote(mtof(ch[0]-12),MUS.t,3.2,.3,'triangle');mnote(mtof(ch[2]),MUS.t,3.2,.12,'sine')}if(i===6&&bar===3)mnote(mtof(ch[3]+24),MUS.t,2,.12,'sine');
 MUS.step++;MUS.t+=60/70/2}}
function musLevel(){return !MUS.ctx?0:talking?.022:(micOn&&listening)?.012:.05}
function musDuck(){if(MUS.ctx&&MUS.g&&MUS.iv)MUS.g.gain.setTargetAtTime(musLevel(),MUS.ctx.currentTime,.4)}
/* ---------- cheering sound (made in the browser) ---------- */
let FX=null;
function fxCtx(){try{if(!FX){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;FX=new AC()}FX.resume();return FX}catch(e){return null}}
function noiseBuf(c,sec){const b=c.createBuffer(1,c.sampleRate*sec,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
function ding(i){if(ST.sfx===false)return;const c=fxCtx();if(!c)return;const t=c.currentTime+.01,sc=[0,2,4,7,9,12,14],f0=mtof(76+sc[i%sc.length]);
 [[1,.075],[2,.012]].forEach(([m,a])=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f0*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.03);g.gain.exponentialRampToValueAtTime(.0005,t+1.1);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+1)})}
function doneSound(){if(ST.sfx===false)return;const c=fxCtx();if(!c)return;const t0=c.currentTime+.02;
 [72,76,79,84].forEach((m,i)=>{const t=t0+i*.16;[[1,.07],[2,.01]].forEach(([k,a])=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=mtof(m)*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.04);g.gain.exponentialRampToValueAtTime(.0005,t+(i===3?1.4:.7));o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+1.5)})});
 const nb=noiseBuf(c,.6),s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=t0+.5;s.buffer=nb;f.type='highpass';f.frequency.value=6000;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.015,t+.1);g.gain.exponentialRampToValueAtTime(.001,t+.6);s.connect(f);f.connect(g);g.connect(c.destination);s.start(t);s.stop(t+.6)}
function cheer(big){
 if(ST.sfx===false)return;const c=fxCtx();if(!c)return;const t0=c.currentTime+.02,out=c.createGain();out.gain.value=big?.55:.45;out.connect(c.destination);
 /* happy fanfare */
 [72,76,79,84].forEach((m,i)=>{const o=c.createOscillator(),g=c.createGain(),t=t0+i*.09;o.type='triangle';o.frequency.value=mtof(m);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.25,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+(i===3?.7:.25));o.connect(g);g.connect(out);o.start(t);o.stop(t+.8)});
 /* kids' "yaaay": a few voices gliding up */
 const nV=big?7:5;for(let v=0;v<nV;v++){const o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(),lfo=c.createOscillator(),lg=c.createGain(),t=t0+.15+Math.random()*.15,base=380+Math.random()*260;
  o.type='sawtooth';o.frequency.setValueAtTime(base,t);o.frequency.linearRampToValueAtTime(base*1.35,t+.35);o.frequency.linearRampToValueAtTime(base*1.2,t+1.1);
  lfo.frequency.value=5+Math.random()*2;lg.gain.value=base*.03;lfo.connect(lg);lg.connect(o.frequency);
  f.type='bandpass';f.frequency.value=1100+Math.random()*500;f.Q.value=3;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.06,t+.12);g.gain.setValueAtTime(.06,t+.7);g.gain.exponentialRampToValueAtTime(.001,t+1.3);
  o.connect(f);f.connect(g);g.connect(out);o.start(t);lfo.start(t);o.stop(t+1.4);lfo.stop(t+1.4)}
 /* clapping */
 const nb=noiseBuf(c,.08),claps=big?26:16;for(let k=0;k<claps;k++){const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=t0+.1+Math.random()*1.3;
  s.buffer=nb;f.type='bandpass';f.frequency.value=1200+Math.random()*1400;f.Q.value=1.2;g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);s.connect(f);f.connect(g);g.connect(out);s.start(t);s.stop(t+.08)}
}
function startMusic(){if(ST.music===false)return;try{if(!MUS.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;MUS.ctx=new AC();MUS.g=MUS.ctx.createGain();MUS.g.gain.value=0;MUS.g.connect(MUS.ctx.destination)}
 MUS.ctx.resume();if(!MUS.iv){MUS.t=MUS.ctx.currentTime+.15;MUS.iv=setInterval(msched,200);msched()}musDuck();musUI()}catch(e){}}
function stopMusic(){if(!MUS.ctx)return;clearInterval(MUS.iv);MUS.iv=null;try{MUS.g.gain.setTargetAtTime(0,MUS.ctx.currentTime,.3)}catch(e){}musUI()}
function musUI(){const b=$('musBtn');if(b){b.classList.toggle('off',!MUS.iv&&!MUS.wait);b.setAttribute('aria-label',MUS.iv?'Music off':'Music on')}}
function musTap(){DBG('tap music');if(MUS.iv||ST.music===true&&MUS.wait){MUS.wait=false;stopMusic();ST.music=false}else{ST.music=true;MUS.wait=true;const b=$('musBtn');if(b)b.classList.remove('off');whenQuiet(()=>{if(MUS.wait&&ST.music){MUS.wait=false;startMusic()}})}save();musUI()}
/* make both sound engines on the first tap, before any kid talks, so they are never created mid-sentence (iPhone) */
function audioWarm(){try{fxCtx();if(!MUS.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(AC){MUS.ctx=new AC();MUS.g=MUS.ctx.createGain();MUS.g.gain.value=0;MUS.g.connect(MUS.ctx.destination)}}}catch(e){}}
document.addEventListener('pointerdown',()=>{if(!$('vPlay')||$('vPlay').hidden)audioWarm()},{capture:true,once:true});

/* intro tune for the Veer splash: a short magical jingle */
function introTune(c){const t0=c.currentTime+.05,out=c.createGain();out.gain.value=ST&&ST.calm?.5:.9;out.connect(c.destination);
 const nt=(m,t,d,a,ty)=>{[[1,a],[2,a*.15]].forEach(([k,v])=>{const o=c.createOscillator(),g=c.createGain();o.type=ty||'sine';o.frequency.value=mtof(m)*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)})};
 [[48,0],[55,0],[60,0],[53,1.6],[57,1.6],[60,1.6]].forEach(([m,b])=>{const t=t0+b,o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=mtof(m);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035,t+.4);g.gain.setValueAtTime(.035,t+1.3);g.gain.exponentialRampToValueAtTime(.0005,t+(b?2.4:1.7));o.connect(g);g.connect(out);o.start(t);o.stop(t+2.5)});
 [72,76,79,84,79,84,88].forEach((m,i)=>nt(m,t0+i*.17,.9,.07));
 [[89,1.6],[84,1.78],[88,1.96],[91,2.14]].forEach(([m,b])=>nt(m,t0+b,1.2,.06));
 nt(96,t0+2.45,1.4,.05);setTimeout(()=>{try{if(FX===c){FX=null;c.close()}}catch(e){}},4500);
 for(let k=0;k<9;k++)nt(96+[0,3,7,12][k%4],t0+2.5+k*.07,.5,.012,'triangle')}

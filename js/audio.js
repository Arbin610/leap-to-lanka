/* Score and sounds, synthesised live: tanpura, bansuri, tabla/dhol, bells, conch.
   Each chapter has its own raga, given as semitones above Sa. */
'use strict';
const RAGA=[
 {name:'Bhupali',s:[0,2,4,7,9],sa:0,bpm:92,pa:7},      /* dawn, open sky */
 {name:'Durga',s:[0,2,5,7,9],sa:2,bpm:104,pa:7},       /* bright morning */
 {name:'Bhairav',s:[0,1,4,5,7,8,11],sa:-2,bpm:118,pa:7},/* storm */
 {name:'Marwa',s:[0,1,4,6,9,11],sa:-1,bpm:124,pa:9},   /* sunset */
 {name:'Malkauns',s:[0,3,5,8,10],sa:-3,bpm:98,pa:5},
 {name:'Deepak',s:[0,1,4,6,7,8,11],sa:-1,bpm:134,pa:7}];/* named for the raga said to light lamps */  /* deep night */
/* phrases: [scale degree, length in half-beats]; null rests */
const PHRASE=[
 [[0,2],[1,1],[2,3],[1,1],[0,1],[null,4]],[[2,1],[3,1],[4,2],[3,2],[2,1],[1,1],[2,4],[null,4]],[[4,2],[5,4],[4,1],[3,1],[2,2],[3,4],[null,2]],
 [[5,3],[6,1],[7,4],[6,1],[5,1],[4,2],[5,4],[null,4]],[[3,1],[2,1],[1,1],[2,1],[0,4],[null,4]],[[0,1],[2,1],[3,1],[4,1],[5,4],[4,2],[3,2],[null,4]],[[-1,1],[0,1],[1,1],[0,1],[-2,2],[0,6],[null,4]]];
class Sound{
  constructor(){this.ctx=null;this.music=true;this.sfx=true;this.ci=0;this.level=0;this.on=false}
  init(){
    if(this.ctx){if(this.ctx.state!='running')this.ctx.resume().catch(()=>{});return}
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;let c;try{c=this.ctx=new AC()}catch(e){return}
    c.resume().catch(()=>{});this.build(c);
  }
  build(c){
    const comp=this.comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=5;comp.attack.value=.004;comp.release.value=.2;
    const out=c.createGain();out.gain.value=.85;comp.connect(out);out.connect(c.destination);
    this.mBus=c.createGain();this.mBus.gain.value=this.music?.62:0;this.mBus.connect(comp);this.sBus=c.createGain();this.sBus.gain.value=this.sfx?.8:0;this.sBus.connect(comp);
    /* hall */
    const n=c.sampleRate*2.4|0,ir=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);let l=0;for(let i=0;i<n;i++){l+=((Math.random()*2-1)-l)*.35;d[i]=l*Math.pow(1-i/n,3.2)}}
    this.rev=c.createConvolver();this.rev.buffer=ir;const rg=c.createGain();rg.gain.value=.55;this.rev.connect(rg);rg.connect(this.mBus);
    this.buf={};this.noise=this.make(1.5,()=>Math.random()*2-1);
    const T=(f,t)=>Math.sin(TAU*f*t);
    /* tabla and dhol strokes: pitch glides down, skins ring at near-harmonics */
    this.buf.ge=this.make(.55,t=>{const f=78+46*Math.exp(-t*22);return(T(f,t)*.95+T(f*2.02,t)*.22)*Math.exp(-t*7.5)+(Math.random()*2-1)*.24*Math.exp(-t*130)});
    this.buf.na=this.make(.28,t=>(T(392,t)*.35+T(784,t)*.4+T(1180,t)*.24+T(1575,t)*.12)*Math.exp(-t*24)+(Math.random()*2-1)*.42*Math.exp(-t*190));
    this.buf.tin=this.make(.5,t=>(T(392,t)*.6+T(786,t)*.2)*Math.exp(-t*9)+(Math.random()*2-1)*.1*Math.exp(-t*200));
    this.buf.ke=this.make(.09,t=>(Math.random()*2-1)*.55*Math.exp(-t*85)+T(170,t)*.2*Math.exp(-t*60));
    this.buf.dhol=this.make(.8,t=>{const f=54+62*Math.exp(-t*30);return Math.tanh((T(f,t)*1.35+T(f*1.51,t)*.3)*Math.exp(-t*5.4)+(Math.random()*2-1)*.5*Math.exp(-t*95))});
    let hp=0;this.buf.sh=this.make(.08,t=>{const w=Math.random()*2-1,o=w-hp;hp=w;return o*.35*Math.exp(-t*60)});
    this.buf.bell=this.make(2.8,t=>[1,2.01,2.76,4.1,5.43].reduce((a,m,i)=>a+T(523*m,t)*Math.exp(-t*(1.3+i*1.1))/(1.4+i),0)*.4);
    /* plucked strings by Karplus-Strong; the tanpura gets a slow buzz bloom */
    this.buf.str=this.pluck(130.81,3.6,.9965,.62);this.buf.tan=this.pluck(130.81,5,.9988,.75,1);
  }
  make(len,f){const c=this.ctx,n=c.sampleRate*len|0,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=f(i/c.sampleRate);return b}
  pluck(f,len,decay,bright,buzz){const c=this.ctx,sr=c.sampleRate,N=Math.round(sr/f),n=sr*len|0,b=c.createBuffer(1,n,sr),d=b.getChannelData(0),q=new Float32Array(N);let l=0;for(let i=0;i<N;i++){l+=((Math.random()*2-1)-l)*bright;q[i]=l}
    let p=0,m=0;for(let i=0;i<n;i++){const j=(p+1)%N,v=(q[p]*bright+q[j]*(1-bright))*decay;d[i]=q[p];q[p]=v;p=j;m=Math.max(m,Math.abs(d[i]))}
    for(let i=0;i<n;i++){let v=d[i]/m;if(buzz){const t=i/sr;v=lerp(v,Math.tanh(v*7)*.4,Math.min(1,t*1.4)*Math.exp(-t*.55))*Math.min(1,t*40)}d[i]=v*Math.min(1,(n-i)/2000)}return b}
  play(b,t,g,rate=1,dest,pan=0,rev=0){if(!this.ctx||!b)return;const c=this.ctx,s=c.createBufferSource();s.buffer=b;s.playbackRate.value=rate;const a=c.createGain();a.gain.value=g;s.connect(a);let o=a;if(pan&&c.createStereoPanner){o=c.createStereoPanner();o.pan.value=pan;a.connect(o)}o.connect(dest||this.mBus);if(rev){const r=c.createGain();r.gain.value=rev;o.connect(r);r.connect(this.rev)}s.start(Math.max(t,c.currentTime));return s}
  hz(d,o=0){const R=RAGA[this.ci],n=R.s.length,i=((d%n)+n)%n;return 261.63*Math.pow(2,(R.sa+R.s[i]+12*(Math.floor(d/n)+o))/12)}
  /* one bansuri phrase, sliding from note to note */
  flute(notes,t,spb,g){
    const c=this.ctx,o=c.createOscillator(),o2=c.createOscillator(),v=c.createOscillator(),vg=c.createGain(),a=c.createGain(),lp=c.createBiquadFilter(),h=c.createGain(),n=c.createBufferSource(),nf=c.createBiquadFilter(),ng=c.createGain();
    o.type='sine';o2.type='triangle';h.gain.value=.2;lp.type='lowpass';lp.frequency.value=2600;v.frequency.value=5.1;vg.gain.value=0;v.connect(vg);vg.connect(o.detune);vg.connect(o2.detune);
    o.connect(a);o2.connect(h);h.connect(a);n.buffer=this.noise;n.loop=true;nf.type='bandpass';nf.Q.value=1.4;nf.frequency.value=1800;ng.gain.value=.05;n.connect(nf);nf.connect(ng);ng.connect(a);a.connect(lp);
    const d=c.createGain();d.gain.value=.75;lp.connect(d);d.connect(this.mBus);const r=c.createGain();r.gain.value=.65;lp.connect(r);r.connect(this.rev);
    a.gain.setValueAtTime(0,t);let q=t,first=true;
    for(const[deg,len]of notes){const T=len*spb;if(deg===null){a.gain.setTargetAtTime(0,q,.07);q+=T;first=true;continue}
      const f=this.hz(deg,0);for(const x of[o,o2]){const F=x===o?f:f*1.0015;if(first)x.frequency.setValueAtTime(F*.955,q);x.frequency.setTargetAtTime(F,q,first?.03:.055)}
      a.gain.setTargetAtTime(g,q,.05);a.gain.setTargetAtTime(g*.72,q+T*.5,.14);vg.gain.setTargetAtTime(0,q,.04);if(T>.5)vg.gain.setTargetAtTime(15,q+T*.4,.18);q+=T;first=false}
    a.gain.setTargetAtTime(0,q,.09);const e=q+.7;for(const x of[o,o2,v,n]){x.start(t);x.stop(e)}return q-t}
  start(ci,level=1){this.ci=ci;this.level=level;if(!this.ctx||this.on)return;this.on=true;this.step=0;this.next=this.ctx.currentTime+.12;this.fl=this.next+2.4;this.tm=setInterval(()=>this.tick(),60);this.tick()}
  stop(){this.on=false;clearInterval(this.tm)}
  /* level 0 menus, 1 flight, 2 danger, 3 mighty */
  tick(){
    const c=this.ctx;if(!c||c.state!='running')return;if(this.next<c.currentTime-.3){this.next=c.currentTime+.05;this.fl=Math.max(this.fl,this.next)}
    const R=RAGA[this.ci],L=this.level,spb=60/R.bpm/4;
    while(this.next<c.currentTime+.22){
      const i=this.step%16,bar=this.step>>4,t=this.next+(i%2?spb*.1:0),sa=Math.pow(2,R.sa/12);
      if(this.step%8==0){const k=(this.step/8)%4;this.play(this.buf.tan,t,k==3?.3:.22,[Math.pow(2,(R.sa+R.pa-12)/12),sa,sa,sa*.5][k],null,k%2?.25:-.25,.25)}
      if(L>=1){ /* keherwa taal, with fills */
        const bol=[['dha'],['ge',.35],['na'],['tin'],['na'],['ke'],['dhin'],['na'],['dha'],['ke'],['na'],['tin'],['na',.7],['ke'],['dhin'],['na']][i],g=(i%4?.32:.46)*(bol[1]||1)*(L>=2?1.1:1);
        if(!(L==1&&bar%8==7&&i<8)){const n=bol[0];if(n=='dha'||n=='dhin'||n=='ge')this.play(this.buf.ge,t,g*1.05,sa);if(n=='dha'||n=='na')this.play(this.buf.na,t,g*.5,sa,null,.2);if(n=='dhin'||n=='tin')this.play(this.buf.tin,t,g*.5,sa,null,.2);if(n=='ke')this.play(this.buf.ke,t,g*.6)}
        if(i%2)this.play(this.buf.sh,t,.16,1,null,-.35);
        if(i%4==2||(i%8==5&&bar%2)){const d=[0,2,4,5,4,2,3,1][(bar*3+i/2|0)%8];this.play(this.buf.str,t,.17,this.hz(d)/130.81,null,-.3,.3)}
      }
      if(L>=2){if([0,3,6,8,11,14].includes(i))this.play(this.buf.dhol,t,i%8?.34:.56,sa*(i%8==6?1.18:1));if(bar%4==3&&i>=12)this.play(this.buf.dhol,t,.25+.07*(i-12),sa*1.3)}
      if(L>=3&&i%2==0)this.play(this.buf.na,t,.24,sa*2);
      if(i==0&&bar%8==0)this.play(this.buf.bell,t,.12,sa,null,.3,.4);
      this.step++;this.next+=spb}
    if(this.fl<c.currentTime+.3){const p=PHRASE[Math.random()*PHRASE.length|0];this.fl+=this.flute(p,Math.max(this.fl,c.currentTime+.05),60/R.bpm/2*(L?1:1.45),L>=2?.15:.19)+(L?.3:1.8)*Math.random()*4*60/R.bpm}
  }
  mute(){const c=this.ctx;if(!c)return;this.mBus.gain.setTargetAtTime(this.music?.62:0,c.currentTime,.05);this.sBus.gain.setTargetAtTime(this.sfx?.8:0,c.currentTime,.03)}
  sweep(f0,f1,len,g,q=1.2,type='bandpass'){const c=this.ctx;if(!c||!this.sfx)return;const t=c.currentTime,n=c.createBufferSource(),f=c.createBiquadFilter(),a=c.createGain();n.buffer=this.noise;n.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+len);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+len*.25);a.gain.exponentialRampToValueAtTime(.001,t+len);n.connect(f);f.connect(a);a.connect(this.sBus);n.start(t);n.stop(t+len)}
  tone(f0,f1,len,g,type='sine',delay=0){const c=this.ctx;if(!c||!this.sfx)return;const t=c.currentTime+delay,o=c.createOscillator(),a=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+len);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.012);a.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(a);a.connect(this.sBus);o.start(t);o.stop(t+len+.02)}
  fx(n,k=0){const c=this.ctx;if(!c||!this.sfx)return;const t=c.currentTime,S=this.sBus;
    switch(n){
      case'flower':{const f=this.hz(k%10,1);this.tone(f,f,.22,.11);this.tone(f*2,f*2,.13,.05);break}
      case'wind':this.sweep(320,1500,1.2,.3,.8);this.tone(this.hz(4,0),this.hz(4,0),.9,.06,'sine');this.tone(this.hz(7,0),this.hz(7,0),1.1,.05,'sine',.12);break;
      case'fire':this.sweep(900,220,.55,.42,.6);this.tone(150,70,.25,.22,'triangle');break;
      case'garland':{const b=Math.min(3,k);[0,2,4].forEach((d,i)=>this.tone(this.hz(d+b,1),this.hz(d+b,1),.45,.13,'triangle',i*.05));this.play(this.buf.str,t,.5,this.hz(b,0)/130.81,S);break}
      case'dash':this.sweep(500,3800,.32,.42,1.1);this.tone(210,640,.22,.12,'triangle');break;
      case'stone':this.sweep(260,60,1.1,.4,.7,'lowpass');break;
      case'buy':[0,2,4,7].forEach((d,i)=>this.tone(this.hz(d,0),this.hz(d,0),.5,.13,'triangle',i*.07));this.play(this.buf.bell,t,.35,1.2,S);break;
      case'lotus':[0,2,4,5].forEach((d,i)=>this.tone(this.hz(d,1),this.hz(d,1),.6,.12,'sine',i*.07));this.play(this.buf.bell,t,.3,1.5,S);break;
      case'diya':[0,3,5].forEach((d,i)=>this.tone(this.hz(d,0),this.hz(d,0),.5,.14,'triangle',i*.09));break;
      case'small':this.tone(420,1250,.16,.13);this.sweep(1800,4200,.2,.1);break;
      case'normal':this.tone(900,420,.15,.08);break;
      case'big':this.play(this.buf.dhol,t,1,.8,S);this.sweep(140,1500,.7,.42,.8);this.tone(70,150,.7,.4,'sawtooth');this.play(this.buf.bell,t+.05,.3,.75,S);break;
      case'ready':this.tone(this.hz(5),this.hz(5),.3,.12);this.tone(this.hz(7),this.hz(7),.5,.12,'sine',.12);break;
      case'hit':this.play(this.buf.dhol,t,1,1.25,S);this.sweep(900,120,.35,.5,.7);break;
      case'smash':this.play(this.buf.dhol,t,1,.7,S);this.sweep(2600,90,.6,.75,.5,'lowpass');break;
      case'splash':this.sweep(3200,500,.5,.4,.6);break;
      case'skim':this.sweep(4200,2400,.12,.07,.8);break;
      case'close':this.sweep(700,2600,.2,.2,2);break;
      case'thunder':this.sweep(700,45,1.5,.6,.5,'lowpass');break;
      case'arrow':this.sweep(2600,900,.3,.25,3);break;
      case'spit':this.tone(300,110,.25,.2,'triangle');this.sweep(900,300,.2,.2);break;
      case'warn':this.tone(330,330,.14,.12,'square');this.tone(330,330,.14,.12,'square',.2);break;
      case'roar':this.tone(120,48,1.3,.42,'sawtooth');this.tone(127,44,1.3,.3,'sawtooth');this.sweep(500,90,1.3,.5,.6);break;
      case'conch':{const o=c.createOscillator(),o2=c.createOscillator(),f=c.createBiquadFilter(),a=c.createGain();o.type=o2.type='sawtooth';for(const[x,m]of[[o,1],[o2,1.004]]){x.frequency.setValueAtTime(196*m,t);x.frequency.linearRampToValueAtTime(233*m,t+.4);x.frequency.setValueAtTime(233*m,t+1.7);x.frequency.linearRampToValueAtTime(210*m,t+2.2);x.connect(f);x.start(t);x.stop(t+2.3)}f.type='lowpass';f.frequency.setValueAtTime(300,t);f.frequency.linearRampToValueAtTime(1100,t+.5);f.frequency.linearRampToValueAtTime(400,t+2.2);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(.24,t+.35);a.gain.setValueAtTime(.24,t+1.6);a.gain.linearRampToValueAtTime(0,t+2.25);f.connect(a);a.connect(S);const r=c.createGain();r.gain.value=.5;a.connect(r);r.connect(this.rev);break}
      case'ui':this.play(this.buf.na,t,.35,1.2,S);break}
  }
}

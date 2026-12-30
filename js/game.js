'use strict';
const cv=document.getElementById('c'),cx=cv.getContext('2d',{alpha:false}),$=i=>document.getElementById(i);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const snd=new Sound(),W=new World();
const SAVE=/github\.io$/.test(location.hostname)?'leap-to-lanka-v1':'leap-to-lanka-miniature-preview';
const save=Object.assign({open:0,lotus:[0,0,0,0,0,0],best:[0,0,0,0,0,0],endless:0,lang:(navigator.language||'').startsWith('hi')?'hi':'en',music:true,sfx:true,seen:false,wallet:0,boon:{},look:'saffron',looks:['saffron'],mis:[],tier:0,day:'',streak:0,total:0,dly:{}},(()=>{try{return JSON.parse(localStorage.getItem(SAVE))||{}}catch(e){return{}}})());
while(save.lotus.length<6)save.lotus.push(0);while(save.best.length<6)save.best.push(0);if(save.done&&save.open<5)save.open=5;
const store=()=>{try{localStorage.setItem(SAVE,JSON.stringify(save))}catch(e){}};
let T=TEXT[save.lang]||TEXT.en;snd.music=save.music;snd.sfx=save.sfx;
const v={w:1280,top:0,bot:720,S:1,q:1,tall:false};
const G={mode:'title',ents:[],parts:[],t:0,cam:0,ci:0,shrink:false,axis:0,ty:null,shake:0,flash:0,flashC:'#fff6d0',stop:0};
const FULL=25,own=k=>save.boon[k]||0,/* a shared sky is flown without powers, so it is fair */lvl=k=>G.fair?0:own(k),BIGT=()=>4.2+lvl('giant')*.7,DASHT=.34,maxDash=()=>2+lvl('dash'),maxLights=()=>3+lvl('body');

/* ---------- view ---------- */
function resize(){
  const w=innerWidth||1,h=innerHeight||1,a=w/h;let vh=720,vw=720*a;
  if(vw<700){vw=700;vh=700/a}
  const ex=vh-720;v.w=vw;v.top=-ex*.6;v.bot=720+ex*.4;v.tall=a<.9;
  const d=Math.min(window.devicePixelRatio||1,2)*v.q;cv.width=Math.round(w*d);cv.height=Math.round(h*d);v.S=cv.width/vw;
  document.body.classList.toggle('tall',v.tall);if(G.ready)W.build(G.ci,v,v.S);
}
/* ---------- flight ---------- */
const hero={y:330,vy:0,s:.8,big:0,inv:0,ox:0,dash:0,ch:2,dx:0};
const hx=()=>clamp(v.w*.24,170,330)+hero.ox+hero.dx;
const isSmall=()=>G.shrink&&hero.big<=0;
const rad=()=>hero.big>0?60:isSmall()?12:25;
const speed=()=>{const b=G.endless?Math.min(820,355+G.cam/170):LEVELS[G.ci].v;return b*(v.tall?.9:1)*(hero.big>0&&!G.boss?1.32:1)*(hero.dash>0?2.5:1)*(1+.3*(G.wind||0))};

/* ---------- racing a ghost ----------
   A flight is written as two characters every third of a second: distance gained and height.
   The same number always lays the same sky, so a link is all a friend needs to race it. */
const B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const readTrail=s=>{const a=[[0,330]];let c=0;for(let i=0;i+1<s.length;i+=2){c+=B64.indexOf(s[i])*12;a.push([c,B64.indexOf(s[i+1])*10.2])}return a};
function writeTrail(){if(!G.fair||G.time*3<G.tq+1||G.tq>720)return;G.tq++;const d=clamp(Math.round((G.cam-G.tcam)/12),0,63);G.tcam+=d*12;G.trail+=B64[d]+B64[clamp(Math.round(hero.y/10.2),0,63)]}
function ghostAt(){const a=G.ghost,u=G.time*3,i=u|0;if(i>=a.length-1)return null;const k=u-i;return[lerp(a[i][0],a[i+1][0],k),lerp(a[i][1],a[i+1][1],k)]}
function race(){writeTrail();if(!G.ghost||G.gdone)return;const g=ghostAt();if(g)G.gx=g[0];if(G.cam>G.ghost[G.ghost.length-1][0]+30){G.gdone=1;award(1000,hx(),hero.y-60,'+1000');toast(G.rival?T.passf:T.passme);snd.fx('conch');G.flash=.5;G.flashC='#bfe6ff'}}

function start(ci,o={}){
  const seed=o.seed||(Date.now()|0);G.fair=!!o.seed;
  Object.assign(G,{mode:'play',ci,endless:!!o.endless,seed,daily:o.daily||0,rival:o.rival||0,ghost:o.trail?readTrail(o.trail):null,gx:0,gdone:0,trail:'',tq:0,tcam:0,ents:[],parts:[],cam:0,step:0,nx:0,lights:maxLights(),bank:0,chain:0,flow:0,grp:{},st:{},hook:0,ty:null,tejas:0,score:0,combo:0,comboT:0,got:0,lot:0,lotMask:[],boss:null,hint:null,falls:0,time:0,r:rng(o.endless?seed:99),shake:0,flash:0,stop:0,ending:0,sky:ci,fade:null,wind:0,win:0,ride:null,push:0,hold:0,rel:0,burn:0,spared:0,quench:0,hinted:{}});
  Object.assign(hero,{y:330,vy:0,s:.8,big:0,inv:0,ox:0,dx:0,dash:0,ch:maxDash()});G.lotN=0;
  G.nx=0;G.cp=null;mark();paint(ci);snd.stop();snd.start(ci,1);fill();hud(true);show(null);
}
const mark=()=>{G.cp={cam:G.cam,step:G.step,nx:G.nx,score:G.score,burn:G.burn,mask:G.lotMask.slice(),tejas:G.tejas,got:G.got,n:G.lotN,ents:G.ents.filter(e=>!e.dead&&!e.fly&&e.x>G.cam+hx()+50).map(e=>({...e})),y:hero.y}};
function respawn(){
  const c=G.cp;G.falls++;const gift=G.falls>=2;
  Object.assign(G,{mode:'play',cam:c.cam,step:c.step,nx:c.nx,score:Math.floor(c.score*.9),burn:c.burn,wind:0,ride:null,lotMask:c.mask.slice(),tejas:c.tejas,got:c.got,lotN:c.n,ents:c.ents.map(e=>({...e})),parts:[],lights:maxLights()+(gift?1:0),chain:0,flow:0,ty:null,boss:null,combo:0,hint:null,ending:0,stop:0});
  Object.assign(hero,{y:clamp(c.y,150,420),vy:0,big:0,inv:1.6,ox:0,dx:0,dash:0,ch:maxDash()});G.grp={};for(const e of G.ents)if(e.g){const q=G.grp[e.g]||(G.grp[e.g]={n:0,c:0});q.n++}snd.start(G.ci,1);snd.level=1;hud(true);show(null);
}
function paint(ci){G.ci=ci;W.build(ci,v,v.S);G.ready=true}
/* lay the course a little beyond the right edge */
function fill(){
  while(!G.boss&&!G.hook&&G.nx<G.cam+v.w+700){
    let s;if(G.endless){if(!G.step){s=['gap',560]}else s=G.step%9==8?['diya',300]:endlessStep(G.r,G.nx/4200)}else s=LEVELS[G.ci].steps[G.step];
    if(!s){if(!G.endmark){G.endmark=1;add('end',G.nx+200,0)}break}
    G.endmark=0;G.step++;
    if(s[0]=='boss'){add('boss',G.nx+120,0);G.nx+=1e7;break}
    const id=G.ents.length;G.nx+=PAT[s[0]](G.nx,...s.slice(1));
    for(let i=id;i<G.ents.length;i++)if(G.ents[i].k=='lotus'){G.ents[i].id=G.lotN++;if(G.lotMask[G.ents[i].id])G.ents[i].dead=1}
  }
}
function dash(){ /* a burst of his father's wind: level, fast, breaks living things and clouds */
  if(G.mode!='play'||hero.dash>0||hero.ch<1||G.boss&&G.boss.st=='inside')return;
  hero.ch--;hero.dash=DASHT;hero.vy*=.2;snd.fx('dash');ring(hx()-20,hero.y,'#dff5ee',130);count('dash')}
const broke=()=>hero.big>0||hero.dash>0;
/* flowers are kept for good, the moment they are caught */
function earn(n){n=Math.round(n);G.bank+=n;save.wallet+=n;save.total+=n;count('flower',n)}
function go(){ /* press Giant */
  if(G.mode!='play'||hero.big>0)return;
  if(G.boss&&G.boss.st=='inside'&&G.boss.id==3){G.boss.burst=1;return}
  if(G.tejas<FULL)return;
  G.tejas=0;hero.big=BIGT();count('giant');hero.inv=Math.max(hero.inv,.4);snd.fx('big');ring(hx(),hero.y,'#fff0a8',300);G.shake=10;G.flash=.35;G.flashC='#ffe7a0';
  if(G.boss)G.boss.grown=1;
}
function hurt(why){
  if(hero.inv>0||hero.big>0||G.ending||G.hook)return false;G.chain=0;G.flow=0;
  G.lights--;hero.inv=1.7;G.combo=0;G.shake=16;G.stop=.07;G.flash=.4;G.flashC='#c21f2a';snd.fx('hit');burst(hx(),hero.y,14,'petal');if(navigator.vibrate)try{navigator.vibrate(40)}catch(e){}
  if(G.lights<=0)fail();return true}
function fail(){G.mode='fail';store();G.failT=0;snd.level=0;snd.fx('splash');const n=Math.floor(G.score);let nb=false;if(G.fair){if(G.daily&&(save.dly.k!=G.daily||n>save.dly.s)){nb=true;save.dly={k:G.daily,s:n,t:G.trail};store()}}else if(G.endless&&n>save.endless){save.endless=n;store();nb=true}G.nb=nb;setTimeout(()=>{if(G.mode=='fail')show('fail')},900)}
function win(){if(G.ending)return;G.ending=.01;snd.fx('conch');hero.inv=9;G.hint=null}
function finish(){
  earn(50+25*G.lights);count('chapter');if(G.ci==5&&G.burn>=G.homes*.8)earn(150);
  G.mode='clear';const c=G.ci,n=Math.floor(G.score+G.lights*300),m=G.lotMask.filter(Boolean).length;G.score=n;G.nb=n>save.best[c];
  save.best[c]=Math.max(save.best[c],n);save.lotus[c]=Math.max(save.lotus[c],m);save.open=Math.max(save.open,Math.min(5,c+1));if(c==5)save.done=1;store();snd.level=0;show('clear')}
const award=(n,x,y,s)=>{G.score+=n;if(s)G.parts.push({k:'text',x:x+G.cam,y,vy:-50,l:1,m:1,s})};
const hint=(id,d=5)=>{G.hint={id,l:d};$('hint').textContent=T.h[id+(G.touch?'_t':'_k')]||T.h[id];$('hint').classList.add('on')};

/* ---------- particles (world x) ---------- */
const P_=p=>{if(G.parts.length<240)G.parts.push(p)};
function burst(sx,y,n,k,sp=260,col){for(let i=0;i<n;i++){const a=Math.random()*TAU,s=sp*(.3+Math.random());P_({k,x:sx+G.cam,y,vx:Math.cos(a)*s+speed()*.6,vy:Math.sin(a)*s-60,g:k=='petal'?160:500,l:1,m:.6+Math.random()*.7,r:3+Math.random()*7,a:Math.random()*6,w:Math.random()*8-4,col})}}
function ring(sx,y,col,r){P_({k:'ring',x:sx+G.cam,y,l:1,m:.55,col,R:r,rel:1})}
function splash(sx,n=14){for(let i=0;i<n;i++)P_({k:'drop',x:sx+G.cam+(Math.random()-.5)*50,y:SEA,vx:speed()*.7+(Math.random()-.5)*220,vy:-160-Math.random()*330,g:900,l:1,m:.8,r:2+Math.random()*5})}
function smash(e,sx,y){P_({k:'star',x:sx+G.cam+95*hero.s,y,l:1,m:.3,R:165,a:Math.random()});e.dead=1;count('smash');if(!G.hook)earn(5);award(250,sx,y-40,T.pop.smash);snd.fx('smash');G.shake=18;G.stop=.06;const H=Math.min(e.h||SEA-(e.top||60),480);for(let i=0;i<26;i++)P_({k:'chip',x:sx+G.cam+(Math.random()-.5)*130,y:SEA-Math.random()*H,vx:speed()+Math.random()*520,vy:-420*Math.random(),g:900,l:1,m:1.1,r:9+Math.random()*24,a:Math.random()*6,w:Math.random()*10-5,col:W.P.rock[1+(Math.random()*3|0)],sd:Math.random()*9})}

/* half-width of a rock at depth d below its top */
const rockHalf=(w,d)=>w/2*Math.min(1,.36+Math.pow(Math.max(0,d)/150,.7)*.64)*.88;
const RW=[96,118,150,132];
function nagaAt(e,u){return[e.x+150-300*u,SEA+70-(e.h+70)*Math.sin(Math.PI*clamp(u,0,1))-(u<0||u>1?-60:0)]}
const beamA=e=>-2.32+Math.sin(e.t*1.15+e.x)*.42;

/* ---------- one step of the world ---------- */
function step(dt){
  if(G.hook)hookStep(dt);if(G.mode!='play')return;
  if(G.fair)race();
  G.time+=dt;const sp=speed(),dx=sp*dt,H=hx(),sm=isSmall(),r=rad();G.cam+=dx;
  /* steering: he goes where he is pointed and glides level when let go */
  let pull=G.boss&&G.boss.pull?G.boss.pull*(sm?.5:1):0;
  let pool=0;
  /* a stream of his father's wind: come near it and it takes him along its curve.
     Holding a key, or a clear swipe, breaks him free */
  let ride=G.ride;
  if(!ride&&!G.boss)for(const e of G.ents)if(e.k=='wind'&&!e.off&&!e.dead){const u=G.cam+H-e.x+e.w/2;if(u>-130&&u<e.w-160&&Math.abs(hero.y-windY(e,Math.max(0,u)))<150){ride=G.ride=e;G.push=G.hold=0;snd.fx('wind')}}
  if(ride){const u=G.cam+H-ride.x+ride.w/2;G.hold=G.axis?G.hold+dt:0;G.push*=1-Math.min(1,dt*2.5);if(u>ride.w-30||G.hold>.28||Math.abs(G.push)>130||G.boss){ride.off=1;ride=G.ride=null;G.ty=null;G.rel=1;hero.vy*=.4}}
  G.win=ride?1:0;G.wind+=(G.win-G.wind)*Math.min(1,dt*(ride?5:2.5));if(ride)G.score+=dt*90;
  for(const e of G.ents)if(e.k=='pool'&&!sm&&hero.big<=0&&Math.abs(e.x-G.cam-H)<e.w/2){const k=clamp((hero.y-225)/270,0,1);pool=Math.max(pool,k);e.on=k}else if(e.k=='pool')e.on=0;
  G.pool=pool;pull+=340*pool;
  if(ride){const u=Math.max(0,G.cam+H-ride.x+ride.w/2),y=windY(ride,u),k=(windY(ride,u+6)-y)/6*sp;hero.vy+=(clamp(k+(y-hero.y)*6,-950,950)-hero.vy)*Math.min(1,dt*26)}
  else{let a=G.axis;if(G.ty!=null&&!a)a=clamp((G.ty-hero.y)/52,-1,1);const top=G.ty!=null?620:500,want=a*top+(a?0:Math.sin(G.time*2.4)*14)+pull;
   hero.vy+=(want-hero.vy)*Math.min(1,dt*(a?13:8));if(hero.dash>0)hero.vy*=1-Math.min(1,dt*7)}
  if(!G.boss||G.boss.st!='inside')hero.y+=hero.vy*dt;
  if(hero.dash>0){hero.dash-=dt;if(hero.dash<=0)hero.inv=Math.max(hero.inv,.12)}
  hero.dx=hero.dash>0?hero.dx+(70-hero.dx)*dt*14:hero.dx*(1-Math.min(1,dt*4));
  if(hero.dash<=0&&hero.ch<maxDash())hero.ch=Math.min(maxDash(),hero.ch+dt*(1/1.9+G.wind*1.2));
  if(G.flow>0&&(G.flow-=dt)<=0){G.flow=0;G.chain=0}
  if(hero.y<48){hero.y=48;hero.vy=Math.max(hero.vy,0)}
  const fl=SEA-(hero.big>0?52:sm?10:20);
  if(hero.y>fl){hero.y=fl;if(hero.big>0){hero.vy=-120}else{if(G.ci==5&&G.cam+H<G.edge){burst(H,hero.y,10,'spark',240);snd.fx('smash')}else{splash(H,18);snd.fx('splash')}hurt();hero.vy=-380;if(G.ty!=null)G.ty=Math.min(G.ty,SEA-90)}}
  if(hero.y>SEA-72&&!(G.ci==5&&!G.endless)&&Math.random()<dt*34){P_({k:'drop',x:H+G.cam-30,y:SEA,vx:sp*.5,vy:-90-Math.random()*150,g:800,l:1,m:.5,r:1.5+Math.random()*3});if(Math.random()<.3)snd.fx('skim');G.score+=2}
  hero.inv-=dt;if(hero.big>0){hero.big-=dt;if(hero.big<=0){hero.inv=1.1;snd.fx('normal')}}
  hero.s+=((hero.big>0?1.72:sm?.36:.8)-hero.s)*Math.min(1,dt*13);
  if(sm!=G.wasSmall){G.wasSmall=sm;if(hero.big<=0){snd.fx(sm?'small':'normal');if(sm)ring(H,hero.y,'#bff0e0',90)}}
  G.comboT-=dt;if(G.comboT<0)G.combo=0;G.score+=dx*.05;
  if(G.hint&&(G.hint.l-=dt)<0){G.hint=null;$('hint').classList.remove('on')}
  if(!G.boss)fill();
  for(let i=0;i<G.ents.length;i++){const e=G.ents[i];if(!e.dead)touch(e,e.x-G.cam,H,r,sm,dt,sp)}
  if(G.boss&&!G.boss.hook)boss(G.boss,dt,H,r,sm);
  if(G.ending){G.ending+=dt;if(G.ci==5&&!G.quench&&G.ending>1.75){G.quench=1;splash(H+60,40);splash(H+90,26);snd.fx('splash');G.shake=8}if(G.ending>(G.ci==5?3:2.3))finish()}
  if((G.tick=(G.tick||0)+1)%60==0)G.ents=G.ents.filter(e=>!e.dead&&e.x>G.cam-700);
  if(!G.ending)snd.level=hero.big>0||G.flow>0?3:G.boss?2:1;
  if(G.endless){const z=(G.sky+Math.floor(G.cam/9000))%5;if(z!=G.ci){const f=cnv(cv.width,cv.height);f.getContext('2d').drawImage(cv,0,0);G.fade={c:f,a:1};paint(z);snd.stop();snd.start(z,1)}}
}
const windY=(e,u)=>e.y+Math.sin(u/e.w*TAU*e.n)*e.a*Math.min(1,u/160,Math.max(0,e.w-u)/160);
/* his burning tail trails above and behind him: skim a roof and it catches */
function light(e,x){e.fire=.01;G.burn++;const c=G.burn%10==0;award(c?600:80,x,SEA-e.h-70,c?G.burn+' '+T.pop.fires:'');earn(c?15:2);snd.fx('fire');count('fire');for(let i=0;i<12;i++)P_({k:'spark',x:x+G.cam+(Math.random()-.5)*90,y:SEA-e.h+Math.random()*60,vx:speed()*.3+Math.random()*160,vy:-120-Math.random()*260,g:-60,l:1,m:1,r:3+Math.random()*6,col:i%2?'#ffb23a':'#ff6a2a'})}
function near(e,ok){if(ok&&!e.nm&&hero.big<=0){e.nm=1;count('close');earn(2);award(50,hx()+20,hero.y-50,T.pop.close);snd.fx('close')}}
function touch(e,x,H,r,sm,dt,sp){
  e.t+=dt;const y=hero.y,d=Math.hypot(x-H,e.y-y);
  if(e.rel){e.x+=(sp+e.vx)*dt;e.y+=e.vy*dt}
  switch(e.k){
  case'flower':{const mg=hero.big>0?250:G.flow>0?210:(G.boss?110:0)+lvl('magnet')*38;if(mg&&x<H+260&&d<mg+30){const q=dt*10;e.x+=(H-x)*q;e.y+=(y-e.y)*q}
    const g=e.g&&G.grp[e.g];
    if(d<r+36){e.dead=1;G.got++;G.combo++;G.comboT=1.6;const m=Math.min(5,1+(G.combo/10|0));award(10*m);snd.fx('flower',g?g.c:G.combo);if(!G.hook)earn(G.flow>0?2:1);
      const was=G.tejas;if(hero.big<=0)G.tejas=Math.min(FULL,G.tejas+(G.boss?2:1));if(was<FULL&&G.tejas>=FULL)snd.fx('ready');burst(x,e.y,3,'petal',120);
      if(g&&++g.c>=g.n&&!g.m)garland(x,e.y)}
    else if(x<-10){e.dead=1;if(g&&!g.m){g.m=1;if(G.flow<=0)G.chain=0}}break}
  case'lotus':if(d<r+44){e.dead=1;earn(40);count('lotus');G.lotMask[e.id]=1;award(500,x,e.y-20,'+500');snd.fx('lotus');ring(x,e.y,'#fff0a8',190);burst(x,e.y,12,'spark',260)}break;
  case'diya':if(d<r+40){e.dead=1;if(G.lights<maxLights())G.lights++;else award(200,x,e.y-20,'+200');snd.fx('diya');ring(x,e.y,'#ffb03a',150)}break;
  case'hint':if(x<v.w*.85){e.dead=1;if(e.id=='wall')G.tejas=FULL;if(e.id=='dash')hero.ch=maxDash();if(!G.hinted[e.id]){G.hinted[e.id]=1;hint(e.id,5.5)}}break;
  case'cp':if(x<H){e.dead=1;if(!G.boss){G.falls=0;mark()}}break;
  case'house':{const top=SEA-e.h,big=hero.big>0;if(e.fire)e.fire+=dt;
    if(Math.abs(x-H)<52+r*.4&&y+r*.6>top+34){if(big||hero.dash>0){if(!e.fire&&!e.v2)light(e,x);if(big&&!e.sm){e.sm=1;G.shake=10}}else hurt()}
    const reach=big?330:165;if(!e.fire&&Math.abs(x-H+46)<66&&y>top-reach){if(e.good){if(!e.bad){e.bad=1;G.chain=0;award(0,x,top-90,T.pop.spare);snd.fx('normal')}}else light(e,x)}
    if(e.good&&!e.ok&&!e.bad&&x<H-90){e.ok=1;G.tejas=FULL;earn(30);award(800,H,y-60,T.pop.spared);snd.fx('lotus');ring(H,y,'#cfe8ff',260);snd.fx('ready')}break}
  case'end':if(x<H+60)win();break;
  case'boss':if(x<v.w){e.dead=1;startBoss();mark();G.cp.ents=[{...e,dead:0,x:G.cam+v.w+60}]}break;
  case'rock':{if(e.rise)e.up=ease((740-(x-H))/430);const h=e.h*(e.rise?e.up:1),w=RW[e.v];if(e.rise&&!e.sp&&e.up>.02){e.sp=1;if(x<v.w)splash(x,16)}
    const dp=y+r*.55-(SEA-h),hw=rockHalf(w,dp)+r*.6;if(dp>0&&Math.abs(x-H)<hw){if(hero.big>0){e.h=h;smash(e,x,y)}else hurt()}else if(Math.abs(x-H)<6&&dp>-30)near(e,1);break}
  case'jaw':{ /* a carved face that bites. The mouth shuts by the clock, so a dash finds it wider */
    if(e.go==null){if(x-H<640){e.go=0;e.T=(x-H+95)/(sp/(hero.dash>0?2.5:1)/(hero.big>0&&!G.boss?1.32:1));snd.fx('stone')}else{e.gap=350;break}}
    e.go+=dt;const u=e.go/e.T;e.gap=u<1?lerp(350,e.sh||92,u*u*.45+u*.55):Math.max(0,(e.sh||92)-(u-1)*900);if(e.dr)e.y=e.y0+Math.sin(e.go*1.5+e.dr)*Math.min(1,e.go)*64;
    if(!e.shut&&e.gap<=0){e.shut=1;snd.fx('smash');G.shake=Math.max(G.shake,x>-200?15:0);for(let i=0;i<10;i++)P_({k:'chip',x:e.x+(Math.random()-.5)*200,y:e.y,vx:sp*.5+(Math.random()-.5)*400,vy:-150*Math.random(),g:800,l:1,m:.8,r:5+Math.random()*10,a:0,w:6,col:W.P.rock[2]})}
    if(Math.abs(x-H)<88+r*.3){if(hero.big>0){smash(e,x,y);break}if(hero.dash>0)e.d=1;if(sm)e.t0=1;if(Math.abs(y-e.y)>e.gap/2-r*.72)hurt()&&(e.bad=1)}
    else if(x<H&&!e.ok){e.ok=1;if(!e.bad){const n=e.d?15:e.t0?6:20;award(n*15,H+30,y-46,e.d?T.pop.dash:e.t0?T.pop.slip:T.pop.thread);earn(n);count('jaw');snd.fx('lotus');ring(H,y,'#fff0a8',170)}}break}
  case'wall':if(Math.abs(x-H)<70+r*.5&&y+r*.7>e.top){if(hero.big>0)smash(e,x,y);else hurt()}break;
  case'storm':{const q=Math.hypot((x-H)/1.35,e.y-y);if(q<46+r*.7){if(broke()){foe();e.dead=1;award(100,x,e.y,'+100');burst(x,e.y,18,'puff',200);snd.fx('thunder')}else hurt()}else if(q<74+r*.7&&Math.abs(x-H)<8)near(e,1);
    if(x<v.w&&x>0&&(e.fl=(e.fl||0)-dt)<-2.6-(e.x%7)*.2){e.fl=.28;if(Math.random()<.4)snd.fx('thunder')}break}
  case'spout':{const s=x+Math.sin(e.t*1.7+e.s*2)*46,top=SEA-e.h;if(y+r*.5>top&&Math.abs(s-H)<24+(SEA-y)/e.h*22+r*.6){if(broke()){foe();e.dead=1;splash(x,30);award(100,x,y-40,'+100')}else hurt()}break}
  case'naga':if(e.go==null){if(x-H<590)e.go=0;break}e.go+=dt/2;if(!e.a&&e.go>0){e.a=1;splash(x+150,16);snd.fx('splash')}if(!e.b&&e.go>.98){e.b=1;splash(x-150,16)}
    for(let i=0;i<7;i++){const u=e.go-i*.06;if(u<0||u>1)continue;const p=nagaAt(e,u);if(Math.hypot(p[0]-G.cam-H,p[1]-y)<18+r*.7){if(broke()){foe();e.dead=1;award(150,x,y-40,'+150');burst(p[0]-G.cam,p[1],14,'spark',300);snd.fx('smash')}else hurt();break}}if(e.go>1.6)e.dead=1;break;
  case'guard':{e.x-=105*dt;e.y=e.y0+Math.sin(e.t*2.1+e.s)*42;const q=Math.hypot(x-H,e.y-y);if(q<24+r*.75){if(broke()){foe();e.dead=1;award(150,x,e.y-30,'+150');burst(x,e.y,12,'spark',320);snd.fx('smash')}else hurt()}else if(q<56+r&&Math.abs(x-H)<8)near(e,1);break}
  case'tower':{const top=SEA-e.h;if(Math.abs(x-H)<34+r*.6&&y+r*.6>top+20){if(hero.big>0)smash(e,x,y);else hurt();break}
    const lx=x,ly=top+66,a=beamA(e),q=Math.atan2(y-ly,H-lx),D=Math.hypot(H-lx,y-ly);e.see=(e.see||0)-dt;if(x>H+30&&x<v.w+80&&D<640&&!sm&&hero.big<=0&&Math.abs(Math.atan2(Math.sin(q-a),Math.cos(q-a)))<.14&&e.see<=0){e.see=1.7;e.shot=.42;snd.fx('warn');award(0,H,y-60,T.pop.seen)}
    if(e.shot>0&&(e.shot-=dt)<=0){const A=Math.atan2(y-ly,H-lx);add('arrow',e.x,ly,{rel:1,vx:Math.cos(A)*430,vy:Math.sin(A)*430,A,fly:1});snd.fx('arrow')}break}
  case'arrow':case'orb':case'fire':if(d<(e.k=='arrow'?9:16)+r*.8){e.dead=1;if(broke()){foe();burst(x,e.y,6,'spark',200)}else hurt()}if(e.y>SEA+10&&e.vy>0){e.dead=1;splash(x,6)}if(x<-120)e.dead=1;break;
  case'hand':{e.up=clamp((e.t-.75)*2.6,0,1)-clamp((e.t-3.2)*1.6,0,1);if(!e.a&&e.t>.75){e.a=1;splash(x,14)}const top=SEA-e.h*e.up;if(e.up>.25&&Math.abs(x-H)<30+r*.6&&y+r*.5>top-66){if(broke()){foe();e.dead=1;burst(x,y,14,'spark')}else hurt()}break}
  case'mainaka':{e.up=ease((980-(x-H))/620);const top=SEA-e.h*e.up;if(!e.sp&&e.up>.02){e.sp=1;G.shake=14;splash(x,26);snd.fx('thunder')}
    if(!e.ok&&Math.abs(x-H)<150&&y>top-110){e.ok=1;award(1000,H,y-60,T.pop.touch);snd.fx('lotus');ring(H,y,'#fff0a8',360);burst(H,y,24,'spark',340);G.lights=Math.max(G.lights,3);G.flash=.4;G.flashC='#fff0b0'}
    if(Math.abs(x-H)<230&&y>top-46){hero.y=Math.min(hero.y,top-46);hero.vy=Math.min(hero.vy,-60)}break}
  }
}

const foe=()=>{count('foe');earn(3);if(hero.dash>0){hero.ch=Math.min(maxDash(),hero.ch+.5);G.stop=.03}};
function garland(x,y){count('garland');G.chain++;const n=5+lvl('garland')*3;earn(n*(G.flow>0?2:1));award(100,x,y-34,`${T.pop.garland} +${n*(G.flow>0?2:1)}`);snd.fx('garland',G.chain);ring(x,y,'#ffb03a',120);
  if(G.chain>=3&&G.flow<=0){G.flow=8;count('flow');snd.fx('diya');snd.fx('ready');ring(hx(),hero.y,'#fff0a8',420);burst(hx(),hero.y,26,'petal',420);G.flash=.4;G.flashC='#ffd98a';toast(T.pop.flow)}}
/* missions listen to everything that happens */
function count(k,n=1){if(G.hook)return;if(k=='garland'||k=='lotus')stroke(k=='lotus'?4*n:n);G.st[k]=(G.st[k]||0)+n;for(const m of save.mis)if(m.k==k&&m.p<m.n){m.p=Math.min(m.n,m.p+n);if(m.p>=m.n){toast(T.misdone);snd.fx('diya')}}}

/* ---------- the first ten seconds ---------- */
function startHook(){
  start(2,{});Object.assign(G,{hook:.001,ents:[],nx:0,lights:3});hud(false);document.body.classList.add('hook');
  hero.big=99;hero.s=1.72;hero.y=300;snd.fx('conch');snd.fx('big');G.flash=1.4;G.flashC='#fff3c8';G.shake=22;
  const at=(t,k,o)=>add(k,hx()+t*455,o.y||0,o);
  at(.95,'wall',{top:150});at(1.55,'rock',{h:330,v:2});at(2,'jaw',{y:330,y0:330});at(2.65,'storm',{y:220});at(2.85,'storm',{y:380});at(3.2,'rock',{h:380,v:0});at(3.55,'rock',{h:300,v:3});at(3.95,'wall',{top:120});at(4.6,'rock',{h:400,v:1});
  for(let i=0;i<36;i++)add('flower',hx()+420+i*56,300+Math.sin(i*.33)*150);
  $('ui').innerHTML=`<div class="slam"><b>${T.who}</b></div>`;hint('hook',4.4)}
function hookStep(dt){
  G.hook+=dt;const t=G.hook;hero.big=t<5.6?99:0;
  if(t>5&&!G.boss){G.boss={id:2,x:v.w+430,y:hero.y,st:'gape',t:0,open:.1,hp:1,n:0,k:1.25,hurt:0,arm:0,fl:9,hook:1};snd.fx('roar');snd.fx('thunder');G.shake=26;for(const e of G.ents)if(!e.dead&&e.k!='flower')smash(e,e.x-G.cam,e.y||350);$('ui').innerHTML=''}
  const b=G.boss;if(b){b.t+=dt;b.open+=(1.15-b.open)*dt*2.4;b.k+=dt*.42;b.y+=(hero.y-b.y)*dt*4;const go=v.w-(v.tall?150:260);b.x+=((b.t<1.3?go:hx()-20)-b.x)*dt*(b.t<1.3?4:3.4);G.shake=Math.max(G.shake,5);
    if(b.t>2.5||b.x<hx()+70){G.dark=1;G.hook=0;G.mode='wait';snd.fx('smash');document.body.classList.remove('hook');setTimeout(()=>window.toShore(),620)}}
}

/* ---------- guardians ---------- */
function startBoss(){const id=G.ci;G.boss={id,x:v.w+420,y:id==4?SEA-150:360,st:'enter',t:0,open:0,hp:id==2?1:id==3?2:3,n:0,k:v.tall?.78:.95,hurt:0,arm:0,fl:0};G.shake=12;snd.fx('roar');$('boss').textContent=T.boss[id];$('boss').classList.add('on')}
const home=()=>v.w-(v.tall?120:235);
function supply(b,dt){b.fl-=dt;if(b.fl<0){b.fl=v.tall?1.7:1.5;const y=120+Math.random()*370,s=Math.random()*60-30;for(let i=0;i<5;i++)add('flower',G.cam+v.w+60+i*44,y+s*Math.sin(i))}}
const go2=(b,s)=>{b.st=s;b.t=0;b.a=0;b.pull=0};
function shoot(b,k,x,y,ang,sp){add(k,G.cam+x,y,{rel:1,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,fly:1});snd.fx('spit')}
function boss(b,dt,H,r,sm){
  b.t+=dt;b.hurt=Math.max(0,b.hurt-dt);const y=hero.y,ex=home();
  if(b.st=='enter'){b.x+=(ex-b.x)*dt*2.4;if(b.id==2)b.open=.35+.3*Math.sin(b.t*5);if(b.t>2.4){go2(b,b.id==2?'spit':b.id==3?'pull':'fire');hint(['','','sur1','sim1','lan1'][b.id],6)}return}
  if(b.st=='bye'){b.y+=dt*(b.id==4?60:170);b.open*=.95;if(b.id==2&&Math.random()<dt*30)P_({k:'petal',x:G.cam+Math.random()*v.w,y:v.top,vx:speed()*.8,vy:90,g:30,l:1,m:2.4,a:0,w:3});return}
  if(b.st!='inside'&&b.st!='gape')supply(b,dt);
  if(b.id==2){ /* Surasa: grow, make her open wide, then slip in and out */
    if(b.st=='spit'){b.x+=(ex-b.x)*dt*3;b.y+=(300+Math.sin(b.t*1.1)*110-b.y)*dt*1.6;b.a-=dt;b.open+=((b.a<.35?.6:.12)-b.open)*dt*9;
      if(b.a<0&&b.t>.5){b.a=1.35;b.n++;const A=Math.atan2(y-b.y,H-b.x);const m=b.n%3==0?[-.24,0,.24]:[0];for(const q of m)shoot(b,'orb',b.x-90*b.k,b.y+8,A+q,330)}
      if(b.grown){b.grown=0;go2(b,'gape');hero.big=1.1;snd.fx('roar');G.shake=14;for(const e of G.ents)if(e.fly)e.dead=1;hint('sur2',5)}}
    else if(b.st=='gape'){b.open+=(1.1-b.open)*dt*4;b.y+=clamp(y-b.y,-95,95)*dt*2.2;b.k+=((v.tall?.95:1.2)-b.k)*dt*3;
      if(b.t>1.5)b.x-=(ex-H+60)/1.9*dt;
      if(b.x-110*b.k<H&&b.t>1.5){if(sm&&Math.abs(y-b.y)<88){go2(b,'inside');snd.fx('small')}else{hurt();snd.fx('roar');go2(b,'spit');b.k=v.tall?.78:.95;b.a=1.6;if(G.lights>0)hint('sur1',4)}}}
    else if(b.st=='inside'){hero.y+=(b.y-hero.y)*dt*4;hero.vy=0;G.dark=Math.min(1,b.t*3);if(b.t>1.5){G.dark=0;G.flash=1;G.flashC='#fff3c0';b.x=ex;b.k=v.tall?.78:.95;b.open=.1;award(2000,H,y-60,'+2000');ring(H,y,'#fff0a8',500);snd.fx('lotus');go2(b,'bye');win()}}
  }else if(b.id==3){ /* Simhika: held by the shadow, then burst out from within */
    if(b.st=='pull'){b.x+=(ex-b.x)*dt*3;b.y+=(400+Math.sin(b.t*1.3)*40-b.y)*dt*2;b.open+=(.15-b.open)*dt*4;b.k+=((v.tall?.72:.86)-b.k)*dt*3;b.pull=250*Math.min(1,b.t);b.a-=dt;
      if(b.a<0&&b.t<5.6){b.a=1.25;const far=v.tall?430:560;add('hand',G.cam+H+far+speed()*.2,0,{h:170+Math.random()*190,fly:1})}
      if(b.t>7){go2(b,'gape');snd.fx('roar');hint('sim2',5)}}
    else if(b.st=='gape'){b.open+=(1-b.open)*dt*4;b.y+=clamp(y-b.y,-85,85)*dt*2;if(b.t>1.3)b.x-=(ex-H+60)/1.9*dt;
      if(b.x-70*b.k<H&&b.t>1.3){if(sm&&Math.abs(y-b.y-14)<86){go2(b,'inside');b.burst=0;hint('sim3',6);snd.fx('small');G.tejas=FULL}else{hurt();go2(b,'pull');b.a=1.5}}}
    else if(b.st=='inside'){hero.vy=0;hero.y+=(b.y-hero.y)*dt*4;G.dark=Math.min(1,b.t*3);if(b.t>5)b.burst=1;
      if(b.burst){G.dark=0;G.tejas=0;b.hp--;hero.big=1.6;b.hurt=1.2;G.flash=1;G.flashC='#ffd58a';G.shake=26;snd.fx('big');snd.fx('smash');ring(H,y,'#ffb648',560);burst(H+40,y,34,'spark',620);award(1000,H,y-80,'+1000');$('hint').classList.remove('on');G.hint=null;b.x=ex+60;if(b.hp<=0){go2(b,'bye');award(1000);win()}else go2(b,'pull')}}
  }else{ /* Lankini: read the spear, strike when strong */
    const sy=SEA-150;b.x+=(ex+20-b.x)*dt*3;b.y+=(sy-b.y)*dt*3;
    if(b.grown){b.grown=0;b.lunge=.001;hero.big=1.15}
    if(b.lunge){b.lunge+=dt;const u=b.lunge/.95;hero.ox=Math.sin(Math.min(1,u)*Math.PI)*(b.x-clamp(v.w*.24,170,330)-90);hero.y+=(b.y-170*b.k-hero.y)*dt*7;hero.inv=.8;if(!b.hitf&&u>.45){b.hitf=1;b.hp--;b.hurt=.9;G.shake=26;G.stop=.12;G.flash=.7;G.flashC='#fff0b0';snd.fx('smash');burst(b.x-60,b.y-170*b.k,30,'spark',560);award(800,b.x-60,b.y-230*b.k,'+800');for(const e of G.ents)if(e.fly)e.dead=1;if(b.hp<=0){go2(b,'bye');award(1500);win()}else go2(b,'fire')}
      if(u>=1){b.lunge=0;b.hitf=0;hero.ox=0}return}
    if(b.st=='bye')return;
    if(G.tejas>=FULL&&!b.told){b.told=1;hint('lan2',5)}
    if(b.st=='fire'){b.arm+=(0-b.arm)*dt*7;b.a-=dt;if(b.t>.8&&b.a<=0){b.a=.85-(3-b.hp)*.1;const A=Math.atan2(y-(b.y-190*b.k),H-b.x+60);shoot(b,'fire',b.x-80*b.k,b.y-190*b.k,A+(Math.random()-.5)*.3,350+(3-b.hp)*25)}if(b.t>4.2){go2(b,'aim');b.n=0}}
    else if(b.st=='aim'){b.arm+=(1-b.arm)*dt*8;if(!b.a){b.a=1;b.ay=clamp(y,90,560);snd.fx('warn')}if(b.t<.55)b.ay+=(clamp(y,90,560)-b.ay)*dt*5;if(b.t>1.05-(3-b.hp)*.1){go2(b,'thrust');snd.fx('arrow')}}
    else if(b.st=='thrust'){if(b.t<.3&&Math.abs(y-b.ay)<20+r*.8)hurt();if(b.t>.55){b.n++;go2(b,b.n<2+(3-b.hp)?'aim':'fire')}}
  }
}

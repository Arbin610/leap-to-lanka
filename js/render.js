'use strict';
const rockAt=(c,s,x,top,h)=>{const q=s.width/(s.w0+s.m*2),H=Math.min(s.h0,h+46);c.drawImage(s,0,0,s.width,(H+s.m)*q,x-s.w0/2-s.m,top-s.m,s.w0+s.m*2,H+s.m)};
const BB=[-300,-330,660,900],LB=[-400,-420,680,700];
function shadowBlob(c,x,w,a,col='#04101e'){c.save();c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.ellipse(x,SEA+18,w,w*.15,0,0,TAU);c.fill();c.restore()}
function heroAt(c,x,y,s,o={}){const L=W.P.L,k=clamp(hero.vy/430,-1,1);lit(c,q=>drawHanuman(q,{t:G.t,vy:o.vy==null?hero.vy:o.vy}),x,y,s,v.S,HBOX,L,o.rot==null?k*.26-.06:o.rot,o.a==null?1:o.a)}

/* where the tip of his tail is, and the fire on it */
function tailTip(){const t=G.t,s=hero.s,k=clamp(hero.vy/430,-1,1),a=k*.26-.06,x=-94*s,y=-76*s+k*20*s;return[hx()+x*Math.cos(a)-y*Math.sin(a),hero.y+x*Math.sin(a)+y*Math.cos(a)]}
function tailFire(c,t,ex=0,ey=0){const[x,y]=tailTip(),s=hero.s;glow(c,x+ex,y+ey,120*s+40,'#ff8a2a',.75);for(let i=0;i<4;i++)flame(c,x+ex-i*17*s,y+ey+4-i*3*s,(64-i*9)*s,(30-i*4)*s,t,i*2.1,-1.15);
  if(Math.random()<.8)P_({k:'spark',x:G.cam+x+ex,y:y+ey,vx:speed()*.25,vy:30+Math.random()*120,g:160,l:1,m:.9,r:3+Math.random()*4,col:Math.random()<.5?'#ffb23a':'#ff6a2a'})}
/* the far city catches, roof by roof, as the player lights the near ones */
function cityFire(c,t,near,n){const s=lerp(.42,1.05,near),w=1500*s,h=560*s,X=lerp(v.w*.62,v.w*.5,near)-w*.5+lerp(90,0,near),Y=HORIZON+16-h+92*s;n=Math.min(46,n|0);
  for(let i=0;i<n;i++){const u=.13+.74*((i*.618034)%1),y=Y+(560-70-250*Math.pow(Math.sin(u*Math.PI),.7)+(i*37%5)*30)*s,x=X+u*w;if(x<-40||x>v.w+40)continue;if(i%3==0)glow(c,x,y,70*s,'#ff7a2a',.5);flame(c,x,y,(54+i%4*16)*s,(24+i%3*6)*s,t,i*2.3,-.2)}}
function drawWinds(c,t){for(const e of G.ents){if(e.k!='wind'||e.dead)continue;const x0=e.x-e.w/2-G.cam;if(x0>v.w+60||x0+e.w<-60)continue;c.save();c.lineCap='round';c.lineJoin='round';
  const a=Math.max(0,-x0-40),b=Math.min(e.w,v.w-x0+40);const path=(o,f)=>{c.beginPath();for(let u=a;u<=b;u+=26){const y=windY(e,u)+o*Math.min(1,u/140,(e.w-u)/140)+Math.sin(u*.012+f-t*3)*5;u==a?c.moveTo(x0+u,y):c.lineTo(x0+u,y)}c.stroke()};
  c.strokeStyle='rgba(225,250,240,.13)';c.lineWidth=92;path(0,0);c.strokeStyle='rgba(225,250,240,.12)';c.lineWidth=54;path(0,1);
  for(let i=0;i<7;i++){c.setLineDash([70+i*23,60+i*17]);c.lineDashOffset=-t*(520+i*60);c.strokeStyle=i%3?'rgba(240,255,250,.6)':'rgba(255,226,150,.75)';c.lineWidth=i%3?2:3;path((i-3)*14,i*1.3)}c.restore()}}
function drawEnt(c,e,t){
  const x=e.x-G.cam,S=W.small;if(x<-460||x>v.w+520)return;
  switch(e.k){
  case'flower':{const b=1+Math.sin(t*4+e.x*.02)*.05,s=64*b*.92;c.drawImage(S.flower,x-s/2,e.y-s/2+Math.sin(t*2.4+e.x*.013)*3,s,s);break}
  case'lotus':{const s=112+Math.sin(t*3)*5;c.save();c.translate(x,e.y);c.rotate(Math.sin(t*1.4)*.1);c.drawImage(S.lotus,-s/2,-s/2,s,s);c.restore();break}
  case'diya':c.drawImage(S.diya,x-48,e.y-48+Math.sin(t*2.2)*6,96,96);break;
  case'orb':case'fire':{const s=e.k=='orb'?80:92;c.drawImage(S[e.k],x-s/2,e.y-s/2,s,s);if(Math.random()<.35)P_({k:'spark',x:e.x,y:e.y,vx:e.vx*.2+speed(),vy:0,g:60,l:1,m:.4,r:4,col:e.k=='orb'?'#9ff0a8':'#ffb23a'});break}
  case'rock':{const h=e.h*(e.rise?(e.up||0):1);if(h<8)break;shadowBlob(c,x-20,RW[e.v]*.8,.28);rockAt(c,W.rocks[e.v],x,SEA-h,h);break}
  case'mainaka':{const h=e.h*(e.up||0);if(h<8)break;shadowBlob(c,x-30,360,.3);glow(c,x,SEA-h,380,'#ffe08a',.55);rockAt(c,W.main,x,SEA-h,h);if(!e.ok){const s=150+Math.sin(t*3)*8;c.drawImage(S.lotus,x-s/2,SEA-h-s*.75,s,s)}break}
  case'house':{const I=W.houses[e.good?3:e.v],T0=SEA-e.h;if(e.fire)glow(c,x,T0+20,190,'#ff7a2a',.55*Math.min(1,e.fire*2));if(e.good)glow(c,x,T0,170,'#cfe8ff',.5);
    c.drawImage(I,x-I.wU/2,T0-I.top,I.wU,I.hU);
    if(e.fire){const f=Math.min(1,e.fire*1.8);for(let i=0;i<5;i++)flame(c,x+(i-2)*25,T0+34+(i%2)*26,(70+i%3*32)*f,34*f,t,i*1.9+e.x,-.25);for(let i=0;i<2;i++)flame(c,x-28+i*56,T0+150+i*40,46*f,20*f,t,i*3+e.x,-.2);if(Math.random()<.22)P_({k:'spark',x:e.x+(Math.random()-.5)*90,y:T0,vx:-40,vy:-120-Math.random()*150,g:-40,l:1,m:1.3,r:3+Math.random()*4,col:'#ffae4a'})}break}
  case'jaw':{const g=(e.gap==null?350:e.gap)/2,U=W.jawU,D=W.jawD,sh=e.go&&!e.shut?Math.sin(t*46)*1.6:0,a=clamp(1-g/175,0,1);shadowBlob(c,x-20,170,.3);
    /* the throat glows hotter as it closes */
    const gr=c.createLinearGradient(x-104,0,x+104,0);gr.addColorStop(0,'rgba(30,6,20,.35)');gr.addColorStop(.5,'rgba(30,6,20,.8)');gr.addColorStop(1,'rgba(30,6,20,.35)');c.fillStyle=gr;c.fillRect(x-104,e.y-g-30,208,g*2+60);glow(c,x,e.y,150,'#ff7a3c',.25+.5*a);
    c.drawImage(U,x-U.wU/2+sh,e.y-g-U.lip,U.wU,U.hU);c.drawImage(D,x-D.wU/2-sh,e.y+g-D.lip,D.wU,D.hU);
    if(e.go)glow(c,x-68,e.y-g-108,58,'#ffb03a',.35+.4*a),glow(c,x+68,e.y-g-108,58,'#ffb03a',.35+.4*a);
    if(e.go&&!e.shut&&Math.random()<.5)P_({k:'spark',x:e.x+(Math.random()-.5)*220,y:e.y-g,vx:0,vy:60,g:500,l:1,m:.7,r:3+Math.random()*3,col:W.P.rock[3]});break}
  case'wall':{shadowBlob(c,x-20,120,.28);glow(c,x,e.top+190,210,'#ff9a3c',.22+.1*Math.sin(t*4));rockAt(c,W.wall,x,e.top,SEA-e.top);break}
  case'storm':{const f=e.fl>0,s=1+Math.sin(t*1.3+e.x)*.02;c.drawImage(W.storm[e.v||0],x-122*s,e.y-84*s,244*s,159*s);
    if(f){c.strokeStyle='#fffbe0';c.lineWidth=3.4;c.lineJoin='miter';c.beginPath();let a=x-10,b=e.y+26;c.moveTo(a,b);for(let i=0;i<5;i++){a+=Math.sin(e.x+i*4.7)*17;b+=15;c.lineTo(a,b)}c.stroke();glow(c,x,e.y+10,130,'#fff6c8',.55)}break}
  case'spout':{const h=e.h,P=W.P,sw=Math.sin(e.t*1.7+e.s*2)*46,mid=u=>x+sw*Math.pow(u,.8)+Math.sin(u*7-e.t*6)*9*u*(1.2-u),wd=u=>15+30*Math.pow(1-u,6)+u*u*34+Math.sin(u*23-t*10)*2.6;c.save();
      const body=(k,ox)=>{c.beginPath();for(let j=0;j<=22;j++){const u=j/22,X=mid(u)-wd(u)*k+ox*wd(u),Y=SEA+14-u*h;j?c.lineTo(X,Y):c.moveTo(X,Y)}for(let j=22;j>=0;j--){const u=j/22;c.lineTo(mid(u)+wd(u)*k+ox*wd(u),SEA+14-u*h)}c.closePath()};
      body(1,0);c.globalAlpha=.86;c.fillStyle=grad(c,x-60,0,x+60,0,P.sea[3],P.sea[2],P.sea[1]);c.fill();body(.4,.42);c.globalAlpha=.55;c.fillStyle=P.sea[0];c.fill();
      /* water climbing in a spiral */
      c.lineCap='round';for(let i=0;i<15;i++){const u=(i/15+t*.42)%1,X=mid(u),w=wd(u),r=Math.sin(i*5.1)*.25;c.globalAlpha=.75*Math.sin(u*Math.PI)**.5;c.strokeStyle=i%3?P.crest:P.sea[2];c.lineWidth=1.6+(i%4)*1.1;c.beginPath();c.moveTo(X-w*(.95-r*.5),SEA-u*h+w*.12);c.quadraticCurveTo(X-w*.1,SEA-u*h+w*(.62+r),X+w*(.8+r*.5),SEA-u*h-w*.42);c.stroke()}
      /* torn crown of spray */
      const tx=mid(1),ty=SEA-h;for(let i=0;i<22;i++){const a=i*2.399+t*2.2,R=wd(1)*(.35+.95*((i*.37)%1));c.globalAlpha=.42;c.fillStyle=i%3?P.foam:P.sea[0];c.beginPath();c.ellipse(tx+Math.cos(a)*R*1.25,ty+8+Math.sin(a)*R*.34-((i*7)%11),9+(i%5)*2.6,6+(i%4)*2,0,0,TAU);c.fill()}
      c.restore();break}
  case'naga':{if(e.go==null||e.go>1.6)break;const pts=[],w=[];for(let i=0;i<13;i++){const p=nagaAt(e,e.go-(12-i)*.035);pts.push([p[0]-G.cam,p[1]]);w.push(8+22*Math.sin(Math.min(1,(i+1)/9)*1.6))}
    c.save();c.beginPath();c.rect(-50,v.top,v.w+600,SEA+12-v.top);c.clip();limb(c,pts,w,W.nagaG||(W.nagaG='#1f7f74'),INK,2);limb(c,pts.map((p,i)=>[p[0]+3,p[1]+w[i]*.22]),w.map(k=>k*.38),'#e8d08e');
    c.strokeStyle='rgba(10,50,54,.65)';c.lineWidth=2;for(let i=1;i<12;i++){c.beginPath();c.arc(pts[i][0],pts[i][1]-w[i]*.1,w[i]*.3,Math.PI,0);c.stroke()}
    const a=pts[12],b=pts[10],an=Math.atan2(a[1]-b[1],a[0]-b[0]);if(e.go<1.04){c.translate(a[0],a[1]);c.scale(1,1);snakeHead(c,0,0,an-Math.PI,1.12,'#28958a','#e8d08e')}c.restore();break}
  case'guard':lit(c,q=>drawGuard(q,t+e.s),x,e.y,1.05,v.S,[-70,-70,150,140],W.P.L);break;
  case'tower':{const top=SEA-e.h,ly=top+66,a=beamA(e);
    if(x>-60){const g=c.createRadialGradient(x,ly,10,x,ly,640),hot=e.see>0;g.addColorStop(0,hot?'rgba(255,90,60,.75)':'rgba(255,214,120,.62)');g.addColorStop(1,hot?'rgba(255,90,60,0)':'rgba(255,214,120,0)');c.fillStyle=g;c.beginPath();c.moveTo(x,ly);c.arc(x,ly,640,a-.14,a+.14);c.closePath();c.fill()}
    const q=W.tower.width/150;c.drawImage(W.tower,0,0,W.tower.width,Math.min(620,e.h+30)*q,x-75,top,150,Math.min(620,e.h+30));break}
  case'arrow':c.save();c.translate(x,e.y);c.rotate(e.A);line(c,[[-46,0],[18,0]],'#5a2f1c',4);shape(c,[[14,-7],[34,0],[14,7]],'#dfe8ee',INK,1.4);shape(c,[[-52,-8],[-36,0],[-52,8],[-44,0]],'#d8232f',INK,1);glow(c,22,0,30,'#ff8a2a',.8);c.restore();break;
  case'hand':{if(e.t<.75){c.save();c.globalAlpha=.7;c.strokeStyle='#ff5a8a';c.lineWidth=3;for(let i=0;i<3;i++){const u=(e.t*1.4+i/3)%1;c.beginPath();c.ellipse(x,SEA+8,20+u*62,(20+u*62)*.18,0,0,TAU);c.stroke()}c.restore()}
    if(e.up>0)lit(c,q=>shadowHand(q,t,e.x%7),x,SEA-e.h*e.up,.95,v.S,[-90,-140,180,560],W.P.L);break}
  }
}
function drawPools(c,t){for(const e of G.ents){if(e.k!='pool'||e.dead)continue;const x=e.x-G.cam;if(x<-e.w||x>v.w+e.w)continue;
  c.save();c.globalAlpha=.85;const g=c.createRadialGradient(x,SEA+16,10,x,SEA+16,e.w*.56);g.addColorStop(0,'#0a0416');g.addColorStop(.7,'rgba(26,8,44,.9)');g.addColorStop(1,'rgba(40,12,60,0)');c.fillStyle=g;c.beginPath();c.ellipse(x,SEA+16,e.w*.58,46,0,0,TAU);c.fill();
  /* fingers of shadow feeling upwards */
  const n=Math.round(e.w/38);for(let i=0;i<n;i++){const a=x-e.w/2+(i+.5)*e.w/n,h=70+55*Math.sin(t*2.1+i*1.8)+(e.on?90:0);c.globalAlpha=.75;limb(c,[[a,SEA+18],[a+Math.sin(t*2+i)*14,SEA-h*.5],[a+Math.sin(t*1.6+i*2)*30,SEA-h]],[22,13,2],i%2?'#1c0d30':'#2c1445')}
  for(let i=0;i<3;i++){const a=x+(i-1)*e.w*.27,b=Math.sin(t*1.7+i*2)>-.8?1:.1;c.globalAlpha=.95;for(const s of[-9,9]){c.beginPath();c.ellipse(a+s,SEA+12,6,3.4*b,s*.03,0,TAU);c.fillStyle='#ffb03a';c.fill()}}
  /* the height above which a shadow is too faint to hold */
  c.globalAlpha=.5+.15*Math.sin(t*3);c.setLineDash([2,16]);c.lineCap='round';c.strokeStyle='#ffd0a0';c.lineWidth=3;c.beginPath();c.moveTo(x-e.w/2,225);c.lineTo(x+e.w/2,225);c.stroke();c.restore()}}
function drawBoss(c,b,t,H){
  const L=W.P.L,sh=b.hurt>0?Math.sin(t*60)*7:0,li={...L,a:L.a};
  if(b.id==2)lit(c,q=>drawSurasa(q,t,clamp(b.open,0,1.15)),b.x+sh,b.y,b.k,v.S,BB,li);
  if(b.id==3){const o=b.st=='inside'?.2:b.open;if(b.pull&&b.st=='pull'){for(let i=0;i<4;i++){c.save();c.globalAlpha=.55;limb(c,[[H+(i-1.5)*16,hero.y+16],[H+(i-1.5)*40+Math.sin(t*4+i)*18,lerp(hero.y,SEA,.5)],[H+(i-1.5)*30,SEA+16]],[3,8,18],'#1c0d30');c.restore()}}
    lit(c,q=>drawSimhika(q,t,clamp(o,0,1.1),b.hurt>0),b.x+sh,b.y,b.k,v.S,[-330,-330,700,830],li)}
  if(b.id==4){const pl=paintGate(c,b);lit(c,q=>drawLankini(q,t,{arm:b.st=='thrust'?0:b.arm,aim:0,hurt:b.hurt}),b.x+sh,b.y,b.k,v.S,LB,{...li,a:-2.4});
    if(b.st=='aim'){c.save();c.globalAlpha=.25+.2*Math.sin(b.t*26);c.fillStyle='#ff5a3c';c.fillRect(0,b.ay-20,b.x-60,40);c.globalAlpha=.9;c.fillRect(0,b.ay-1.5,b.x-60,3);c.restore()}
    if(b.st=='thrust'){const u=b.t/.55,tip=b.x-60-(b.x+60)*Math.sin(Math.min(1,u*1.15)*Math.PI);c.save();c.translate(tip,b.ay);limb(c,[[60,0],[b.x-tip-20,0]],[13,13],'#7a3a22',INK,2);shape(c,[[70,-13],[36,-32],[-46,0],[36,32],[70,13]],grad(c,0,-30,0,30,'#fff','#b9c8d8','#5a6a8a'),INK,2.4);limb(c,[[70,0],[82,0]],[30,30],'#d8232f',INK,2);c.restore()}}
}
function paintGate(c,b){ /* a stair of stone at her feet */
  const x=b.x,y=SEA-24;c.fillStyle=grad(c,x-170,0,x+170,0,'#3a2436','#8a5a34','#d9a04c');c.strokeStyle=INK;c.lineWidth=2.4;for(let i=0;i<3;i++){c.beginPath();c.rect(x-130-i*28,y+i*18,520,20);c.fill();c.stroke()}}

function drawParts(c,dt){
  for(const p of G.parts){p.l-=dt/p.m;if(p.l<=0)continue;if(p.rel)p.x+=speed()*dt;p.x+=(p.vx||0)*dt;p.y+=(p.vy||0)*dt;p.vy=(p.vy||0)+(p.g||0)*dt;p.a=(p.a||0)+(p.w||0)*dt;const x=p.x-G.cam,a=clamp(p.l*1.6,0,1);c.globalAlpha=a;
    switch(p.k){
    case'petal':c.save();c.translate(x,p.y);c.rotate(p.a);c.scale(1,.4+.6*Math.abs(Math.sin(p.a*1.3)));c.drawImage(W.small.petal,-10,-10,20,20);c.restore();break;
    case'spark':c.fillStyle=p.col||'#ffe08a';c.beginPath();c.arc(x,p.y,p.r*p.l*.7,0,TAU);c.fill();break;
    case'puff':c.fillStyle='#3a4458';c.globalAlpha=a*.6;c.beginPath();c.arc(x,p.y,p.r*3.4*(1.4-p.l),0,TAU);c.fill();break;
    case'drop':c.fillStyle=W.P.foam;c.beginPath();c.ellipse(x,p.y,p.r*.7,p.r*1.2,Math.atan2(p.vy,p.vx-speed())+1.57,0,TAU);c.fill();break;
    case'chip':c.save();c.translate(x,p.y);c.rotate(p.a);shape(c,[[-p.r*.6,-p.r*.4],[p.r*.2,-p.r*.6],[p.r*.7,0],[p.r*.2,p.r*.6],[-p.r*.5,p.r*.4]],p.col,INK,1.5);c.restore();break;
    case'star':{const u=1-p.l,R=p.R*(.35+.65*ease(Math.min(1,u*2.4)));c.globalAlpha=Math.min(1,p.l*3);c.save();c.translate(x,p.y);c.rotate(p.a);for(const[k,f]of[[1,Q.red],[.74,'#ef8a24'],[.48,Q.goldL],[.24,Q.cream]]){c.beginPath();for(let i=0;i<28;i++){const a=i/28*TAU,q=R*k*(i%2?.62:1+.18*Math.sin(i*5.3));c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.fillStyle=f;c.fill();c.strokeStyle=Q.ink;c.lineWidth=3;c.lineJoin='round';c.stroke()}c.restore();break}
    case'ring':{const u=1-p.l;c.strokeStyle=p.col;c.globalAlpha=p.l;c.lineWidth=14*p.l;c.beginPath();c.arc(x,p.y,p.R*ease(u),0,TAU);c.stroke();break}
    case'text':c.font=`26px "Yatra One","Mukta",serif`;c.textAlign='center';c.lineWidth=6;c.lineJoin='round';c.strokeStyle='rgba(30,10,20,.75)';c.strokeText(p.s,x,p.y);c.fillStyle='#fff0b4';c.fillText(p.s,x,p.y);break}}
  c.globalAlpha=1;G.parts=G.parts.filter(p=>p.l>0)}

/* drifting air: petals by day, embers at dusk, fireflies at night, rain in the storm */
const AIR=Array.from({length:46},(_,i)=>({x:Math.random(),y:Math.random(),d:.4+Math.random(),p:Math.random()*9}));
function air(c,t){const ci=W.ci,n=v.tall?26:46;for(let i=0;i<n;i++){const a=AIR[i],V=v.bot-v.top;
  if(ci==2){const x=((a.x*1.3-(G.cam*.0011+t*.5)*a.d)%1.2+1.2)%1.2*v.w,y=v.top+((a.y+t*1.5*a.d)%1)*V;c.strokeStyle='rgba(225,240,225,.28)';c.lineWidth=1.6*a.d;c.beginPath();c.moveTo(x,y);c.lineTo(x-14*a.d,y+38*a.d);c.stroke();continue}
  if(i%2)continue;const x=((a.x-(G.cam*.0006+t*.02)*a.d)%1.1+1.1)%1.1*v.w,y=v.top+((a.y+(ci==3||ci==5?-1:1)*t*.035*a.d+Math.sin(t*.7+a.p)*.02)%1+1)%1*V;
  if(ci>=3){c.globalAlpha=.5+.4*Math.sin(t*3+a.p);c.fillStyle=ci!=4?'#ffb45c':'#ffe9a0';c.beginPath();c.arc(x,y,1.6*a.d+.6,0,TAU);c.fill();c.globalAlpha=1}
  else{c.save();c.globalAlpha=.75;c.translate(x,y);c.rotate(t*a.d+a.p);c.scale(a.d*.9,a.d*.5);c.drawImage(W.small.petal,-10,-10,20,20);c.restore()}}}

let cliff=null;
function drawScene(c,t,dt){ /* title, shore and ending use the live world */
  const tall=v.tall;
  if(G.mode=='title'){
    G.cam+=70*dt;W.back(c,v,G.cam,t);W.front(c,v,G.cam,t);air(c,t);
    const x=tall?v.w*.53:v.w*.725,y=(tall?300:322)+Math.sin(t*1.1)*13,s=tall?2.35:2.45;
    shadowBlob(c,x-20,150,.22);heroAt(c,x,y,s,{vy:Math.cos(t*1.1)*-90,rot:-.1+Math.sin(t*.8)*.025});
  }else if(G.mode=='intro'){
    const k=G.wake||0,s=(tall?1.42:1.55)*(1+k*.16);if(!cliff||cliff.n==4)cliff=paintRock(PAL[0],760,430,5,1.2,{flat:1});
    W.back(c,v,t*6,t);const cx0=tall?v.w*.4:v.w*.34,top=SEA-130;{const m=cliff.m;c.drawImage(cliff,cx0-444-m,top-m,760+2*m,430+m)};W.front(c,v,t*6,t);W.foam(c,cx0-64,760,t,1.2);air(c,t);
    if(k>0)glow(c,cx0+60,top-110,lerp(180,520,k),'#ffd76a',k*.85);
    G.reach=(G.reach||0)+((G.lineI>=1?1:0)-(G.reach||0))*Math.min(1,dt*3);lit(c,q=>drawJambavan(q,t,ease(G.reach)),cx0-70+(tall?-20:-12),top+6,tall?1.5:1.6,v.S,[-120,-210,240,220],W.P.L,0,1);
    lit(c,q=>drawSeated(q,t,G.lineI>=2?Math.max(.55,k):G.lineI*.12),cx0+92,top-18-k*8+(k>.05?Math.sin(t*50)*k*2:0),s,v.S,[-100,-160,220,220],W.P.L);
    if(k>.1&&Math.random()<k*.8)P_({k:'spark',x:G.cam+cx0+60+(Math.random()-.5)*200,y:top+10,vx:0,vy:-200-Math.random()*240,l:1,m:1,r:3+Math.random()*5,g:-60});drawParts(c,dt);
  }else if(G.mode=='ending'){
    W.back(c,v,t*4,t,.8);if(G.ci==5)glow(c,v.w*.5,HORIZON-60,v.w*.5,'#ff6a2a',.55),cityFire(c,t,.8,44);if(!cliff||cliff.n!=4){cliff=paintRock(PAL[4],760,430,5,1.2,{flat:1});cliff.n=4}
    const x0=tall?v.w*.36:v.w*.27,top=SEA-120;{const m=cliff.m;c.drawImage(cliff,x0-454-m,top-m,760+2*m,430+m)};W.front(c,v,t*4,t);W.foam(c,x0-74,760,t,1.2);air(c,t);lit(c,q=>drawSeated(q,t,1),x0+60,top-16,tall?1.2:1.3,v.S,[-100,-160,220,220],W.P.L);
  }
}
function draw(dt){
  const c=cx,t=G.t;c.setTransform(v.S,0,0,v.S,0,-v.top*v.S);
  if(['title','intro','ending'].includes(G.mode)){drawScene(c,t,dt);c.drawImage(W.vig,0,v.top,v.w,v.bot-v.top);post(c,dt);return}
  const H=hx(),b=G.boss;
  if(G.shake>.3&&!calm){c.translate((Math.random()-.5)*G.shake,(Math.random()-.5)*G.shake)}G.shake*=Math.exp(-dt*7);
  const len=G.endless?1e9:(G.len||26000),near=G.endless?0:G.ci==4?(b?.62:clamp(G.cam/len,0,1)*.5):G.ci==5?.4+.3*clamp(G.cam/len,0,1):0;
  W.back(c,v,G.cam,t,near);if(G.ci==5&&!G.endless)glow(c,v.w*.5,HORIZON,v.w*.6,'#ff6a2a',.12+.5*clamp(G.burn/(G.homes||60),0,1)),cityFire(c,t,near,G.burn*.62);drawWinds(c,t);
  for(const e of G.ents)if(!e.dead&&!e.fly&&'house rock jaw wall tower mainaka spout naga'.includes(e.k))drawEnt(c,e,t);
  for(const e of G.ents)if(!e.dead&&e.k=='hand')drawEnt(c,e,t);
  const front=b&&(b.st=='gape'||b.st=='inside')&&(b.x<v.w*.8||b.hook);if(b&&!front)drawBoss(c,b,t,H);
  W.front(c,v,G.cam,t);drawPools(c,t);
  for(const e of G.ents){if(e.dead)continue;const x=e.x-G.cam;if(x<-300||x>v.w+300)continue;if(e.k=='rock'&&(!e.rise||e.up>.05))W.foam(c,x,RW[e.v],t);if(e.k=='jaw')W.foam(c,x,240,t,1.2);if(e.k=='wall')W.foam(c,x,160,t,1.1);if(e.k=='tower')W.foam(c,x,90,t);if(e.k=='spout')W.foam(c,x,90,t,1.2);if(e.k=='mainaka'&&e.up>.05)W.foam(c,x,600,t,1.6)}
  /* his shadow on the sea */
  const al=clamp((hero.y-60)/500,0,1);shadowBlob(c,H-10*hero.s,lerp(46,104,al)*hero.s*1.25,lerp(.1,.42,al)*(G.mode=='fail'?0:1),G.pool>0?'#12041f':'#04101e');
  if(G.pool>0)for(let i=0;i<3;i++){c.save();c.globalAlpha=.35+.5*G.pool;limb(c,[[H+(i-1)*18,hero.y+12],[H+(i-1)*34+Math.sin(t*6+i)*14,lerp(hero.y,SEA,.55)],[H+(i-1)*22,SEA+16]],[3,8,17],'#1c0d30');c.restore()}
  for(const e of G.ents)if(!e.dead&&('flower lotus diya storm guard arrow orb fire'.includes(e.k)))drawEnt(c,e,t);
  if(front&&(b.st=='gape'||b.t<.36))drawBoss(c,b,t,H);
  if(G.dark>0)insideArt(c,G.dark,H);
  /* Hanuman */
  if(G.mode=='fail'){G.failT+=dt;const y=Math.min(hero.y+G.failT*G.failT*700,SEA+150);if(y<SEA+140)heroAt(c,H,y,hero.s,{vy:430,rot:.5});else if(!G.fsp){G.fsp=1;splash(H,26)}}
  else{G.fsp=0;let ex=0,ey=0;if(G.ending){const u=Math.max(0,G.ending-.9);ex=u*u*620;ey=-u*u*150;if(G.ci==5&&!G.endless){const w=Math.max(0,G.ending-.5);ex=w*110;ey=Math.min(SEA-hero.y+190,-90*Math.sin(Math.min(1,w*1.6)*Math.PI)+w*w*(SEA-hero.y+60)*.7)}}
    if(hero.big>0){const f=hero.big<1?.5+.5*Math.sin(t*26):1;glow(c,H+ex,hero.y+ey,250,'#ffd15a',.75*f);
      if(!calm)for(let i=0;i<9;i++){const Y=hero.y+Math.sin(i*7.7+Math.floor(t*14))*130;c.globalAlpha=.4;c.fillStyle='#fff3c8';c.beginPath();c.ellipse(H-200-((t*900+i*77)%260),Y,80,1.8,0,0,TAU);c.fill()}c.globalAlpha=1}
    if(G.flow>0)glow(c,H,hero.y,150,'#ffb03a',.5*Math.min(1,G.flow));
    if(hero.dash>0||hero.dx>12){const k=clamp(hero.dx/70,0,1);c.save();for(let i=0;i<7;i++){c.globalAlpha=.55*k*(1-i/9);const Y=hero.y-26*hero.s+i*11*hero.s,l=(210+Math.sin(i*4.1)*60)*k;c.strokeStyle=i%2?'#ffffff':'#bfeee2';c.lineWidth=4.5-i*.4;c.lineCap='round';c.beginPath();c.moveTo(H-30,Y);c.bezierCurveTo(H-l*.4,Y-9,H-l*.7,Y+9,H-l,Y+Math.sin(t*20+i)*7);c.stroke()}c.restore();
      for(let i=1;i<3;i++)heroAt(c,H-i*46*k,hero.y,hero.s,{a:.2/i,rot:0})}
    if(isSmall()&&G.mode=='play')glow(c,H,hero.y,52,'#bff0e0',.55);
    if((hero.vy<-160||G.flow>0)&&G.mode=='play'&&Math.random()<(G.flow>0?.7:.3))P_({k:'petal',x:G.cam+H-60*hero.s,y:hero.y+20*hero.s,vx:speed()*.5,vy:60,g:60,l:1,m:.7,a:0,w:5});
    if(G.ghost&&!G.gdone){const g=ghostAt();if(g){const X=H+g[0]-G.cam;if(X>-160&&X<v.w+160){glow(c,X,g[1],120,'#9fd8ff',.5);heroAt(c,X,g[1],.8,{a:.42,rot:0,vy:0})}}}
    const bl=hero.inv>0&&hero.big<=0&&!G.ending&&G.mode=='play'&&Math.sin(t*34)>.2?.35:1;if(G.ci==5&&!G.endless&&!G.quench)tailFire(c,t,ex,ey);if(!G.quench||G.ending<1.8)heroAt(c,H+ex,hero.y+ey,hero.s,G.ending&&G.ci==5?{a:1,vy:300,rot:.45}:{a:bl})}
  air(c,t);drawParts(c,dt);c.drawImage(W.vig,-20,v.top-20,v.w+40,v.bot-v.top+40);post(c,dt)}
function post(c,dt){if(G.fade){const f=G.fade;c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=ease(f.a);c.drawImage(f.c,0,0,cv.width,cv.height);c.restore();if((f.a-=dt/1.6)<=0)G.fade=null}
  if(G.flash>.01){c.globalAlpha=Math.min(1,G.flash)*(calm?.4:1);c.fillStyle=G.flashC;c.fillRect(-30,v.top-30,v.w+60,v.bot-v.top+60);c.globalAlpha=1;G.flash*=Math.exp(-dt*6)}}

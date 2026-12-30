/* Painted places. World units: y 0 is the ceiling of play, SEA is the water line. */
'use strict';
const SEA=640, HORIZON=486;
const PAL=[
 {id:'dawn',sky:['#17465c','#3a7d86','#8fb39a','#f3bd83','#ffdf9f'],sun:'#fff3cb',sunX:.7,sunY:392,sunR:74,glow:'#ffb45c',
  cloud:['#7a5a6a','#d98f6d','#ffcf94','#fff1cd'],hill:['#7f9c93','#3f7078'],sea:['#f0b27e','#4f9690','#176071','#0a3447','#06202f'],crest:'#ffe6b0',foam:'#fff3d8',
  rock:['#26303d','#5a4a4c','#a8734f','#f0b674'],moss:['#2d5a47','#7fa04f'],L:{a:-.45,key:'#ffd58a',k:.42,shade:'#0d3348',s:.55,rim:'#fff0c0',r:.85}},
 {id:'gold',sky:['#1f7d9e','#57b3bd','#a9d9c2','#f6e8b0','#fff6d6'],sun:'#fffbe6',sunX:.78,sunY:120,sunR:58,glow:'#ffe08a',
  cloud:['#7fa3ae','#c8d6c8','#fff0cc','#fffdf0'],hill:['#8fc0b6','#4b929a'],sea:['#bfe3c8','#3fa9a6','#137284','#0b4459','#072c3d'],crest:'#eafff0',foam:'#ffffff',
  rock:['#2b3a40','#6b5a48','#c08f52','#ffd98f'],moss:['#2f6b4a','#9cc25a'],L:{a:-.95,key:'#fff0b8',k:.4,shade:'#11566a',s:.5,rim:'#fffbe0',r:.8}},
 {id:'storm',sky:['#0f2530','#234a55','#48716f','#8fa38c','#d6cf9f'],sun:'#f4efc6',sunX:.62,sunY:330,sunR:44,glow:'#cfd7a0',
  cloud:['#1a333d','#36555c','#64857f','#b9c4a0'],hill:['#4f716f','#26474f'],sea:['#a3b795','#3d716f','#1a474f','#0d2a34','#071820'],crest:'#dcebc8',foam:'#f0f7e2',
  rock:['#18242b','#38474a','#6d7a68','#c3c596'],moss:['#23483f','#5f8a58'],L:{a:-.6,key:'#e6e3b0',k:.32,shade:'#0a2a36',s:.6,rim:'#f2f2cf',r:.75}},
 {id:'dusk',sky:['#251233','#5a2047','#a83546','#ee6c3f','#ffbe63'],sun:'#ffe3a0',sunX:.72,sunY:430,sunR:98,glow:'#ff7a3c',
  cloud:['#4a1c44','#8e2f4a','#e5643f','#ffc27a'],hill:['#7a2b4a','#401b3c'],sea:['#f07c43','#96364d','#4a1f43','#22112e','#120a1e'],crest:'#ffb877',foam:'#ffd9b0',
  rock:['#1c1026','#41203a','#8c3c40','#ff9a5a'],moss:['#2f2340','#6a3a48'],L:{a:-.3,key:'#ff9a4c',k:.45,shade:'#241038',s:.62,rim:'#ffd08a',r:.95}},
 {id:'night',sky:['#050b1f','#0c1f42','#17406a','#33708c','#7fb0a8'],sun:'#fdf6da',sunX:.74,sunY:150,sunR:52,glow:'#9fd0d8',moon:1,
  cloud:['#0d2140','#1c3f62','#3f7088','#a3c9c4'],hill:['#1f4c6c','#0f2b4a'],sea:['#6fa3a6','#22597a','#0f3354','#081d38','#040f22'],crest:'#cfeee4',foam:'#dff5ee',
  rock:['#0b1428','#1d3150','#3d6480','#a9d4cf'],moss:['#143a48','#2f6a68'],L:{a:-.9,key:'#bfe6e6',k:.34,shade:'#071430',s:.58,rim:'#e8fbf2',r:.85}},
 {id:'fire',sky:['#10091a','#34122a','#742327','#cf4f28','#ffab4c'],sun:'#ffe9c0',sunX:.8,sunY:120,sunR:46,glow:'#ff8a3c',moon:1,
  cloud:['#1c0f1e','#46192a','#8e3329','#ec8440'],hill:['#6a2430','#2a1024'],sea:['#ff9a4a','#a03c30','#4a1a2c','#200e20','#120814'],crest:'#ffc07a',foam:'#ffd9a8',
  rock:['#1a0d1c','#45202c','#93442f','#ffab5a'],moss:['#2c1a2c','#6a3a34'],L:{a:1.2,key:'#ff9a4c',k:.42,shade:'#1c0c26',s:.5,rim:'#ffd08a',r:.95}}];
/* a living tongue of flame; h tall, w wide, rooted at x,y and leaning by k */
function flame(c,x,y,h,w,t,p,k=0){for(const[s,col]of[[1,'#e8401c'],[.72,'#ff8a22'],[.42,'#ffe68a']]){const H=h*s*(1+.16*Math.sin(t*11+p)),W=w*s,a=Math.sin(t*8+p*1.7)*w*.22,b=k*H+Math.sin(t*6.3+p)*w*.4;c.fillStyle=col;c.beginPath();c.moveTo(x-W/2,y);c.bezierCurveTo(x-W*.72,y-H*.35,x-W*.1+a+k*H*.4,y-H*.55,x+b,y-H);c.bezierCurveTo(x+W*.25+a+k*H*.5,y-H*.6,x+W*.75,y-H*.3,x+W/2,y);c.quadraticCurveTo(x,y+w*.22,x-W/2,y);c.fill()}}
/* golden houses of Lanka: tiers, balconies, onion domes. The fourth is Vibhishana's */
function paintHouse(P,q,k){
  const good=k==3,W=190,H=620,m=30,c=cnv(W*q,(H+90)*q),x=c.getContext('2d'),r=rng(311+k);x.scale(q,q);x.translate(W/2,90);
  const A=good?['#5f7fa0','#b9d3e2','#f6fbff']:['#6a3418','#c67f2a','#ffd782'],g=grad(x,-62,0,62,0,...A),box=(a,b,w,h,f=g)=>{x.fillStyle=f;x.fillRect(a,b,w,h);x.strokeStyle=INK;x.lineWidth=2;x.strokeRect(a,b,w,h)};
  const dome=(X,Y,w,h)=>{x.fillStyle=grad(x,X-w,0,X+w,0,...(good?['#7a5a20','#e8b84a','#fff0b0']:['#7a2a18','#d8562c','#ffb46a']));x.beginPath();x.moveTo(X-w*.8,Y);x.bezierCurveTo(X-w*1.35,Y-h*.45,X-w*.35,Y-h*.62,X,Y-h);x.bezierCurveTo(X+w*.35,Y-h*.62,X+w*1.35,Y-h*.45,X+w*.8,Y);x.closePath();x.fill();x.strokeStyle=INK;x.lineWidth=2;x.stroke();limb(x,[[X,Y-h+4],[X,Y-h-7],[X,Y-h-18]],[7,8,1.5],HK.gold,INK,1.2)};
  const win=(X,Y,s)=>{x.fillStyle=good?'#ffe9a8':r()>.3?'#ffd873':'#4a1c18';x.strokeStyle=INK;x.lineWidth=1.6;x.beginPath();x.moveTo(X-s,Y+s*1.7);x.lineTo(X-s,Y);x.quadraticCurveTo(X-s,Y-s,X,Y-s*1.7);x.quadraticCurveTo(X+s,Y-s,X+s,Y);x.lineTo(X+s,Y+s*1.7);x.closePath();x.fill();x.stroke()};
  const w0=k==1?62:56;box(-w0,70,w0*2,H-70);for(let y=150;y<H;y+=96){box(-w0-7,y,w0*2+14,11);for(const d of k==1?[-36,0,36]:[-27,27])win(d,y+48,10)}
  box(-w0-12,60,w0*2+24,14);for(let i=-3;i<=3;i++)limb(x,[[i*17,78],[i*17,92],[i*17,102]],[9,8,2],good?'#e8b84a':'#a8402a',INK,1);
  if(k==1){box(-46,30,28,32);box(18,30,28,32);dome(-32,30,17,34);dome(32,30,17,34);box(-13,14,26,48);dome(0,14,18,44)}
  else if(k==2){box(-38,28,76,34);for(const d of[-22,0,22])win(d,46,7);x.fillStyle=grad(x,-50,0,50,0,...A);shape(x,[[-52,30],[-38,8],[0,-4],[38,8],[52,30]],g,INK,2);dome(0,-2,15,34)}
  else{box(-34,24,68,38);win(-15,44,8);win(15,44,8);dome(0,24,34,62)}
  /* pennant */
  const F=k==2?-52:k==1?-46:-54;line(x,[[0,F+10],[0,F-22]],INK,2.4);shape(x,[[1,F-22],[30,F-15+k],[24,F-10],[30,F-4],[1,F-5]],good?'#ff9a2a':'#c8202c',INK,1.4);
  if(good){/* the sacred tulsi at his door */glow(x,0,60,70,'#dff0ff',.5);for(let i=0;i<16;i++)disc(x,-46+(i%4)*7-(i/4|0),50-(i/4|0)*8,6,i%2?'#3f8a4a':'#6fbf5a');box(-52,54,30,12)}
  x.globalCompositeOperation='source-atop';const n=x.createLinearGradient(0,60,0,H);n.addColorStop(0,'rgba(30,8,28,0)');n.addColorStop(.6,'rgba(26,8,26,.55)');n.addColorStop(1,'rgba(18,8,20,.92)');x.fillStyle=n;x.fillRect(-W/2,-90,W,H+90);c.wU=W;c.hU=H+90;c.top=90;return c}
/* the crowd of low roofs he flies over */
function paintRoofs(P,q){
  const W=1600,H=230,c=cnv(W*q,H*q),x=c.getContext('2d'),r=rng(88);x.scale(q,q);for(const[y,s,a,b]of[[34,1,'#5a2226','#2a1020'],[70,1.25,'#3c1622','#180a18']]){for(let X=-60;X<W;X+=44+r()*34){const w=(46+r()*46)*s,h=(26+r()*44)*s;for(const o of[0,W,-W]){const g=x.createLinearGradient(0,y-10,0,y+130);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(X+o,y+40-h,w,H);x.beginPath();x.moveTo(X+o-5,y+41-h);if(r()>.5)x.quadraticCurveTo(X+o+w/2,y-4-h,X+o+w+5,y+41-h);else x.lineTo(X+o+w/2,y+18-h),x.lineTo(X+o+w+5,y+41-h);x.fill()}
    if(r()>.35){x.fillStyle='rgba(255,196,90,.85)';x.fillRect(X+w*.4,y+56-h,5,9)}x.strokeStyle='rgba(255,150,70,.5)';x.lineWidth=1.6;x.beginPath();x.moveTo(X-4,y+40-h);x.lineTo(X+w+4,y+40-h);x.stroke()}}return c}

/* gouache: many short loaded strokes */
function dabs(c,r,n,x,y,w,h,len,wid,ang,col,al){
  c.lineCap='round';for(let i=0;i<n;i++){const px=x+r()*w,py=y+r()*h,l=len*(.4+r()),a=ang+(r()-.5)*.35;
    c.globalAlpha=al*(.4+r()*.6);c.strokeStyle=typeof col=='function'?col(px,py,r):col;c.lineWidth=wid*(.35+r());
    c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+Math.cos(a)*l*.5,py+Math.sin(a)*l*.5+(r()-.5)*wid,px+Math.cos(a)*l,py+Math.sin(a)*l);c.stroke()}
  c.globalAlpha=1}

/* full-view sky; vw,top,bot in world units */
function paintSky(P,vw,top,bot,q,seed=7){
  const r=rng(seed),H=HORIZON-top,c=cnv(vw*q,H*q),x=c.getContext('2d');x.scale(q,q);x.translate(0,-top);
  const y0=Math.min(top,-60),at=y=>ramp(P.sky,Math.pow(clamp((y-y0)/(HORIZON-y0),0,1),1.12));
  for(let y=top;y<HORIZON;y+=3){x.fillStyle=at(y);x.fillRect(0,y,vw,4)}
  const sx=P.sunX*vw,sy=P.sunY;
  dabs(x,r,vw*H/520,-80,top-10,vw+80,H+10,150,26,0,(a,b,r)=>mix(at(b+(r()-.5)*90),r()>.5?P.sky[4]:P.sky[1],r()*.16),.3);
  if(P.moon||P.id=='dusk'){for(let i=0;i<vw/6;i++){const a=r()*vw,b=top+r()*r()*(HORIZON-top)*.9,s=r();x.globalAlpha=(P.moon?.35:.14)+s*.4;disc(x,a,b,.6+s*s*1.5,'#fff7dc')}x.globalAlpha=1}
  glow(x,sx,sy,520,P.glow,P.moon?.42:.62);glow(x,sx,sy,P.sunR*2.5,P.sun,.6);
  /* rays painted as thin wedges */
  if(!P.moon)for(let i=0;i<20;i++){const a=r()*TAU,l=250+r()*420,w=.015+r()*.04;const g=x.createRadialGradient(sx,sy,P.sunR,sx,sy,l);g.addColorStop(0,rgba(P.sun,.17));g.addColorStop(1,rgba(P.sun,0));x.fillStyle=g;x.beginPath();x.moveTo(sx,sy);x.lineTo(sx+Math.cos(a-w)*l,sy+Math.sin(a-w)*l);x.lineTo(sx+Math.cos(a+w)*l,sy+Math.sin(a+w)*l);x.fill()}
  disc(x,sx,sy,P.sunR,P.sun);
  if(P.moon){x.save();x.beginPath();x.arc(sx,sy,P.sunR,0,TAU);x.clip();dabs(x,r,34,sx-50,sy-46,90,90,24,15,.6,'#c9d2bd',.32);x.restore()}
  /* high streaks of cloud */
  for(let k=0;k<7;k++){const cy=lerp(Math.max(top,-240)+40,330,r()),cx=r()*vw;dabs(x,r,26,cx-190,cy-11,300,22,170,9,-.05,mix(at(cy),P.cloud[3],.55),.3)}
  return c}

function cloudShape(x,r,cx,by,w,h,P,li){
  const lum=[];const n=Math.round(20+w/9);
  for(let i=0;i<n;i++){const u=(i+r())/n,e=Math.pow(Math.sin(clamp(u,.03,.97)*Math.PI),.75)*(.72+.28*Math.sin(u*9+cx)),v=r();
    lum.push([cx+(u-.5)*w,by-e*h*v*.8,h*(.13+.17*r())*(.55+e*.75)*(1.15-v*.3)])}
  const lx=li[0],ly=li[1];
  x.fillStyle=P.cloud[0];for(const[a,b,R]of lum){x.beginPath();x.ellipse(a,b,R*1.12,R,0,0,TAU);x.fill()}
  x.beginPath();x.ellipse(cx,by-h*.06,w*.5,h*.13,0,0,TAU);x.fill();
  lum.sort((a,b)=>a[1]-b[1]);
  for(const[a,b,R]of lum){const hi=clamp((by-b)/(h*.8),0,1),X=a+lx*R*.34,Y=b+ly*R*.34;
    const g=x.createRadialGradient(X,Y,R*.12,a,b,R*1.04),top=mix(P.cloud[2],P.cloud[3],.25+hi*.75),md=mix(P.cloud[1],P.cloud[2],hi*.7);
    g.addColorStop(0,rgba(top,.95));g.addColorStop(.42,rgba(mix(md,top,.5),.8));g.addColorStop(.8,rgba(md,.42));g.addColorStop(1,rgba(P.cloud[0],0));
    x.fillStyle=g;x.beginPath();x.ellipse(a,b,R*1.1,R,0,0,TAU);x.fill()}
  /* loaded brush marks along the lit edges */
  x.lineCap='round';for(const[a,b,R]of lum){if(r()>.5||by-b<h*.25)continue;x.globalAlpha=.4;x.strokeStyle=P.cloud[3];x.lineWidth=R*.13;x.beginPath();const q=Math.atan2(ly,lx);x.arc(a,b,R*.8,q-.7,q+.6);x.stroke()}
  x.globalAlpha=1}
/* a seamless strip: whatever reaches past an edge is folded back */
function fold(big,W,pad,h,q){const c=cnv(W*q,h*q),x=c.getContext('2d');x.drawImage(big,-pad*q,0);x.drawImage(big,(W-pad)*q,0);x.drawImage(big,-(W+pad)*q,0);return c}
function paintClouds(P,W,h,n,hs,q,seed,fade){
  const r=rng(seed),pad=300,b=cnv((W+pad*2)*q,h*q),x=b.getContext('2d');x.scale(q,q);
  for(let i=0;i<n;i++)cloudShape(x,r,pad+(i+.15+r()*.7)*W/n,h-8,hs*(1.7+r()*1.7),hs*(.7+r()*.5),P,[Math.cos(P.L.a),Math.sin(P.L.a)-.25]);
  if(fade){x.globalCompositeOperation='destination-out';const g=x.createLinearGradient(0,h*.55,0,h);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=g;x.fillRect(0,h*.55,W+pad*2,h*.45)}
  return fold(b,W,pad,h,q)}
function paintHills(P,W,h,q,seed){
  const r=rng(seed),c=cnv(W*q,h*q),x=c.getContext('2d');x.scale(q,q);
  for(let k=0;k<2;k++){const f=[1,2,3,5,8,13].map(n=>[n*(k+1),r()*TAU,1/(n+1)]);
    const y=a=>{let v=0;for(const[n,p,m]of f)v+=Math.sin(a/W*TAU*n+p)*m;return h-8-Math.max(0,(v+.35-k*.1))*h*(.62-k*.18)};
    x.beginPath();x.moveTo(0,h);for(let a=0;a<=W;a+=4)x.lineTo(a,y(a));x.lineTo(W,h);x.closePath();
    const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,P.hill[k]);g.addColorStop(1,mix(P.hill[k],P.sky[4],.5));x.fillStyle=g;x.fill();
    x.save();x.clip();dabs(x,r,150,0,0,W-90,h,60,8,.7,mix(P.hill[k],P.sky[4],.4),.22);x.restore()}
  return c}
function paintWaves(P,W,h,q,seed,k){ /* k: 0 far .. 1 near */
  const r=rng(seed),pad=200,b=cnv((W+pad*2)*q,h*q),x=b.getContext('2d');x.scale(q,q);const col=ramp(P.sea,.12+k*.62),n=Math.round(lerp(130,42,k));
  for(let i=0;i<n;i++){const l=lerp(34,200,k)*(.5+r()),t=lerp(1.6,15,k)*(.5+r()*.8),X=pad+r()*W,Y=h*.12+r()*h*.76,a=r();
    const cc=a<.36?mix(col,P.sea[Math.min(4,2+(k*2.4|0))],.6):a<.8?mix(col,P.sea[Math.max(0,1-(k*1.2|0))],.34):P.crest;
    x.globalAlpha=a<.8?.6:.5-.2*k;x.fillStyle=cc;x.beginPath();x.moveTo(X-l/2,Y);x.quadraticCurveTo(X-l*.1,Y-t*(a<.8?1:.55),X+l/2,Y+t*.1);x.quadraticCurveTo(X+l*.05,Y+t*.45,X-l/2,Y);x.fill()}
  return fold(b,W,pad,h,q)}

/* rock sprite with light planes. tall sheet: tops are cropped to the height needed */
function paintRock(P,w,h,seed,q,o={}){
  const r=rng(seed),m=26,c=cnv((w+m*2)*q,(h+m)*q),x=c.getContext('2d');x.scale(q,q);x.translate(m,m);
  const L=[],R=[],n=Math.ceil(h/26);const slope=o.straight||o.flat?0:1;
  for(let i=0;i<=n;i++){const y=i/n*h,k=slope?Math.min(1,.36+Math.pow(y/150,.7)*.64):1;L.push([w*(.5-.5*k)+(r()-.5)*17,y+(i?(r()-.5)*9:0)]);R.push([w*(.5+.5*k)+(r()-.5)*17,y+(i?(r()-.5)*9:0)])}
  const tx=w*(.4+r()*.2);const path=()=>{x.beginPath();if(slope){x.moveTo(L[0][0],L[0][1]+4);x.quadraticCurveTo(tx,-16,R[0][0],R[0][1]+4)}else{x.moveTo(L[0][0],0);x.lineTo(R[0][0],0)}for(const p of R)x.lineTo(p[0],p[1]);for(const p of L.slice().reverse())x.lineTo(p[0],p[1]);x.closePath()};
  path();const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,P.rock[0]);g.addColorStop(.45,P.rock[1]);g.addColorStop(1,P.rock[2]);x.fillStyle=g;x.fill();x.save();x.clip();
  /* faceted planes */
  for(let i=0;i<h/7;i++){const a=r()*w,y=r()*h,u=a/w,s=12+r()*32,cc=u>.6?(r()>.45?P.rock[2]:P.rock[1]):(r()>.5?P.rock[0]:P.rock[1]);
    x.globalAlpha=.5;x.fillStyle=cc;x.beginPath();x.moveTo(a,y);x.lineTo(a+s*.7,y+s*(.2+r()*.5));x.lineTo(a+s*(.3+r()*.4),y+s*(1.2+r()*1.2));x.lineTo(a-s*.4,y+s*(.8+r()*.6));x.closePath();x.fill()}
  x.globalAlpha=1;
  dabs(x,r,h/7,w*.7,0,w*.3,h,30,6,1.45,P.rock[3],.5);
  dabs(x,r,h/9,0,0,w*.45,h,36,7,1.6,P.rock[0],.6);
  for(let i=0;i<h/46;i++){const a=w*(.15+r()*.7),y=r()*h;line(x,[[a,y],[a+(r()-.5)*18,y+20],[a+(r()-.5)*26,y+44]],'rgba(15,10,22,.55)',1.7)}
  if((slope||o.flat)&&!o.bare){x.fillStyle=P.moss[0];x.beginPath();x.moveTo(-20,-30);x.lineTo(w+20,-30);for(let i=12;i>=0;i--)x.lineTo(i/12*w,14+r()*30+Math.abs(i/12-.5)*36);x.fill();dabs(x,r,46,0,-12,w,36,14,7,.25,P.moss[1],.6);dabs(x,r,20,w*.45,-12,w*.5,20,12,5,.25,P.rock[3],.6)}
  if(o.cracks){for(let i=0;i<h/40;i++){let a=w*(.1+r()*.8),y=r()*h;const p=[[a,y]];for(let j=0;j<5;j++){a+=(r()-.5)*46;y+=12+r()*18;p.push([a,y])}line(x,p,'rgba(255,120,40,.35)',9);line(x,p,'#ffb648',3.4);line(x,p,'#fff3c0',1.2)}}
  x.restore();path();x.strokeStyle=INK;x.lineWidth=2.2;x.lineJoin='round';x.stroke();
  x.globalCompositeOperation='source-atop';x.strokeStyle=rgba(P.L.rim,.75);x.lineWidth=2.6;x.beginPath();R.forEach((p,i)=>i?x.lineTo(p[0]-3,p[1]):x.moveTo(p[0]-3,p[1]+5));x.stroke();
  c.m=m;c.w0=w;c.h0=h;return c}
/* Kirtimukha, the "face of glory" carved over temple gates, as two halves of a biting gate */
function paintJaw(P,up,q){
  const w=236,h=up?1000:720,m=60,k=paintRock(P,w,h,up?201:207,q,{straight:1}),c=cnv((w+m*2)*q,(h+m*2)*q),x=c.getContext('2d');
  x.save();if(!up)x.translate(0,0);x.drawImage(k,(m-26)*q,(m-26)*q);x.restore();x.scale(q,q);x.translate(m+w/2,up?m+h:m);
  const A=P.rock[1],B=P.rock[2],L=P.rock[3],D=mix(P.rock[0],'#0a0612',.4),I=mix('#f3e4d2',P.rock[3],.3),s=up?-1:1;
  const both=f=>{for(const d of[-1,1]){x.save();x.scale(d,1);f(x,d);x.restore()}};
  /* gums and fangs that interlock */
  shape(x,[[-122,s*30],[-126,0],[-60,-s*7],[0,-s*2],[60,-s*7],[126,0],[122,s*30],[0,s*22]],'#7a2436',INK,2.4);
  const f=up?[-98,-58,-20,20,58,98]:[-78,-39,0,39,78];f.forEach((a,i)=>{const big=up?(Math.abs(a)==58):(Math.abs(a)==78),l=big?44:25,z=big?13:12;shape(x,[[a-z,s*5],[a-z*.6,-s*l*.55],[a+(a>0?-2:2),-s*l],[a+z*.6,-s*l*.55],[a+z,s*5]],I,INK,1.8);line(x,[[a+z*.3,0],[a+z*.15,-s*l*.6]],'rgba(255,255,255,.6)',2.4)});
  /* lips */
  limb(x,[[-128,s*20],[-64,s*18],[0,s*28],[64,s*18],[128,s*20]],[22,27,25,27,22],grad(x,-120,0,120,0,A,B,L),INK,2.2);
  if(up){
    both(x=>{shape(x,[[14,-62],[34,-76],[52,-64],[56,-48],[30,-42],[12,-46]],B,INK,2);disc(x,36,-54,8,D,5)});shape(x,[[-20,-54],[-13,-100],[0,-112],[13,-100],[20,-54],[0,-42]],grad(x,-20,0,20,0,A,B,L),INK,2);
    both((x,d)=>{disc(x,68,-108,35,D,31);disc(x,68,-108,28,'#ffcf5a',25);disc(x,68-d*3,-105,11,'#8c1a1a',14);disc(x,68-d*3,-105,5,'#1a0510',10);disc(x,62,-116,5,'#fffbe0');x.strokeStyle=INK;x.lineWidth=2.4;x.beginPath();x.ellipse(68,-108,28,25,0,0,TAU);x.stroke();
      limb(x,[[14,-124],[50,-152],[96,-146],[120,-120]],[8,24,20,6],grad(x,0,-150,0,-110,L,B,A),INK,2.2);
      limb(x,[[60,-162],[88,-204],[124,-206],[134,-178],[114,-172]],[30,26,20,14,6],grad(x,60,0,130,0,B,L),INK,2.2);
      limb(x,[[104,-70],[126,-64],[128,-42],[110,-40]],[14,16,13,5],B,INK,1.8)});
    shape(x,[[0,-206],[17,-178],[0,-148],[-17,-178]],'#d8232f',INK,2);shape(x,[[0,-196],[8,-178],[0,-166],[-6,-178]],'#ff8a7a');
    for(let i=0;i<3;i++)limb(x,[[-104,-236-i*44],[0,-250-i*44],[104,-236-i*44]],[9,13,9],i%2?A:B,INK,1.8);both(x=>{for(let i=0;i<3;i++)disc(x,48,-268-i*44,7,L)});
  }else{both(x=>{limb(x,[[20,58],[36,84],[24,106],[8,96]],[22,20,14,5],B,INK,2);limb(x,[[70,50],[94,78],[88,108],[66,102]],[26,22,15,5],B,INK,2)});limb(x,[[0,54],[0,92],[0,124]],[26,22,4],L,INK,2);
    for(let i=0;i<3;i++)limb(x,[[-104,152+i*44],[0,166+i*44],[104,152+i*44]],[9,13,9],i%2?A:B,INK,1.8)}
  c.lip=up?m+h:m;c.wU=w+m*2;c.hU=h+m*2;return c}
function paintStormCloud(P,seed,q){const w=230,h=150,c=cnv(w*q,h*q),x=c.getContext('2d'),r=rng(seed);x.scale(q,q);
  const D={cloud:[mix(P.cloud[0],'#0c1424',.72),mix(P.cloud[0],'#1a2436',.5),mix(P.cloud[1],'#2a3448',.45),mix(P.cloud[3],'#5a6478',.45)]};cloudShape(x,r,w/2,h-30,150,84,D,[.5,-.8]);return c}

/* Lanka on its hill: golden towers, lit windows */
function paintLanka(P,q){
  const W=1500,H=560,c=cnv(W*q,H*q),x=c.getContext('2d'),r=rng(41);x.scale(q,q);const hY=u=>H-70-250*Math.pow(Math.sin(clamp(u,0,1)*Math.PI),.7);
  x.beginPath();x.moveTo(0,H);for(let i=0;i<=60;i++)x.lineTo(i/60*W,hY(i/60)+(r()-.5)*14);x.lineTo(W,H);const g=x.createLinearGradient(0,H-330,0,H);g.addColorStop(0,'#1c3f55');g.addColorStop(1,'#091a33');x.fillStyle=g;x.fill();
  x.save();x.clip();dabs(x,r,420,0,H-330,W,330,44,10,.9,'#2f6673',.3);for(let i=0;i<220;i++){const a=r()*W,b=hY(a/W)+20+r()*200;disc(x,a,b,7+r()*13,r()>.5?'#0d2b3f':'#16404c')}x.restore();
  glow(x,W/2,H-320,235,'#ffb84a',.5);
  const tw=[];for(let i=0;i<44;i++){const u=.1+.8*r();tw.push([u,(.3+r()*.7)*(1-Math.abs(u-.5)*1.25)])}tw.push([.5,1.1],[.435,.95],[.57,1]);tw.sort((a,b)=>a[1]-b[1]).reverse();
  for(const[u,s]of tw){const X=u*W,B=hY(u)+46,w=24+42*s,h=48+150*s;const gg=x.createLinearGradient(X-w/2,0,X+w/2,0);gg.addColorStop(0,'#7a4a1c');gg.addColorStop(.55,'#d9962f');gg.addColorStop(1,'#ffe39a');
    const T=3;for(let k=0;k<T;k++){const ww=w*(1-k*.24),yy=B-h*(k/T),hh=h/T;x.fillStyle=gg;x.fillRect(X-ww/2,yy-hh,ww,hh+1);x.fillStyle='rgba(74,32,16,.55)';x.fillRect(X-ww/2,yy-hh*.14,ww,2);
      x.fillStyle='#ffe9a8';x.fillRect(X-ww/2-4,yy-hh-3,ww+8,5);x.fillStyle='rgba(60,24,18,.75)';const n=Math.max(1,ww/13|0);for(let j=0;j<n;j++){const lit=r()>.35;x.fillStyle=lit?'#fff2b0':'rgba(60,24,18,.7)';const wx=X-ww/2+ww*(j+.5)/n;x.beginPath();x.arc(wx,yy-hh*.6,2.7,Math.PI,0);x.lineTo(wx+2.7,yy-hh*.3);x.lineTo(wx-2.7,yy-hh*.3);x.fill()}}
    const dw=w*.36,dy=B-h-3;x.fillStyle=gg;x.beginPath();x.moveTo(X-dw,dy);x.bezierCurveTo(X-dw*1.25,dy-dw*1.1,X-dw*.3,dy-dw*1.3,X,dy-dw*2.3);x.bezierCurveTo(X+dw*.3,dy-dw*1.3,X+dw*1.25,dy-dw*1.1,X+dw,dy);x.fill();x.fillStyle='#fff0ae';x.fillRect(X-.9,dy-dw*3,1.8,dw*.8);
    if(s>.75){x.fillStyle='#d8432f';x.beginPath();x.moveTo(X+1,dy-dw*3);x.lineTo(X+20,dy-dw*3+5);x.lineTo(X+1,dy-dw*3+10);x.fill()}}
  /* rampart */
  x.fillStyle='#8a5722';for(let i=0;i<=74;i++){const a=60+i*(W-120)/74,b=hY(a/W)+52;x.fillRect(a-10.5,b-10,21,24);x.fillRect(a-10,b-17,8,8)}x.fillStyle='rgba(255,214,130,.5)';for(let i=0;i<=74;i++){const a=60+i*(W-120)/74;x.fillRect(a-10.5,hY(a/W)+41,21,2.5)}
  x.globalCompositeOperation='source-atop';const n=x.createLinearGradient(0,H-420,0,H-20);(P.id=='fire'?['rgba(120,30,20,.12)','rgba(80,20,26,.5)','rgba(26,8,24,.85)']:['rgba(16,34,74,.12)','rgba(14,34,72,.42)','rgba(6,20,48,.72)']).forEach((k,i)=>n.addColorStop(i/2,k));x.fillStyle=n;x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';
  for(const[u,s]of tw){const r2=30+40*s;x.globalAlpha=.5;glow(x,u*W,hY(u)+20-60*s,r2,'#ffc860',.5)}x.globalAlpha=1;
  return c}
function paintTower(P,q){ /* watch-tower on a rock */
  const c=cnv(150*q,620*q),x=c.getContext('2d');x.scale(q,q);const g=grad(x,30,0,120,0,'#3a2436','#8a5a34','#e8ad54');
  x.fillStyle=g;x.strokeStyle=INK;x.lineWidth=2.2;const box=(a,b,w,h)=>{x.fillStyle=g;x.beginPath();x.rect(a,b,w,h);x.fill();x.stroke()};
  x.beginPath();x.moveTo(48,96);x.lineTo(102,96);x.lineTo(118,620);x.lineTo(32,620);x.closePath();x.fill();x.stroke();
  for(let y=130;y<620;y+=44){x.strokeStyle='rgba(43,20,24,.45)';x.beginPath();x.moveTo(40,y);x.lineTo(110,y);x.stroke()}x.strokeStyle=INK;
  box(30,82,90,18);box(42,44,10,40);box(98,44,10,40);glow(x,75,66,50,'#ffb03a',.9);limb(x,[[62,82],[75,76],[88,82]],[8,12,8],HK.goldD,INK);shape(x,[[66,76],[64,64],[74,48],[84,62],[84,76]],'#ff8a2a');shape(x,[[70,76],[70,68],[75,58],[80,68],[79,76]],'#fff0a8');
  x.fillStyle=g;x.beginPath();x.moveTo(22,46);x.quadraticCurveTo(60,34,75,4);x.quadraticCurveTo(90,34,128,46);x.closePath();x.fill();x.stroke();return c}

/* small painted pickups */
function paintSmall(q){
  const mk=(s,f)=>{const c=cnv(s*q,s*q),x=c.getContext('2d');x.scale(q,q);x.translate(s/2,s/2);f(x);c.s=s;return c};
  const flower=mk(64,x=>{glow(x,0,0,31,'#ffc54a',.5);for(let k=0;k<4;k++){const n=13-k*2,R=16-k*4;for(let i=0;i<n;i++){const a=i/n*TAU+k*.3;x.save();x.rotate(a);x.beginPath();x.ellipse(R*.72,0,R*.42,R*.28,0,0,TAU);x.fillStyle=['#d9560f','#f5821a','#ffa928','#ffd552'][k];x.fill();if(!k){x.strokeStyle='#7a2a0c';x.lineWidth=1;x.stroke()}x.restore()}}disc(x,0,0,2.6,'#fff0a0')});
  const lotus=mk(120,x=>{glow(x,0,0,58,'#fff0a0',.75);const pet=(a,l,w,c0,c1)=>{x.save();x.translate(0,12);x.rotate(a);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-w,-l*.35,-w*.8,-l*.8,0,-l);x.bezierCurveTo(w*.8,-l*.8,w,-l*.35,0,0);x.fillStyle=grad(x,0,0,0,-l,c0,c1);x.fill();x.strokeStyle='#8a4a10';x.lineWidth=1.3;x.stroke();x.restore()};
    for(const a of[-1.25,1.25])pet(a,32,11,'#e08a1c','#ffd86a');for(const a of[-.85,.85])pet(a,37,12,'#ee9a24','#ffe58c');for(const a of[-.42,.42])pet(a,39,12,'#f7ad30','#fff0ae');pet(0,41,12,'#ffbe3e','#fffbe0');shape(x,[[-17,12],[0,17],[17,12],[10,21],[-10,21]],HK.goldD,INK,1.2)});
  const diya=mk(96,x=>{glow(x,0,-8,44,'#ffb03a',.75);shape(x,[[-20,6],[0,11],[22,2],[15,20],[0,25],[-14,20]],grad(x,0,4,0,25,'#e08a4a','#8f4227'),INK,1.6);line(x,[[-13,14],[0,18],[14,12]],'#ffd58a',1.6);shape(x,[[4,8],[-5,-2],[0,-16],[5,-27],[11,-13],[13,0]],'#ff7a1f');shape(x,[[4,7],[0,-1],[4,-12],[9,-1]],'#fff3b0')});
  const orb=mk(80,x=>{glow(x,0,0,39,'#8fe0a0',.55);const g=x.createRadialGradient(-6,-7,2,0,0,20);g.addColorStop(0,'#f0ffd0');g.addColorStop(.4,'#7ed080');g.addColorStop(1,'#145a50');disc(x,0,0,18,g);x.strokeStyle='#0a3a3a';x.lineWidth=2;x.stroke()});
  const fire=mk(90,x=>{glow(x,0,0,44,'#ff7a2a',.75);const g=x.createRadialGradient(-3,-3,2,0,0,19);g.addColorStop(0,'#fffbd0');g.addColorStop(.45,'#ffb23a');g.addColorStop(1,'#c9321a');disc(x,0,0,17,g)});
  const petal=mk(20,x=>{shape(x,[[-6,0],[0,-4],[7,-1],[1,4]],'#ff9a2a');line(x,[[-5,0],[5,-1]],'#c9500f',.8)});
  return{flower,lotus,diya,orb,fire,petal}}

/* one chapter's scenery, painted once */
class World{
  constructor(){this.key='';this.small=null}
  build(ci,v,S){
    const q=clamp(S,.8,1.6),key=[ci,Math.round(v.w),Math.round(v.top),q.toFixed(2)].join();if(key==this.key)return;this.key=key;
    const P=this.P=PAL[ci],Q=q*.72;this.q=q;this.ci=ci;
    this.sky=paintSky(P,v.w,v.top,v.bot,clamp(q*.8,.6,1.2),7+ci);
    this.c1=paintClouds(P,1700,210,5,96,Q,11+ci,1);this.c2=paintClouds(P,2100,330,ci==2?6:4,ci==2?200:158,Q,23+ci,1);
    this.hills=ci>=4?null:paintHills(P,1900,96,Q,31+ci);this.lanka=ci>=4?paintLanka(P,q):null;this.houses=ci==5?[0,1,2,3].map(i=>paintHouse(P,q,i)):null;this.roofs=ci==5?paintRoofs(P,q):null;
    this.rows=[];const N=7;for(let i=0;i<N;i++){const k=i/(N-1),h=lerp(20,150,Math.pow(k,1.4));this.rows.push({k,h,c:paintWaves(P,1200,h,Math.max(.6,Q*(1.1-k*.3)),51+i,k)})}
    this.rocks=[96,118,150,132].map((w,i)=>paintRock(P,w,640,61+i+ci*9,q));
    this.jawU=paintJaw(P,1,q);this.jawD=paintJaw(P,0,q);this.wall=paintRock(P,150,620,83+ci,q,{cracks:1,bare:1});
    this.main=ci==1?paintRock(P,620,460,97,q*.9):null;this.storm=[0,1].map(i=>paintStormCloud(P,91+i,q));this.tower=paintTower(P,q);
    if(!this.small||this.smallQ!=q){this.small=paintSmall(q);this.smallQ=q}
    const vg=this.vig=cnv(256,256),g=vg.getContext('2d'),a=g.createRadialGradient(128,122,70,128,128,184);a.addColorStop(0,'rgba(5,14,30,0)');a.addColorStop(1,P.moon||ci==3||ci==5?'rgba(6,4,24,.62)':'rgba(6,26,44,.5)');g.fillStyle=a;g.fillRect(0,0,256,256);
  }
  strip(c,img,W,h,off,y,v,flip){off=((off%W)+W)%W;for(let x=-off;x<v.w;x+=W)c.drawImage(img,x,y,W+.6,h)}
  back(c,v,cam,t,near=0){ /* near: 0..1 how close Lanka is */
    const P=this.P;c.drawImage(this.sky,0,v.top,v.w,HORIZON-v.top);
    this.strip(c,this.c1,1700,210,cam*.02+t*2,HORIZON-204,v);
    this.strip(c,this.c2,2100,330,cam*.055+t*5,HORIZON-318,v);
    if(this.lanka){const s=lerp(.42,1.05,near),w=1500*s,h=560*s;c.drawImage(this.lanka,lerp(v.w*.62,v.w*.5,near)-w*.5+lerp(90,0,near),HORIZON+16-h+60*s,w,h)}
    if(this.hills)this.strip(c,this.hills,1900,96,cam*.085,HORIZON-88,v);
    /* water */
    const g=c.createLinearGradient(0,HORIZON,0,Math.max(v.bot,HORIZON+260));P.sea.forEach((s,i)=>g.addColorStop([0,.09,.34,.68,1][i],s));c.fillStyle=g;c.fillRect(0,HORIZON,v.w,v.bot-HORIZON);
    this.seaRows(c,v,cam,t,0,5);
    /* glitter path under the light */
    const sx=P.sunX*v.w;c.fillStyle=P.sun;for(let i=0;i<42;i++){const u=i/42,y=HORIZON+4+u*u*(SEA-HORIZON),n=Math.sin(i*12.9+Math.floor(t*5+i*.37)*7.3),w=(8+u*52)*(.4+.6*Math.abs(n));c.globalAlpha=(.62-u*.42)*(.45+.55*Math.abs(Math.sin(t*3+i*2.1)));c.beginPath();c.ellipse(sx+n*(12+u*70),y,w,1+u*2.6,0,0,TAU);c.fill()}c.globalAlpha=1;
  }
  rowY(i){const k=i/6;return HORIZON+2+Math.pow(k,1.7)*(SEA-HORIZON+34)}
  seaRows(c,v,cam,t,a,b){for(let i=a;i<b;i++){const o=this.rows[i];this.strip(c,o.c,1200,o.h,cam*lerp(.1,1,Math.pow(o.k,1.3))+t*lerp(3,16,o.k)+i*317,this.rowY(i)-o.h*.3+Math.sin(t*1.3+i*1.9)*lerp(.6,5,o.k),v)}}
  front(c,v,cam,t){ /* near water, over the feet of the rocks */
    const g=c.createLinearGradient(0,SEA-6,0,SEA+90);g.addColorStop(0,rgba(this.P.sea[2],0));g.addColorStop(.16,rgba(this.P.sea[2],.72));g.addColorStop(1,rgba(this.P.sea[3],.96));c.fillStyle=g;c.fillRect(0,SEA-6,v.w,v.bot-SEA+6);
    this.seaRows(c,v,cam,t,5,7);
    if(this.roofs&&G.mode!='ending'){const E=G.mode=='card'?1e9:G.edge-cam;if(E>0){c.save();c.beginPath();c.rect(0,-900,E,3000);c.clip();this.strip(c,this.roofs,1600,230,cam,SEA-62,v);c.fillStyle='#180a18';c.fillRect(0,SEA+150,v.w,Math.max(0,v.bot-SEA-150));c.restore();if(E<v.w){c.fillStyle='#4a2228';c.fillRect(E-14,SEA-46,22,v.bot-SEA+46);c.fillStyle='#d9843c';c.fillRect(E-18,SEA-52,30,9)}}return}
    if(v.bot>SEA+200){for(let i=0;i<4;i++){const o=this.rows[6];c.globalAlpha=.5-i*.1;this.strip(c,o.c,1200,o.h,cam*(1.1+i*.12)+t*18+i*431,SEA+120+i*110+Math.sin(t+i)*6,v)}c.globalAlpha=1}
  }
  foam(c,x,w,t,s=1){const P=this.P;c.fillStyle=P.foam;const n=Math.max(9,w/14|0);for(let i=0;i<n;i++){const u=i/(n-1)-.5;c.globalAlpha=.8;c.beginPath();c.ellipse(x+u*w*1.16,SEA+4+Math.sin(t*3+i*1.7)*3+Math.abs(u)*3,(13+5*Math.sin(t*2.2+i*2.3))*s,(5+2*Math.sin(t*3.1+i))*s,0,0,TAU);c.fill()}c.globalAlpha=1}
}

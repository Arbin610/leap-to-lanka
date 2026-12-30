/* The living miniature: flat pigment, ink line and pattern, after the hill painters of the
   Ramayana. It replaces the older painters; the rules of the game do not change. */
'use strict';
const Q={ink:'#2b1712',cream:'#f4e6c6',red:'#b32a20',gold:'#e8b840',goldL:'#f6d774',green:'#2f6a5b',leaf:'#4b6b3a',indigo:'#26405f',skin:'#efd3a0',skin2:'#d3a86e',face:'#e79a84'};
const MP=[
 {ground:'#ebb54e',warm:'#fbd98a',deep:'#c98a2a',band:'#26405f',sea:['#7fa09f','#2f5668'],hill:['#dba296','#b9a3bb','#e6cda2','#a3b39c'],sun:1,sx:.7,sy:236,sr:62},
 {ground:'#efd6b0',warm:'#fff0d2',deep:'#d9a98c',band:'#3f7480',sea:['#7db3a8','#246066'],hill:['#a9bfa5','#d9a08f','#c3b0cc','#ead3a4'],sun:1,sx:.78,sy:170,sr:54},
 {ground:'#9aa48e',warm:'#c3c7a6',deep:'#6d7a70',band:'#2b3148',sea:['#6f8783','#2a4650'],hill:['#7f8c94','#a39a9c','#8fa08a','#b5ad92'],sun:1,sx:.62,sy:250,sr:44},
 {ground:'#c4553a',warm:'#e58a55',deep:'#8e2f2e',band:'#3b1f3e',sea:['#8d5f6c','#41294a'],hill:['#7c4560','#a8605a','#5c3f66','#c98a62'],sun:1,sx:.72,sy:330,sr:78},
 {ground:'#26385f',warm:'#3c5480',deep:'#182544',band:'#121a30',sea:['#4a6c80','#18293f'],hill:['#4a5a80','#5f5478','#3f6670','#6d6a80'],sx:.74,sy:180,sr:52},
 {ground:'#7c2622',warm:'#b5452c',deep:'#4a1720',band:'#241024',sea:['#7c4438','#2c1624'],hill:['#5c2a38','#7a3a34','#46243c','#8c5a40'],sx:.8,sy:160,sr:46}];
MP.forEach((m,i)=>Object.assign(PAL[i],{rock:[Q.ink,m.hill[1],m.hill[0],m.hill[2]],foam:Q.cream,crest:Q.cream}));

/* no airbrush: gradients become one flat colour, light becomes line and halo */
grad=(c,a,b,d,e,...s)=>s[s.length>>1];
glow=(c,x,y,r,col,a)=>{if(a<=0)return;
  if(col=='#ffd15a'){c.save();c.globalAlpha*=Math.min(1,a*1.4);c.translate(x+4,y-14);c.rotate(G.t*.25);for(let i=0;i<28;i++){c.rotate(TAU/28);shape(c,[[118,-9],[i%2?172:148,0],[118,9]],i%2?Q.red:Q.goldL,Q.ink,2)}disc(c,0,0,124,Q.ink);disc(c,0,0,121,Q.goldL);disc(c,0,0,106,Q.red);disc(c,0,0,101,Q.gold);c.restore()}
  else if(col=='#ffb03a'&&r==150){c.save();c.globalAlpha*=Math.min(1,a*2);for(let i=0;i<16;i++){const q=i/16*TAU+G.t*1.6,s=26;c.drawImage(W.small.flower,x+Math.cos(q)*118-s/2,y+Math.sin(q)*78-s/2,s,s)}c.restore()}
  else if(col=='#bff0e0'){c.save();c.strokeStyle=Q.cream;c.lineWidth=2.5;c.setLineDash([3,9]);c.lineCap='round';c.lineDashOffset=G.t*30;c.beginPath();c.arc(x,y,42,0,TAU);c.stroke();c.restore()}};
const lit0=lit;lit=(c,fn,x,y,s,S,box,L,rot=0,al=1)=>{if(al<1)return lit0(c,fn,x,y,s,S,box,{a:0,key:'#ffffff',k:0,shade:'#000000',s:0,r:0},rot,al);c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);fn(c);c.restore()};
HBOX.splice(0,4,-170,-140,320,220);
shadowBlob=(c,x,w,a)=>{if(a<=.02)return;c.save();c.strokeStyle=Q.ink;c.globalAlpha=Math.min(.6,a*1.3);c.lineWidth=2.4;c.lineCap='round';for(let i=-2;i<3;i++){const l=w*Math.sqrt(1-i*i/7);c.beginPath();c.moveTo(x-l,SEA+16+i*5);c.quadraticCurveTo(x,SEA+13+i*5,x+l,SEA+16+i*5);c.stroke()}c.restore()};

/* ---------- Hanuman ---------- */
Object.assign(HK0,{skin:Q.skin,dark:Q.skin2,lite:Q.skin,fur:Q.skin,furL:Q.skin,furD:Q.skin2,face:Q.face,cloth:Q.red,clothD:'#8a1c18',clothL:'#d9583a',scarf:Q.green,scarfD:'#204a40',gold:Q.gold,goldL:Q.goldL,goldD:'#b98524'});
Object.assign(LOOK,{saffron:{},peacock:{cloth:'#1f6f86',clothD:'#134c60',scarf:'#d9702a',scarfD:'#a34a18'},lotus:{cloth:'#cf6a7c',clothD:'#9c4256',scarf:'#f7ecd2',scarfD:'#cdb894'},forest:{cloth:'#4d7a3c',clothD:'#33552a',scarf:'#e0a52a',scarfD:'#a87418'},moon:{cloth:'#3b4a8c',clothD:'#28325f',scarf:'#f7ecd2',scarfD:'#b9b3a4',skin:'#e9c25c',dark:'#c08f34',face:'#d9805c'}});
wear('saffron');
const along=(p,n)=>{const s=sample(p,8);return Array.from({length:n},(_,i)=>s[Math.round((i+.5)/n*(s.length-1))])};
function mHead(c,o={}){ /* origin: middle of the skull, profile, facing right */
  const I=Q.ink,w=o.w||2.8,sk=HK.skin,Sh=(p,f)=>shape(c,p,f,I,w);
  Sh([[-34,22],[-42,-6],[-30,-30],[-4,-40],[20,-34],[34,-20],[31,-8],[40,4],[56,8],[62,16],[60,24],[58,33],[46,41],[24,43],[4,42],[-8,50],[-26,44]],sk);
  shape(c,[[14,-24],[30,-24],[30,-8],[39,5],[55,9],[60,16],[58,24],[56,32],[45,39],[24,40],[10,30],[6,10],[4,-10]],HK.face);
  line(c,[[59,23],[45,27],[30,24],[20,15]],I,w);line(c,[[52,12],[56,14]],I,w);
  if(o.blink<.5){line(c,[[-3,-9],[14,-6],[32,-8]],I,w*1.3)}else{shape(c,[[-4,-10],[10,-19],[25,-16],[35,-8],[21,-2],[8,-3]],'#fff8e6',I,w);disc(c,17,-10.5,6,I)}
  line(c,[[0,-20],[12,-28],[30,-24]],I,w*1.5);line(c,[[35,-25],[33,-36]],HK.scarf,3.4);
  for(let i=0;i<4;i++)line(c,[[-2+i*6,35],[-7+i*5,44]],I,w*.6);
  Sh([[-20,-10],[-8,-14],[-4,-2],[-10,12],[-20,8]],HK.dark);disc(c,-11,21,8,I);disc(c,-11,21,5.6,HK.gold);
  /* mukut with its feather */
  Sh([[-36,-28],[-52,-52],[-56,-86],[-42,-104],[-32,-78],[-26,-48]],HK.scarf);disc(c,-43,-82,7,I);disc(c,-43,-82,4.6,HK.gold);
  c.beginPath();c.moveTo(-32,-34);c.bezierCurveTo(-30,-66,-14,-84,-4,-118);c.bezierCurveTo(8,-88,28,-72,34,-38);c.closePath();c.fillStyle=HK.gold;c.fill();c.strokeStyle=I;c.lineWidth=w;c.stroke();
  line(c,[[-25,-58],[0,-52],[25,-60]],I,w*.8);line(c,[[-16,-79],[-1,-75],[15,-80]],I,w*.8);disc(c,-4,-122,7.5,I);disc(c,-4,-122,5,Q.red);disc(c,2,-66,7,I);disc(c,2,-66,5,HK.scarf);
  Sh([[-40,-20],[-37,-38],[0,-50],[36,-42],[37,-24],[2,-36]],HK.gold);for(const[a,b]of[[-28,-31],[-14,-37],[18,-37],[30,-32]])disc(c,a,b,2.7,Q.cream);disc(c,3,-42,6.4,I);disc(c,3,-42,4.4,Q.red);disc(c,-33,-20,11,I);disc(c,-33,-20,8.4,HK.gold);disc(c,-33,-20,3.4,Q.red)}
hanuHead=(c,t,o)=>{c.save();c.scale(.52,.52);c.translate(8,-38);mHead(c,o);c.restore()};
drawHanuman=(c,o)=>{const t=o.t,k=clamp((o.vy||0)/430,-1,1),I=Q.ink,w=3,sk=HK.skin,s2=HK.dark,Sh=(p,f)=>shape(c,p,f,I,w),L=(p,W,f)=>limb(c,p,W,f,I,w),sw=Math.sin(t*3),fl=Math.sin(t*7)*3;
  c.save();c.scale(.49,.49);c.translate(-8,8);
  /* tail */
  L([[-52,2],[-120,-6],[-178,-58],[-176,-138],[-112,-178],[-58,-150],[-66,-108],[-98,-112]].map(([x,y],i)=>[x+Math.sin(t*3.4-i*.8)*i*1.3,y+Math.sin(t*4.2-i*.9)*i*1.8+k*i*6]),[20,17,15,14,13,12,12,16],sk);
  const rib=(x,y,n,d,ph,W)=>Array.from({length:n},(_,i)=>[x-i*d,y-i*3+Math.sin(t*7.5-i*.95+ph)*i*3.4+k*i*3]);
  L(rib(20,-46,7,42,1.4),[14,22,24,24,22,20,6],HK.scarfD);
  /* far arm and mace */
  c.save();c.translate(20,-84);c.rotate(-2.62+sw*.04);Sh([[-34,-4],[40,-5],[96,-5],[96,5],[40,5],[-34,4]],HK.gold);Sh([[92,-14],[108,-34],[138,-40],[166,-26],[176,0],[166,26],[138,40],[108,34],[92,14]],HK.gold);for(const q of[-20,0,20])line(c,[[98,q*.6],[136,q*1.35],[172,q*.5]],I,2.2);Sh([[174,-10],[190,-7],[206,0],[190,7],[174,10]],Q.red);c.restore();
  L([[52,-34],[8,-46],[22,-86]],[30,25,17],s2);Sh([[10,-92],[26,-98],[36,-88],[32,-76],[16,-74]],s2);
  /* legs */
  const f1=k*12+fl,f2=k*10-fl;
  L([[-34,16],[-120,34+f1*.5],[-206,20+f1]],[46,31,18],s2);Sh([[-200,9],[-226,8],[-264,20],[-268,30],[-232,33],[-202,30]].map(p=>[p[0],p[1]+f1]),s2);Sh([[-208,7],[-195,9],[-197,32],[-210,31]].map(p=>[p[0],p[1]+f1]),HK.gold);
  L([[-26,24],[52,72],[-42,92+f2]],[56,40,20],sk);Sh([[-38,81],[-64,76],[-102,85],[-108,95],[-72,102],[-38,102]].map(p=>[p[0],p[1]+f2]),sk);Sh([[-48,79],[-35,79],[-33,104],[-46,104]].map(p=>[p[0],p[1]+f2]),HK.gold);
  Sh([[-60,-6],[-28,-20],[20,-30],[52,-58],[86,-56],[98,-32],[92,-4],[64,12],[20,16],[-14,34],[-52,34],[-68,16]],sk);
  /* dhoti with its woven dots */
  Sh([[-10,-26],[8,0],[6,24],[34,44],[70,62],[70,84],[44,92],[2,78],[-26,60],[-62,58],[-112,56+f1*.4],[-128,40+f1*.5],[-112,22],[-70,-6],[-40,-20]],HK.cloth);
  for(const[x,y]of[[-20,2],[-40,14],[-62,12],[-80,28],[-52,36],[-26,36],[-100,42],[-2,48],[18,62],[44,74],[-10,18]]){disc(c,x,y,3.6,Q.goldL)}line(c,[[-16,-18],[-50,8],[-96,26]],HK.clothD,2.6);line(c,[[-10,6],[-40,24],[-74,50]],HK.clothD,2.6);
  Sh([[-8,-28],[6,-26],[14,2],[10,26],[-2,24],[-2,0]],HK.gold);
  Sh([[6,20],[22,36],[14+fl,66],[22+fl*1.6,102],[8+fl*1.6,96],[-4+fl*1.6,112],[-6+fl,70],[-4,30]],HK.scarf);
  line(c,[[62,-54],[58,-26],[84,-10],[98,-26]],I,9);line(c,[[62,-54],[58,-26],[84,-10],[98,-26]],HK.goldL,4.6);
  along([[52,-52],[34,-10],[60,14+fl*.5],[92,-6]],9).forEach(([x,y],i)=>{disc(c,x,y,9.4,I);disc(c,x,y,7,i%2?'#e8811f':'#fff0c8')});
  L(rib(72,-56,8,38,0),[16,20,26,28,28,26,22,7],HK.scarf);for(const q of rib(72,-56,8,38,0).slice(2,7))disc(c,q[0],q[1],3.4,Q.goldL);
  /* near arm */
  const r=sw*3-k*14;L([[78,-36],[134,-14+r*.4],[206,-52+r]],[36,28,16],sk);c.save();c.translate(0,r);
  Sh([[198,-46],[196,-66],[206,-90],[214,-92],[216,-78],[222,-94],[230,-92],[227,-76],[236,-86],[242,-81],[234,-66],[246,-68],[248,-62],[230,-50],[212,-40]],sk);disc(c,218,-62,6.4,Q.red);Sh([[189,-60],[201,-65],[212,-43],[199,-37]],HK.gold);c.restore();Sh([[96,-43],[111,-37],[102,-10],[87,-16]],HK.gold);
  c.save();c.translate(104,-88+sw*1.2);c.rotate(.04-k*.08);c.scale(1.22,1.22);mHead(c,{blink:(t%3.7)>3.55?.1:1,w:2.6});c.restore();c.restore()};

/* ---------- places ---------- */
const curl=(c,x,y,s,d,col)=>{c.save();c.translate(x,y);c.scale(d*s,s);c.strokeStyle=col;c.lineCap='round';c.lineWidth=4.4/s;c.beginPath();c.moveTo(-70,20);c.bezierCurveTo(-60,-30,0,-46,26,-14);c.bezierCurveTo(44,14,8,34,-4,14);c.bezierCurveTo(-10,0,8,-8,12,2);c.stroke();c.lineWidth=2/s;c.beginPath();c.moveTo(-54,24);c.bezierCurveTo(-44,-12,-6,-26,8,-14);c.stroke();c.restore()};
function mTree(x,X,Y,s,r,P){x.save();x.translate(X,Y);x.scale(s,s);limb(x,[[0,14],[2,-20],[0,-60]],[9,7,4],'#6a3d26',Q.ink,2.4);const lf=mix(Q.leaf,P.ground,.12);for(const f of[2.4,0])for(const[a,b,R]of[[-20,-58,24],[20,-60,25],[0,-84,27],[-2,-54,20]])disc(x,a,b,R+f,f?Q.ink:lf);for(let i=0;i<24;i++){const a=r()*TAU,d=r()*34;x.save();x.translate(Math.cos(a)*d*1.05,-68+Math.sin(a)*d*.9);x.rotate(a);disc(x,0,0,5.8,i%2?mix('#7f9a4c',P.ground,.15):'#b3bd6b',2.4);x.restore()}for(let i=0;i<5;i++)disc(x,-24+i*12,-62-(i%3)*12,3.6,Q.red);x.restore()}
/* the hill painters' rocks: soft cones leaning on each other */
function cones(x,r,w,h,cols,y0=0,sz=1){for(let y=y0,j=0;y<h+60;y+=(58+r()*22)*sz,j++){const n=Math.max(2,Math.round(w/(74*sz)));for(let i=0;i<=n;i++){const X=(i+(j%2)*.5-.25+r()*.3)*w/n,W=(44+r()*26)*sz,H=(120+r()*60)*sz,Y=y+r()*24*sz,k=cols[(i*2+j*3+(r()*2|0))%cols.length];shape(x,[[X-W,Y+H],[X-W*.72,Y+H*.42],[X-W*.3,Y+H*.1],[X,Y],[X+W*.36,Y+H*.13],[X+W*.76,Y+H*.46],[X+W,Y+H]],k,Q.ink,2.2);for(let q=1;q<4;q++)line(x,[[X-W*.34+q*9*sz,Y+H*(.12+q*.12)],[X-W*.04+q*8*sz,Y+H*(.2+q*.13)],[X+W*.12+q*7*sz,Y+H*(.36+q*.12)]],mix(k,Q.ink,.38),1.7)}}}
paintRock=(P0,w,h,seed,q,o={})=>{const P=MP[Math.max(0,PAL.indexOf(P0))],r=rng(seed),m=o.flat?130:64,c=cnv((w+m*2)*q,(h+m)*q),x=c.getContext('2d');x.scale(q,q);x.translate(m,m);
  const L=[],R=[],n=Math.ceil(h/34);for(let i=0;i<=n;i++){const y=i/n*h,k=o.flat?1:Math.min(1,.36+Math.pow(y/150,.7)*.64),j=o.flat?20:9;L.push([w*(.5-.5*k)+(r()-.5)*j,y+6]);R.push([w*(.5+.5*k)+(r()-.5)*j,y+6])}
  const pts=[...(o.flat?[[w*.25,-4],[w*.5,3],[w*.75,-3]]:[[w*.5,-8]]),...R,...L.reverse()];const cols=o.gold?['#f0c04a','#f6d774','#dfa032','#f3cd62']:o.cracks?['#3b3a5c','#4c4468','#2f3452']:P.hill;
  shape(x,pts,cols[0]);x.save();spline(x,pts,true);x.clip();cones(x,r,w,h,cols,o.flat?-26:-4,o.flat?1.1:clamp(w/110,.85,1.3));
  if(o.flat){x.fillStyle=mix(Q.leaf,P.ground,.25);x.beginPath();x.moveTo(-40,-30);x.lineTo(w+40,-30);for(let i=20;i>=0;i--)x.quadraticCurveTo((i+.5)/20*w,30+r()*10,i/20*w,15);x.fill();x.strokeStyle=Q.ink;x.lineWidth=2.2;x.stroke();for(let i=0;i<w/16;i++){const a=r()*w,b=2+r()*12;line(x,[[a,b+6],[a+2,b-3]],'#b3bd6b',2)}}
  if(o.cracks)for(let i=0;i<h/44;i++){let a=w*(.1+r()*.8),y=r()*h;const p=[[a,y]];for(let j=0;j<5;j++){a+=(r()-.5)*50;y+=12+r()*18;p.push([a,y])}line(x,p,Q.ink,9);line(x,p,Q.red,6.4);line(x,p,Q.goldL,2.8)}
  x.restore();shape(x,pts,null,Q.ink,3.2);
  if(o.flat){for(const[a,s]of[[.08,1],[.2,.8],[.9,.9]])mTree(x,w*a,4,s,r,P)}else if(!o.bare&&!o.cracks){mTree(x,w*.5,-1,.52,r,P);if(w>120)mTree(x,w*.68,20,.42,r,P)}
  c.m=m;c.w0=w;c.h0=h;return c};
/* Kirtimukha, painted like a temple gate */
paintJaw=(P0,up,q)=>{const w=236,h=up?1000:720,m=60,c=cnv((w+m*2)*q,(h+m*2)*q),x=c.getContext('2d'),I=Q.ink,A='#28594f',B='#3f8070',s=up?-1:1;x.scale(q,q);x.translate(m+w/2,up?m+h:m);
  const both=f=>{for(const d of[-1,1]){x.save();x.scale(d,1);f(x,d);x.restore()}},box=(y0,hh,f)=>{const a=s*y0,b=s*(y0+hh);x.fillStyle=f;x.fillRect(-112,Math.min(a,b),224,hh);x.strokeStyle=I;x.lineWidth=2.6;x.strokeRect(-112,Math.min(a,b),224,hh)};
  box(0,h,B);const F=up?238:136;
  for(let y=F,j=0;y<h;y+=0){const k=j++%4;if(k==0){box(y,22,Q.gold);for(let i=0;i<11;i++)disc(x,-100+i*20,s*(y+11),4,Q.red);y+=22}
    else if(k==1){box(y,62,Q.cream);for(let i=0;i<5;i++){const X=-88+i*44,Y=s*(y+31);shape(x,[[X,Y-25],[X+16,Y],[X,Y+25],[X-16,Y]],i%2?Q.red:Q.green,I,2);disc(x,X,Y,4,Q.goldL)}y+=62}
    else if(k==2){box(y,22,Q.gold);y+=22}else{box(y,84,Q.red);for(let i=0;i<4;i++){const X=-84+i*56,Y=s*(y+42);for(let p=0;p<8;p++){x.save();x.translate(X,Y);x.rotate(p*TAU/8);shape(x,[[6,0],[14,-6],[24,0],[14,6]],Q.goldL,I,1.4);x.restore()}disc(x,X,Y,6,I);disc(x,X,Y,4,Q.cream)}y+=84}}
  shape(x,[[-122,s*30],[-126,0],[-60,-s*7],[0,-s*2],[60,-s*7],[126,0],[122,s*30],[0,s*22]],'#7d1f1c',I,3);
  const f=up?[-98,-58,-20,20,58,98]:[-78,-39,0,39,78];f.forEach(a=>{const g=up?Math.abs(a)==58:Math.abs(a)==78,l=g?46:27,z=g?14:12;shape(x,[[a-z,s*5],[a-z*.6,-s*l*.55],[a+(a>0?-2:2),-s*l],[a+z*.6,-s*l*.55],[a+z,s*5]],'#fff6de',I,2.4)});
  limb(x,[[-128,s*20],[-64,s*18],[0,s*28],[64,s*18],[128,s*20]],[22,27,25,27,22],Q.red,I,2.8);for(let i=-5;i<6;i++)disc(x,i*21,s*(20+(5-Math.abs(i))*1),3.4,Q.goldL);
  if(up){both(x=>{shape(x,[[14,-62],[34,-76],[52,-64],[56,-48],[30,-42],[12,-46]],A,I,2.4);disc(x,36,-54,8,I,5)});shape(x,[[-20,-54],[-13,-100],[0,-112],[13,-100],[20,-54],[0,-42]],Q.gold,I,2.6);
    both((x,d)=>{disc(x,68,-108,37,I,33);disc(x,68,-108,34,Q.red,30);disc(x,68,-108,28,'#fff6de',24);disc(x,68-d*3,-105,13,I,15);
      limb(x,[[14,-126],[50,-154],[96,-148],[120,-122]],[8,24,20,6],Q.gold,I,2.6);for(let i=0;i<4;i++)line(x,[[34+i*20,-158+Math.abs(i-1.4)*3],[38+i*20,-141+Math.abs(i-1.4)*3]],I,2);
      limb(x,[[60,-172],[88,-212],[124,-214],[134,-186],[114,-180]],[30,26,20,14,6],Q.goldL,I,2.6);limb(x,[[104,-70],[126,-64],[128,-42],[110,-40]],[14,16,13,5],Q.gold,I,2.2)});
    shape(x,[[0,-214],[19,-184],[0,-152],[-19,-184]],Q.red,I,2.6);disc(x,0,-183,6,Q.goldL)
  }else{both(x=>{limb(x,[[20,58],[36,84],[24,106],[8,96]],[22,20,14,5],Q.goldL,I,2.6);limb(x,[[70,50],[94,78],[88,108],[66,102]],[26,22,15,5],Q.goldL,I,2.6)});limb(x,[[0,54],[0,92],[0,124]],[26,22,4],Q.goldL,I,2.6)}
  c.lip=up?m+h:m;c.wU=w+m*2;c.hU=h+m*2;return c};
paintStormCloud=(P0,seed,q)=>{const w=230,h=150,c=cnv(w*q,h*q),x=c.getContext('2d'),B='#2c3350';x.scale(q,q);const l=seed%2?[[46,92,30],[86,66,40],[132,58,42],[176,82,36],[120,98,36],[196,102,22]]:[[40,98,26],[74,74,36],[116,50,40],[158,70,42],[190,94,30],[116,100,34]];
  for(const f of[3.2,0])for(const[a,b,R]of l)disc(x,a,b,R+f,f?Q.ink:B);curl(x,92,72,.62,1,Q.cream);curl(x,150,66,.62,-1,Q.cream);curl(x,74,104,.42,1,Q.cream);curl(x,172,100,.46,-1,Q.cream);curl(x,120,112,.4,1,Q.cream);return c};
/* golden houses, as flat as folded paper */
const wall_=(x,a,b,w,h,f,l=2.4)=>{x.fillStyle=f;x.fillRect(a,b,w,h);x.strokeStyle=Q.ink;x.lineWidth=l;x.strokeRect(a,b,w,h)},arch_=(x,a,b,w,h,f)=>{x.beginPath();x.moveTo(a,b+h);x.lineTo(a,b+h*.42);x.quadraticCurveTo(a+w*.08,b+h*.1,a+w/2,b);x.quadraticCurveTo(a+w*.92,b+h*.1,a+w,b+h*.42);x.lineTo(a+w,b+h);x.closePath();x.fillStyle=f;x.fill();x.strokeStyle=Q.ink;x.lineWidth=2;x.stroke()};
const merl_=(x,a,b,w)=>{for(let i=0;i<w-6;i+=17)arch_(x,a+i,b-17,15,18,Q.cream)};
function pav_(x,a,b,w,h,f,dome){wall_(x,a,b,w,h,f);const n=Math.max(1,w/38|0);for(let i=0;i<n;i++)arch_(x,a+7+i*(w-8)/n,b+14,(w-8)/n-9,h-22,i%2?Q.indigo:Q.red);wall_(x,a-7,b-9,w+14,10,Q.cream);if(dome){shape(x,[[a+w*.12,b-9],[a+w*.06,b-34],[a+w*.3,b-58],[a+w*.5,b-82],[a+w*.7,b-58],[a+w*.94,b-34],[a+w*.88,b-9]],dome,Q.ink,2.4);line(x,[[a+w/2,b-80],[a+w/2,b-104]],Q.ink,3);disc(x,a+w/2,b-100,5,Q.goldL)}}
function mLanka(x){pav_(x,200,30,96,84,'#e9bd55',Q.gold);pav_(x,70,80,76,70,Q.cream,Q.red);pav_(x,310,70,90,90,Q.cream,Q.red);pav_(x,150,120,150,76,'#e9bd55');wall_(x,0,192,420,74,Q.gold);merl_(x,0,192,420);for(let i=0;i<9;i++)arch_(x,18+i*44,212,24,42,i%2?Q.red:'#7c4a1c');wall_(x,-50,262,520,86,'#d99a2e');merl_(x,-50,262,520);arch_(x,120,276,64,72,Q.red);arch_(x,134,292,36,56,Q.ink);for(const X of[-34,20,70,220,280,340,400])arch_(x,X,290,26,40,Q.indigo)}
const fish_=(x,X,Y,s,a,col)=>{x.save();x.translate(X,Y);x.rotate(a);x.scale(s,s);shape(x,[[-46,0],[-70,-20],[-64,0],[-70,20]],Q.red,Q.ink,2.4);shape(x,[[-48,0],[-14,-20],[26,-16],[48,0],[26,14],[-14,18]],col,Q.ink,2.4);for(let i=0;i<4;i++){x.beginPath();x.arc(-30+i*14,0,11,-1.1,1.1);x.strokeStyle=Q.ink;x.lineWidth=1.6;x.stroke()}disc(x,32,-4,5,Q.cream);disc(x,33,-4,2.6,Q.ink);x.restore()};
/* flat ground with the unevenness of hand-ground colour, and the light in it */
function mGround(x,P,w,top,bot,r){x.fillStyle=P.ground;x.fillRect(0,top,w,bot-top);const n=w*(bot-top)/1500;for(let i=0;i<n;i++){x.globalAlpha=.07+r()*.07;disc(x,r()*w,top+r()*(bot-top),50+r()*150,r()>.5?P.warm:P.deep,5+r()*12)}x.globalAlpha=1}
function mSun(x,P,X,Y,R){x.save();x.translate(X,Y);if(P.sun){for(let i=0;i<32;i++){x.rotate(TAU/32);shape(x,[[R*.97,-R*.075],[R*(i%2?1.5:1.28),0],[R*.97,R*.075]],i%2?Q.red:Q.goldL,Q.ink,1.8)}disc(x,0,0,R+2.4,Q.ink);disc(x,0,0,R,Q.goldL);disc(x,0,0,R*.8,Q.red);disc(x,0,0,R*.75,Q.goldL)}
  else{disc(x,0,0,R+2.4,Q.ink);disc(x,0,0,R,'#f0e5c8');for(let i=0;i<3;i++){x.beginPath();x.arc(0,0,R*(.9-i*.09),.6,2.4);x.strokeStyle='#a89a80';x.lineWidth=2;x.stroke()}}x.restore()}
/* water: strands that part, cross and coil. seamless over W */
function mSea(P,W,h,q,seed,k){const r=rng(seed),c=cnv(W*q,h*q),x=c.getContext('2d');x.scale(q,q);const col=mix(P.sea[0],P.sea[1],k),A=lerp(3,9,k),a=r()*TAU,b=r()*TAU,n1=3+(r()*2|0),n2=7+(r()*3|0),gp=lerp(3.4,7.4,k),Y=(X,j)=>A*1.7+4+j*gp+Math.sin(X/W*TAU*n1+a)*A*(1-j*.05)+Math.sin(X/W*TAU*n2+b)*A*.45*(1-j/7);
  x.beginPath();x.moveTo(0,h);for(let X=0;X<=W;X+=8)x.lineTo(X,Y(X,0));x.lineTo(W,h);x.fillStyle=col;x.fill();
  for(let j=0;j<5;j++){x.beginPath();for(let X=0;X<=W;X+=8)x.lineTo(X,Y(X,j));x.strokeStyle=Q.cream;x.globalAlpha=j?.42-j*.05:.9;x.lineWidth=j?lerp(.9,1.5,k):lerp(1.4,3,k);x.stroke()}x.globalAlpha=1;
  const m=Math.round(lerp(9,4,k));for(let i=0;i<m;i++){const X=(i+.3+r()*.4)*W/m,R=lerp(7,23,k),y=Y(X,2);x.save();x.translate(X,y+R*.2);x.scale(r()>.5?1:-1,1);disc(x,0,0,R*1.05,col,R*.8);x.beginPath();for(let t=0;t<14;t+=.3){const u=R*(1-t/15);x.lineTo(Math.cos(t)*u,Math.sin(t)*u*.74)}x.strokeStyle=Q.cream;x.lineWidth=lerp(1.2,2.4,k);x.stroke();x.restore()}return c}
function mSmall(q){const mk=(s,f)=>{const c=cnv(s*q,s*q),x=c.getContext('2d');x.scale(q,q);x.translate(s/2,s/2);f(x);c.s=s;return c},I=Q.ink;
  return{flower:mk(64,x=>{for(const f of[2.4,0])for(let k=0;k<11;k++){const a=k*TAU/11;disc(x,Math.cos(a)*17,Math.sin(a)*17,7+f,f?I:k%2?'#d8431c':'#ec6a1e')}disc(x,0,0,15,'#f6b02c');for(let k=0;k<9;k++){const a=k*TAU/9;line(x,[[Math.cos(a)*6,Math.sin(a)*6],[Math.cos(a)*14,Math.sin(a)*14]],'#c4541a',1.8)}disc(x,0,0,6,Q.cream);disc(x,0,0,3,Q.red)}),
  lotus:mk(120,x=>{const p=(a,l,w,f)=>{x.save();x.translate(0,20);x.rotate(a);shape(x,[[0,0],[-w,-l*.45],[-w*.5,-l*.82],[0,-l],[w*.5,-l*.82],[w,-l*.45]],f,I,2.6);line(x,[[0,-l*.25],[0,-l*.75]],Q.red,1.6);x.restore()};for(const a of[-1.35,1.35])p(a,42,11,'#e8b840');for(const a of[-.95,.95])p(a,48,12,'#f6d774');for(const a of[-.5,.5])p(a,52,13,'#f0c04a');p(0,56,14,'#fff0b4');shape(x,[[-24,20],[0,26],[24,20],[14,31],[-14,31]],Q.green,I,2.6)}),
  diya:mk(96,x=>{shape(x,[[4,10],[-10,-4],[-2,-22],[5,-38],[13,-20],[17,-2]],'#e8501e',I,2.6);shape(x,[[4,8],[-3,-4],[5,-20],[11,-3]],Q.goldL);shape(x,[[-24,6],[0,12],[26,1],[18,22],[0,28],[-16,22]],Q.red,I,2.8);for(let i=0;i<4;i++)disc(x,-12+i*8,18-(i%3)*1,2.4,Q.goldL)}),
  orb:mk(80,x=>{disc(x,0,0,20,I);disc(x,0,0,17,'#5a9a5c');disc(x,0,0,9,Q.cream);disc(x,0,0,5,Q.green)}),fire:mk(90,x=>{disc(x,0,0,20,I);disc(x,0,0,17,'#e8501e');disc(x,0,0,9,Q.goldL)}),
  petal:mk(20,x=>{shape(x,[[-7,0],[0,-4],[7,-1],[1,4]],'#e8811f',I,1)})}}
Object.assign(World.prototype,{
  build(ci,v,S){const q=clamp(S,.8,1.7),key=[ci,Math.round(v.w),Math.round(v.top),q.toFixed(2)].join();if(key==this.key)return;this.key=key;this.q=q;this.ci=ci;const M=this.M=MP[ci],P=this.P=PAL[ci],r=rng(40+ci);
    const sk=this.sky=cnv(v.w*q,(HORIZON+20-v.top)*q);{const x=sk.getContext('2d');x.scale(q,q);x.translate(0,-v.top);mGround(x,M,v.w,v.top,HORIZON+20,r);if(!M.sun)for(let i=0;i<v.w/9;i++){const X=r()*v.w,Y=v.top+r()*(HORIZON-v.top);for(let k=0;k<4;k++)disc(x,X+Math.cos(k*1.57)*2.4,Y+Math.sin(k*1.57)*2.4,1.3,Q.cream)}mSun(x,M,M.sx*v.w,M.sy,M.sr)}
    this.bh=v.tall?190:112;const bw=1500,bc=this.band=cnv(bw*q,this.bh*q);{const x=bc.getContext('2d'),h=this.bh;x.scale(q,q);x.beginPath();x.moveTo(0,0);x.lineTo(bw,0);x.lineTo(bw,h-34);const n=14;for(let i=n;i>0;i--)x.quadraticCurveTo((i-.5)*bw/n,h+(i*37%3)*6-8,(i-1)*bw/n,h-34);x.closePath();x.fillStyle=M.band;x.fill();x.strokeStyle=Q.ink;x.lineWidth=2.6;x.stroke();for(let i=0;i<n;i++)for(let y=h-48,j=0;y>10;y-=54,j++)curl(x,(i+.5+(j%2)*.5)*bw/n%bw,y,.62+(i*7%5)*.05,(i+j)%2?1:-1,mix(Q.cream,M.band,.12+j*.12))}
    /* far shore: small cones, trees, a shrine here and there */
    const fw=2200,fh=150,fc=this.far=cnv(fw*q,fh*q);{const x=fc.getContext('2d');x.scale(q,q);const pal=M.hill.map(k=>mix(k,M.ground,.34));for(let g=0;g<4;g++){const X0=140+g*560+r()*120,W=230+r()*170;for(let i=0;i<9;i++){const u=((i*.618)%1),X=X0+(u-.5)*W,h=(50+r()*58)*(1-Math.abs(u-.5)),w=34+r()*22;shape(x,[[X-w,fh],[X-w*.6,fh-h*.55],[X,fh-h],[X+w*.6,fh-h*.5],[X+w,fh]],pal[(i+g)%4],mix(Q.ink,M.ground,.25),1.6);line(x,[[X-w*.2,fh-h*.75],[X+w*.1,fh-h*.5],[X+w*.2,fh-h*.2]],mix(pal[(i+g)%4],Q.ink,.35),1.2);if(i%3==0)mTree(x,X,fh-h*.9,.26+r()*.12,r,M)}if(g%2==0){x.save();x.translate(X0+W*.36,fh-50);x.scale(.42,.42);pav_(x,0,30,96,84,Q.cream,g?Q.red:Q.gold);x.restore()}}}
    this.sea=Array.from({length:7},(_,i)=>{const k=i/6,h=[34,44,56,70,84,96,150][i];return{k,h,c:mSea(M,1200,h,q,70+i+ci*9,k)}});
    this.rocks=[96,118,150,132].map((w,i)=>paintRock(P,w,640,61+i+ci*9,q));this.jawU=paintJaw(P,1,q);this.jawD=paintJaw(P,0,q);this.wall=paintRock(P,150,620,83+ci,q,{cracks:1,bare:1});this.main=ci==1?paintRock(P,620,460,97,q*.9,{gold:1}):null;this.storm=[91,92].map(i=>paintStormCloud(P,i,q));this.tower=paintTower(P,q);
    this.lanka=ci>=4?paintLanka(P,q):null;this.houses=ci==5?[0,1,2,3].map(i=>paintHouse(P,q,i)):null;this.roofs=ci==5?paintRoofs(P,q):null;
    if(!this.small||this.smallQ!=q){this.small=mSmall(q);this.smallQ=q}
    /* handmade paper over everything */
    if(!this.paper){const n=512,p=this.paper=cnv(n,n),x=p.getContext('2d'),d=x.createImageData(n,n),R=rng(3);for(let i=0;i<n*n;i++){const y=i/n|0,a=R(),z=a>.5;d.data[i*4]=d.data[i*4+1]=z?255:40;d.data[i*4+2]=z?230:20;d.data[i*4+3]=Math.abs(a-.5)*30+(y%4==0?4:0)}x.putImageData(d,0,0)}
    this.vig=cnv(v.w*q,(v.bot-v.top)*q);{const x=this.vig.getContext('2d');x.fillStyle=x.createPattern(this.paper,'repeat');x.fillRect(0,0,9999,9999)}},
  back(c,v,cam,t,near=0){const P=this.M;c.drawImage(this.sky,0,v.top,v.w,HORIZON+20-v.top);
    /* cranes */
    for(let i=0;i<7;i++){const X=((i%4*46+(i>>2)*30+900-(cam*.1+t*9))%(v.w+700)+v.w+700)%(v.w+700)-200,Y=170+Math.abs(i-3)*17+Math.sin(t+i)*4,f=Math.sin(t*5+i)*9;shape(c,[[X-13,Y],[X-3,Y-3],[X+15,Y-2],[X+3,Y+3]],Q.cream,Q.ink,1.3);shape(c,[[X-4,Y-1],[X-9,Y-11-f],[X+4,Y-1]],Q.cream,Q.ink,1.3)}
    this.strip(c,this.band,1500,this.bh,cam*.03+t*4,(v.tall?v.top:-46),v);if(!v.tall&&v.top<-46){c.fillStyle=P.band;c.fillRect(0,v.top,v.w,-46-v.top+1)}
    this.strip(c,this.far,2200,150,cam*.085,HORIZON-138,v);if(this.lanka){const s=lerp(.42,1.05,near),w=1500*s,h=560*s;c.drawImage(this.lanka,lerp(v.w*.62,v.w*.5,near)-w*.5+lerp(90,0,near),HORIZON+16-h+60*s,w,h)}this.rowsM(c,v,cam,t,0,5)},
  rowsM(c,v,cam,t,a,b){for(let i=a;i<b;i++){const o=this.sea[i];this.strip(c,o.c,1200,o.h,cam*lerp(.12,1,Math.pow(o.k,1.3))+t*lerp(3,14,o.k)+i*317,this.rowY(i)-8-o.k*12+Math.sin(t*1.3+i*1.9)*lerp(.6,4.5,o.k),v);
    if(i==2||i==3)for(let n=0;n<3;n++){const pr=i==2?.34:.55,sp=v.w+500,X=((n*sp/3+i*190-cam*pr+t*16)%sp+sp)%sp-150,y=this.rowY(i)+(i==2?25:34)+Math.sin(t*1.4+n*2+i)*4;fish_(c,X,y,i==2?.3:.42,Math.sin(t*1.1+n)*.12,['#d8a54a',Q.cream,'#d79a8c'][(n+i)%3])}}},
  front(c,v,cam,t){this.rowsM(c,v,cam,t,5,7);const o=this.sea[6];c.fillStyle=this.M.sea[1];for(let y=SEA+120,i=0;y<v.bot;y+=74,i++){this.strip(c,o.c,1200,o.h,cam*(1.08+i*.08)+t*16+i*431,y+Math.sin(t+i)*5,v)}
    if(this.roofs&&G.mode!='ending'){const E=G.mode=='card'?1e9:G.edge-cam;if(E>0){c.save();c.beginPath();c.rect(0,-900,E,3000);c.clip();this.strip(c,this.roofs,1600,230,cam,SEA-62,v);c.restore()}}},
  foam(c,x,w,t){c.save();c.strokeStyle=Q.cream;c.lineCap='round';for(let j=0;j<3;j++){c.globalAlpha=.95-j*.28;c.lineWidth=3-j*.7;c.beginPath();const n=Math.max(4,w/26|0),W=w*(1.1+j*.16);for(let i=0;i<n;i++){const a=x-W/2+i*W/n;c.moveTo(a,SEA+4+j*7);c.quadraticCurveTo(a+W/n/2,SEA-7+j*7+Math.sin(t*3+i)*2,a+W/n,SEA+4+j*7)}c.stroke()}c.restore()}});

/* ---------- things in the air ---------- */
const ent0=drawEnt;drawEnt=(c,e,t)=>{const x=e.x-G.cam;if(x<-460||x>v.w+520)return;
  if(e.k=='jaw'){const g=(e.gap==null?350:e.gap)/2,U=W.jawU,D=W.jawD,sh=e.go&&!e.shut?Math.sin(t*46)*1.6:0,a=clamp(1-g/175,0,1);shadowBlob(c,x-20,150,.3);
    c.fillStyle='#5a1714';c.globalAlpha=.82;c.fillRect(x-100,e.y-g-30,200,g*2+60);c.globalAlpha=1;c.save();c.beginPath();c.rect(x-100,e.y-g-10,200,g*2+20);c.clip();for(let i=0;i<4;i++)flame(c,x-66+i*44,e.y+g+30,60+90*a+i%2*18,38,t,i*2);c.restore();
    c.drawImage(U,x-U.wU/2+sh,e.y-g-U.lip,U.wU,U.hU);c.drawImage(D,x-D.wU/2-sh,e.y+g-D.lip,D.wU,D.hU);if(e.go&&!e.shut&&Math.random()<.5)P_({k:'spark',x:e.x+(Math.random()-.5)*220,y:e.y-g,vx:0,vy:60,g:500,l:1,m:.7,r:4,col:Q.goldL});return}
  if(e.k=='wall'){shadowBlob(c,x-20,110,.28);rockAt(c,W.wall,x,e.top,SEA-e.top);return}
  if(e.k=='storm'){const s=1+Math.sin(t*1.3+e.x)*.02;c.drawImage(W.storm[e.v||0],x-122*s,e.y-84*s,244*s,159*s);if(e.fl>0){const p=[];let a=x-10,b=e.y+34;p.push([a,b]);for(let i=0;i<5;i++){a+=Math.sin(e.x+i*4.7)*19;b+=17;p.push([a,b])}for(const[k,l]of[[Q.ink,10],[Q.red,7],[Q.goldL,3.4]]){c.strokeStyle=k;c.lineWidth=l;c.lineJoin='miter';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}}return}
  ent0(c,e,t)};
drawWinds=(c,t)=>{for(const e of G.ents){if(e.k!='wind'||e.dead)continue;const x0=e.x-e.w/2-G.cam;if(x0>v.w+60||x0+e.w<-60)continue;c.save();c.lineCap='round';const a=Math.max(0,-x0-40),b=Math.min(e.w,v.w-x0+40),Y=(u,o)=>windY(e,u)+o*Math.min(1,u/140,(e.w-u)/140)+Math.sin(u*.012+o*.05-t*3)*4;
  const path=o=>{c.beginPath();for(let u=a;u<=b;u+=22)c.lineTo(x0+u,Y(u,o));c.stroke()};
  for(const o of[-46,46]){c.strokeStyle=Q.ink;c.lineWidth=6;path(o);c.strokeStyle=Q.cream;c.lineWidth=3.4;path(o)}
  for(let i=0;i<4;i++){c.setLineDash([90+i*20,70]);c.lineDashOffset=-t*(480+i*60);c.strokeStyle=i%2?Q.green:Q.cream;c.lineWidth=2.4;path(-27+i*18)}c.setLineDash([]);
  /* coils that roll along the edges */
  for(let i=0;i<e.w/230;i++){const u=(i*230+t*150)%e.w;if(u<a+60||u>b-60||u<150||u>e.w-150)continue;const o=i%2?-46:46;c.save();c.translate(x0+u,Y(u,o));c.scale(1,i%2?-1:1);c.beginPath();for(let k=0;k<11;k+=.3){const R=17*(1-k/12);c.lineTo(Math.cos(k-1.57)*R,17+Math.sin(k-1.57)*R)}c.strokeStyle=Q.ink;c.lineWidth=6;c.stroke();c.strokeStyle=Q.cream;c.lineWidth=3.2;c.stroke();c.restore()}c.restore()}};

/* ---------- the album: every garland lays colour on a painting ---------- */
const FOLIO=60,FW=960,FH=600;
const folioArt=[
 x=>{const P=MP[0],r=rng(5);mGround(x,P,FW,0,FH,r);x.fillStyle=P.band;x.beginPath();x.moveTo(0,0);x.lineTo(FW,0);x.lineTo(FW,62);for(let i=9;i>=0;i--)x.quadraticCurveTo((i+.5)*96,100,i*96,62);x.fill();for(let i=0;i<9;i++)curl(x,50+i*108,48,.62,i%2?1:-1,Q.cream);mSun(x,P,640,168,46);
  x.save();x.translate(0,382);for(let i=0;i<6;i++)x.drawImage(mSea(P,FW,140,1,20+i,.35+i*.12),0,i*36);x.restore();fish_(x,250,500,.6,-.15,'#d8a54a');fish_(x,520,540,.6,.1,Q.cream);fish_(x,610,455,.45,-.1,'#d79a8c');
  x.save();x.translate(-60,262);cones(x,rng(8),190,100,P.hill,20,.9);x.restore();for(let i=4;i<6;i++)x.drawImage(mSea(P,FW,140,1,20+i,.35+i*.12),0,382+i*36);mTree(x,40,262,.8,r,P);mTree(x,110,276,.65,r,P);
  x.save();x.translate(742,196);x.scale(.6,.6);mLanka(x);x.restore();x.save();x.translate(690,398);cones(x,rng(4),290,10,P.hill,-6,.5);x.restore();mTree(x,730,404,.55,r,P);mTree(x,860,410,.5,r,P);x.save();x.translate(410,262);x.rotate(-.05);x.scale(1.42,1.42);drawHanuman(x,{t:1.2,vy:0});x.restore()},
 x=>{const P=MP[1],r=rng(12);mGround(x,P,FW,0,FH,r);mSun(x,P,790,120,44);for(let i=0;i<6;i++)x.drawImage(mSea(P,FW,140,1,30+i,.2+i*.12),0,330+i*30);
  const cl=paintRock(PAL[1],700,300,5,1,{flat:1});x.drawImage(cl,-60,300);mTree(x,120,392,2.2,r,P);x.save();x.translate(330,402);x.scale(1.9,1.9);drawJambavan(x,1,1);x.restore();x.save();x.translate(520,382);x.scale(1.9,1.9);drawSeated(x,1,.7);x.restore()}];
const folioC=[],folioOrd=[];
function folioImg(i){i%=folioArt.length;if(folioC[i])return folioC[i];const f=cnv(FW,FH),x=f.getContext('2d');folioArt[i](x);const B=20;x.fillStyle=Q.red;for(const a of[[0,0,FW,B],[0,FH-B,FW,B],[0,0,B,FH],[FW-B,0,B,FH]])x.fillRect(...a);x.strokeStyle=Q.goldL;x.lineWidth=4;x.strokeRect(B,B,FW-2*B,FH-2*B);x.lineWidth=2;x.strokeStyle=Q.ink;x.strokeRect(B+4,B+4,FW-2*B-8,FH-2*B-8);for(let k=0;k<FW/26;k++)for(const y of[10,FH-10])disc(x,13+k*26,y,3.4,Q.goldL);for(let k=1;k<FH/26-1;k++)for(const X of[10,FW-10])disc(x,X,13+k*26,3.4,Q.goldL);
  /* the painter's under-drawing: only the line shows through a wash of paper */
  const g=cnv(FW,FH),y=g.getContext('2d');y.drawImage(f,0,0);const d=y.getImageData(0,0,FW,FH),p=d.data;for(let k=0;k<p.length;k+=4){const l=(p[k]*.3+p[k+1]*.55+p[k+2]*.15)/255,z=Math.pow(clamp(l*1.6,0,1),.8);p[k]=lerp(176,246,z);p[k+1]=lerp(120,234,z);p[k+2]=lerp(92,208,z)}y.putImageData(d,0,0);
  const r=rng(90+i),o=Array.from({length:FOLIO},(_,k)=>[(k%10+.5+(r()-.5)*.5)*FW/10,((k/10|0)+.5+(r()-.5)*.5)*FH/6,78+r()*18]);for(let k=o.length-1;k>0;k--){const j=r()*(k+1)|0;[o[k],o[j]]=[o[j],o[k]]}return folioC[i]={f,g,o}}
function drawFolio(c,i,n){const{f,g,o}=folioImg(i),x=c.getContext('2d');if(n>=FOLIO){x.drawImage(f,0,0,c.width,c.height);drawFolio.seal(x,c.width);return}const m=drawFolio.m||(drawFolio.m=cnv(FW,FH)),y=m.getContext('2d');y.globalCompositeOperation='source-over';y.clearRect(0,0,FW,FH);for(let k=0;k<Math.ceil(n);k++){const[X,Y,R]=o[k],s=Math.min(1,n-k);y.beginPath();for(let a=0;a<20;a++){const q=R*s*(1+.13*Math.sin(a*2.3+k)+.07*Math.sin(a*5.1+k*2));y.lineTo(X+Math.cos(a/20*TAU)*q*1.12,Y+Math.sin(a/20*TAU)*q*.95)}y.fill()}y.globalCompositeOperation='source-in';y.drawImage(f,0,0);x.drawImage(g,0,0,c.width,c.height);x.drawImage(m,0,0,c.width,c.height)}
Object.assign(TEXT.en,{album:'Album',folio:['The leap over the ocean','Jambavan reminds him'],painted:(a,b)=>`${a} of ${b} brush strokes`,strokes:n=>n==1?'1 new brush stroke':`${n} new brush strokes`,howalbum:'Every garland lays one stroke of colour. Lotuses lay four.',finished:'Finished',soonch:'Being painted'});
Object.assign(TEXT.hi,{album:'चित्रावली',folio:['समुद्र पर छलांग','जाम्बवान याद दिलाते हैं'],painted:(a,b)=>`${b} में से ${a} रंग भरे`,strokes:n=>`${n} नए रंग भरे`,howalbum:'हर माला एक रंग भरती है। हर कमल चार।',finished:'पूरा हुआ',soonch:'अभी बन रहा है'});

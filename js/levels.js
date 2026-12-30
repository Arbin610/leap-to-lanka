/* Each step of a chapter is [pattern, ...args]. A pattern places things from x and returns its length. */
'use strict';
const add=(k,x,y,o)=>{const e=Object.assign({k,x,y,t:0},o);G.ents.push(e);return e};
/* one trail = one garland */
let gid=0;const flowers=(x,n,f,gap=44)=>{const g=++gid;G.grp[g]={n,c:0};for(let i=0;i<n;i++)add('flower',x+i*gap,f(n>1?i/(n-1):0),{g})};
const PAT={
 hint:(x,id)=>{add('hint',x,0,{id});return 0},
 cp:x=>{add('cp',x+60,0);return 60},
 gap:(x,n)=>n,
 line:(x,n,a,b=a)=>{flowers(x,n,u=>lerp(a,b,ease(u)));return n*44+90},
 wave:(x,n,y,a,c=1)=>{flowers(x,n,u=>y+Math.sin(u*TAU*c)*a);return n*44+90},
 lotus:(x,y)=>{add('lotus',x,y);return 60},
 diya:(x,y)=>{add('diya',x,y);return 60},
 rock:(x,h,k=0)=>{add('rock',x+170,0,{h,v:k});flowers(x+40,7,u=>SEA-h-62-Math.sin(u*Math.PI)*46);return 400},
 gate:(x,h,gap,k=1)=>{add('rock',x+180,0,{h,v:k});add('storm',x+190,SEA-h-gap-48,{v:k%2});flowers(x+20,8,()=>SEA-h-gap*.5);return 460},
 clouds:(x,...ys)=>{ys.forEach((y,i)=>add('storm',x+130+i*250,y,{v:i%2}));return 130+ys.length*250},
 jaw:(x,gy,dr=0,d=0)=>{add('jaw',x+470,gy,{y0:gy,dr,sh:Math.max(74,92-d*2)});flowers(x+60,6,u=>lerp(gy>330?gy-70:gy+70,gy,ease(u)));flowers(x+640,4,()=>gy);return 900},
 wall:(x,top=200)=>{flowers(x,9,u=>400+Math.sin(u*9)*26);add('wall',x+620,0,{top});flowers(x+760,5,()=>400);return 1010},
 peaks:(x,...hs)=>{hs.forEach((h,i)=>add('rock',x+170+i*300,0,{h,v:i%4,rise:1}));flowers(x+60,hs.length*6,u=>{const i=u*(hs.length-1),a=hs[i|0],b=hs[Math.min(hs.length-1,(i|0)+1)];return SEA-lerp(a,b,i%1)-88});return 170+hs.length*300},
 spout:(x,...ps)=>{ps.forEach(([h,s],i)=>{add('spout',x+160+i*330,0,{h,s:s||0});flowers(x+60+i*330,5,()=>SEA-h-70)});return 190+ps.length*330},
 naga:(x,...hs)=>{hs.forEach((h,i)=>add('naga',x+240+i*300,0,{h}));return 260+hs.length*300},
 pool:(x,w,y=170)=>{add('pool',x+w/2+60,0,{w});flowers(x+60,Math.round(w/52),()=>y,50);return w+190},
 tower:(x,h,y=300)=>{add('tower',x+470,0,{h,a:0});flowers(x+60,6,()=>y);return 700},
 guards:(x,...ys)=>{ys.forEach((y,i)=>add('guard',x+320+i*190,y,{y0:y,s:i}));return 300+ys.length*190},
 wind:(x,w,y,a,n=1)=>{const e=add('wind',x+w/2+60,y,{w,a,n});flowers(x+190,Math.round((w-230)/62),u=>windY(e,130+u*(w-230)),62);return w+140},
 house:(x,...hs)=>{hs.forEach((h,i)=>add('house',x+150+i*225,0,{h,v:(h+i)%3}));flowers(x+60,hs.length*5,u=>{const i=u*(hs.length-1),a=hs[i|0],b=hs[Math.min(hs.length-1,(i|0)+1)];return SEA-lerp(a,b,i%1)-96});return 120+hs.length*225},
 vibhi:x=>{add('hint',x,0,{id:'vibhi'});flowers(x+120,11,u=>300-Math.sin(u*Math.PI)*190);add('house',x+460,0,{h:215,v:0,good:1});return 860},
 mainaka:x=>{flowers(x,10,u=>lerp(330,250,u));add('mainaka',x+760,0,{h:360});return 1500},
};
const LEVELS=[
 {v:345,steps:[['gap',430],['hint','rise'],['line',8,330,200],['line',8,200,440],['hint','flowers'],['wave',12,330,100],['rock',190,0],['hint','dash'],['gap',160],['clouds',300],['clouds',220,400],['rock',150,0],['rock',210,1],['wave',9,330,80],['rock',260,2],['hint','wind'],['wind',1100,300,90],['gap',80],['lotus',90],['gap',120],['hint','jaw'],['gap',150],['jaw',360],['diya',340],['cp'],['rock',230,3],['jaw',270],['gate',170,260],['gate',250,235,2],['line',8,260,430],['hint','wall'],['wall',190],['cp'],['rock',300,1],['gap',40],['lotus',560],['gap',200],['gate',200,220,3],['jaw',430],['rock',240,1],['wave',11,300,80],['gate',180,225,2],['diya',330],['cp'],['rock',310,3],['jaw',330],['clouds',200],['gate',240,220,1],['wind',1000,280,110,2],['gate',290,215,0],['wave',14,320,110,2],['rock',340,2],['jaw',220],['rock',200,1],['lotus',300],['line',12,300,200],['gap',500]]},
 {v:385,steps:[['gap',560],['wave',12,340,80],['hint','peak'],['peaks',200,280,170],['line',7,420,240],['peaks',330,220,360],['hint','spout'],['spout',[280,0]],['spout',[330,1],[240,2]],['lotus',540],['cp'],['jaw',300],['gate',260,215,1],['peaks',180,340,240,380],['wall',230],['diya',300],['spout',[380,1],[260,0],[400,2]],['cp'],['gate',310,205,2],['jaw',450,1],['peaks',400,260,410],['lotus',90],['gate',280,205,0],['jaw',360,2],['diya',260],['cp'],['peaks',240,360,180,320],['spout',[350,1],[280,2]],['wind',1200,300,130,2],['wall',210],['clouds',210,430,190],['spout',[300,2],[420,0]],['gate',230,200,3],['wave',12,300,90,2],['jaw',240,3],['lotus',250],['hint','mainaka'],['mainaka']]},
 {v:405,steps:[['gap',560],['hint','naga'],['line',8,240],['naga',250],['naga',330,260],['hint','storm'],['clouds',180,420,220],['gate',240,205,1],['lotus',560],['cp'],['naga',380,240,400],['jaw',330],['clouds',400,170,380,200],['diya',300],['wall',210],['naga',300,420],['wind',1000,260,100],['cp'],['spout',[320,1],[400,0]],['gate',320,195,2],['naga',420,280,430],['lotus',80],['jaw',230,1],['naga',360,260,380],['gate',290,200,3],['jaw',420,2],['diya',300],['cp'],['spout',[380,0],[300,2]],['clouds',420,200],['clouds',300,470,170,360],['gate',210,195,0],['naga',350,440,260,400],['lotus',330],['line',9,330],['cp'],['boss']]},
 {v:425,steps:[['gap',560],['hint','pool'],['pool',420],['line',7,190,360],['pool',520,150],['gate',270,205,1],['jaw',430],['lotus',520],['cp'],['pool',600,180],['clouds',430,210],['wall',210],['pool',380],['gate',330,195,2],['diya',240],['cp'],['naga',340,260],['wind',1000,250,80],['pool',700,160],['jaw',250,1],['spout',[380,0],[300,1]],['lotus',90],['pool',460],['gate',310,195,1],['pool',540,160],['jaw',330,2],['naga',400,300],['diya',250],['cp'],['wall',200],['pool',640,170],['peaks',220,360,260],['clouds',190,430,230],['gate',240,190,3],['pool',620,150],['lotus',300],['line',9,300],['cp'],['boss']]},
 {v:440,steps:[['gap',560],['hint','beam'],['tower',250,280],['gap',120],['tower',300,260],['hint','guards'],['guards',200,380,260],['gate',260,200,1],['lotus',540],['cp'],['tower',330,230],['jaw',360],['guards',300,180,420,300],['wall',200],['tower',280,250],['diya',250],['cp'],['gate',330,190,2],['wind',1000,280,110,2],['guards',250,430,180,350],['tower',360,200],['lotus',90],['jaw',230,1],['gate',250,190,1],['guards',220,360,280],['jaw',400,2],['diya',250],['cp'],['tower',320,250],['tower',260,280],['naga',360,280],['wall',200],['clouds',400,190,420],['tower',300,240],['guards',200,330,460,260,380],['gate',290,185,0],['lotus',280],['line',9,300],['cp'],['boss']]},
 {v:432,steps:[['gap',520],['hint','fire'],['house',150,190,170,220],['house',240,180,260,200],['cp'],['house',300,220,180,280,330],['guards',190,330],['house',240,310,200],['lotus',90],['jaw',340],['house',350,290,240,190,260],['hint','smoke'],['clouds',240,150],['house',200,260,330,380],['diya',160],['vibhi'],['cp'],['house',280,220,300,240],['wind',900,250,90],['house',200,260,170,300,220,340],['wall',210],['house',390,330,270,210],['guards',160,300,220],['jaw',300,2],['house',180,240,300,360,300,240,180],['lotus',560],['clouds',200,330,170],['cp'],['tower',330,220],['house',260,350,230,380,280],['wind',1000,220,110,2],['house',300,240,190,260,330,390],['gate',220,235,1],['diya',240],['house',340,250,360,220,300,260],['guards',180,280,210,320],['house',200,280,360,300,220,300,380,320],['lotus',130],['gap',900]]},
];
/* endless flight: harder patterns join in as you go */
function endlessStep(r,d){
  const p=[['rock',160+r()*150,r()*4|0],['gate',180+r()*140,lerp(235,150,Math.min(1,d/12)),r()*4|0],['wind',760+r()*400,250+r()*140,50+r()*70,1+(r()*2|0)],['jaw',220+r()*200,d>1?1+r()*3:0,d],['wave',12,330,90,1+(r()*2|0)]];
  if(d>.6)p.push(['peaks',180+r()*150,220+r()*180,200+r()*150],['wall',200]);if(d>1.4)p.push(['spout',[260+r()*150,0],[280+r()*130,1]],['clouds',180+r()*80,380+r()*90,200]);
  if(d>2.2)p.push(['naga',250+r()*120,330+r()*100,260]);if(d>3)p.push(['pool',380+r()*300,170]);if(d>4)p.push(['guards',200,380,260,430],['tower',260+r()*90,260]);
  const s=p[r()*p.length|0];return s}


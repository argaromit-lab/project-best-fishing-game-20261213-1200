import {SPECIES,ZONES} from './species.js';
import {anglerPose} from './angler-animation.js';
import {fishPalette} from './fish-colors.js';
import {monsterLayer} from './monster-anatomy.js';
const TAU=Math.PI*2;
const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
function path(c,points,fill,stroke=null,width=1){c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}}
function ellipse(c,x,y,rx,ry,color){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),0,0,TAU);c.fillStyle=color;c.fill();}
export function drawFish(c,f,x,y,size=80,t=0,dir=1,detail=true){
 monsterLayer(c,f,x,y,size,t,dir,false,detail);
 c.save();c.translate(x,y);c.scale(size/100*dir,size/100);c.rotate(Math.sin(t*2+f.id)*.025);const wave=Math.sin(t*3+f.id)*7,shape=f.shape;
 const [back,body,belly,accent]=fishPalette(f),col=c.createLinearGradient(0,-30,0,28);
 col.addColorStop(0,back);col.addColorStop(.4,body);col.addColorStop(.72,belly);col.addColorStop(1,back);
 c.shadowColor=body;c.shadowBlur=detail?7:2;c.lineJoin='round';
 if(shape==='ray'){
  c.beginPath();c.moveTo(42,0);c.bezierCurveTo(14,-8,-4,-58-wave,-55,-48);c.quadraticCurveTo(-25,0,-55,48);c.bezierCurveTo(-5,58+wave,15,8,42,0);c.fillStyle=col;c.fill();c.shadowBlur=0;
  c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(-28,0);c.quadraticCurveTo(-67,wave,-100,10+wave);c.stroke();ellipse(c,1,0,22,13,'#205a65');
  for(let i=0;i<7;i++){ellipse(c,-12+i*5,-8+(i%2)*16,1.8,1.8,accent);}
 }else if(shape==='jelly'){
  c.beginPath();c.arc(7,0,28,Math.PI,TAU);c.quadraticCurveTo(37,16,7,8);c.quadraticCurveTo(-22,16,-21,0);c.fillStyle=col;c.fill();c.shadowBlur=0;
  for(let i=0;i<7;i++){c.strokeStyle=i%2?col:'#92e6d4';c.lineWidth=i%2?1.2:2;c.beginPath();c.moveTo(-16+i*8,8);c.bezierCurveTo(-20+i*8+wave,30,-5+i*8-wave,45, -16+i*8+wave,65+i%3*8);c.stroke();}
 }else if(shape==='squid'){
  c.beginPath();c.moveTo(49,0);c.bezierCurveTo(28,-20,-10,-27,-22,-12);c.lineTo(-24,12);c.bezierCurveTo(-10,27,28,20,49,0);c.fillStyle=col;c.fill();path(c,[[22,-12],[0,-35],[-16,-8]],'#a4d7c1');path(c,[[22,12],[0,35],[-16,8]],'#5faaa8');c.shadowBlur=0;
  for(let i=0;i<8;i++){c.strokeStyle=col;c.lineWidth=2.2;c.beginPath();c.moveTo(-20,-11+i*3);c.bezierCurveTo(-43,-25+i*7+wave,-63,20-i*3-wave,-80-i%2*20,-17+i*5);c.stroke();}
 }else if(shape==='horse'){
  c.lineWidth=13;c.strokeStyle=col;c.beginPath();c.moveTo(17,-20);c.bezierCurveTo(-18,-49,-31,-5,-8,13);c.bezierCurveTo(23,38,-20,58,-25,34);c.bezierCurveTo(-30,17,-1,24,-9,33);c.stroke();path(c,[[10,-30],[40,-20],[38,-11],[6,-14]],col);path(c,[[-10,-15],[-33,-15],[-24,10],[0,8]],'#6dafb4');path(c,[[-12,-28],[-24,-45],[-19,-16]],col);
 }else if(shape==='shell'){
  ellipse(c,-4,0,34,30,col);c.shadowBlur=0;c.strokeStyle='#225567';c.lineWidth=3;c.beginPath();for(let a=0;a<TAU*2.5;a+=.12){const r=2+a*2;c.lineTo(-4+Math.cos(a)*r,Math.sin(a)*r*.85);}c.stroke();ellipse(c,22,11,19,10,'#c4eee1');for(let i=0;i<6;i++){c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(30,7+i*2);c.quadraticCurveTo(52+wave,i*8,59,3+i*5);c.stroke();}
 }else if(shape==='eel'||shape==='ribbon'||shape==='dragon'){
  c.beginPath();c.moveTo(54,-5);c.bezierCurveTo(28,-27,-5,12+wave,-35,-2);c.bezierCurveTo(-72,-22-wave,-100,10,-127,0);c.bezierCurveTo(-91,35,-65,2+wave,-34,17);c.bezierCurveTo(0,33+wave,30,14,54,6);c.closePath();c.fillStyle=col;c.fill();c.shadowBlur=0;
  c.strokeStyle='#e3fff3';c.lineWidth=1;c.beginPath();c.moveTo(40,-3);c.bezierCurveTo(0,-12,-21,19+wave,-63,4);c.stroke();
  if(shape==='dragon'){for(let i=0;i<7;i++)path(c,[[25-i*15,-7],[18-i*15,-32-i%2*9],[10-i*15,-2]],col);path(c,[[37,-8],[42,-33],[28,-11]],col);}
  if(shape==='ribbon'){path(c,[[33,-9],[7,-36],[-38,0]],accent+'99');}
 }else if(shape==='puffer'||shape==='disc'){
  ellipse(c,0,0,shape==='disc'?30:34,shape==='disc'?36:30,col);c.shadowBlur=0;path(c,[[-24,0],[-48,-16],[-43,16]],col);path(c,[[8,1],[-5,-9],[-12,12]],'#356d73');
  for(let i=0;i<13;i++){const a=i/13*TAU;const px=Math.cos(a)*25,py=Math.sin(a)*23;if(shape==='puffer')path(c,[[px,py],[px*1.48,py*1.48],[px+5,py+5]],col);else{c.strokeStyle='#ffe5a6';c.lineWidth=2;c.beginPath();c.moveTo(px,py);c.lineTo(px*1.28,py*1.28);c.stroke();}}
  for(let i=0;i<8;i++)ellipse(c,-17+hash(i+f.id)*34,-18+hash(i+30)*36,2.6,2.6,'#26556a');
 }else{
  let ry=shape==='whale'?24:shape==='needle'?8:shape==='shark'?19:18,rx=shape==='needle'?65:shape==='whale'?59:47;
  path(c,[[-rx+12,0],[-rx-28,-22-wave],[-rx-24,20-wave]],col);
  if(shape==='sail')path(c,[[19,-10],[-21,-62-wave],[-38,-9]],'#a2e6d9bb');
  if(shape==='crown'){for(let i=0;i<8;i++)path(c,[[-26+i*7,-8],[-34+i*9,-35-i%3*10],[-18+i*7,0]],col);for(let i=0;i<5;i++)path(c,[[-20+i*8,6],[-32+i*15,40],[-11+i*8,9]],'#b0cee599');}
  if(shape==='shark'||shape==='sturgeon'||shape==='whale')path(c,[[4,-12],[-15,-48],[-28,-11]],col);
  c.beginPath();c.moveTo(rx,0);c.bezierCurveTo(rx-12,-ry-9,-rx+5,-ry-10,-rx+9,0);c.bezierCurveTo(-rx+8,ry+5,rx-8,ry+6,rx,0);c.fillStyle=col;c.fill();c.shadowBlur=0;
  c.beginPath();c.moveTo(rx-2,3);c.bezierCurveTo(14,ry+6,-22,ry,-rx+13,1);c.quadraticCurveTo(-6,6,rx-2,3);c.fillStyle='#1c667180';c.fill();
   path(c,[[5,3],[-11,28+wave*.4],[-23,7]],accent+'bb');
  if(shape==='whale'){path(c,[[18,8],[-14,46],[-3,9]],col);for(let i=0;i<4;i++){c.beginPath();c.moveTo(24-i*6,9);c.lineTo(8-i*9,18);c.strokeStyle='#225868';c.lineWidth=1;c.stroke();}}
  if(shape==='koi'||shape==='sturgeon'){for(let i=0;i<7;i++)path(c,[[-27+i*9,-5],[-22+i*9,-12],[-17+i*9,-3],[-22+i*9,3]],accent);}
 }
 const ex=shape==='horse'?15:shape==='jelly'?15:shape==='shell'?34:shape==='puffer'||shape==='disc'?17:shape==='ray'?21:shape==='squid'?-16:shape==='needle'?49:shape==='whale'?39:32;
 if(shape!=='jelly'){ellipse(c,ex,-5,3.3,3.3,'#072936');ellipse(c,ex+.8,-6,1.1,1.1,'#f5ffdf');}
 if(shape==='angler'){
  c.strokeStyle=col;c.lineWidth=1.5;c.beginPath();c.moveTo(8,-14);c.quadraticCurveTo(28,-70,52,-37);c.stroke();c.shadowBlur=22;c.shadowColor='#d4ffab';ellipse(c,52,-36,5,5,'#efffc8');c.shadowBlur=0;path(c,[[43,3],[26,8],[35,12]],'#071f32');
 }
  if(detail&&shape!=='jelly'&&shape!=='shell'&&shape!=='horse'){
   const long=['ribbon','eel','dragon'].includes(shape),round=['puffer','disc'].includes(shape);
   c.save();c.beginPath();c.ellipse(long?-18:0,0,long?66:round?25:33,long?8:round?23:12,0,0,TAU);c.clip();
   for(let row=0;row<3;row++)for(let i=0;i<10;i++){const sx=(long?-83:-34)+i*(long?14:7)+row%2*3,sy=-8+row*8;c.strokeStyle=(i+row+f.pattern)%3===0?accent+'b0':belly+'70';c.lineWidth=.7;c.beginPath();c.arc(sx,sy,3,.15,Math.PI*.9);c.stroke();}
   c.globalAlpha=.55;c.strokeStyle=belly;c.lineWidth=1.4;c.beginPath();c.moveTo(long?-70:-25,-7);c.quadraticCurveTo(0,-13,29,-5);c.stroke();c.restore();
   for(let i=0;i<5;i++){ellipse(c,-16+i*8,Math.sin(i+f.pattern)*7,1.15,1.15,i%2?accent:belly);}
  }
  c.restore();
  monsterLayer(c,f,x,y,size,t,dir,true,detail);
}
export class OceanRenderer {
 constructor(canvas,sim){this.canvas=canvas;this.c=canvas.getContext('2d');this.sim=sim;this.w=0;this.h=0;this.particles=[];this.rings=[];this.shake=0;this.catchFlash=0;this.pointer={x:.66,y:.65};this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;this.resize();window.addEventListener('resize',()=>this.resize());}
 resize(){this.w=innerWidth;this.h=innerHeight;const dpr=Math.min(devicePixelRatio,1.5);this.canvas.width=Math.round(this.w*dpr);this.canvas.height=Math.round(this.h*dpr);this.c.setTransform(dpr,0,0,dpr,0,0);}
  burst(x,y,n=45,color='#b1ffe4'){for(let i=0;i<n;i++){let a=hash(i+this.sim.time)*TAU,v=40+hash(i+17)*160;this.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-65,life:.4+hash(i+45)*1.2,max:1.6,color});}this.particles=this.particles.slice(-180);}
 splash(x,y,strength=1){const count=this.reduced?7:26;for(let i=0;i<count;i++){const life=.35+hash(i+this.sim.time)*.55,vx=(hash(i+4)*2-1)*120*strength;this.particles.push({x,y:y+hash(i)*3,vx,vy:-(65+hash(i+29)*155)*strength,life,max:life,color:i%3?'#b7f5ed':'#f2fff6',water:true,surface:y,size:1+hash(i+18)*1.8});}this.particles=this.particles.slice(-180);this.rings.push({x,y,life:0,color:'#c2f9ed',splash:true,strength});this.rings=this.rings.slice(-24);}
  event(e){const p=this.bobberPosition();if(e.type==='splash'||e.type==='bite')this.splash(p.x,p.y,e.type==='bite'?.65:1);if(e.type==='catch'){this.shake=.7;this.catchFlash=.25;this.splash(p.x,p.y,1.45);this.burst(p.x,p.y,30,'#ffe2a9');}if(e.type==='hook'){this.shake=.2;this.splash(p.x,p.y,.8);}if(e.type==='fail'){this.shake=.15;this.splash(p.x,p.y,.45);}if(e.type==='sonar'){this.rings.push({x:this.w*.37,y:this.h*.59,life:-.1,color:'#a2ffda',sonar:true});}if(e.type==='chum'){this.burst(this.w*.65,this.h*.64,60,'#dfbcff');}}
 boatPosition(){return {x:this.w*(this.w<600?.32:.37),y:this.h*.587};}
 bobberPosition(){const b=this.boatPosition(),s=this.sim;let x=this.w*(this.w<600?.7:.67),y=this.h*.66;const t=s.time;if(s.state==='fight'){x+=Math.sin(s.fightTime*1.6)*this.w*.06;y+=Math.cos(s.fightTime*1.1)*this.h*.035;}if(s.state==='casting'){const p=Math.min(1,s.stateTime/.75);x=b.x+(x-b.x)*p;y=b.y+(y-b.y)*p-Math.sin(p*Math.PI)*this.h*.2;}return {x,y:y+Math.sin(t*2.2)*2};}
 render(dt=0){const c=this.c,w=this.w,h=this.h,s=this.sim,t=this.reduced?0:s.time,z=s.save.zone,zone=ZONES[z];c.save();if(this.shake>0&&!this.reduced){c.translate(Math.sin(t*130)*this.shake*7,Math.cos(t*110)*this.shake*4);this.shake=Math.max(0,this.shake-dt*1.5);}this.sky(c,w,h,t,z);this.islands(c,w,h,t,z);this.water(c,w,h,t,z);this.undersea(c,w,h,t,z);this.drawBoat(c,t);this.drawLine(c,t);this.effects(c,dt);if(this.catchFlash>0){c.fillStyle=`rgba(191,255,223,${this.catchFlash*.3})`;c.fillRect(0,0,w,h);this.catchFlash=Math.max(0,this.catchFlash-dt);}c.restore();}
 sky(c,w,h,t,z){const phase=this.sim.phase,night=phase==='Night',day=phase==='Day';let g=c.createLinearGradient(0,0,0,h*.55);g.addColorStop(0,night?'#07182d':day?'#276d85':'#173c58');g.addColorStop(.6,night?'#17374e':day?'#6da9b1':'#5f7e89');g.addColorStop(1,night?'#457c86':day?'#c7e0cf':'#efb09a');c.fillStyle=g;c.fillRect(0,0,w,h*.57);
  for(let i=0;i<100;i++){const x=hash(i)*w,y=hash(i+500)*h*.4,r=i%13===0?1.6:.75,alpha=(night?.8:day?.08:.4)*(.65+Math.sin(t*.7+i)*.25);c.fillStyle=`rgba(213,246,235,${alpha})`;c.fillRect(x,y,r,r);}
  const mx=w*.71,my=h*.245;c.shadowColor='#f2caa2';c.shadowBlur=42;ellipse(c,mx,my,h*.047,h*.047,night?'#d8eee1':'#f5d6b1');c.shadowBlur=0;ellipse(c,mx+h*.018,my-h*.012,h*.043,h*.043,night?'#25475c':'#42667b');
  // A broken celestial ring anchors the world, reflected below in the water.
  c.save();c.translate(w*.73,h*.305);c.rotate(-.26);c.strokeStyle='#c5ede46e';c.lineWidth=1.2;c.beginPath();c.ellipse(0,0,w*.17,h*.17,0,Math.PI*.9,Math.PI*2.13);c.stroke();c.strokeStyle='#e7d8bc44';c.beginPath();c.ellipse(0,0,w*.185,h*.185,0,Math.PI*1.02,Math.PI*1.91);c.stroke();for(let i=0;i<12;i++){let a=Math.PI+ i*.22,x=Math.cos(a)*w*.17,y=Math.sin(a)*h*.17;path(c,[[x-2,y],[x,y-5],[x+2,y],[x,y+5]],'#dcf5dc');}c.restore();
  for(let k=0;k<4;k++){c.save();c.globalAlpha=.08;c.fillStyle='#e7f2e4';c.beginPath();c.ellipse(((k*.31+t*.001)%1.3-.15)*w,h*(.16+k%2*.12),w*.17,h*.015,0,0,TAU);c.fill();c.restore();}
  if(this.sim.weather==='Mist'){c.fillStyle='#b7d2cc16';for(let i=0;i<4;i++){c.fillRect(0,h*(.35+i*.045),w,h*.025);}}
 }
 islands(c,w,h,t,z){
  // Three parallax planes of sculpted basalt, with hanging roots and luminous settlements.
  const layers=[{y:.48,col:'#3a6976',scale:.7},{y:.52,col:'#214d60',scale:1},{y:.565,col:'#12384b',scale:1.3}];
  for(let l=0;l<layers.length;l++){let a=layers[l];c.fillStyle=a.col;c.beginPath();c.moveTo(0,h*a.y);for(let i=0;i<=28;i++){let x=i/28*w,y=h*(a.y-.018-hash(i+l*53)*.075*a.scale);if(i>9&&i<21)y=h*(a.y-.015);c.lineTo(x,y);}c.lineTo(w,h*.59);c.lineTo(0,h*.59);c.closePath();c.fill();}
  const islands=[{x:.12,y:.365,s:.9},{x:.87,y:.40,s:1.25},{x:.96,y:.32,s:.65}];
  for(let j=0;j<islands.length;j++){const a=islands[j],x=a.x*w,y=a.y*h,sw=w*.082*a.s;c.save();c.translate(x,y+Math.sin(t*.2+j)*3);path(c,[[-sw,-8],[-sw*.6,-24],[sw*.35,-21],[sw,-4],[sw*.55,14],[sw*.25,57],[-sw*.13,33],[-sw*.42,74],[-sw*.66,19]],'#163c4d');path(c,[[-sw,-8],[-sw*.6,-24],[sw*.35,-21],[sw,-4],[sw*.4,3],[-sw*.5,1]],'#386a69');
   for(let i=0;i<9;i++){const rx=-sw*.7+i*sw*.16;c.strokeStyle=i%2?'#7cc3a7':'#2b656b';c.lineWidth=i%3===0?2:1;c.beginPath();c.moveTo(rx,5);c.quadraticCurveTo(rx-10,42,rx+Math.sin(t*.4+i)*10,50+hash(i+23)*100*a.s);c.stroke();}
   for(let i=0;i<7;i++){const tx=-sw*.7+i*sw*.22,ty=-17+hash(i)*9;c.strokeStyle='#244f59';c.lineWidth=3;c.beginPath();c.moveTo(tx,ty);c.lineTo(tx+3,ty-32-hash(i+2)*28);c.stroke();ellipse(c,tx+1,ty-35-hash(i+2)*28,14*a.s,10*a.s,'#3c7c79');ellipse(c,tx+6,ty-39-hash(i+2)*28,8*a.s,5*a.s,'#73a89a');}
   // Suspended lanterns.
   for(let i=0;i<4;i++){let lx=(i-1.5)*sw*.35,ly=30+hash(i+4)*30;c.strokeStyle='#567f79';c.lineWidth=.7;c.beginPath();c.moveTo(lx,0);c.lineTo(lx,ly);c.stroke();c.shadowColor='#b6ffe2';c.shadowBlur=15;ellipse(c,lx,ly,2.5,4,'#c1ffe2');c.shadowBlur=0;}
   c.restore();}
  // Observatory on the right shore.
  let x=w*.825,y=h*.49;path(c,[[x-18,y],[x-13,y-57],[x+9,y-57],[x+18,y]],'#173748');path(c,[[x-20,y-57],[x-3,y-76],[x+18,y-57]],'#335e65');c.fillStyle='#f2d7a1';c.fillRect(x-5,y-53,6,10);c.shadowColor='#ffda9d';c.shadowBlur=13;c.fillRect(x-5,y-53,6,10);c.shadowBlur=0;
  // Foreground rocks frame rather than cover the playing water.
  path(c,[[0,h*.67],[w*.035,h*.65],[w*.085,h*.7],[w*.105,h*.8],[w*.07,h*.86],[0,h*.9]],'#092e3c');path(c,[[w,h*.67],[w*.97,h*.72],[w*.95,h*.82],[w,h*.87]],'#0b2c3a');
 }
 water(c,w,h,t,z){const sy=h*.54,g=c.createLinearGradient(0,sy,0,h);g.addColorStop(0,'#3a8490');g.addColorStop(.18,z===2?'#245c80':'#136a78');g.addColorStop(.55,z===4?'#103247':'#0b465c');g.addColorStop(1,'#041d30');c.fillStyle=g;c.fillRect(0,sy,w,h-sy);
  // Procedural interference field, perspective-scaled strokes and wave crests.
  for(let row=0;row<57;row++){let d=row/57,y=sy+Math.pow(d,1.5)*(h-sy),pers=.1+d;for(let i=0;i<18;i++){let xx=(i/18+hash(row*3+i)*.03)*w;let drift=Math.sin(t*.36+row*.6+i*.7)*13*pers,len=(3+hash(row*79+i)*65)*pers;let v=Math.sin(i*.9+row*.66+t*.4)+Math.sin(i*1.9-row*.4-t*.3);c.strokeStyle=v>1?`rgba(164,241,222,${.06+d*.14})`:`rgba(5,29,48,${.08+d*.13})`;c.lineWidth=.6+d*.8;c.beginPath();c.moveTo(xx,y);c.quadraticCurveTo(xx+len*.5,y+Math.sin(t+row)*2*pers,xx+len,y);c.stroke();}}
  // The moon's shattered reflection.
  for(let i=0;i<48;i++){let d=i/48,y=sy+d*h*.32,spread=8+d*w*.09,x=w*.71+Math.sin(i*1.8+t*.6)*spread*.5;c.strokeStyle=`rgba(237,214,178,${(1-d)*.32})`;c.lineWidth=1+d*1.4;c.beginPath();c.moveTo(x-spread*hash(i+12),y);c.lineTo(x+spread*hash(i+8),y);c.stroke();}
  for(let i=0;i<9;i++){let cx=w*(.23+hash(i)*.65),cy=h*(.58+hash(i+8)*.22);c.strokeStyle='#8cefd54a';c.lineWidth=1;for(let j=0;j<3;j++){c.beginPath();c.ellipse(cx+Math.sin(t*.2+i)*8,cy,12+j*15+Math.sin(t+i)*3,2+j*2,0,0,TAU);c.stroke();}}
 }
 undersea(c,w,h,t,z){
  // Kelp fronds, radiant corals and an ancient ring beneath the surface.
  c.save();c.globalAlpha=.25;c.strokeStyle=ZONES[z].color;c.lineWidth=8;c.beginPath();c.ellipse(w*.62,h*.94,w*.22,h*.135,-.25,Math.PI,TAU*1.8);c.stroke();c.lineWidth=1;for(let i=0;i<16;i++){let a=i/16*TAU,xx=w*.62+Math.cos(a)*w*.22,yy=h*.94+Math.sin(a)*h*.13;c.beginPath();c.moveTo(xx,yy);c.lineTo(xx-7,yy-13);c.stroke();}c.restore();
  for(let side=0;side<2;side++){for(let i=0;i<17;i++){let x=(side? .86+hash(i)*.14:hash(i)*.2)*w,base=h*(.92+hash(i+8)*.08),height=h*(.08+hash(i+5)*.2);c.strokeStyle=i%2?'#195b67':'#246b6c';c.lineWidth=2.5;const bend=Math.sin(t*.4+i)*12;c.beginPath();c.moveTo(x,base);c.quadraticCurveTo(x-10+bend,base-height*.5,x+bend,base-height);c.stroke();for(let k=0;k<5;k++){const yy=base-height*k/5;path(c,[[x+bend*k/5,yy],[x+18*Math.sin(k+i)+bend,yy-15],[x+bend*k/5,yy-9]],i%2?'#24676a':'#378780');}}}
  for(let i=0;i<37;i++){const x=hash(i+81)*w,y=h*(.58+hash(i+94)*.37)+Math.sin(t*.5+i)*4;const alpha=.25+Math.sin(t*.8+i)*.18;c.fillStyle=`rgba(132,255,216,${alpha})`;c.beginPath();c.arc(x,y,1+hash(i)*1.4,0,TAU);c.fill();}
  // Ambient silhouettes use the same species artwork and behavior vocabulary as the field guide.
  for(let i=0;i<11;i++){let f=SPECIES[z*6+i%6],speed=f.behavior==='dart'?1.9:f.behavior==='glide'?.35:.7,xx=((hash(i+12)*1.2+t*.008*speed*(i%2?1:-1)+10)%1.2-.1)*w,yy=h*(.69+hash(i+4)*.23)+Math.sin(t*speed+i)*5,visible=this.sim.sonarTime>0;c.save();c.globalAlpha=visible?.65:.12+hash(i)*.14;drawFish(c,f,xx,yy,(18+hash(i+6)*25)*(z===4?1.5:1),t,i%2?1:-1,false);c.restore();if(visible){c.fillStyle='#a4e5d8';c.font='10px Bahnschrift';c.textAlign='center';c.fillText(`${f.name} · ${f.depth} m`,xx,yy+30);}}
  if(this.sim.chumActive){for(let i=0;i<22;i++){let a=i*2.4+t*.3,rr=20+i*4;ellipse(c,w*.65+Math.cos(a)*rr,h*.68+Math.sin(a)*rr*.25,1.5,1.5,'#dbb4ff');}}
  if(this.sim.weather==='Rain'){c.strokeStyle='#c4e5e633';c.lineWidth=.7;for(let i=0;i<90;i++){let xx=hash(i+51)*w,yy=((hash(i+8)+t*.5)%1)*h;c.beginPath();c.moveTo(xx,yy);c.lineTo(xx-5,yy+12);c.stroke();}for(let i=0;i<12;i++){let xx=hash(i+9)*w,yy=h*(.57+hash(i+4)*.3);c.beginPath();c.ellipse(xx,yy,5+(t*10+i)%15,2,0,0,TAU);c.stroke();}}
 }
 drawBoat(c,t){const b=this.boatPosition(),s=this.sim;c.save();c.translate(b.x,b.y+Math.sin(t*1.5)*2);c.scale(this.w<600?.75:1, this.w<600?.75:1);c.rotate(Math.sin(t*.9)*.012);c.save();c.globalAlpha=.17;c.scale(1,-.4);c.translate(0,-50);path(c,[[-79,0],[-54,32],[48,30],[79,-3]],'#9ae2c7');c.restore();
  // Long skiff: articulated planks, a glowing live-well and a hooded angler.
  ellipse(c,0,18,94,10,'#082b3a88');path(c,[[-88,-3],[-61,27],[43,29],[86,-8],[45,8],[-50,8]],'#855b4a','#cfad82',1);path(c,[[-88,-3],[-47,10],[48,9],[86,-8],[47,-17],[-47,-13]],'#ac8862','#dfc39c',1.5);path(c,[[-66,-3],[-36,3],[45,2],[65,-7],[35,-10],[-37,-8]],'#2d5455');c.strokeStyle='#d2ac78';c.lineWidth=1;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-46+i*23,-9);c.lineTo(-40+i*23,6);c.stroke();}
  c.fillStyle='#142f3b';c.fillRect(-46,-19,20,16);c.strokeStyle='#cfb07d';c.strokeRect(-46,-19,20,16);c.shadowColor='#91ffe2';c.shadowBlur=20;ellipse(c,-37,-13,6,4,'#99f4d1');c.shadowBlur=0;
  // Feet stay planted while hips, shoulders, elbows and wrists answer the action.
  const pose=anglerPose(s,this.reduced),a=pose.shoulder,gp=pose.grip,tip=pose.tip;
  const limb=(points,color,width)=>{c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.beginPath();points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.stroke();};
  limb([{x:-7,y:-24},{x:-13-pose.strain*5,y:-12},{x:-18,y:0}],'#193d4e',9);
  limb([{x:5,y:-24},{x:15+pose.strain*4,y:-12},{x:23,y:1}],'#254c5b',9);
  limb([{x:-23,y:1},{x:-12,y:1}],'#102d3c',5);limb([{x:18,y:2},{x:29,y:2}],'#102d3c',5);
  path(c,[[a.x-9,a.y-3],[a.x+9,a.y-4],[12,-24],[-14,-23]],'#d7bf8b','#ffe4b2',.7);
  path(c,[[a.x-9,a.y],[a.x-17,a.y+19],[-13,-20],[a.x+1,a.y+17]],'#447b7b');
  limb([{x:a.x+5,y:a.y+4},{x:gp.x-13,y:gp.y+10},{x:gp.x,y:gp.y}],'#ebd19b',7);
  limb([{x:a.x-5,y:a.y+5},{x:gp.x-15,y:gp.y+18},{x:gp.x-4+pose.reel*3,y:gp.y+4}],'#71948c',6);
  ellipse(c,gp.x,gp.y,3,3,'#ffdcac');
  ellipse(c,a.x,a.y-15,10,12,'#143a4a');
  path(c,[[a.x-13,a.y-12],[a.x-6,a.y-30],[a.x+6,a.y-29],[a.x+17,a.y-11]],'#a3c5ad');
  path(c,[[a.x-6,a.y-24],[a.x+7,a.y-23],[a.x+11,a.y-10],[a.x-2,a.y-9]],'#0c3545');
  path(c,[[a.x-10,a.y-3],[a.x-31,a.y-5-pose.scarf],[a.x-52,a.y+8-pose.scarf],[a.x-26,a.y+2]],'#ffb98a');
  c.strokeStyle='#e2e6ba';c.lineWidth=2.2;c.beginPath();c.moveTo(gp.x,gp.y);c.quadraticCurveTo((gp.x+tip.x)*.5+pose.strain*17,tip.y-16,tip.x,tip.y);c.stroke();
  limb([gp,{x:gp.x+(tip.x-gp.x)*.16,y:gp.y+(tip.y-gp.y)*.16}],'#467f7d',4);
  ellipse(c,gp.x-3,gp.y+2,4,5,'#e3bc75');const crank=s.state==='fight'&&s.input.hold?t*17:0;limb([{x:gp.x-3,y:gp.y+2},{x:gp.x-3+Math.cos(crank)*5,y:gp.y+2+pose.reel*5}],'#d6e5b5',1.5);
  // Stern lantern, with a reflection grounded in the water.
  c.strokeStyle='#b2a57c';c.lineWidth=1.5;c.beginPath();c.moveTo(-62,-4);c.lineTo(-66,-62);c.quadraticCurveTo(-65,-72,-53,-69);c.stroke();c.shadowColor='#ffd391';c.shadowBlur=30;path(c,[[-60,-65],[-49,-65],[-47,-47],[-61,-47]],'#ffd49e');c.shadowBlur=0;path(c,[[-63,-65],[-54,-72],[-46,-65]],'#52726a');c.strokeStyle='#c3a36d';c.strokeRect(-60,-65,11,18);
  for(let i=0;i<s.save.gear.boat;i++){ellipse(c,-15+i*10,14,2.5,2.5,'#a4ffdc');}c.restore();
  const g=c.createRadialGradient(b.x-55,b.y+25,0,b.x-55,b.y+25,85);g.addColorStop(0,'#ffd18c22');g.addColorStop(1,'#ffd18c00');c.fillStyle=g;c.fillRect(b.x-140,b.y,170,100);
 }
  drawLine(c,t){const s=this.sim;if(!['casting','sinking','waiting','bite','fight','caught'].includes(s.state))return;const b=this.boatPosition(),p=this.bobberPosition(),scale=this.w<600?.75:1,pose=anglerPose(s,this.reduced),angle=Math.sin(t*.9)*.012,rx=b.x+(pose.tip.x*Math.cos(angle)-pose.tip.y*Math.sin(angle))*scale,ry=b.y+Math.sin(t*1.5)*2+(pose.tip.x*Math.sin(angle)+pose.tip.y*Math.cos(angle))*scale;c.strokeStyle=s.state==='fight'&&s.tension>.83?'#ffab96':'#daf5d0';c.lineWidth=s.state==='fight'?1.5:1;c.beginPath();c.moveTo(rx,ry);c.quadraticCurveTo((rx+p.x)/2,p.y-(s.state==='fight'?50:15),p.x,p.y);c.stroke();
  c.save();c.translate(p.x,p.y);c.shadowColor=s.state==='bite'?'#ffd18e':'#b4ffe4';c.shadowBlur=s.state==='bite'?25:8;ellipse(c,0,-4,3,6,s.state==='bite'?'#ffe0a2':'#b5f2de');c.shadowBlur=0;c.strokeStyle='#9eeed4aa';c.beginPath();c.ellipse(0,4,14+Math.sin(t*3)*3,4,0,0,TAU);c.stroke();c.restore();
  if(s.state==='bite'){c.textAlign='center';c.font='bold 15px Bahnschrift';c.fillStyle='#ffdfb2';c.fillText('BITE!  Strike with Space',p.x,p.y-30);}
  if(s.state==='fight'&&s.fish){const fx=p.x+Math.sin(s.fightTime*2)*20,fy=p.y+42;drawFish(c,s.fish,fx,fy,65+s.fish.tier*13,t,-s.pull);c.strokeStyle='#c9f2d3aa';c.lineWidth=1;c.beginPath();c.moveTo(p.x,p.y+4);c.lineTo(fx-s.pull*22,fy-4);c.stroke();if(s.surging){c.strokeStyle='#ffb08e';for(let i=0;i<3;i++){c.beginPath();c.ellipse(fx,fy+10,35+i*15,7+i*4,0,0,TAU);c.stroke();}}c.textAlign='center';c.font='11px Bahnschrift';c.fillStyle=s.surging?'#ffd3af':'#bcf4dd';c.fillText(s.surging?'SURGE · let it run':s.recovering?'RECOVERY · reel now':'COUNTER THE PULL',fx,fy+45);}
  if(s.state==='sinking'||s.state==='waiting'){c.strokeStyle='#b9f4dd44';c.setLineDash([3,5]);c.beginPath();c.moveTo(p.x,p.y+8);c.lineTo(p.x,p.y+18+s.depth/s.zone.depth*this.h*.18);c.stroke();c.setLineDash([]);ellipse(c,p.x,p.y+18+s.depth/s.zone.depth*this.h*.18,2,2,'#d1f8ce');}
 }
  effects(c,dt){
   if(this.sim.state==='fight'&&this.sim.surging&&!this.reduced){this.sprayClock=(this.sprayClock||0)+dt;if(this.sprayClock>.38){this.sprayClock=0;const p=this.bobberPosition();this.splash(p.x,p.y,.4);}}
   for(let i=this.rings.length-1;i>=0;i--){const r=this.rings[i];r.life+=dt;if(r.life>3){this.rings.splice(i,1);continue;}const p=Math.max(0,r.life);c.save();c.globalAlpha=Math.max(0,1-p/3);c.strokeStyle=r.color;c.lineWidth=r.sonar?2:1;
    for(let k=0;k<3;k++){c.beginPath();c.ellipse(r.x,r.y,(p*60+k*9)*(r.sonar?3:1),(p*13+k*3)*(r.sonar?2:1),0,0,TAU);c.stroke();}
    if(r.splash&&p<.45){const a=p/.45,height=Math.sin(a*Math.PI)*18*r.strength;c.globalAlpha=(1-a)*.8;c.strokeStyle='#e4fff5';c.lineWidth=1.5;c.beginPath();for(let k=0;k<=20;k++){const ang=k/20*Math.PI,xx=r.x+Math.cos(ang)*(8+p*55),yy=r.y+Math.sin(ang)*4-(k%2?height:height*.25);k?c.lineTo(xx,yy):c.moveTo(xx,yy);}c.stroke();}
    c.restore();
   }
   for(let i=this.particles.length-1;i>=0;i--){const p=this.particles[i];p.life-=dt;if(p.life<=0){this.particles.splice(i,1);continue;}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.water?420:120)*dt;if(p.water&&p.vy>0&&p.y>p.surface){p.life=0;continue;}c.save();c.globalAlpha=Math.min(1,p.life/(p.max||1)*1.7);if(p.water){c.translate(p.x,p.y);c.rotate(Math.atan2(p.vy,p.vx)+Math.PI/2);ellipse(c,0,0,p.size,Math.min(6,p.size+Math.abs(p.vy)*.012),p.color);ellipse(c,-.4,-1,.5,1,'#ffffff');}else ellipse(c,p.x,p.y,1.6,1.6,p.color);c.restore();}
  }
}

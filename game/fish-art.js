// Lumenwake fish portraits. Deterministic, side-profile sea creatures with
// layered skin shading, articulated fins, gill plates and species markings.
import {fishPalette} from './fish-colors.js';

const TAU=Math.PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const rgba=(hex,a)=>a>=1?hex:hex+Math.round(clamp(a,0,1)*255).toString(16).padStart(2,'0');
const rgb=hex=>{const n=parseInt(hex.slice(1),16);return [n>>16&255,n>>8&255,n&255];};
const mix=(a,b,t)=>{const A=rgb(a),B=rgb(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');};

// ---------------------------------------------------------------------------
// Shared anatomy helpers
// ---------------------------------------------------------------------------

function bodyPath(c,snout,tail,depth,hump=1.06,belly=.94){
 c.beginPath();
 c.moveTo(snout,0);
 c.bezierCurveTo(snout-5,-depth*.5,snout*.6,-depth*hump,-4,-depth);
 c.bezierCurveTo(tail*.5,-depth*.96,tail*.93,-depth*.42,tail,0);
 c.bezierCurveTo(tail*.93,depth*.5,tail*.5,depth*.93,-4,depth*belly);
 c.bezierCurveTo(snout*.6,depth*hump*.88,snout-6,depth*.46,snout,0);
 c.closePath();
}

function bodyFill(c,snout,tail,depth,pal){
 bodyPath(c,snout,tail,depth);
 const g=c.createLinearGradient(0,-depth*1.18,0,depth*1.18);
 g.addColorStop(0,pal[0]);
 g.addColorStop(.24,mix(pal[0],pal[1],.68));
 g.addColorStop(.5,pal[1]);
 g.addColorStop(.74,mix(pal[1],pal[2],.7));
 g.addColorStop(.93,pal[2]);
 g.addColorStop(1,mix(pal[2],pal[0],.2));
 c.fillStyle=g;
 c.fill();
 c.strokeStyle=rgba(pal[0],.38);
 c.lineWidth=.7;
 c.stroke();
}

function scaleField(c,snout,tail,depth,pal,detail){
 if(!detail)return;
 c.save();
 bodyPath(c,snout,tail,depth);
 c.clip();
 c.lineWidth=.5;
 for(let row=-2;row<=2;row++){
  for(let i=0;i<17;i++){
   const x=tail+7+i*(snout-tail-14)/16+(row%2?2.1:0);
   const y=row*depth*.29;
   c.strokeStyle=(i+row)%2?rgba(pal[2],.26):rgba(pal[0],.24);
   c.beginPath();
   c.arc(x,y,depth*.18,Math.PI*1.07,Math.PI*1.93);
   c.stroke();
  }
 }
 // Lateral line: a faint sensory seam rather than a painted stripe.
 c.strokeStyle=rgba(pal[2],.28);
 c.lineWidth=.7;
 c.beginPath();
 c.moveTo(snout-13,-depth*.16);
 c.bezierCurveTo(snout*.4,-depth*.3,tail*.55,depth*.12,tail*.9,depth*.02);
 c.stroke();
 for(let i=0;i<8;i++){
  const x=tail*.9+(snout-tail)*.82*i/7,y=-depth*.05+Math.sin(i)*depth*.08;
  c.fillStyle=rgba(pal[2],.25);
  c.beginPath();c.arc(x,y,.55,0,TAU);c.fill();
 }
 c.restore();
}

function skinPattern(c,snout,tail,depth,pal,pattern,detail){
 if(!detail)return;
 c.save();
 bodyPath(c,snout,tail,depth);
 c.clip();
 const span=snout-tail;
 if(pattern===0){
  for(let i=0;i<7;i++){
   const x=snout-16-i*span/6.4;
   c.fillStyle=rgba(pal[0],.16+(i%2)*.07);
   c.fillRect(x,-depth*1.2,4.5,depth*2.4);
  }
 }else if(pattern===1){
  for(let i=0;i<18;i++){
   const x=tail+12+hash(i+11)*span*.92;
   const y=(hash(i+3)-.5)*depth*1.55;
   const r=1.2+hash(i+9)*2.6;
   c.fillStyle=rgba(i%3?pal[3]:pal[0],.26+hash(i+7)*.22);
   c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
  }
 }else if(pattern===2){
  c.strokeStyle=rgba(pal[3],.4);
  c.lineWidth=depth*.2;
  c.beginPath();
  c.moveTo(snout-6,-depth*.1);
  c.bezierCurveTo(snout*.4,-depth*.3,tail*.55,depth*.12,tail+6,depth*.04);
  c.stroke();
  c.strokeStyle=rgba(pal[2],.3);
  c.lineWidth=depth*.06;
  c.beginPath();
  c.moveTo(snout-8,depth*.24);
  c.bezierCurveTo(snout*.4,depth*.06,tail*.6,depth*.34,tail+10,depth*.2);
  c.stroke();
 }else if(pattern===3){
  for(let i=0;i<9;i++){
   const x=tail+10+hash(i+21)*span*.9;
   const y=(hash(i+31)-.5)*depth*1.4;
   c.fillStyle=rgba(pal[0],.2+hash(i+41)*.12);
   c.beginPath();c.ellipse(x,y,3+hash(i+51)*6,2+hash(i+61)*3.4,hash(i)*3,0,TAU);c.fill();
  }
 }else if(pattern===4){
  for(let row=-1;row<=1;row++){
   for(let i=0;i<10;i++){
    const x=tail+12+i*span/10+(row%2?3.4:0),y=row*depth*.5;
    c.strokeStyle=rgba(pal[3],.22);
    c.lineWidth=.9;
    c.beginPath();c.arc(x,y,depth*.26,Math.PI*1.1,Math.PI*1.9);c.stroke();
   }
  }
 }else{
  for(let i=0;i<4;i++){
   const x=snout-22-i*span*.2;
   c.fillStyle=rgba(pal[0],.28);
   c.beginPath();c.ellipse(x,-depth*.3,span*.06,depth*.62,.16,0,TAU);c.fill();
  }
 }
 c.restore();
}

function sheen(c,snout,tail,depth,pal){
 c.save();
 c.globalCompositeOperation='screen';
 c.lineCap='round';
 c.strokeStyle=rgba(pal[2],.42);
 c.lineWidth=depth*.11;
 c.beginPath();
 c.moveTo(snout-11,-depth*.5);
 c.bezierCurveTo(snout*.55,-depth*.9,-8,-depth*.82,tail*.74,-depth*.4);
 c.stroke();
 c.strokeStyle=rgba(pal[3],.16);
 c.lineWidth=depth*.06;
 c.beginPath();
 c.moveTo(snout-8,-depth*.3);
 c.bezierCurveTo(snout*.5,-depth*.62,-10,-depth*.55,tail*.8,-depth*.2);
 c.stroke();
 c.restore();
}

function gill(c,x,depth,pal){
 // A shaded operculum reads as a real gill cover, not a painted line.
 c.save();
 c.beginPath();
 c.moveTo(x,-depth*.84);
 c.quadraticCurveTo(x+5,0,x,depth*.78);
 c.quadraticCurveTo(x+17,0,x,-depth*.84);
 c.closePath();
 c.fillStyle=rgba(pal[0],.16);
 c.fill();
 c.restore();
 c.strokeStyle=rgba(pal[0],.5);
 c.lineWidth=1.3;
 c.beginPath();c.moveTo(x,-depth*.84);c.quadraticCurveTo(x+5,0,x,depth*.78);c.stroke();
 c.strokeStyle=rgba(pal[2],.4);
 c.lineWidth=.7;
 c.beginPath();c.moveTo(x+2.6,-depth*.68);c.quadraticCurveTo(x+6.6,0,x+2.6,depth*.58);c.stroke();
}

function eye(c,x,y,r,glow,tier){
 c.beginPath();c.ellipse(x,y,r*1.32,r*1.38,0,0,TAU);
 c.fillStyle='#061018';
 c.fill();
 c.beginPath();c.arc(x,y,r*.98,0,TAU);
 c.fillStyle='rgba(188,214,205,.5)';
 c.fill();
 const iris=c.createRadialGradient(x-r*.2,y-r*.2,r*.08,x,y,r*.86);
 iris.addColorStop(0,rgba(mix(glow,'#ffffff',.3),.95));
 iris.addColorStop(.5,rgba(glow,.92));
 iris.addColorStop(1,'#081a20');
 c.fillStyle=iris;
 c.beginPath();c.arc(x,y,r*.76,0,TAU);c.fill();
 c.fillStyle='#02070b';
 c.beginPath();c.arc(x+r*.04,y,r*.38,0,TAU);c.fill();
 c.fillStyle='rgba(255,255,255,.92)';
 c.beginPath();c.arc(x-r*.26,y-r*.3,r*.2,0,TAU);c.fill();
 if(tier>=3){
  c.save();
  c.shadowColor=glow;
  c.shadowBlur=6;
  c.strokeStyle=rgba(glow,.5);
  c.lineWidth=.7;
  c.beginPath();c.arc(x,y,r*1.3,0,TAU);c.stroke();
  c.restore();
 }
}

function mouth(c,snout,depth,pal,teeth,detail,open=0){
 c.strokeStyle=rgba(pal[0],.92);
 c.lineWidth=1.2;
 c.beginPath();
 c.moveTo(snout-.4,0);
 c.quadraticCurveTo(snout-2.2,depth*.2+open,snout-11,depth*.16+open*.6);
 c.stroke();
 c.strokeStyle=rgba(pal[2],.4);
 c.lineWidth=.7;
 c.beginPath();
 c.moveTo(snout-1,depth*.06);
 c.quadraticCurveTo(snout-5,depth*.2,snout-10,depth*.19);
 c.stroke();
 if(!teeth||!detail)return;
 c.fillStyle='rgba(245,255,245,.9)';
 const count=3;
 for(let i=0;i<count;i++){
  const tx=snout-3.4-i*2.7,ty=depth*.09;
  c.beginPath();c.moveTo(tx,ty);c.lineTo(tx+.9,ty);c.lineTo(tx+.4,ty+1.8);c.closePath();c.fill();
 }
}

function photophores(c,snout,tail,depth,pal,tier){
 const count=5+Math.min(5,tier*2);
 for(let i=0;i<count;i++){
  const x=tail+14+(snout-tail-26)*i/(count-1);
  const y=depth*.62+Math.sin(i*1.4)*depth*.1;
  c.save();
  c.shadowColor=pal[3];
  c.shadowBlur=5;
  c.fillStyle=rgba(pal[3],.75);
  c.beginPath();c.arc(x,y,1,0,TAU);c.fill();
  c.restore();
 }
}

function constellation(c,pal,tier,detail){
 if(!detail||tier<3)return;
 const pts=[[-18,2],[-6,-7],[6,3],[16,-4]];
 c.save();
 c.strokeStyle=rgba(pal[3],.28);
 c.lineWidth=.5;
 c.beginPath();
 pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));
 c.stroke();
 for(let i=0;i<pts.length;i++){
  c.shadowColor=pal[3];
  c.shadowBlur=6;
  c.fillStyle=rgba(pal[3],.85);
  c.beginPath();c.arc(pts[i][0],pts[i][1],1.25,0,TAU);c.fill();
 }
 c.restore();
}

function aura(c,pal,tier){
 const r=66+tier*3;
 const g=c.createRadialGradient(0,0,4,0,0,r);
 g.addColorStop(0,rgba(pal[3],.13+tier*.012));
 g.addColorStop(.55,rgba(pal[1],.05));
 g.addColorStop(1,rgba(pal[1],0));
 c.fillStyle=g;
 c.beginPath();c.arc(0,0,r,0,TAU);c.fill();
}

// ---------------------------------------------------------------------------
// Fins
// ---------------------------------------------------------------------------

function caudal(c,cfg,pal,t,detail){
 const kind=cfg.caudal;
 c.save();
 c.translate(cfg.tail,0);
 c.rotate(Math.sin(t*2.6+cfg.id)*.05);
 const lobe=side=>{
  c.beginPath();
  c.moveTo(0,side*2.6);
  if(kind==='shark'){
   c.bezierCurveTo(-12,side*10,-24,side*32,-38,side*46);
   c.quadraticCurveTo(-28,side*18,-17,side*2.4);
  }else if(kind==='fluke'){
   c.bezierCurveTo(-16,side*8,-30,side*17,-44,side*10);
   c.bezierCurveTo(-32,side*3,-16,side*1.4,0,side*4.4);
  }else if(kind==='eel'){
   c.bezierCurveTo(-14,side*4,-30,side*3,-46,0);
   c.bezierCurveTo(-30,-side*3,-14,-side*4,0,-side*4.4);
  }else if(kind==='fan'){
   c.bezierCurveTo(-16,side*9,-30,side*25,-30,side*38);
   c.quadraticCurveTo(-26,side*13,-17,side*2.4);
  }else{
   c.bezierCurveTo(-12,side*10,-24,side*26,-35,side*39);
   c.quadraticCurveTo(-26,side*16,-16,side*2.4);
  }
  c.closePath();
  const g=c.createLinearGradient(0,0,-40,side*14);
  g.addColorStop(0,rgba(pal[1],.94));
  g.addColorStop(.55,rgba(mix(pal[1],pal[3],.35),.8));
  g.addColorStop(1,rgba(pal[3],.34));
  c.fillStyle=g;c.fill();
  c.strokeStyle=rgba(pal[0],.45);c.lineWidth=.7;c.stroke();
 };
 lobe(-1);lobe(1);
 if(detail){
  c.strokeStyle=rgba(pal[1],.5);c.lineWidth=.55;
  for(let i=1;i<=4;i++){
   const q=i/5;
   c.beginPath();c.moveTo(0,0);c.lineTo(-8-26*q,-4-32*q);c.stroke();
   c.beginPath();c.moveTo(0,0);c.lineTo(-8-26*q,4+32*q);c.stroke();
  }
 }
 c.restore();
}

function dorsal(c,cfg,pal,t,detail){
 const {snout,tail,depth}=cfg;
 const base=-depth*.84;
 const kind=cfg.dorsal||'soft';
 c.save();
 if(kind==='sail'){
  c.beginPath();
  c.moveTo(snout*.28,base+1);
  c.bezierCurveTo(snout*.06,-depth-34,-18,-depth-44,tail*.62,base-4);
  c.quadraticCurveTo(tail*.34,-depth*.4,snout*.28,base+1);
  c.closePath();
  const g=c.createLinearGradient(0,base,0,-depth-40);
  g.addColorStop(0,rgba(pal[1],.8));g.addColorStop(.6,rgba(pal[3],.42));g.addColorStop(1,rgba(pal[3],.16));
  c.fillStyle=g;c.fill();
  c.strokeStyle=rgba(pal[3],.45);c.lineWidth=.9;c.stroke();
  if(detail){c.save();c.clip();c.strokeStyle=rgba(pal[0],.3);c.lineWidth=.5;for(let i=0;i<10;i++){const q=i/9;const x=snout*.26+(tail*.6-snout*.26)*q;c.beginPath();c.moveTo(x,base);c.lineTo(x-4,-depth-16-Math.sin(q*Math.PI)*22);c.stroke();}c.restore();}
 }else if(kind==='lion'){
  const n=8,from=16,to=-44;
  c.beginPath();
  c.moveTo(from,base+2);
  for(let i=1;i<=n;i++){
   const q=i/n,x=from+(to-from)*q,y=-depth-9-Math.sin(q*Math.PI)*13;
   c.lineTo(x,y);
  }
  c.lineTo(to,base+2);
  c.closePath();
  const g=c.createLinearGradient(0,base,0,-depth-22);
  g.addColorStop(0,rgba(pal[1],.72));g.addColorStop(1,rgba(pal[3],.28));
  c.fillStyle=g;c.fill();
  c.strokeStyle=rgba(pal[3],.55);c.lineWidth=.8;c.stroke();
  if(detail){
   c.save();c.clip();
   for(let i=0;i<=n;i++){
    const q=i/n,x=from+(to-from)*q;
    c.strokeStyle=rgba(i%2?pal[2]:pal[0],.34);c.lineWidth=.5;
    c.beginPath();c.moveTo(x,base+2);c.lineTo(x-1,-depth-8-Math.sin(q*Math.PI)*13);c.stroke();
   }
   c.restore();
   c.strokeStyle=rgba(pal[2],.32);c.lineWidth=.55;
   for(let i=1;i<n;i++){const q=i/n,x=from+(to-from)*q,apex=-depth-9-Math.sin(q*Math.PI)*13;c.beginPath();c.moveTo(x,base+1);c.lineTo(x-.8,apex+2);c.stroke();}
  }
 }else if(kind==='shark'){
  c.beginPath();c.moveTo(-2,base+2);c.quadraticCurveTo(-12,-depth-26,-32,base+3);c.quadraticCurveTo(-16,base-3,-2,base+2);c.closePath();
  c.fillStyle=rgba(pal[1],.7);c.fill();
  c.strokeStyle=rgba(pal[0],.5);c.lineWidth=.8;c.stroke();
 }else{
  c.beginPath();
  c.moveTo(snout*.34,base+2);
  c.bezierCurveTo(snout*.2,-depth-8,-6,-depth-11,tail*.52,base+2);
  c.quadraticCurveTo(-6,base-3,snout*.34,base+2);
  c.closePath();
  const g=c.createLinearGradient(0,base,0,-depth-10);
  g.addColorStop(0,rgba(pal[1],.74));g.addColorStop(1,rgba(pal[3],.3));
  c.fillStyle=g;c.fill();
  c.strokeStyle=rgba(pal[3],.42);c.lineWidth=.65;c.stroke();
  if(detail){
   c.save();c.clip();
   c.strokeStyle=rgba(pal[1],.4);c.lineWidth=.5;
   for(let i=0;i<8;i++){const q=i/7;const x=snout*.3+(tail*.46-snout*.3)*q;c.beginPath();c.moveTo(x,base);c.lineTo(x-2,-depth-5-Math.sin(q*Math.PI)*4);c.stroke();}
   c.restore();
  }
 }
 c.restore();
}

function analFin(c,cfg,pal){
 const {tail,depth}=cfg;
 c.save();
 c.beginPath();
 c.moveTo(tail*.42,depth*.9);
 c.quadraticCurveTo(tail*.62,depth+14,tail*.86,depth*.9);
 c.quadraticCurveTo(tail*.62,depth*.96,tail*.42,depth*.9);
 c.closePath();
 c.fillStyle=rgba(pal[1],.42);
 c.fill();
 c.strokeStyle=rgba(pal[3],.4);c.lineWidth=.6;c.stroke();
 c.restore();
}

function pectoral(c,x,y,depth,pal,t,id,far){
 c.save();
 c.translate(x,y);
 c.rotate(.3+Math.sin(t*2.2+id)*.09+(far?.22:0));
 c.beginPath();
 c.moveTo(0,0);
 c.quadraticCurveTo(-13,8,-33,22);
 c.quadraticCurveTo(-20,4,-3,-4);
 c.closePath();
 c.fillStyle=rgba(far?pal[0]:pal[1],far?.46:.62);
 c.fill();
 c.strokeStyle=rgba(pal[0],.4);
 c.lineWidth=.6;
 c.stroke();
 if(!far){
  c.strokeStyle=rgba(pal[2],.4);
  c.lineWidth=.5;
  for(let i=1;i<=4;i++){const q=i/5;c.beginPath();c.moveTo(0,0);c.lineTo(-9-22*q,4+15*q);c.stroke();}
 }
 c.restore();
}

// ---------------------------------------------------------------------------
// Body archetypes
// ---------------------------------------------------------------------------

const ELONGATED={
 sprat:{snout:48,tail:-82,depth:19,dorsal:'soft',caudal:'fork',teeth:false},
 ribbon:{snout:50,tail:-88,depth:13,dorsal:'soft',caudal:'ribbon',teeth:false},
 sail:{snout:48,tail:-78,depth:23,dorsal:'sail',caudal:'fan',teeth:false},
 crown:{snout:47,tail:-80,depth:22,dorsal:'lion',caudal:'fan',teeth:false},
 koi:{snout:50,tail:-82,depth:24,dorsal:'soft',caudal:'fan',barbels:true,teeth:false},
 needle:{snout:56,tail:-92,depth:10,dorsal:'soft',caudal:'fork',teeth:true},
 shark:{snout:50,tail:-78,depth:19,dorsal:'shark',caudal:'shark',gills:true,teeth:true},
 sturgeon:{snout:54,tail:-76,depth:21,dorsal:'shark',caudal:'shark',scutes:true,barbels:true,teeth:false},
 whale:{snout:52,tail:-78,depth:27,dorsal:'soft',caudal:'fluke',pleats:true,teeth:false},
 angler:{snout:45,tail:-72,depth:25,dorsal:'soft',caudal:'fan',lure:true,teeth:true,maw:true},
 dragon:{snout:50,tail:-94,depth:15,dorsal:'soft',caudal:'ribbon',crest:true,teeth:true},
 eel:{snout:46,tail:-96,depth:14,dorsal:'soft',caudal:'eel',teeth:true}
};

function drawElongated(c,f,pal,t,detail){
 const cfg={...ELONGATED[f.shape],id:f.id,tier:f.tier};
 const {snout,tail,depth}=cfg;
 const glow=pal[3];
 c.save();
 c.rotate(Math.sin(t*1.9+f.id)*.012);
 if(detail)aura(c,pal,f.tier);
 pectoral(c,snout*.56,depth*.42,depth,pal,t,f.id,true);
 caudal(c,cfg,pal,t,detail);
 dorsal(c,cfg,pal,t,detail);
 analFin(c,cfg,pal);
 bodyFill(c,snout,tail,depth,pal);
 scaleField(c,snout,tail,depth,pal,detail);
 skinPattern(c,snout,tail,depth,pal,f.pattern,detail);
 sheen(c,snout,tail,depth,pal);
 gill(c,snout*.42,depth,pal);
 if(cfg.gills){
  for(let i=0;i<4;i++){
   c.strokeStyle=rgba(pal[0],.4);c.lineWidth=.6;
   c.beginPath();c.moveTo(snout*.5+i*3.4,-depth*.28);c.quadraticCurveTo(snout*.5+i*3.4+1.2,0,snout*.5+i*3.4,depth*.3);c.stroke();
  }
 }
 if(cfg.scutes){
  for(let i=0;i<7;i++){
   const x=tail+18+i*(snout-tail-30)/7;
   c.fillStyle=rgba(pal[2],.45);
   c.beginPath();c.moveTo(x,-depth*.72);c.lineTo(x+4,-depth*.96);c.lineTo(x+9,-depth*.72);c.closePath();c.fill();
   c.strokeStyle=rgba(pal[0],.4);c.lineWidth=.5;c.stroke();
  }
 }
 if(cfg.pleats){
  for(let i=0;i<6;i++){
   c.strokeStyle=rgba(pal[0],.24);c.lineWidth=.6;
   c.beginPath();c.moveTo(snout-8,depth*.4+i*depth*.1);c.quadraticCurveTo(0,depth*.55+i*depth*.08,tail*.7,depth*.45+i*depth*.07);c.stroke();
  }
 }
 mouth(c,snout,depth,pal,cfg.teeth,detail,cfg.maw?3:0);
 eye(c,snout-10,-depth*.34,Math.max(2.4,depth*.19),glow,f.tier);
 if(cfg.barbels){
  c.strokeStyle=rgba(pal[2],.7);c.lineWidth=.8;
  for(const side of [-1,1]){
   c.beginPath();c.moveTo(snout-4,depth*.14);c.quadraticCurveTo(snout+2,depth*.24+side*3,snout+4,depth*.34+side*4);c.stroke();
  }
 }
 if(cfg.maw){
  c.fillStyle=rgba(pal[0],.9);
  c.beginPath();c.ellipse(snout-1,depth*.12,7.2,5.2,-.18,0,TAU);c.fill();
  c.strokeStyle=rgba(pal[2],.5);c.lineWidth=.7;c.stroke();
  if(detail){
   c.fillStyle='rgba(240,255,240,.9)';
   for(let i=0;i<7;i++){const a=-.95+i*.32;c.beginPath();c.moveTo(snout-1+Math.cos(a)*5.4,depth*.12+Math.sin(a)*3.9);c.lineTo(snout-1+Math.cos(a)*3.4,depth*.12+Math.sin(a)*2.2);c.lineTo(snout-2+Math.cos(a)*6.4,depth*.12+Math.sin(a)*4.7);c.closePath();c.fill();}
   c.fillStyle=rgba(pal[3],.3);c.beginPath();c.ellipse(snout-1,depth*.12,3.4,2.4,-.18,0,TAU);c.fill();
  }
 }
 if(cfg.lure){
  c.strokeStyle=rgba(pal[0],.75);c.lineWidth=1.1;
  c.beginPath();c.moveTo(snout-16,-depth*.9);c.quadraticCurveTo(snout+8,-depth-30,snout+2,-depth-18);c.stroke();
  c.save();c.shadowColor=glow;c.shadowBlur=detail?16:4;
  const lg=c.createRadialGradient(snout+1,-depth-18,0,snout+1,-depth-18,7);
  lg.addColorStop(0,'#fffbd6');lg.addColorStop(.45,glow);lg.addColorStop(1,rgba(glow,0));
  c.fillStyle=lg;c.beginPath();c.arc(snout+1,-depth-18,detail?7:3,0,TAU);c.fill();c.restore();
 }
 if(cfg.crest){
  for(let i=0;i<5;i++){
   const x=snout-16-i*11;
   c.beginPath();c.moveTo(x,-depth*.9);c.quadraticCurveTo(x+1,-depth-14-i%2*5,x+5,-depth-2);c.quadraticCurveTo(x+8,-depth-10,x+9,-depth*.88);c.closePath();
   c.fillStyle=rgba(pal[3],.3);c.fill();c.strokeStyle=rgba(pal[1],.5);c.lineWidth=.6;c.stroke();
  }
 }
 if(f.shape==='whale'){
  c.strokeStyle=rgba(pal[0],.55);c.lineWidth=1.1;
  c.beginPath();c.moveTo(snout-2,depth*.2);c.bezierCurveTo(snout-14,depth*.46,-6,depth*.5,8,depth*.44);c.stroke();
  c.strokeStyle=rgba(pal[2],.3);c.lineWidth=.7;
  c.beginPath();c.moveTo(snout-4,depth*.28);c.bezierCurveTo(snout-16,depth*.52,-8,depth*.56,6,depth*.5);c.stroke();
 }
 if(f.shape==='shark'){
  c.strokeStyle=rgba(pal[0],.7);c.lineWidth=1;
  c.beginPath();c.moveTo(snout-2,depth*.24);c.quadraticCurveTo(snout-9,depth*.36,snout-19,depth*.2);c.stroke();
  c.fillStyle='rgba(240,255,245,.8)';
  for(let i=0;i<3;i++){const tx=snout-6-i*3.2,ty=depth*.25;c.beginPath();c.moveTo(tx,ty);c.lineTo(tx+1,ty);c.lineTo(tx+.4,ty+1.8);c.closePath();c.fill();}
 }
 if(f.shape==='shark'||f.shape==='dragon'||f.shape==='angler'){
  for(const side of [-1,1]){
   c.strokeStyle=rgba(pal[3],.28);c.lineWidth=.6;
   c.beginPath();c.moveTo(snout-18,-depth*.55);c.quadraticCurveTo(snout-26,-depth*.2+side*6,snout-30,-depth*.1+side*9);c.stroke();
  }
 }
 photophores(c,snout,tail,depth,pal,f.tier);
 constellation(c,pal,f.tier,detail);
 c.restore();
}

function drawRay(c,f,pal,t,detail){
 const [back,body,belly,accent]=pal;
 const wag=Math.sin(t*2.1+f.id)*4;
 c.save();
 if(detail)aura(c,pal,f.tier);
 // Long whip tail with a small dorsal ridge.
 c.strokeStyle=rgba(back,.92);c.lineWidth=2;c.lineCap='round';
 c.beginPath();c.moveTo(-18,0);c.bezierCurveTo(-50,-4,-78,6+wag,-114,3+wag*1.6);c.stroke();
 c.strokeStyle=rgba(accent,.3);c.lineWidth=.5;c.stroke();
 // Far wing, lifted behind the body.
 c.beginPath();
 c.moveTo(16,-5);
 c.bezierCurveTo(-8,-20,-38,-42,-58,-66);
 c.bezierCurveTo(-70,-62,-62,-40,-48,-22);
 c.bezierCurveTo(-34,-8,-16,-1,16,-5);
 c.closePath();
 c.fillStyle=rgba(mix(back,body,.35),.68);
 c.fill();
 c.strokeStyle=rgba(back,.5);c.lineWidth=.7;c.stroke();
 // Near wing, broad and swept down.
 c.beginPath();
 c.moveTo(32,5);
 c.bezierCurveTo(14,18,-8,40,-30,64);
 c.bezierCurveTo(-46,72,-58,64,-52,46);
 c.bezierCurveTo(-44,26,-28,10,-8,2);
 c.closePath();
 const g=c.createLinearGradient(0,0,-58,58);
 g.addColorStop(0,mix(back,body,.55));
 g.addColorStop(.4,body);
 g.addColorStop(.85,mix(body,belly,.6));
 g.addColorStop(1,belly);
 c.fillStyle=g;c.fill();
 c.strokeStyle=rgba(back,.5);c.lineWidth=.9;c.stroke();
 if(detail){
  c.save();c.clip();
  for(let i=0;i<9;i++){
   const a=.35+i*.13;
   c.strokeStyle=rgba(i%2?accent:belly,.2);c.lineWidth=.55;
   c.beginPath();c.moveTo(24,2);c.lineTo(24+Math.cos(a)*86,Math.sin(a)*86);c.stroke();
  }
  for(let i=0;i<10;i++){
   const x=-4-hash(i+5)*40,y=12+hash(i+9)*44;
   c.fillStyle=rgba(i%3?accent:belly,.4);
   c.beginPath();c.arc(x,y,1+hash(i+2)*2.2,0,TAU);c.fill();
  }
  c.restore();
 }
 // Head, eyes, cephalic lobes and mouth.
 c.beginPath();c.ellipse(18,0,17,11,-.06,0,TAU);
 const hg=c.createLinearGradient(0,-12,0,12);
 hg.addColorStop(0,mix(back,body,.6));hg.addColorStop(1,belly);
 c.fillStyle=hg;c.fill();
 c.strokeStyle=rgba(back,.4);c.lineWidth=.6;c.stroke();
 for(const side of [-1,1]){
  c.beginPath();c.moveTo(29,side*4);c.quadraticCurveTo(43,side*8,47,side*15);c.quadraticCurveTo(39,side*10,31,side*7);c.closePath();
  c.fillStyle=rgba(body,.9);c.fill();
 }
 c.strokeStyle=rgba(back,.7);c.lineWidth=.9;
 c.beginPath();c.moveTo(32,2);c.quadraticCurveTo(37,4,41,2);c.stroke();
 for(let i=0;i<4;i++){
  c.strokeStyle=rgba(back,.55);c.lineWidth=.7;
  c.beginPath();c.moveTo(10+i*2.6,3);c.quadraticCurveTo(12+i*2.6,8,11+i*2.6,13);c.stroke();
 }
 eye(c,23,-4,3.2,accent,f.tier);
 photophores(c,23,-18,30,pal,f.tier);
 constellation(c,pal,f.tier,detail);
 c.restore();
}

function drawJelly(c,f,pal,t,detail){
 const [back,body,belly,accent]=pal;
 const pulse=1+Math.sin(t*2.2+f.id)*.05;
 c.save();
 if(detail)aura(c,pal,f.tier);
 // Tentacles behind the bell.
 c.lineCap='round';
 for(let i=0;i<8;i++){
  const x=-22+i*6.3;
  c.strokeStyle=rgba(i%2?accent:body,.5);
  c.lineWidth=i%3===0?1.4:1;
  c.beginPath();c.moveTo(x,10);
  c.bezierCurveTo(x-8+Math.sin(t*1.6+i)*5,30,x+8+Math.sin(t*1.2+i*2)*7,52,x-4+Math.sin(t*1.4+i*1.7)*8,70+i%3*7);
  c.stroke();
 }
 // Oral arms.
 for(let i=0;i<4;i++){
  const x=-14+i*9;
  c.strokeStyle=rgba(belly,.5);c.lineWidth=3.4;
  c.beginPath();c.moveTo(x,10);c.bezierCurveTo(x-6+Math.sin(t*1.8+i)*4,28,x+5,40,x-2+Math.sin(t*1.5+i)*6,52);c.stroke();
 }
 // Bell.
 c.save();
 c.scale(pulse,1);
 c.beginPath();
 c.moveTo(-31,8);
 c.bezierCurveTo(-33,-24,-14,-38,0,-38);
 c.bezierCurveTo(14,-38,33,-24,31,8);
 c.quadraticCurveTo(20,15,12,8);
 c.quadraticCurveTo(4,15,-4,8);
 c.quadraticCurveTo(-12,15,-20,8);
 c.quadraticCurveTo(-26,13,-31,8);
 c.closePath();
 const g=c.createLinearGradient(0,-40,0,12);
 g.addColorStop(0,rgba(belly,.92));g.addColorStop(.45,rgba(body,.8));g.addColorStop(1,rgba(accent,.25));
 c.fillStyle=g;c.fill();
 c.strokeStyle=rgba(accent,.75);c.lineWidth=1;c.stroke();
 if(detail){
  for(let i=0;i<6;i++){
   const x=-22+i*8.8;
   c.strokeStyle=rgba(accent,.28);c.lineWidth=.6;
   c.beginPath();c.moveTo(0,-35);c.quadraticCurveTo(x*.5,-16,x,6);c.stroke();
  }
  for(let i=0;i<4;i++){
   c.strokeStyle=rgba(belly,.7);c.lineWidth=1.5;
   c.beginPath();c.ellipse(-10+i*7,1,3.4,5,0,0,TAU);c.stroke();
  }
 }
 c.restore();
 eye(c,26,-8,2.6,accent,f.tier);
 constellation(c,pal,f.tier,detail);
 c.restore();
}

function drawHorse(c,f,pal,t,detail){
 const [back,body,belly,accent]=pal;
 c.save();
 if(detail)aura(c,pal,f.tier);
 c.lineCap='round';
 // Curled tail and trunk.
 c.strokeStyle=rgba(mix(back,body,.55),1);
 c.lineWidth=13;
 c.beginPath();
 c.moveTo(16,-26);
 c.bezierCurveTo(-6,-44,-24,-16,-8,6);
 c.bezierCurveTo(18,30,-14,46,-20,28);
 c.bezierCurveTo(-26,12,-4,22,-8,30);
 c.stroke();
 c.strokeStyle=rgba(belly,.5);
 c.lineWidth=5;
 c.beginPath();
 c.moveTo(16,-26);
 c.bezierCurveTo(-6,-44,-24,-16,-8,6);
 c.bezierCurveTo(18,30,-14,46,-20,28);
 c.stroke();
 // Armor rings.
 for(let i=0;i<9;i++){
  const q=i/9;
  c.strokeStyle=rgba(back,.35);c.lineWidth=.7;
  c.beginPath();
  c.ellipse(6-q*14,-24+q*48,7-q*2,2.4,.5-q*.3,0,TAU);c.stroke();
 }
 // Head, snout, coronet.
 c.beginPath();
 c.moveTo(12,-30);
 c.bezierCurveTo(24,-36,34,-32,38,-25);
 c.lineTo(46,-23);
 c.quadraticCurveTo(40,-18,34,-19);
 c.bezierCurveTo(32,-10,22,-8,14,-14);
 c.closePath();
 c.fillStyle=mix(back,body,.55);c.fill();
 c.strokeStyle=rgba(back,.5);c.lineWidth=.7;c.stroke();
 c.beginPath();c.moveTo(16,-32);c.lineTo(12,-44);c.lineTo(22,-36);c.closePath();c.fillStyle=rgba(accent,.8);c.fill();
 // Dorsal fin.
 c.beginPath();c.moveTo(2,-20);c.quadraticCurveTo(-6,-30,-12,-18);c.quadraticCurveTo(-8,-10,2,-12);c.closePath();
 c.fillStyle=rgba(accent,.3);c.fill();c.strokeStyle=rgba(accent,.5);c.lineWidth=.6;c.stroke();
 eye(c,29,-26,2.4,accent,f.tier);
 if(detail){
  for(let i=0;i<4;i++){c.fillStyle=rgba(belly,.5);c.beginPath();c.arc(22+i*3,-21+i*1.2,.7,0,TAU);c.fill();}
 }
 photophores(c,20,-20,26,pal,f.tier);
 constellation(c,pal,f.tier,detail);
 c.restore();
}

function drawShell(c,f,pal,t,detail){
 const [back,body,belly,accent]=pal;
 c.save();
 if(detail)aura(c,pal,f.tier);
 // Tentacles.
 c.lineCap='round';
 for(let i=0;i<8;i++){
  const a=-.9+i*.26;
  c.strokeStyle=rgba(i%2?accent:body,.65);
  c.lineWidth=1.6;
  c.beginPath();c.moveTo(18,2);
  c.quadraticCurveTo(30,Math.sin(a)*6,42+Math.cos(a)*8,Math.sin(a)*11+Math.sin(t*2+i)*2);
  c.stroke();
 }
 // Shell spiral.
 const shell=()=>{
  c.beginPath();
  for(let i=0;i<=56;i++){
   const a=i*.17,r=3+i*1.02;
   const x=-10+Math.cos(a+Math.PI)*r,y=Math.sin(a+Math.PI)*r*.92;
   i?c.lineTo(x,y):c.moveTo(x,y);
  }
  c.stroke();
 };
 c.strokeStyle=rgba(back,.4);c.lineWidth=30;shell();
 c.strokeStyle=rgba(body,.9);c.lineWidth=26;shell();
 c.strokeStyle=rgba(belly,.7);c.lineWidth=14;shell();
 // Chamber seams.
 for(let i=0;i<14;i++){
  const a=i*.39,r=8+i*4.1;
  const x=-10+Math.cos(a+Math.PI)*r,y=Math.sin(a+Math.PI)*r*.92;
  const x2=-10+Math.cos(a+Math.PI)*(r+13),y2=Math.sin(a+Math.PI)*(r+13)*.92;
  c.strokeStyle=rgba(back,.34);c.lineWidth=.8;
  c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();
 }
 // Hood and eye.
 c.beginPath();c.ellipse(20,4,14,12,-.3,0,TAU);
 const hg=c.createLinearGradient(8,-8,28,14);
 hg.addColorStop(0,mix(back,body,.5));hg.addColorStop(1,belly);
 c.fillStyle=hg;c.fill();
 eye(c,24,-1,2.8,accent,f.tier);
 photophores(c,24,-8,18,pal,f.tier);
 constellation(c,pal,f.tier,detail);
 c.restore();
}

function drawSquid(c,f,pal,t,detail){
 const [back,body,belly,accent]=pal;
 c.save();
 if(detail)aura(c,pal,f.tier);
 // Eight arms, thin and tapered, with sucker rows.
 c.lineCap='round';
 for(let i=0;i<8;i++){
  const a=-1.18+i*.337;
  const len=30+(i%2)*11;
  const ex=34+len*1.15,ey=Math.sin(a)*(16+len*.6);
  c.strokeStyle=rgba(i%2?mix(back,body,.35):body,.82);
  c.lineWidth=1.5;
  c.beginPath();c.moveTo(30,0);
  c.bezierCurveTo(48,Math.sin(a)*8,50+len*.35,Math.sin(a)*(12+len*.35)+Math.sin(t*1.8+i)*3,ex,ey);
  c.stroke();
  if(detail){
   for(let k=1;k<=3;k++){
    const q=k/4,x=34+(ex-34)*q,y=Math.sin(a)*(16+len*.6)*q;
    c.fillStyle=rgba(accent,.6);c.beginPath();c.arc(x,y,.65,0,TAU);c.fill();
   }
  }
 }
 for(const side of [-1,1]){
  c.strokeStyle=rgba(accent,.6);c.lineWidth=1.1;
  c.beginPath();c.moveTo(32,side*5);c.bezierCurveTo(56,side*11,74,side*20+Math.sin(t*2)*3,92,side*24);c.stroke();
  c.fillStyle=rgba(accent,.62);c.beginPath();c.ellipse(92,side*24,4.4,2.4,side*.3,0,TAU);c.fill();
 }
 // Streamlined mantle with a pointed tail.
 c.beginPath();
 c.moveTo(-66,0);
 c.bezierCurveTo(-48,-12,-16,-20,4,-19);
 c.bezierCurveTo(22,-17,29,-9,30,0);
 c.bezierCurveTo(29,9,22,17,4,19);
 c.bezierCurveTo(-16,20,-48,12,-66,0);
 c.closePath();
 const g=c.createLinearGradient(0,-20,0,20);
 g.addColorStop(0,back);g.addColorStop(.32,body);g.addColorStop(.7,mix(body,belly,.55));g.addColorStop(1,belly);
 c.fillStyle=g;c.fill();
 c.strokeStyle=rgba(back,.55);c.lineWidth=.8;c.stroke();
 // Rear swimming fins.
 for(const side of [-1,1]){
  c.beginPath();
  c.moveTo(-34,side*11);
  c.bezierCurveTo(-50,side*22,-62,side*30,-68,side*18);
  c.quadraticCurveTo(-56,side*8,-38,side*4);
  c.closePath();
  c.fillStyle=rgba(accent,.26);
  c.fill();
  c.strokeStyle=rgba(accent,.4);c.lineWidth=.6;c.stroke();
 }
 if(detail){
  for(let i=0;i<18;i++){
   const x=-56+hash(i+7)*74,y=(hash(i+3)-.5)*32;
   c.fillStyle=rgba(i%2?accent:back,.26);
   c.beginPath();c.arc(x,y,.8+hash(i+9)*1.8,0,TAU);c.fill();
  }
  c.strokeStyle=rgba(belly,.28);c.lineWidth=.6;
  c.beginPath();c.moveTo(-56,-3);c.quadraticCurveTo(-10,-13,26,0);c.stroke();
 }
 // Head and eye.
 c.beginPath();c.ellipse(28,0,10,12,0,0,TAU);
 c.fillStyle=mix(back,body,.5);c.fill();
 c.strokeStyle=rgba(back,.5);c.lineWidth=.6;c.stroke();
 eye(c,30,-7,4.2,accent,f.tier);
 photophores(c,24,-12,26,pal,f.tier);
 constellation(c,pal,f.tier,detail);
 c.restore();
}

function drawPuffer(c,f,pal,t,detail){
 const [back,body,belly,accent]=pal;
 const disc=f.shape==='disc';
 c.save();
 if(detail)aura(c,pal,f.tier);
 // Caudal fan and small dorsal/anal fins.
 c.beginPath();c.moveTo(-28,0);c.bezierCurveTo(-38,-13,-48,-18,-50,-8);c.quadraticCurveTo(-42,0,-50,8);c.bezierCurveTo(-48,18,-38,13,-28,0);c.closePath();
 c.fillStyle=rgba(body,.66);c.fill();c.strokeStyle=rgba(back,.4);c.lineWidth=.6;c.stroke();
 c.beginPath();c.moveTo(2,-26);c.quadraticCurveTo(-10,-38,-18,-24);c.quadraticCurveTo(-8,-21,2,-22);c.closePath();c.fillStyle=rgba(accent,.3);c.fill();
 c.beginPath();c.moveTo(2,26);c.quadraticCurveTo(-10,38,-18,24);c.quadraticCurveTo(-8,21,2,22);c.closePath();c.fillStyle=rgba(accent,.26);c.fill();
 // Round body with a small snout.
 c.beginPath();
 c.ellipse(0,0,disc?29:33,disc?35:31,0,0,TAU);
 const g=c.createLinearGradient(0,-34,0,34);
 g.addColorStop(0,back);g.addColorStop(.28,mix(back,body,.72));g.addColorStop(.55,body);g.addColorStop(.82,mix(body,belly,.68));g.addColorStop(1,belly);
 c.fillStyle=g;c.fill();
 c.strokeStyle=rgba(back,.42);c.lineWidth=.7;c.stroke();
 if(detail){
  c.save();c.beginPath();c.ellipse(0,0,disc?29:33,disc?35:31,0,0,TAU);c.clip();
  if(disc){
   for(let i=0;i<4;i++){c.fillStyle=rgba(back,.2);c.fillRect(-8+i*6.4,-38,2.6,76);}
   c.strokeStyle=rgba(accent,.5);c.lineWidth=2.2;
   c.beginPath();c.ellipse(0,0,26,32,-.25,Math.PI*.18,Math.PI*1.45);c.stroke();
   c.fillStyle=rgba(accent,.18);c.beginPath();c.ellipse(-8,-2,14,24,-.2,0,TAU);c.fill();
  }else{
   for(let i=0;i<18;i++){const a=i/18*TAU,r=12+hash(i+2)*14;c.fillStyle=rgba(i%2?accent:back,.3);c.beginPath();c.arc(Math.cos(a)*r,Math.sin(a)*r,1.2+hash(i+4)*2,0,TAU);c.fill();}
   c.strokeStyle=rgba(belly,.34);c.lineWidth=.9;c.beginPath();c.ellipse(-3,6,19,13,0,0,TAU);c.stroke();
  }
  c.restore();
 }
 if(!disc){
  for(let i=0;i<16;i++){
   const a=i/16*TAU,x=Math.cos(a)*30,y=Math.sin(a)*29;
   c.strokeStyle=rgba(accent,.5);c.lineWidth=.9;
   c.beginPath();c.moveTo(x*.76,y*.76);c.lineTo(x*1.16,y*1.16);c.stroke();
  }
 }
 mouth(c,32,disc?11:10,pal,false,detail);
 if(disc){c.strokeStyle=rgba(back,.7);c.lineWidth=1.1;c.beginPath();c.moveTo(27,1);c.quadraticCurveTo(31,2.4,34,1);c.stroke();}
 eye(c,19,-9,3.3,accent,f.tier);
 photophores(c,20,-28,28,pal,f.tier);
 constellation(c,pal,f.tier,detail);
 c.restore();
}

// ---------------------------------------------------------------------------
// Public entry point
// ---------------------------------------------------------------------------

const SPLINE={ray:1.02,jelly:.98,horse:.92,shell:.98,squid:.98,puffer:.96,disc:.96};

export function drawFish(c,f,x,y,size=80,t=0,dir=1,detail=true){
 const pal=fishPalette(f);
 const scale=(size/100)*(SPLINE[f.shape]||1);
 c.save();
 c.translate(x,y);
 c.scale(scale*dir,scale);
 c.rotate(Math.sin(t*2+f.id)*.032);
 if(['ray'].includes(f.shape))drawRay(c,f,pal,t,detail);
 else if(f.shape==='jelly')drawJelly(c,f,pal,t,detail);
 else if(f.shape==='horse')drawHorse(c,f,pal,t,detail);
 else if(f.shape==='shell')drawShell(c,f,pal,t,detail);
 else if(f.shape==='squid')drawSquid(c,f,pal,t,detail);
 else if(f.shape==='puffer'||f.shape==='disc')drawPuffer(c,f,pal,t,detail);
 else drawElongated(c,f,pal,t,detail);
 c.restore();
}

// A swimming layer for the star fish: the portrait is drawn once into an
// offscreen buffer, then blitted in narrow columns whose vertical offset
// follows a travelling wave from tail to head. This bends the whole animal
// (body, fins, scales and glow together) instead of sliding a rigid sprite,
// so the catch thrashes instead of hanging like a sticker on the line.
let swimBuffer=null;
const VERTICAL={horse:1,jelly:1};
export function drawFishSwim(c,f,x,y,size,t,dir=1,detail=true,strength=1){
 if(VERTICAL[f.shape])return drawFish(c,f,x,y,size,t,dir,detail);
 if(!swimBuffer)swimBuffer=document.createElement('canvas');
 // Round the workspace to 16px steps so per-frame sizing does not thrash
 // the canvas allocation while the catch moves.
 const gw=Math.ceil(size/16)*16,w=Math.ceil(gw*3.4/2)*2,h=Math.ceil(gw*2.1/2)*2;
 if(swimBuffer.width!==w||swimBuffer.height!==h){swimBuffer.width=w;swimBuffer.height=h;}
 const s=swimBuffer.getContext('2d'),cx=swimBuffer.width>>1,cy=swimBuffer.height>>1;
 s.clearRect(0,0,swimBuffer.width,swimBuffer.height);
 drawFish(s,f,cx,cy,size,t,1,detail);
 // Amplitude grows toward the tail; the head keeps a slow, living sway.
 const amp=size*.105*strength,phase=t*3.4+f.id*.7;
 const cols=Math.max(26,Math.round(swimBuffer.width/9));
 c.save();
 c.translate(x,y);
 if(dir<0)c.scale(-1,1);
 for(let i=0;i<cols;i++){
  const sx=Math.round(i*swimBuffer.width/cols),sx2=Math.round((i+1)*swimBuffer.width/cols),sw=sx2-sx;
  if(sw<=0)continue;
  const q=(sx+sw*.5)/swimBuffer.width,tail=1-q;
  const dy=-amp*Math.pow(tail,1.35)*Math.sin(phase+tail*3.1)-amp*.16*Math.sin(phase-1.15)*q*q;
  // One-pixel overlap hides the hairline seams between fractional columns.
  c.drawImage(swimBuffer,sx,0,sw+1,swimBuffer.height,sx-cx,dy-cy,sw+1,swimBuffer.height);
 }
 c.restore();
}

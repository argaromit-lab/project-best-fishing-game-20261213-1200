import {fishPalette} from './fish-colors.js';
const TAU=Math.PI*2;
const poly=(c,pts,fill,stroke)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke();}};
const orb=(c,x,y,r,color)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=color;c.fill();};
export const MONSTER_NAMES=[
 'Wickjaw imp','Razorribbon','Copper minebelly','Hookwing fiend','Moonmaw medusa','Glassfang wyrm',
 'Thornmantle terror','Spinecoil basilisk','Reefbone tyrant','Mosaic devourer','Sawtooth lance','Coffin-shell horror',
 'Thunderjaw butcher','Amethyst flayer','Prism venomlord','Stormkite reaper','Echo skullgullet','Violet kraken',
 'Ironcrypt behemoth','Solar doomribbon','Gilded maw','Astral boneking','Pendulum executioner','Cathedral dreadwhale',
 'The Pale Worldeater','Eventide hydra','Voidmouth oracle','Crown of Teeth','Last-light annihilator','Orrery hellwyrm'
];
export const MONSTER_LORE=[
 'Its lantern is a false promise. The second light is the eye inside its throat.',
 'Six blade fins fold flat until the prey swims close enough to become a ribbon.',
 'A living sea mine. Its armored stomach swells before the spines spring outward.',
 'Hooked wings gather the current while its lower jaw drags like an anchor.',
 'Beneath the luminous bell hangs a ring of hungry mouths and grasping arms.',
 'Glass teeth grow through its skull. It grinds the seabed into glittering sand.',
 'A thorn forest with wings. The small lights along its back are watching eyes.',
 'Its coiled tail crushes reef stone. The crown of horns never stops growing.',
 'A rib cage of coral surrounds a mouth built to swallow other predators.',
 'Each beautiful tile is a plate of stolen armor from a different victim.',
 'Its nose is a serrated spear. It turns sideways only after the strike.',
 'The shell closes like a coffin. Four hooked arms search outside for its next meal.',
 'Thunder rolls between its two jaws a heartbeat before they snap shut.',
 'Its violet veil conceals hooked ribs that unfurl like a second skeleton.',
 'Venom shines at the tip of every prism. Its warning colors are a promise.',
 'Twin scythe wings cast a shadow that moves before the monster does.',
 'The skull is translucent. Its lure illuminates the teeth from inside.',
 'Eight armored arms and two harpoons. Its ink leaves the shape of a screaming star.',
 'A walking vault of iron plates. The hinges breathe and the lock has teeth.',
 'A strip of burning daylight lined with blades that never cool.',
 'A golden eclipse opens down the middle to reveal an impossible circular mouth.',
 'Its mane is a crown of bones. Each horn remembers a different vanished beast.',
 'Its heavy hooks swing in perfect time. Sailors count the beats and stop at twelve.',
 'Its ribs form cathedral arches. Whole shoals disappear between the pillars.',
 'The pale wings carry a map of oceans it has already consumed.',
 'Three horned heads share one endless body. They disagree only about which way to bite.',
 'Its luminous bait resembles a tiny moon. Behind it waits a mouth without a bottom.',
 'A ring of teeth turns inside its crown. Even its shadow seems to chew.',
 'A dying constellation burns between its armored ribs. Nothing nearby stays dark for long.',
 'A horned star-dragon wearing the broken rings of an ancient celestial machine.'
];
// Anatomy surrounds the base animal, preserving its recognizable body while changing its silhouette.
export function monsterLayer(c,f,x,y,size,t,dir,front=false,detail=true){
 c.save();c.translate(x,y);c.scale(size/100*dir,size/100);c.rotate(Math.sin(t*2+f.id)*.025);
 const [back,body,belly,accent]=fishPalette(f),tier=f.tier,kind=f.id%6;
 const long=['ribbon','eel','dragon'].includes(f.shape),ray=f.shape==='ray',tentacle=['jelly','squid','shell'].includes(f.shape);
 const breath=Math.sin(t*3+f.id),glow=accent;
 c.lineCap='round';c.lineJoin='round';
 if(!front){
  const count=4+tier;
  for(let i=0;i<count;i++){
   const bx=(long?-85:-35)+i*(long?120:68)/Math.max(1,count-1),by=ray?-16:-12;
   const height=18+(i%3)*8+tier*3;
   poly(c,[[bx-6,by+4],[bx-12,by-height],[bx+3,by-10],[bx+9,by+6]],back,accent+'a0');
   if(kind%2===0)poly(c,[[bx-5,10],[bx-13,24+height*.35],[bx+8,14]],back,body);
  }
  const arms=tentacle?6:kind===3?4:2;
  for(let i=0;i<arms;i++){
   const side=i%2?1:-1,rootX=tentacle?-20:-15+i*7,rootY=side*13;
   c.strokeStyle=back;c.lineWidth=tentacle?6:4;c.beginPath();c.moveTo(rootX,rootY);c.bezierCurveTo(rootX-24,rootY+side*31,rootX+24+breath*6,side*(35+i*4),rootX-25-i*4,side*(46+i*4));c.stroke();
   c.strokeStyle=accent+'b0';c.lineWidth=1;c.stroke();
   poly(c,[[rootX-25-i*4,side*(46+i*4)],[rootX-14-i*4,side*(34+i*4)],[rootX-17-i*4,side*(49+i*4)]],belly);
  }
  if(ray){for(const side of [-1,1])poly(c,[[-30,side*24],[-70,side*(61+breath*3)],[-39,side*42],[-12,side*18]],back,accent);}
  if(f.id===25){for(const side of [-1,1]){c.strokeStyle=body;c.lineWidth=9;c.beginPath();c.moveTo(16,0);c.quadraticCurveTo(32,side*29,60,side*29);c.stroke();poly(c,[[52,side*29],[70,side*23],[67,side*36],[52,side*38]],body,accent);poly(c,[[59,side*24],[61,side*12],[51,side*26]],belly);orb(c,61,side*29,2,accent);}}
 }else{
  // Overlapping cheek armor, with luminous seams rather than a flat recolor.
  if(!tentacle)for(let i=0;i<3+tier;i++){const bx=-28+i*11;poly(c,[[bx,-12],[bx+10,-8],[bx+6,7],[bx-2,9]],i%2?body:back,belly+'80');}
  const mx=tentacle?(f.shape==='squid'?-8:8):f.shape==='horse'?26:long?37:25;
  const my=f.shape==='jelly'?2:4,mw=tentacle?14:kind===2?16:22,mh=kind===4?14:10+tier;
  c.save();c.translate(mx,my);c.rotate(long?-.12:.04);
  const radial=['disc','puffer','jelly','shell'].includes(f.shape);
  if(radial){
   c.beginPath();c.ellipse(0,0,mh+5,mh+7,0,0,TAU);c.fillStyle='#071323';c.fill();c.strokeStyle=accent;c.lineWidth=2;c.stroke();
   const teeth=detail?12:8;for(let i=0;i<teeth;i++){const a=i/teeth*TAU,r=mh+4;poly(c,[[Math.cos(a-.1)*r,Math.sin(a-.1)*r],[Math.cos(a+.1)*r,Math.sin(a+.1)*r],[Math.cos(a)*(r-6),Math.sin(a)*(r-6)]],'#ffe9bc');}
   orb(c,0,0,3,accent);orb(c,0,0,1.5,'#091526');
  }else{
   c.beginPath();c.moveTo(-mw,-mh*.65);c.quadraticCurveTo(mw*.4,-mh*1.3,mw+6,-mh*.4);c.lineTo(mw+2,mh);c.quadraticCurveTo(-mw*.4,mh*1.4,-mw,-mh*.65);c.fillStyle='#071323';c.fill();c.strokeStyle=accent;c.lineWidth=1.3;c.stroke();
   const teeth=detail?6+tier:4;
   for(let i=0;i<teeth;i++){const tx=-mw+4+i*(mw*2-3)/(teeth-1),len=4+(i%3)*2+tier*.5;poly(c,[[tx,-mh*.6],[tx+4,-mh*.5],[tx+1,len-mh*.6]],'#fff1c4');if(i%2===0)poly(c,[[tx,mh*.9],[tx+4,mh*.85],[tx+2,mh*.9-len*.8]],'#c7f5df');}
  }
  c.restore();
  const ex=tentacle?8:long?35:23,ey=-12;
  poly(c,[[ex-8,ey-3],[ex+8,ey-6],[ex+5,ey+3],[ex-7,ey+3]],'#102137');
  c.shadowColor=glow;c.shadowBlur=detail?9:2;orb(c,ex,ey,3.5,glow);c.shadowBlur=0;
  poly(c,[[ex-.8,ey-3],[ex+.8,ey-3],[ex+.5,ey+3],[ex-.5,ey+3]],'#091b2b');
  if(kind===0||tier>=3){orb(c,ex-11,ey-3,2,glow);orb(c,ex-20,ey-1,1.5,glow);}
  poly(c,[[ex-7,ey-6],[ex-16,ey-29-tier*2],[ex+1,ey-9]],back,belly);
  if(kind===1||kind===5)poly(c,[[ex+2,ey-7],[ex+12,ey-30-tier*2],[ex+9,ey-4]],body,accent);
  // Bioluminescent rib slits provide a distinct motion rhythm beneath the armor.
  for(let i=0;i<3;i++){c.strokeStyle=accent+(detail?'cc':'80');c.lineWidth=1.4;c.beginPath();c.moveTo(-20+i*10,-3);c.quadraticCurveTo(-15+i*10,2+breath,-18+i*10,9);c.stroke();}
 }
 c.restore();
}

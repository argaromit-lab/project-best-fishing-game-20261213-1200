import {MONSTER_NAMES,MONSTER_LORE} from './monster-anatomy.js';
export const RARITIES = ['Common','Uncommon','Rare','Epic','Mythic'];
export const COLORS = ['#bee6d7','#8de6a8','#86d7ff','#d6a5ff','#ffd087'];
export const ZONES = [
 {name:'The Lantern Shoals',depth:60,color:'#36bcb9',need:0,boat:0,lore:'Glass shallows, drifting lanterns. A gentle place to learn the language of the line.'},
 {name:'The Inverted Garden',depth:140,color:'#96dbaa',need:3,boat:1,lore:'A forest growing toward the moon. Weed-dwellers hide among the hanging roots.'},
 {name:'The Violet Fault',depth:280,color:'#bba5f6',need:7,boat:2,lore:'Storms echo through a broken observatory. Predators strike between the thunder.'},
 {name:'The Drowned Orrery',depth:480,color:'#edbc76',need:12,boat:3,lore:'A machine older than the tides. Its slow-turning rings shelter impossible life.'},
 {name:'The Starless Well',depth:800,color:'#88dcff',need:18,boat:4,lore:'Beyond the last light, a sleeping constellation is waiting to be brought home.'}
];
// Every row: name, body archetype, fight behavior, weight range, affinity, lore.
const rows = [
 ['Lantern sprat','sprat','weave',.3,1.4,'Clear','It keeps a tiny sunrise behind its ribs. Sailors follow their shoals home.'],
 ['Ribbon minnow','ribbon','dart',.2,1.1,'Rain','A living stroke of silver, sewing the rain back into the sea.'],
 ['Copper puffling','puffer','pulse',.6,2.2,'Clear','Inflates when embarrassed. Its copper freckles never appear in the same places twice.'],
 ['Sailfin mote','sail','glide',.4,1.8,'Mist','Its translucent sail catches currents too small for an instrument to measure.'],
 ['Moonbell jelly','jelly','pulse',.3,1.5,'Mist','The bell rings silently once for every moon it has seen.'],
 ['Tideglass loach','eel','burrow',.5,2.1,'Rain','A little river of glass. It buries itself when the water grows quiet.'],
 ['Fernwing skate','ray','glide',1.8,5.2,'Clear','Carries a garden of luminous ferns across its broad green wings.'],
 ['Spindle seahorse','horse','weave',.4,1.7,'Mist','Winds its tail around the roots of floating islands to sleep.'],
 ['Coral crownfin','crown','dart',1.2,4.8,'Rain','Its crown is borrowed from the reef and returned at the end of every season.'],
 ['Lattice koi','koi','weave',2,6.8,'Clear','The markings on its back resemble maps of places that do not exist yet.'],
 ['Verdant needle','needle','dart',.8,3.5,'Rain','Sews holes in kelp leaves with a sharp, luminous nose.'],
 ['Dewdrop nautilus','shell','pulse',1.1,4.6,'Mist','Each chamber preserves a single drop of the rain that hatched it.'],
 ['Thunderjaw','shark','surge',8,24,'Rain','Its teeth hum a moment before lightning strikes the surface.'],
 ['Amethyst veil','ribbon','weave',3,11,'Mist','An unbroken ribbon of violet; nobody has found where its tail ends.'],
 ['Prism lionfish','crown','pulse',2.5,9,'Clear','Splits the light into colors for which sailors have no names.'],
 ['Stormkite ray','ray','surge',6,18,'Rain','Flies in the dark water beneath a thunderhead, matching its every turn.'],
 ['Echo angler','angler','ambush',4,15,'Mist','The light on its forehead blinks with the memory of distant stars.'],
 ['Violet cuttle','squid','dart',3,12,'Clear','Writes its dreams in ink that shines only at twilight.'],
 ['Clockwork sturgeon','sturgeon','burrow',15,46,'Clear','Armored plates turn like the teeth of a very patient clock.'],
 ['Solar oarfish','ribbon','surge',9,35,'Rain','A strip of captured sunlight that slipped through the gears of the orrery.'],
 ['Gilded eclipse','disc','pulse',8,28,'Mist','A moving shadow encircled by a rim of liquid gold.'],
 ['Astral lion','crown','ambush',12,40,'Clear','Its amber mane holds the light of an extinct constellation.'],
 ['Pendulum squid','squid','weave',10,32,'Rain','Measures time in the slow swing of its two longest arms.'],
 ['Cathedral whale','whale','glide',35,110,'Mist','Each breath sounds like wind through the arches of a drowned cathedral.'],
 ['The Pale Cartographer','ray','weave',30,95,'Mist','Every new star appears on its wings before it appears in the sky.'],
 ['Eventide serpent','eel','surge',40,130,'Rain','Its body lies between the last second of dusk and the first of night.'],
 ['Void lantern','angler','ambush',24,85,'Clear','An empty light. Look into it and remember a journey you have never taken.'],
 ['Crown of the Deep','crown','pulse',45,140,'Rain','The sea has no king. But sometimes it wears a crown.'],
 ['Last-light leviathan','whale','surge',80,260,'Mist','The last star to go out will become the first light inside its heart.'],
 ['Orrery dragon','dragon','dart',55,180,'Clear','A constellation that refused to remain in the sky. Bring it home.']
];
export const SPECIES = rows.map((r,i)=>({id:i,name:MONSTER_NAMES[i],shape:r[1],behavior:r[2],min:r[3],max:r[4],weather:r[5],lore:MONSTER_LORE[i],tier:Math.floor(i/6),zone:Math.floor(i/6),depth:Math.round(ZONES[Math.floor(i/6)].depth*(.2+(i%6)*.12)),color:COLORS[Math.floor(i/6)],value:Math.round(22*Math.pow(2.25,Math.floor(i/6))*(1+(i%6)*.18)),length:Math.round(12+Math.sqrt(r[4])*14),pattern:i%6}));
export const BEHAVIORS = {weave:'Weaver · counter its changing direction',dart:'Darter · fast bursts, then a short rest',pulse:'Pulsar · release during inflation',glide:'Glider · steady pull, long recovery',burrow:'Diver · builds pressure at depth',surge:'Surger · release during the red wake',ambush:'Ambusher · feints before a hard pull'};
export const LURES = [
 {name:'Glow grub',description:'Balanced. Draws all local species.',shape:null,cost:0},
 {name:'Silver spinner',description:'Attracts darters and ribbon fish.',shape:['dart','weave'],cost:80},
 {name:'Moon bell',description:'Attracts pulsars and gliders.',shape:['pulse','glide'],cost:120},
 {name:'Abyss ember',description:'Attracts surgers, ambushers and divers.',shape:['surge','ambush','burrow'],cost:200}
];
export const GEAR = {
 rod:{name:'Rods',names:['Driftwood rod','Reefglass rod','Stormspun rod','Astral conductor','Leviathan branch'],cost:[130,360,850,1800],effect:'More power, luck and tension control. Each level: +18% power, +3% luck, −5% tension.'},
 reel:{name:'Reels',names:['Handwound reel','Copper ratchet','Tidal bearing','Moonwheel','Void spindle'],cost:[100,280,650,1400],effect:'Faster retrieve and stronger line. Each level: +15% retrieve, +8% line safety.'},
 boat:{name:'Vessel',names:['Lantern skiff','Rootrunner hull','Stormbreaker keel','Orrery bathysphere','Starwell ark'],cost:[180,500,1100,2300],effect:'Each hull unlocks the next deeper sea once its discovery beacon is lit.'},
 sonar:{name:'Sonar',names:['Listening bowl','Echo lens','Choral array','Deep choir','Starfinder'],cost:[90,240,600,1250],effect:'Longer sonar reveals and a stronger depth-match bonus. Each level: +5 s scan, +4% luck.'}
};

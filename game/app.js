import {FishingSimulation} from './simulation.js';
import {OceanRenderer} from './ocean-renderer.js';
import {OceanAudio} from './audio.js';
import {ExpeditionUI,$} from './ui.js';
const sim=new FishingSimulation(),audio=new OceanAudio(),renderer=new OceanRenderer($('sea'),sim),ui=new ExpeditionUI(sim,audio);
// A reload on the catch decision restores the pending fish without counting it twice.
const pending=sim.save.log.find(c=>c.disposition==='pending');
if(pending){const {SPECIES}=await import('./species.js');sim.catchData={...pending};sim.fish=SPECIES[pending.id];sim.state='caught';}
const advance=sim.update.bind(sim);
sim.update=dt=>{if(sim.state!=='caught')advance(dt);};
const updateUI=ui.update.bind(ui);
ui.update=dt=>{updateUI(dt);$('mission').hidden=sim.state==='fight';};
// Freeze the presentation as well as simulation while a modal pauses the expedition.
const drawFrame=renderer.render.bind(renderer);
renderer.render=dt=>{if(!sim.paused)drawFrame(dt);};
// Inputs become simulation intents; the fixed step owns every gameplay transition.
const held=new Set();let pointerHeld=false,leanTouch=0;
function press(){if(ui.panel||$('pauseDialog').open||$('catchDialog').open)return;sim.press();}
function release(){sim.release();}
$('cast').addEventListener('pointerdown',e=>{e.preventDefault();pointerHeld=true;$('cast').setPointerCapture(e.pointerId);press();});
$('cast').addEventListener('pointerup',e=>{pointerHeld=false;release();});
$('cast').addEventListener('pointercancel',()=>{pointerHeld=false;release();});
$('begin').onclick=()=>{sim.save.tutorial=1;ui.toast('Hold Space to charge your cast. Release in the white band.');$('cast').focus();};
for(const [id,dir] of [['leanLeft',-1],['leanRight',1]]){$(id).addEventListener('pointerdown',e=>{e.preventDefault();$(id).setPointerCapture(e.pointerId);leanTouch=dir;});for(const ev of ['pointerup','pointercancel'])$(id).addEventListener(ev,()=>leanTouch=0);}
window.addEventListener('keydown',e=>{if(e.target instanceof HTMLInputElement)return;if(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();if(e.repeat)return;held.add(e.code);if(e.code==='Escape'){if(ui.panel)ui.close();else if($('pauseDialog').open)ui.resume();else if(!ui.panel&&sim.state!=='caught')ui.pause();return;}if(ui.panel||$('pauseDialog').open||$('catchDialog').open)return;if(e.code==='Space')press();if(e.code==='KeyQ')$('sonar').click();if(e.code==='KeyE')$('chum').click();if(e.code==='KeyB')ui.open('bestiary');if(e.code==='KeyG')ui.open('shop');if(e.code==='KeyI')ui.open('inventory');if(e.code==='KeyM')ui.open('chart');if(e.code==='KeyP')ui.pause();});
window.addEventListener('keyup',e=>{held.delete(e.code);if(e.code==='Space')release();});
window.addEventListener('blur',()=>{held.clear();pointerHeld=false;leanTouch=0;sim.input.hold=false;sim.input.lean=0;if(sim.state==='charging')sim.transition('idle');});
document.addEventListener('visibilitychange',()=>{if(document.hidden){sim.persist();if(!sim.paused&&sim.state!=='caught')ui.pause();}});
let last=performance.now(),accumulator=0,saveTimer=0,warnTimer=0;const STEP=1/60;
function frame(now){const dt=Math.min(.1,(now-last)/1000);last=now;accumulator+=dt;sim.input.lean=leanTouch||((held.has('KeyA')||held.has('ArrowLeft')?-1:0)+(held.has('KeyD')||held.has('ArrowRight')?1:0));let steps=0;while(accumulator>=STEP&&steps++<6){sim.update(STEP);accumulator-=STEP;}for(const e of sim.events.splice(0)){renderer.event(e);audio.play(e.type);if(e.type==='toast'||e.type==='fail')ui.toast(e.text);}if(sim.state==='fight'&&sim.input.hold&&!sim.paused)audio.play('reel');warnTimer-=dt;if(sim.tension>.84&&sim.state==='fight'&&warnTimer<=0){audio.play('warning');warnTimer=.65;}renderer.render(sim.paused?0:dt);ui.update(dt);saveTimer+=dt;if(saveTimer>10){sim.persist();saveTimer=0;}requestAnimationFrame(frame);}
requestAnimationFrame(frame);window.addEventListener('beforeunload',()=>sim.persist());
// Read-only diagnostics for deterministic verification; no progression shortcuts.
window.lumenwake={snapshot:()=>JSON.parse(JSON.stringify({state:sim.state,time:sim.time,depth:sim.depth,charge:sim.charge,tension:sim.tension,stamina:sim.stamina,progress:sim.progress,pull:sim.pull,surging:sim.surging,recovering:sim.recovering,fish:sim.fish?.id,save:sim.save,paused:sim.paused})),renderStill:()=>renderer.render(0)};

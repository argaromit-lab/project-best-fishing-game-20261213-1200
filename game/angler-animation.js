// Presentation-only pose, shared by the articulated angler and the line attachment.
export function anglerPose(sim,reduced=false){
 const t=reduced?0:sim.time,active=sim.state==='fight',charge=sim.state==='charging'?sim.charge:0;
 const cast=sim.state==='casting'?Math.min(1,sim.stateTime/.5):0;
 const snap=sim.state==='casting'?Math.sin(cast*Math.PI):0;
 const strain=active?sim.tension:0,lean=active?sim.input.lean:0;
 const reel=active&&sim.input.hold?Math.sin(t*17):0;
 const hip={x:-3,y:-25};
 const shoulder={x:-3-charge*12+snap*17-strain*10+lean*5,y:-53+Math.sin(t*1.4)*1.1+strain*6};
 const grip={x:32-charge*35+snap*27-strain*6+lean*7,y:-36-charge*23-snap*9+reel*1.4};
 const tip={x:106-charge*112+snap*32-strain*17+lean*8,y:-99-charge*29+snap*42+strain*32};
 return {hip,shoulder,grip,tip,reel,strain,charge,scarf:Math.sin(t*3.2)*4+snap*13};
}

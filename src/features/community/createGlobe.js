import { clamp, hasFinePointer } from '@/utils';

/** Framework-free canvas renderer. Returns a cleanup function. */
export default function createGlobe(stage, canvas) {
 const c = canvas.getContext('2d');
 if (!c) return undefined;
 const reduce = matchMedia('(prefers-reduced-motion: reduce)');
 let W=0,H=0,dpr=1,frameId=0,visible=false,rotY=.2,rotX=-.17,targetX=0,targetY=0,base=performance.now(),last=base;
 const points=[];
 const N=1800,phi=Math.PI*(3-Math.sqrt(5));
 // Fibonacci lattice on the sphere, decorative approximation of world continents.
 function land(lon,lat){
  const islands=[[-102,45,48,29],[-74,12,18,23],[-60,-19,27,38],[-13,52,21,15],[40,8,30,35],[75,53,65,30],[110,22,27,32],[137,-25,23,17],[49,-18,8,13],[4,30,14,18]];
  let v=0;for(const [x,y,rx,ry] of islands){let dx=(lon-x)/rx,dy=(lat-y)/ry;v=Math.max(v,1-dx*dx-dy*dy)}
  const noise=Math.sin(lon*.19+lat*.3)*.11+Math.sin(lon*.43-lat*.22)*.08;
  return v+noise>.2;
 }
 for(let i=0;i<N;i++){const y=1-2*(i+.5)/N, r=Math.sqrt(1-y*y),a=i*phi,x=Math.cos(a)*r,z=Math.sin(a)*r,lon=Math.atan2(z,x)*180/Math.PI,lat=Math.asin(y)*180/Math.PI;points.push({x,y,z,land:land(lon,lat)})}
 function size(){
  const r=stage.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);c.setTransform(dpr,0,0,dpr,0,0);
 }
 function project(x,y,z,R,cx,cy){
  const cyy=Math.cos(rotY),syy=Math.sin(rotY),cxx=Math.cos(rotX),sxx=Math.sin(rotX);
  const x1=x*cyy-z*syy,z1=x*syy+z*cyy,y1=y*cxx-z1*sxx,z2=y*sxx+z1*cxx;const scale=3.6/(3.6-z2);
  return{x:cx+x1*R*scale,y:cy+y1*R*scale,z:z2,scale}
 }
 function draw(now){
  frameId=0;const dt=Math.min((now-last)/1000,.045);last=now;
  if(!reduce.matches){rotY+=dt*(.21+targetX*.85);rotX+=((-0.17+targetY*.4)-rotX)*.06}
  c.clearRect(0,0,W,H);const cx=W/2,cy=H/2,R=Math.min(W,H)*.32;
  if(R<=0)return;
  const glow=c.createRadialGradient(cx,cy,0,cx,cy,R*1.6);glow.addColorStop(0,'#9aae3528');glow.addColorStop(.55,'#7b8d2114');glow.addColorStop(1,'#7b8d2100');c.fillStyle=glow;c.fillRect(0,0,W,H);
  c.save();c.strokeStyle='#d9f65a32';c.lineWidth=1;
  for(let ring=0;ring<3;ring++){
    c.beginPath();c.ellipse(cx,cy,R*(1.34+ring*.13),R*(.37+ring*.07),(-.5+ring*.46),0,Math.PI*2);c.stroke();
  }c.restore();
  const sphere=c.createRadialGradient(cx-R*.24,cy-R*.3,R*.05,cx,cy,R*1.08);sphere.addColorStop(0,'#455033');sphere.addColorStop(.65,'#232e21');sphere.addColorStop(1,'#111910');
  c.fillStyle=sphere;c.beginPath();c.arc(cx,cy,R*1.04,0,Math.PI*2);c.fill();
  c.strokeStyle='#d9f65a55';c.stroke();
  const drawPoints=points.map(p=>({...project(p.x,p.y,p.z,R,cx,cy),land:p.land})).filter(p=>p.z>-.01).sort((a,b)=>a.z-b.z);
  for(const p of drawPoints){
   const alpha=.2+p.z*.8;c.globalAlpha=p.land?alpha:alpha*.36;
   c.fillStyle=p.land?'#d9f65a':'#73835d';c.beginPath();c.arc(p.x,p.y,(p.land?1.7:1.02)*p.scale,0,Math.PI*2);c.fill();
  }
  c.globalAlpha=1;
  const a=(now-base)*.00035;const satX=cx+Math.cos(a)*R*1.54,satY=cy+Math.sin(a)*R*.6;
  c.fillStyle='#e5ff80';c.shadowBlur=17;c.shadowColor='#d9f65a';c.beginPath();c.arc(satX,satY,4,0,Math.PI*2);c.fill();c.shadowBlur=0;
  if(visible&&!reduce.matches)frameId=requestAnimationFrame(draw);
 }
 const move=e=>{if(!hasFinePointer())return;const r=stage.getBoundingClientRect();targetX=clamp((e.clientX-r.left)/r.width-.5,-.5,.5)*1.4;targetY=clamp((e.clientY-r.top)/r.height-.5,-.5,.5)};
 const leave=()=>{targetX=0;targetY=0};
 stage.addEventListener('pointermove',move,{passive:true});
 stage.addEventListener('pointerleave',leave);
 const stop=()=>{cancelAnimationFrame(frameId);frameId=0};
 const resize=new ResizeObserver(()=>{size();if(!frameId)draw(performance.now())});
 resize.observe(stage);
 const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible)stop();else if(!frameId){last=performance.now();draw(last)}},{threshold:.05});
 view.observe(stage);
 const onMotion=()=>{stop();draw(performance.now())};
 reduce.addEventListener('change',onMotion);
 return ()=>{stop();resize.disconnect();view.disconnect();reduce.removeEventListener('change',onMotion);stage.removeEventListener('pointermove',move);stage.removeEventListener('pointerleave',leave)};
}

export const ICE=[{x:0,z:0,r:10,h:1.6},{x:28,z:-24,r:12,h:2.1},{x:-29,z:-32,r:10,h:1.3},{x:44,z:20,r:11,h:1.8},{x:-40,z:23,r:13,h:2.4},{x:4,z:-65,r:14,h:2},{x:6,z:48,r:9,h:1.2}];
export function createPlayer(){return {x:0,y:1.6,z:2,vy:0,grounded:true,yaw:0};}
export function resetPlayer(p){Object.assign(p,createPlayer());}
export function stepPlayer(p,input,dt,ice=ICE){
 const old={x:p.x,y:p.y,z:p.z};
 const speed=p.grounded?4.8:input.boost?15:8;
 const mag=Math.max(1,Math.hypot(input.x,input.z,input.up||0));
 p.x+=input.x/mag*speed*dt;p.z+=input.z/mag*speed*dt;
 const radius=Math.hypot(p.x,p.z);if(radius>105){p.x*=105/radius;p.z*=105/radius;}
 const platform=ice.find(i=>Math.hypot(p.x-i.x,p.z-i.z)<i.r-.7);
 let climbed=false;
 if(input.jump&&!p.grounded&&p.y>-2.8){const near=ice.find(i=>Math.hypot(p.x-i.x,p.z-i.z)<i.r+3);if(near){const d=Math.hypot(p.x-near.x,p.z-near.z)||1;const s=Math.min(d,near.r-1.4)/d;p.x=near.x+(p.x-near.x)*s;p.z=near.z+(p.z-near.z)*s;p.y=near.h;p.vy=0;p.grounded=true;return {climbed:true};}}
 if(p.grounded&&(!platform||Math.abs(p.y-platform.h)>.2))p.grounded=false;
 if(input.jump&&p.grounded){p.vy=7;p.grounded=false;}
 if(!p.grounded){
  if(p.y<-.25){p.vy=input.up*(input.mouseSwim?speed:6);if(!input.up)p.vy=(p.y<-.8?.18:0);}
  else p.vy-=17*dt;
  p.y+=p.vy*dt;
  if(input.up>0&&p.y>-.3&&old.y<0){p.y=-.3;p.vy=0;}
  if(platform&&old.y>=platform.h-.05&&p.y<=platform.h&&p.vy<=0){p.y=platform.h;p.vy=0;p.grounded=true;}
 }
 // Ice is solid above its tapered submerged base; resolve side entry.
 for(const i of ice){const d=Math.hypot(p.x-i.x,p.z-i.z);const minY=-8-i.r*.45;const r=p.y<0?i.r*(.48+.52*(p.y-minY)/(-minY)):i.r;if(p.y<i.h-.15&&p.y>minY&&d<r+.45){if(old.y<=minY){p.y=minY-.1;p.vy=Math.min(p.vy,0);}else{const dx=p.x-i.x,dz=p.z-i.z,n=d||1;p.x=i.x+dx/n*(r+.46);p.z=i.z+dz/n*(r+.46);if(d===0)p.x=i.x+r+.46;}}}
 p.y=Math.max(-28,p.y);return {climbed};
}

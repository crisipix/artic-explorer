import * as T from './node_modules/three/build/three.module.js';
export const HOOPS=[['Blue cathedral',-16,-19,-40],['The quiet deep',25,-24,34],['Ice window',5,-14,-36],['First plunge',0,-5,-18],['Silver current',0,-10,-25],['Deep descent',-4,-17,-32],['Wreck approach',-18,-22,-52],['Captain’s passage',-18,-23,-60],['Northern current',48,-8,-32],['Whale highway',63,-14,-12],['Lost cargo',52,-22,45],['Homeward bound',18,-8,25]];
export const WRECKS=[{name:'The Aurora',x:-18,y:-28,z:-60},{name:'The Endeavour',x:52,y:-28,z:45}];
export function makeOceanExtras(world,part,materials){
 const wood=new T.MeshStandardMaterial({color:0x624a39,roughness:.95,flatShading:true});
 const metal=new T.MeshStandardMaterial({color:0x35535b,roughness:.8});
 const ownMaterials=[wood,metal];
 const box=(g,m,x,y,z,a,b,c,rz=0)=>{const mesh=new T.Mesh(new T.BoxGeometry(a,b,c),m);mesh.position.set(x,y,z);mesh.rotation.z=rz;g.add(mesh);return mesh;};
 const wrecks=WRECKS.map(w=>{const g=new T.Group();g.position.set(w.x,w.y,w.z);world.add(g);
  // Broken hull: open ends, spaced ribs, and a wide central swim-through passage.
  box(g,wood,0,.4,0,8,.6,23);for(const side of [-1,1]){for(let n=0;n<7;n++)box(g,wood,side*4,2.6,-10+n*3.3,.4,4.5,.45,-side*.12);box(g,wood,side*4,1,0,.4,.5,23);box(g,wood,side*4,4.3,3,.35,.35,15);}
  box(g,wood,3,7,2,.45,13,.45,-.14);box(g,wood,3,10.7,2,9,.3,.3);box(g,wood,-2,1.4,8,2,2,2);box(g,metal,2,1.3,-7,1.8,1.8,1.8);
  const wheel=new T.Mesh(new T.TorusGeometry(.9,.12,6,16),wood);wheel.position.set(0,2,8);g.add(wheel);return {...w,model:g};});
 function cetacean(orca){const g=new T.Group(),skin=orca?materials.black:materials.whale;
  part(g,skin,0,0,0,orca?1.6:2.7,orca?1.7:2.6,orca?5:10);
  part(g,orca?materials.white:materials.deep,0,-.9,-1,orca?1.25:2.2,.8,orca?3.6:7);
  for(const s of [-1,1]){const fin=part(g,skin,s*(orca?1.9:3.1),-.6,.2,orca?1.7:3,.2,.9);fin.rotation.z=s*.3;part(g,skin,s*(orca?1.1:2),0,orca?5:10,orca?1.6:2.8,.25,.8);part(g,materials.eye,s*(orca?1.35:2.2),.4,orca?-2.5:-5.5,.12,.12,.12);if(orca)part(g,materials.white,s*1.43,.6,-2,.12,.4,.8);}
  const dorsal=new T.Mesh(new T.ConeGeometry(orca?.8:.6,orca?3.6:1.4,3),skin);dorsal.position.set(0,orca?2.5:2.4,.8);g.add(dorsal);return g;}
 const giants=[];for(const [type,x,y,z,phase]of [['whale',66,-14,-5,0],['whale',-68,-17,15,2],['orca',55,-10,-55,1],['orca',-55,-8,55,4]]){const model=cetacean(type==='orca');model.position.set(x,y,z);world.add(model);giants.push({type,model,x,y,z,phase});}
 return {wrecks,giants,dispose:()=>ownMaterials.forEach(m=>m.dispose())};
}

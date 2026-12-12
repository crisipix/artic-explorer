import * as T from './node_modules/three/build/three.module.js';
import {WRECKS} from './ocean.js';

export const waterLightTime={value:0},waterLightStrength={value:1};

// World-space light patterns work on the ground, ice and wrecks without shadow maps.
export function underwaterMaterial(material,sand=false){
  material.onBeforeCompile=shader=>{
    shader.uniforms.waterLightTime=waterLightTime;shader.uniforms.waterLightStrength=waterLightStrength;
    shader.vertexShader='varying vec3 polarPosition;\n'+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      vec4 polarVertex=vec4(transformed,1.0);
      #ifdef USE_INSTANCING
        polarVertex=instanceMatrix*polarVertex;
      #endif
      polarPosition=(modelMatrix*polarVertex).xyz;`);
    shader.fragmentShader=`varying vec3 polarPosition;
      uniform float waterLightTime;uniform float waterLightStrength;
      float polarCaustic(vec2 p){
        vec2 q=p*.75+vec2(sin(p.y*.24+waterLightTime*.22),cos(p.x*.21-waterLightTime*.18));
        float a=sin(q.x+q.y*.65+waterLightTime*.35);
        float b=sin(q.y-q.x*.5-waterLightTime*.27);
        return pow(1.0-abs(a*b),18.0);
      }
      `+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      ${sand?`float ripple=sin(polarPosition.x*3.8+sin(polarPosition.z*.47)*2.0);
      float fleck=fract(sin(dot(floor(polarPosition.xz*35.0),vec2(12.9898,78.233)))*43758.5453);
      diffuseColor.rgb*=.86+.10*ripple+.10*fleck;`:''}`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      float submerged=1.0-smoothstep(-1.5,0.0,polarPosition.y);
      float caustic=polarCaustic(polarPosition.xz+polarPosition.y*.18)*submerged*waterLightStrength;
      totalEmissiveRadiance+=vec3(.12,.28,.25)*caustic;`);
  };
  material.customProgramCacheKey=()=>sand?'polar-sand-v1':'polar-light-v1';
  return material;
}

export function sculptIceGeometry(radius,height,submerged=false){
  const geometry=new T.CylinderGeometry(radius,submerged?radius*.48:radius,height,48,submerged?12:4);
  const p=geometry.attributes.position,colors=[];
  for(let n=0;n<p.count;n++){
    const x=p.getX(n),y=p.getY(n),z=p.getZ(n),a=Math.atan2(z,x),r=Math.hypot(x,z);
    // Narrow grooves remain inside the original circular collision envelope.
    const groove=(.5+.5*Math.sin(a*13+Math.sin(y*.7)))*(.5+.5*Math.sin(a*7-y*.35));
    const inset=(submerged?.32:.12)*groove;
    if(r>0)p.setXYZ(n,x*(1-inset/r),y,z*(1-inset/r));
    const layer=.86+.09*Math.sin(y*3+a*.6)+.05*Math.sin(a*17);
    const c=new T.Color().setRGB(layer*.91,layer*.98,layer);
    colors.push(c.r,c.g,c.b);
  }
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.computeVertexNormals();return geometry;
}

export function seabedHeight(x,z){
  // Entire ground stays below the existing -28m player limit and wreck decks.
  return -30+.36*Math.sin(x*.11)*Math.cos(z*.13)+.14*Math.sin(x*.5+z*.16);
}

export function makeEnvironment(scene,ice,pole){
  const group=new T.Group();group.name='polar-environment';scene.add(group);
  let seed=pole==='north'?9341:1731;
  const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const ownMaterials=new Set(),ownGeometry=new Set();
  const mat=(color,other={})=>{const m=underwaterMaterial(new T.MeshStandardMaterial({color,roughness:.9,...other}));ownMaterials.add(m);return m;};
  const add=(geometry,material)=>{ownGeometry.add(geometry);ownMaterials.add(material);const mesh=new T.Mesh(geometry,material);group.add(mesh);return mesh;};
  const sand=underwaterMaterial(new T.MeshStandardMaterial({color:pole==='north'?0x52797a:0x648c83,roughness:1}),true);
  const floorGeo=new T.PlaneGeometry(500,500,180,180);floorGeo.rotateX(-Math.PI/2);
  const fp=floorGeo.attributes.position;
  for(let n=0;n<fp.count;n++)fp.setY(n,seabedHeight(fp.getX(n),fp.getZ(n)));
  floorGeo.computeVertexNormals();add(floorGeo,sand);

  // Distant mountain silhouettes sit beyond the 105m play boundary and frame the horizon.
  const mountainMat=mat(pole==='north'?0x416c81:0x52788a,{flatShading:true});
  const snowMat=mat(0xcce8ed,{flatShading:true});
  const mountains=[];
  for(let n=0;n<18;n++){
    const a=(n/18)*Math.PI*2+.18,dist=145+rand()*70,h=18+rand()*34,r=13+rand()*18;
    const x=Math.cos(a)*dist,z=Math.sin(a)*dist;
    const peak=add(new T.ConeGeometry(r,h,7),mountainMat);peak.position.set(x,h/2-1,z);peak.rotation.y=rand()*6.28;mountains.push(peak);
    const cap=add(new T.ConeGeometry(r*.55,h*.28,7),snowMat);cap.position.set(x,h*.86,z);cap.rotation.y=peak.rotation.y;mountains.push(cap);
  }

  // Horizontal blue ice strata make the submerged bases read as layered glacial ice.
  const strataMat=mat(pole==='north'?0x397a91:0x4d91a4,{transparent:true,opacity:.8,flatShading:true});
  for(const i of ice){
    for(let n=0;n<4;n++){
      const depth=1.6+n*1.65, height=.22+.06*(n%2), radius=i.r*(.8-.065*n);
      const band=add(new T.CylinderGeometry(radius,radius*.93,height,32),strataMat);
      band.position.set(i.x,-depth,i.z);
    }
  }

  // Sparse low-poly cloud puffs stay above the horizon and drift slowly.
  const cloudMat=new T.MeshLambertMaterial({color:0xf2fbfa,transparent:true,opacity:.6,depthWrite:false});ownMaterials.add(cloudMat);
  const clouds=[],cloudGeometry=new Set();
  for(let n=0;n<9;n++){
    const cloud=new T.Group();const a=rand()*Math.PI*2,dist=55+rand()*120;
    cloud.position.set(Math.cos(a)*dist,42+rand()*24,Math.sin(a)*dist);cloud.scale.setScalar(.8+rand()*.9);
    for(let k=0;k<4;k++){const geometry=new T.SphereGeometry(4+rand()*4,8,5);cloudGeometry.add(geometry);const puff=new T.Mesh(geometry,cloudMat);puff.position.set((k-1.5)*4+rand()*2,rand()*2,rand()*2);puff.scale.y=.5+rand()*.35;cloud.add(puff);}
    group.add(cloud);clouds.push({cloud,speed:.35+rand()*.35,phase:rand()*6.28});
  }

  // A warm halo around the sun makes the surface sky readable before diving.
  const sunGlowMat=new T.MeshBasicMaterial({color:0xffe8ad,transparent:true,opacity:.11,depthWrite:false,blending:T.AdditiveBlending});ownMaterials.add(sunGlowMat);
  const sunGlow=new T.Mesh(new T.SphereGeometry(18,20,12),sunGlowMat);sunGlow.position.set(-160,95,-260);group.add(sunGlow);

  const snow=mat(0xe6f6f6),frost=mat(0x8dc6d6),crackPositions=[];
  for(const i of ice){
    const cap=add(new T.CircleGeometry(i.r-.1,64),snow);cap.rotation.x=-Math.PI/2;cap.position.set(i.x,i.h+.015,i.z);
    // Thin branching blue seams are decals, not new movement obstacles.
    for(let k=0;k<9;k++){
      const a=rand()*Math.PI*2,r=i.r*(.4+rand()*.5),x=i.x+Math.cos(a)*r,z=i.z+Math.sin(a)*r;
      let px=x,pz=z;
      for(let j=0;j<4;j++){
        const nx=px-Math.cos(a+Math.sin(j*2)*.6)*.45,nz=pz-Math.sin(a+Math.sin(j*2)*.6)*.45;
        crackPositions.push(px,i.h+.035,pz,nx,i.h+.035,nz);px=nx;pz=nz;
      }
    }
    for(let n=0;n<9;n++){
      const a=Math.PI+(n/8)*Math.PI,r=i.r*.72;
      const ridge=add(new T.IcosahedronGeometry(1,1),n%3? snow:frost);
      ridge.position.set(i.x+Math.cos(a)*r,i.h+.13,i.z+Math.sin(a)*r);
      ridge.scale.set(1.2+rand(),.18+rand()*.22,.55+rand()*.5);
    }
  }
  const cracksGeo=new T.BufferGeometry();cracksGeo.setAttribute('position',new T.Float32BufferAttribute(crackPositions,3));
  const cracksMat=new T.LineBasicMaterial({color:0x4894b3,transparent:true,opacity:.38});
  ownGeometry.add(cracksGeo);ownMaterials.add(cracksMat);group.add(new T.LineSegments(cracksGeo,cracksMat));

  const dummy=new T.Object3D();
  function instances(geometry,material,count,place){
    ownGeometry.add(geometry);const mesh=new T.InstancedMesh(geometry,material,count);
    for(let n=0;n<count;n++){dummy.position.set(0,0,0);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);place(dummy,n);dummy.updateMatrix();mesh.setMatrixAt(n,dummy.matrix);mesh.setColorAt(n,new T.Color().setRGB(.7+rand()*.3,.8+rand()*.2,.8+rand()*.2));}
    mesh.computeBoundingSphere();group.add(mesh);return mesh;
  }
  const pebbles=instances(new T.IcosahedronGeometry(1,0),mat(0x65858d),650,d=>{
    const x=(rand()-.5)*220,z=(rand()-.5)*220,s=.12+rand()*.48;
    d.position.set(x,seabedHeight(x,z)+s*.28,z);d.scale.set(s,s*.45,s*.8);d.rotation.set(rand(),rand()*6,rand());
  });
  const gardens=[];
  for(let n=0;n<55;n++){
    const x=(rand()-.5)*180,z=(rand()-.5)*180;
    if(WRECKS.some(w=>Math.hypot(x-w.x,z-w.z)<16))continue;
    gardens.push({x,z});
  }
  const sponges=instances(new T.CylinderGeometry(.18,.33,1,7,2,true),mat(0xb88a71,{side:T.DoubleSide}),gardens.length*5,(d,n)=>{
    const c=gardens[Math.floor(n/5)],x=c.x+(rand()-.5)*3,z=c.z+(rand()-.5)*3,h=.35+rand()*1.1;
    d.position.set(x,seabedHeight(x,z)+h*.5,z);d.scale.set(1,h,1);d.rotation.z=(rand()-.5)*.3;
  });
  const fanGeo=new T.PlaneGeometry(.8,1.2,2,5);fanGeo.translate(0,.6,0);
  const fanPos=fanGeo.attributes.position;
  for(let n=0;n<fanPos.count;n++)fanPos.setZ(n,Math.sin(fanPos.getY(n)*2)*.18);
  fanGeo.computeVertexNormals();
  const fans=instances(fanGeo,mat(pole==='north'?0x497f70:0x758a70,{side:T.DoubleSide}),gardens.length*7,(d,n)=>{
    const c=gardens[Math.floor(n/7)],x=c.x+(rand()-.5)*4,z=c.z+(rand()-.5)*4;
    d.position.set(x,seabedHeight(x,z),z);d.rotation.y=rand()*6.28;d.scale.set(.25+rand()*.6,.3+rand()*.75,1);
  });

  // Soft additive ribbons: a handful of quads instead of a full-screen ray marcher.
  const rayMaterial=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    uniforms:{clock:waterLightTime,strength:{value:1}},
    vertexShader:'varying vec2 vBeam; void main(){vBeam=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:`varying vec2 vBeam;uniform float clock;uniform float strength;
      void main(){float x=sin(vBeam.x*3.14159);float shaft=pow(max(0.0,x),2.2);
      float sideLobe=pow(max(0.0,sin(vBeam.x*6.28318+1.1)),8.0)*.22;
      float ends=smoothstep(0.0,.12,vBeam.y)*(1.0-smoothstep(.72,1.0,vBeam.y));
      float drift=.82+.18*sin(vBeam.y*16.0-clock*.55)+.08*sin(vBeam.y*43.0+clock*1.3);
      float sparkle=pow(max(0.0,sin(vBeam.x*19.0+clock)*sin(vBeam.y*11.0-clock*.7)),10.0)*.16;
      gl_FragColor=vec4(.47,.84,.78,(shaft+sideLobe)*ends*drift*.06*strength+sparkle*ends*.06*strength);}`});
  const rayGeo=new T.PlaneGeometry(1,1),rays=[];
  for(const [x,z,width] of [[-9,-22,4],[12,-38,5],[-26,-49,3.5],[38,32,5],[62,-12,4],[-48,8,5],[8,32,4],[31,-5,3]]){
    if(ice.some(i=>Math.hypot(x-i.x,z-i.z)<i.r+1))continue;
    const ray=add(rayGeo,rayMaterial);ray.position.set(x+3,-14,z);ray.scale.set(width,29,1);rays.push(ray);
  }
  return {
    group,
    update(time,camera,low){
      waterLightTime.value=time;waterLightStrength.value=low?.45:1;
      rayMaterial.uniforms.strength.value=low?.55:1;
      rays.forEach((ray,n)=>{ray.visible=camera.position.y<-.2&&(!low||n<3);ray.rotation.set(0,Math.atan2(camera.position.x-ray.position.x,camera.position.z-ray.position.z),-.13);});
      pebbles.count=low?325:650;fans.count=low?Math.floor(gardens.length*3.5):gardens.length*7;
      clouds.forEach(({cloud,speed,phase})=>{cloud.position.x+=speed*.006;cloud.position.z+=Math.sin(time*.04+phase)*.002;if(cloud.position.x>220)cloud.position.x=-220;cloud.visible=!low||cloud.position.y<50;});
      mountains.forEach((mountain,n)=>{mountain.visible=!low||n%2===0;});
      sunGlow.visible=camera.position.y>=-.2&&!low;
    },
    dispose(){scene.remove(group);ownGeometry.forEach(g=>g.dispose());cloudGeometry.forEach(g=>g.dispose());ownMaterials.forEach(m=>m.dispose());pebbles.dispose();sponges.dispose();fans.dispose();}
  };
}

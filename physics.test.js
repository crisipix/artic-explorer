import test from 'node:test';
import assert from 'node:assert/strict';
import {ICE,createPlayer,stepPlayer,resetPlayer} from './physics.js';
const idle={x:0,z:0,up:0,boost:false,jump:false};
function advance(p,input,n=120){for(let i=0;i<n;i++)stepPlayer(p,{...idle,...input},1/60);}
test('starts on ice and walks off into water',()=>{const p=createPlayer();advance(p,{x:1},180);assert.ok(p.x>10);assert.equal(p.grounded,false);assert.ok(p.y<0);});
test('dives, rises, and respects seafloor',()=>{const p={...createPlayer(),x:18,y:-3,grounded:false};advance(p,{up:-1},600);assert.equal(p.y,-28);advance(p,{up:1},600);assert.ok(p.y>=-.4&&p.y<=0);});
test('climbs nearby ice from surface',()=>{const p={...createPlayer(),x:11,y:-.5,grounded:false};const result=stepPlayer(p,{...idle,jump:true},1/60);assert.ok(result.climbed);assert.equal(p.y,ICE[0].h);assert.equal(p.grounded,true);assert.ok(p.x<10);});
test('cannot climb ice from the deep',()=>{const p={...createPlayer(),x:11,y:-10,grounded:false};assert.equal(stepPlayer(p,{...idle,jump:true},1/60).climbed,false);assert.equal(p.grounded,false);});
test('ice blocks swimming through its submerged body',()=>{const p={...createPlayer(),x:13,z:0,y:-3,grounded:false};advance(p,{x:-1},60);assert.ok(p.x>8);});
test('can swim below iceberg and cannot rise through its base',()=>{const p={...createPlayer(),x:0,z:0,y:-20,grounded:false};advance(p,{up:1},120);assert.ok(p.y<=-12.5);});
test('jump lands back on iceberg',()=>{const p=createPlayer();stepPlayer(p,{...idle,jump:true},1/60);assert.ok(p.y>1.6);advance(p,{},180);assert.equal(p.grounded,true);assert.equal(p.y,1.6);});
test('world boundary and rescue are safe',()=>{const p={...createPlayer(),x:104,y:-5,grounded:false};advance(p,{x:1,boost:true},300);assert.ok(Math.hypot(p.x,p.z)<=105.001);resetPlayer(p);assert.deepEqual(p,createPlayer());});

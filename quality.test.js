import test from 'node:test';
import assert from 'node:assert/strict';
import {QualityGovernor} from './quality.js';
test('auto quality lowers resolution only after sustained slow frames and recovers gradually',()=>{
  const q=new QualityGovernor({dpr:3,coarse:true});assert.equal(q.ratio,1.25);
  for(let i=0;i<30;i++)q.sample(.04);assert.equal(q.ratio,1.25);
  for(let i=0;i<25;i++)q.sample(.04);assert.ok(q.ratio<1.25);
  for(let i=0;i<3000;i++)q.sample(.04);assert.equal(q.ratio,.75);
  for(let i=0;i<550;i++)q.sample(.016);assert.ok(q.ratio>.75&&q.ratio<1.25);
  for(let i=0;i<4000;i++)q.sample(.016);assert.equal(q.ratio,1.25);
});
test('manual modes are stable, invalid saves default to auto, and pause timing resets',()=>{
  const q=new QualityGovernor({dpr:2,mode:'invalid'});assert.equal(q.mode,'auto');
  q.setMode('high');for(let i=0;i<100;i++)q.sample(.05);assert.equal(q.ratio,2);
  q.setMode('low');assert.equal(q.ratio,.8);
  q.setMode('auto');q.sample(5);assert.equal(q.ratio,1.7);
  for(let i=0;i<30;i++)q.sample(.05);q.resetTiming();for(let i=0;i<20;i++)q.sample(.05);assert.equal(q.ratio,1.7);
});

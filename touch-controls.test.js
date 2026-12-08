import test from 'node:test';
import assert from 'node:assert/strict';
import {joystickVector,joystickTurbo} from './touch-controls.js';
test('joystick has a neutral dead zone and proportional movement in every direction',()=>{
  assert.equal(joystickVector(2,-2).forward,0);
  assert.equal(joystickVector(0,0).strafe,0);
  const half=joystickVector(0,-21);assert.ok(half.forward>0&&half.forward<.5);
  assert.equal(joystickVector(0,-42).forward,1);
  assert.equal(joystickVector(0,42).forward,-1);
  assert.equal(joystickVector(-42,0).strafe,-1);
  assert.equal(joystickVector(42,0).strafe,1);
});
test('joystick captured beyond its rim keeps diagonal speed and knob travel bounded',()=>{
  const value=joystickVector(200,-200);
  assert.ok(Math.abs(Math.hypot(value.forward,value.strafe)-1)<1e-10);
  assert.ok(Math.abs(Math.hypot(value.knobX,value.knobY)-42)<1e-10);
  assert.ok(value.forward>0&&value.strafe>0);
});
test('joystick edge enables turbo in every direction and eases off below the edge',()=>{
  assert.equal(joystickTurbo(1,0),true);
  assert.equal(joystickTurbo(-1,0),true);
  assert.equal(joystickTurbo(0,1),true);
  assert.equal(joystickTurbo(0,-1),true);
  assert.equal(joystickTurbo(.707,.707),true);
  assert.equal(joystickTurbo(.8,0),false);
  assert.equal(joystickTurbo(.6,.6),false);
});

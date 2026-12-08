import { chromium } from '@playwright/test';
import { preview } from 'vite';
import assert from 'node:assert/strict';
const server=process.env.SITE_URL?null:await preview();
const url=process.env.SITE_URL||'http://127.0.0.1:4176/artic-explorer/';
let browser;
try {
  browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
  const context=await browser.newContext({viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:2});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url+'?test');
  await page.waitForFunction(()=>window.explorer?.getState().drawCalls>0);
  await page.tap('#start');
  const state=()=>page.evaluate(()=>explorer.getState());
  const cdp=await context.newCDPSession(page);
  const point=async selector=>{const r=await page.locator(selector).boundingBox();return {x:r.x+r.width/2,y:r.y+r.height/2};};
  const center=await point('#swimJoystick'),forward={x:center.x,y:center.y-42},boost=await point('[data-key="ShiftLeft"]');
  const touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([id,p])=>({id,...p}))});
  await page.evaluate(()=>explorer.test.setPlayer({x:80,y:-10,z:10,grounded:false}));
  await touch('touchStart',[[1,forward]]);
  await touch('touchStart',[[1,forward],[2,{x:422,y:285}]]);
  await touch('touchStart',[[1,forward],[2,{x:422,y:285}],[3,boost]]);
  await page.waitForTimeout(600);
  assert.ok((await state()).player.y<-11,'simultaneous aim, forward and boost dive');
  await touch('touchCancel',[]);
  assert.equal(await page.locator('.held').count(),0,'cancel clears buttons');
  assert.equal(await page.locator('#swimJoystick.active').count(),0,'cancel centers joystick');
  await touch('touchStart',[[1,forward]]);
  await page.evaluate(()=>document.getElementById('menuButton').click());
  await touch('touchEnd',[]);
  await page.tap('#start');
  const before=(await state()).player;
  await page.waitForTimeout(200);
  const after=(await state()).player;
  assert.ok(Math.hypot(after.x-before.x,after.z-before.z)<.1,'pause clears propulsion');
  async function move(dx,dy){
    await page.evaluate(()=>explorer.test.setPlayer({x:60,y:-14,z:15,grounded:false}));
    await touch('touchStart',[[1,center]]);
    await touch('touchMove',[[1,{x:center.x+dx,y:center.y+dy}]]);
    await page.waitForTimeout(250);
    await touch('touchEnd',[]);
    const p=(await state()).player;return {x:p.x-60,z:p.z-15};
  }
  const neutral=await move(2,1);assert.ok(Math.hypot(neutral.x,neutral.z)<.05,'center dead zone');
  const full=await move(0,-42),partial=await move(0,-21);
  assert.ok(full.z<-.5&&partial.z<0&&Math.abs(partial.z)<Math.abs(full.z)*.8,'analog forward speed');
  assert.ok((await move(0,42)).z>.5,'backward joystick');
  assert.ok((await move(-42,0)).x<-.5,'left joystick');
  assert.ok((await move(42,0)).x>.5,'right joystick');
  const diagonal=await move(60,-60);assert.ok(diagonal.x>.3&&diagonal.z<-.3,'diagonal capture outside pad');
  // At the outer edge, forward motion uses the turbo speed; an inward push does not.
  await page.evaluate(()=>explorer.test.setPlayer({x:60,y:-14,z:15,grounded:false}));
  await touch('touchStart',[[1,center]]);await touch('touchMove',[[1,{x:center.x,y:center.y-42}]]);await page.waitForTimeout(250);await touch('touchEnd',[]);
  const turboDistance=Math.abs((await state()).player.z-15);
  await page.evaluate(()=>explorer.test.setPlayer({x:60,y:-14,z:15,grounded:false}));
  await touch('touchStart',[[1,center]]);await touch('touchMove',[[1,{x:center.x,y:center.y-21}]]);await page.waitForTimeout(250);await touch('touchEnd',[]);
  const regularDistance=Math.abs((await state()).player.z-15);
  assert.ok(turboDistance>regularDistance*1.35,'edge joystick auto-turbo speed');
  assert.equal(await page.locator('#swimJoystick span').evaluate(e=>e.style.transform),'translate(0px, 0px)','release centers knob');
  await touch('touchStart',[[1,forward]]);
  await page.evaluate(()=>document.getElementById('home').click());await touch('touchEnd',[]);
  assert.equal(await page.locator('#swimJoystick.active').count(),0,'home clears joystick');
  await touch('touchStart',[[1,forward]]);
  await page.evaluate(()=>window.dispatchEvent(new Event('blur')));await touch('touchEnd',[]);
  assert.equal((await state()).paused,true);assert.equal(await page.locator('#swimJoystick.active').count(),0,'blur clears joystick');
  await page.tap('#start');
  await page.evaluate(()=>{explorer.test.setPlayer({x:80,y:-14,z:15,grounded:false});explorer.test.setFishCount(9);explorer.test.placeFish();});
  await page.waitForTimeout(200);
  let fish=await page.evaluate(()=>explorer.test.fishScreen());
  await touch('touchStart',[[1,fish]]);
  await touch('touchMove',[[1,{x:fish.x+30,y:fish.y}]]);
  await touch('touchEnd',[]);
  assert.equal((await state()).progress.fish,9,'drag does not eat');
  // Return the camera to level before a fresh, actual touchscreen tap.
  await page.waitForTimeout(300);
  fish=await page.evaluate(()=>explorer.test.fishScreen());
  await page.touchscreen.tap(fish.x,fish.y);
  assert.equal((await state()).progress.fish,10,'stationary tap eats');
  await page.setViewportSize({width:390,height:844});
  for(const selector of ['#menuButton','#swimJoystick','[data-key="ShiftLeft"]','#north']){
    const r=await page.locator(selector).boundingBox();assert.ok(r.x>=0&&r.y>=0&&r.x+r.width<=391&&r.y+r.height<=845,selector+' fits portrait');
  }
  await page.screenshot({path:'preview-mobile-touch.png'});
  assert.deepEqual(errors,[]);
  console.log('PASS: analog joystick directions/dead zone/diagonal capture, multi-touch dive/boost, cancel/release/pause/home/blur cleanup, drag rejection, tap fish and portrait controls.');
} finally {await browser?.close();await new Promise(r=>server?server.httpServer.close(r):r());}

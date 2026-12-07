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
  const forward=await point('[data-key="KeyW"]'),boost=await point('[data-key="ShiftLeft"]');
  const touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([id,p])=>({id,...p}))});
  await page.evaluate(()=>explorer.test.setPlayer({x:80,y:-10,z:10,grounded:false}));
  await touch('touchStart',[[1,forward]]);
  await touch('touchStart',[[1,forward],[2,{x:422,y:285}]]);
  await touch('touchStart',[[1,forward],[2,{x:422,y:285}],[3,boost]]);
  await page.waitForTimeout(600);
  assert.ok((await state()).player.y<-11,'simultaneous aim, forward and boost dive');
  await touch('touchCancel',[]);
  assert.equal(await page.locator('.held').count(),0,'cancel clears buttons');
  await touch('touchStart',[[1,forward]]);
  await page.evaluate(()=>document.getElementById('menuButton').click());
  await touch('touchEnd',[]);
  await page.tap('#start');
  const before=(await state()).player;
  await page.waitForTimeout(200);
  const after=(await state()).player;
  assert.ok(Math.hypot(after.x-before.x,after.z-before.z)<.1,'pause clears propulsion');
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
  for(const selector of ['#menuButton','[data-key="KeyW"]','[data-key="ShiftLeft"]','#north']){
    const r=await page.locator(selector).boundingBox();assert.ok(r.x>=0&&r.y>=0&&r.x+r.width<=391&&r.y+r.height<=845,selector+' fits portrait');
  }
  await page.screenshot({path:'preview-mobile-touch.png'});
  assert.deepEqual(errors,[]);
  console.log('PASS: mobile multi-touch dive/boost, cancel, pause cleanup, drag rejection, tap fish and portrait controls.');
} finally {await browser?.close();await new Promise(r=>server?server.httpServer.close(r):r());}

import {chromium} from '@playwright/test';
import {preview} from 'vite';
import assert from 'node:assert/strict';
const server=await preview();let browser;
try{
  browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4176/artic-explorer/?test');
  await page.waitForFunction(()=>window.explorer?.getState().drawCalls>0);
  await page.click('#start');await page.click('#moreOptions');await page.click('#fullscreen');
  await page.waitForFunction(()=>!!document.fullscreenElement&&document.getElementById('fullscreen').getAttribute('aria-pressed')==='true');
  assert.equal(await page.locator('#fullscreen').getAttribute('aria-pressed'),'true');
  await page.evaluate(()=>document.exitFullscreen());
  await page.waitForFunction(()=>!document.fullscreenElement);
  for(const [width,height] of [[390,844],[844,390]]){
    await page.setViewportSize({width,height});
    await page.waitForFunction(()=>Math.abs(document.getElementById('world').getBoundingClientRect().height-visualViewport.height)<2);
    const r=await page.locator('#world').boundingBox();assert.equal(Math.round(r.width),width);assert.equal(Math.round(r.height),height);
  }
  await page.evaluate(()=>{
    window.contextTest=document.getElementById('world').getContext('webgl2').getExtension('WEBGL_lose_context');
    contextTest.loseContext();
  });
  await page.waitForFunction(()=>document.getElementById('start').disabled);
  assert.equal(await page.evaluate(()=>explorer.getState().paused),true);
  await page.keyboard.press('Escape');
  assert.equal(await page.evaluate(()=>explorer.getState().paused),true,'cannot resume while lost');
  await page.waitForTimeout(150);await page.evaluate(()=>contextTest.restoreContext());
  await page.waitForFunction(()=>!document.getElementById('start').disabled);
  await page.click('#start');await page.waitForFunction(()=>explorer.getState().drawCalls>0);
  await page.evaluate(()=>Object.defineProperty(document,'fullscreenEnabled',{configurable:true,value:false}));
  await page.click('#fullscreen');
  assert.ok((await page.locator('#toast').textContent()).includes('unavailable'));
  assert.deepEqual(errors,[]);
  console.log('PASS: fullscreen enter/exit/fallback, portrait/landscape canvas sizing, actual WebGL loss/restore and explicit resume.');
}finally{await browser?.close();await new Promise(r=>server.httpServer.close(r));}

import {chromium} from '@playwright/test';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
let revision='',browser;
// A second worker revision exercises the real browser update lifecycle without modifying dist.
const server=createServer(async(req,res)=>{
  try {
    const name=new URL(req.url,'http://localhost').pathname;
    if(!name.startsWith('/artic-explorer/')||name.includes('..')){res.writeHead(404);res.end();return;}
    const file='dist/'+(name.slice('/artic-explorer/'.length)||'index.html');
    let body=await readFile(file);
    if(file.endsWith('sw.js')) body=Buffer.from(body.toString().replace(/(const CACHE = '[^']+)/,'$1'+revision));
    const type=file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.webmanifest')?'application/manifest+json':file.endsWith('.png')?'image/png':'text/html';
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-cache'});res.end(body);
  }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(4177,'127.0.0.1',r));
try{
  browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
  const context=await browser.newContext(),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4177/artic-explorer/?test');
  await page.waitForFunction(()=>navigator.serviceWorker.controller&&window.explorer?.getState().drawCalls>0);
  await page.click('#start');
  await page.evaluate(()=>{explorer.test.setFishCount(9);explorer.test.setPlayer({x:80,y:-14,z:15,grounded:false});explorer.test.placeFish();});
  await page.waitForTimeout(200);
  const fish=await page.evaluate(()=>explorer.test.fishScreen());await page.mouse.click(fish.x,fish.y);
  assert.equal(await page.evaluate(()=>explorer.getState().progress.fish),10);
  await page.evaluate(()=>explorer.test.setPlayer({x:-18,y:-23,z:-53,grounded:false}));
  await page.waitForTimeout(150);
  await page.evaluate(()=>explorer.test.completeRings());await page.waitForTimeout(100);
  const saved=await page.evaluate(()=>({progress:localStorage.getItem('polar-drift-progress'),notes:localStorage.getItem('polar-drift-notes')}));
  assert.ok(saved.notes.includes('The Aurora'));
  assert.ok(JSON.parse(saved.progress).ringsCompleted>0);
  await page.evaluate(()=>caches.open('another-app-cache'));
  revision='-update';
  await page.evaluate(async()=>{
    const changed=new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true}));
    await (await navigator.serviceWorker.getRegistration()).update();await changed;
  });
  await page.evaluate(async()=>{
    const until=Date.now()+10000;
    while(Date.now()<until){
      const reg=await navigator.serviceWorker.getRegistration();
      const names=(await caches.keys()).filter(k=>k.startsWith('polar-drift-artic-'));
      if(reg?.active?.state==='activated'&&names.length===1&&names[0].endsWith('-update'))return;
      await new Promise(r=>setTimeout(r,50));
    }
    throw Error('Worker update did not finish activation/cache cleanup');
  });
  const cachesAfter=await page.evaluate(()=>caches.keys());
  assert.ok(cachesAfter.includes('another-app-cache'));
  assert.equal(cachesAfter.filter(k=>k.startsWith('polar-drift-artic-')).length,1,JSON.stringify(cachesAfter));
  assert.ok(cachesAfter.some(k=>k.endsWith('-update')));
  await context.setOffline(true);await page.reload();
  await page.waitForFunction(()=>window.explorer?.getState().drawCalls>0);
  assert.deepEqual(await page.evaluate(()=>({progress:localStorage.getItem('polar-drift-progress'),notes:localStorage.getItem('polar-drift-notes')})),saved);
  assert.equal(await page.evaluate(()=>explorer.getState().progress.fish),10);
  await page.click('#start');await page.click('#north');
  assert.equal(await page.evaluate(()=>explorer.getState().pole),'north');
  assert.deepEqual(errors,[]);
  console.log('PASS: worker update, scoped cache cleanup, offline WebGL reload/pole switch, fish/level/notes/ring/prize save retention.');
}finally{await browser?.close();await new Promise(r=>server.close(r));}

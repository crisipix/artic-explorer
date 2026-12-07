import { chromium } from '@playwright/test';
import { preview } from 'vite';
import assert from 'node:assert/strict';
const server = process.env.SITE_URL ? null : await preview();
const url = process.env.SITE_URL || 'http://127.0.0.1:4176/artic-explorer/';
let browser;
try {
  browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const response = await page.goto(url + '?test');
  assert.equal(response.status(), 200);
  await page.waitForFunction(() => window.explorer?.getState().drawCalls > 0);
  await page.selectOption('#quality','low');
  const lowWidth=await page.locator('#world').evaluate(c=>c.width);
  await page.reload();await page.waitForFunction(()=>window.explorer?.getState().drawCalls>0);
  assert.equal(await page.locator('#quality').inputValue(),'low','quality preference survives reload');
  await page.selectOption('#quality','high');
  assert.ok(await page.locator('#world').evaluate(c=>c.width)>lowWidth,'quality changes actual render resolution');
  await page.selectOption('#quality','auto');
  await page.click('#start');
  assert.equal(await page.evaluate(() => explorer.getState().wrecks), 2);
  await page.click('#north');
  assert.equal(await page.evaluate(() => explorer.getState().pole), 'north');
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  const manifest=await page.evaluate(async()=>{
    const link=document.querySelector('link[rel="manifest"]');return (await fetch(link.href)).json();
  });
  assert.equal(manifest.scope,'./');assert.equal(manifest.display,'fullscreen');
  await page.evaluate(()=>{explorer.test.setFishCount(19);explorer.test.setPlayer({x:80,y:-14,z:15,grounded:false});explorer.test.placeFish();});
  await page.waitForTimeout(250);
  const fish=await page.evaluate(()=>explorer.test.fishScreen());await page.mouse.click(fish.x,fish.y);
  assert.equal(await page.evaluate(()=>explorer.getState().progress.fish),20);
  await page.context().setOffline(true);await page.reload();
  await page.waitForFunction(()=>window.explorer?.getState().drawCalls>0);
  assert.equal(await page.evaluate(()=>explorer.getState().progress.fish),20,'hosted offline save retention');
  await page.context().setOffline(false);
  assert.deepEqual(errors, []);
  console.log('PASS: hosted repository path, WebGL, pole switching, graphics preference/resolution, manifest and offline saved-progress reload at ' + url);
} finally {
  await browser?.close();
  await new Promise(resolve => server ? server.httpServer.close(resolve) : resolve());
}

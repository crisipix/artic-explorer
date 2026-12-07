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
  await page.click('#start');
  assert.equal(await page.evaluate(() => explorer.getState().wrecks), 2);
  await page.click('#north');
  assert.equal(await page.evaluate(() => explorer.getState().pole), 'north');
  assert.deepEqual(errors, []);
  console.log('PASS: hosted repository path, WebGL render, start and pole switching at ' + url);
} finally {
  await browser?.close();
  await new Promise(resolve => server ? server.httpServer.close(resolve) : resolve());
}

import { readFile, access } from 'node:fs/promises';
import assert from 'node:assert/strict';
const html = await readFile('dist/index.html', 'utf8');
const assets = [...html.matchAll(/(?:src|href)="(\/artic-explorer\/assets\/[^"]+)"/g)].map(m => m[1]);
assert.ok(assets.some(a => a.endsWith('.js')) && assets.some(a => a.endsWith('.css')));
for (const asset of assets) await access('dist/' + asset.slice('/artic-explorer/'.length));
assert.ok(!html.includes('node_modules'));
console.log('PASS: built HTML references bundled assets under /artic-explorer/.');

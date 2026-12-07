import { readFile, access } from 'node:fs/promises';
import assert from 'node:assert/strict';
const html = await readFile('dist/index.html', 'utf8');
const assets = [...html.matchAll(/(?:src|href)="(\/artic-explorer\/assets\/[^"]+)"/g)].map(m => m[1]);
assert.ok(assets.some(a => a.endsWith('.js')) && assets.some(a => a.endsWith('.css')));
for (const asset of assets) await access('dist/' + asset.slice('/artic-explorer/'.length));
assert.ok(!html.includes('node_modules'));
console.log('PASS: built HTML references bundled assets under /artic-explorer/.');
const manifest=JSON.parse(await readFile('dist/manifest.webmanifest','utf8'));
assert.equal(manifest.start_url,'./');assert.equal(manifest.scope,'./');
for(const icon of manifest.icons){
  const data=await readFile('dist/'+icon.src.slice(2));
  const [width,height]=icon.sizes.split('x').map(Number);
  assert.equal(data.readUInt32BE(16),width);assert.equal(data.readUInt32BE(20),height);
}
const worker=await readFile('dist/sw.js','utf8');
assert.ok(!worker.includes('__VERSION__')&&!worker.includes('__PRECACHE__'));
for(const asset of assets) assert.ok(worker.includes('./'+asset.slice('/artic-explorer/'.length)));
console.log('PASS: relative PWA manifest, exact PNG dimensions and versioned complete offline bundle.');

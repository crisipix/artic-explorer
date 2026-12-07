// Optional authoring utility; committed PNGs mean CI needs no browser for builds.
import {chromium} from '@playwright/test';
import {readFile} from 'node:fs/promises';
const svg=await readFile('public/icons/penguin.svg','utf8');
const browser=await chromium.launch({channel:'msedge',headless:true});
try {
  for(const [name,size] of [['icon-192',192],['icon-512',512],['icon-maskable-512',512]]){
    const page=await browser.newPage({viewport:{width:size,height:size},deviceScaleFactor:1});
    await page.setContent('<style>body{margin:0}svg{width:100vw;height:100vh;display:block}</style>'+svg);
    await page.screenshot({path:`public/icons/${name}.png`});await page.close();
  }
} finally {await browser.close();}

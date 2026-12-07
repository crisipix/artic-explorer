import {readFile,writeFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
async function walk(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=dir+'/'+e.name;out.push(...(e.isDirectory()?await walk(p):[p]));}return out;}
const files=(await walk('dist')).filter(p=>!p.endsWith('/sw.js')).sort();
const hash=createHash('sha256');
const template=await readFile('public/sw.js','utf8');
hash.update(template);
for(const file of files){hash.update(file);hash.update(await readFile(file));}
const version=hash.digest('hex').slice(0,16);
const shell=['./',...files.map(p=>'./'+p.slice(5))];
await writeFile('dist/sw.js',template.replace('__VERSION__',version).replace('__PRECACHE__',JSON.stringify(shell)));
console.log('Offline shell version '+version+' includes '+shell.length+' files.');

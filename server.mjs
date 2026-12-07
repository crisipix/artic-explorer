import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('.',import.meta.url));
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml'};
const server=http.createServer(async(req,res)=>{
 try{const url=new URL(req.url,'http://localhost');const name=decodeURIComponent(url.pathname);const publicAsset=name==='/manifest.webmanifest'||name.startsWith('/icons/');const target=path.resolve(root,publicAsset?'public':'.','.'+(name==='/'?'/index.html':name));if(!target.startsWith(root)){res.writeHead(403);res.end();return;}const body=await readFile(target);res.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(body);}catch{res.writeHead(404);res.end('Not found');}
});
server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'Port 4173 is already in use. Close the other server or set PORT.':e);process.exit(1)});
server.listen(Number(process.env.PORT)||4173,'127.0.0.1',()=>console.log('Polar Drift is ready: http://localhost:'+(Number(process.env.PORT)||4173)+'\nKeep this terminal open. Press Ctrl+C to stop.'));

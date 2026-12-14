import {createServer} from 'node:http';
import {readFileSync,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
const root=resolve('game');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2'};
createServer((req,res)=>{try{const pathname=decodeURIComponent(new URL(req.url||'/','http://localhost').pathname);const target=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(!target.startsWith(root+sep)){res.writeHead(403).end();return;}if(!statSync(target).isFile())throw Error();res.writeHead(200,{'Content-Type':types[extname(target)]||'application/octet-stream','Cache-Control':'no-store'});res.end(readFileSync(target));}catch{res.writeHead(404).end('Not found');}}).listen(Number(process.env.PORT)||8080,'127.0.0.1',()=>console.log('Lumenwake: http://127.0.0.1:'+(process.env.PORT||8080)));

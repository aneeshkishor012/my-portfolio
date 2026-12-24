import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve('out');const base=(process.env.NEXT_PUBLIC_BASE_PATH??'/my-portfolio').replace(/\/$/,'');const port=Number(process.env.PORT??4173);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.txt':'text/plain','.xml':'application/xml','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.ico':'image/x-icon','.woff2':'font/woff2','.pdf':'application/pdf'};
http.createServer((req,res)=>{
 let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400).end();return;}
 if(base&&pathname!==base&&!pathname.startsWith(base+'/')){res.writeHead(404).end('Not found');return;}
 let relative=pathname.slice(base.length).replace(/^\/+/,'');let file=path.resolve(root,relative);
 if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
 if(!fs.existsSync(file)&&fs.existsSync(file+'.html'))file+='.html';
 if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404,{'Content-Type':'text/html'});if(fs.existsSync(path.join(root,'404.html')))fs.createReadStream(path.join(root,'404.html')).pipe(res);else res.end('Not found');return;}
 res.writeHead(200,{'Content-Type':mime[path.extname(file)]??'application/octet-stream'});fs.createReadStream(file).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log('Static export: http://127.0.0.1:'+port+base+'/'));

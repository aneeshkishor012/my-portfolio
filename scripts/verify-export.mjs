import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';
import {loadContent,publicContent} from '../lib/blog/content.mjs';
const root=path.resolve('out');const base=process.env.NEXT_PUBLIC_BASE_PATH??'/my-portfolio';
const data=loadContent();const visible=publicContent();
const publicAssets=new Set([...visible.articles.flatMap(a=>[a.coverImage,...Object.keys(a.images)]),...visible.series.map(s=>s.coverImage)]);
// Next copies the public folder as-is. Remove unused assets belonging to hidden articles.
for(const a of data.articles.filter(a=>!visible.articles.some(v=>v.slug===a.slug)))for(const src of [a.coverImage,...Object.keys(a.images)])if(!publicAssets.has(src))fs.rmSync(path.join(root,src.slice(1)),{force:true});
const pages=['/', '/blog/',...visible.articles.map(a=>'/blog/'+a.slug+'/'),...visible.series.map(s=>'/blog/series/'+s.slug+'/')];
const html=(route)=>fs.readFileSync(path.join(root,route.slice(1),'index.html'),'utf8');
for(const route of pages){
 const source=html(route);assert.ok(source.includes('<html'),route);
 for(const m of source.matchAll(/(?:href|src)="([^" ]+)"/g)){
   const url=m[1].replace(/&amp;/g,'&');if(!url.startsWith(base+'/')||url.startsWith('//'))continue;
   const clean=decodeURIComponent(url.slice(base.length+1).split(/[?#]/)[0]);
   if(!clean)continue;const file=path.join(root,clean);
   assert.ok(fs.existsSync(file)||fs.existsSync(file+'.html'),`Missing exported link on ${route}: ${url}`);
 }
}
for(const a of data.articles.filter(a=>!visible.articles.some(v=>v.slug===a.slug)))assert.equal(fs.existsSync(path.join(root,'blog',a.slug,'index.html')),false,'Hidden route exists');
for(const a of visible.articles){const source=html('/blog/'+a.slug+'/');assert.ok(source.includes('BlogPosting'));if(a.mediumUrl)assert.ok(source.includes(a.mediumUrl));}
assert.ok(!fs.existsSync(path.join(root,'private-drafts')));
console.log(`Verified ${pages.length} static pages, shared assets, and hidden-content exclusion.`);

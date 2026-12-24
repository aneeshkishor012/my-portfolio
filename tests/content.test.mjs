import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import matter from 'gray-matter';
import {articleSchema,isPublished,loadContent,publicContent} from '../lib/blog/content.mjs';
test('public archive contains known published Day 00, no private drafts',()=>{
 const data=publicContent();
 assert.equal(data.articles.length,1);
 assert.equal(data.articles[0].slug,'before-we-enter-the-factory');
 assert.equal(data.articles[0].seriesOrder,0);
 assert.equal(data.articles[0].canonicalSource,'medium');
 assert.ok(data.articles[0].mediumUrl.includes('ccb61eba4559'));
 assert.ok(data.articles[0].readingTime>0);
 assert.equal(Object.keys(data.articles[0].images).length,3);
});
test('private draft files validate and reference existing local images',()=>{
 const root='private-drafts/inside-the-smart-factory';
 const folders=fs.readdirSync(root);assert.equal(folders.length,30);
 for(const folder of folders){
  const dir=path.join(root,folder);const md=fs.readdirSync(dir).find(f=>f.endsWith('.md'));
  const {data,content}=matter(fs.readFileSync(path.join(dir,md),'utf8'));const a=articleSchema.parse(data);
  assert.equal(a.status,'draft');assert.ok(fs.existsSync(path.join(dir,'images',path.basename(a.coverImage))));
  for(const m of content.matchAll(/!\[[^\]]*\]\((\/blog\/[^ )]+)\)/g))assert.ok(fs.existsSync(path.join(dir,'images',path.basename(m[1]))));
 }
});
test('publication dates gate scheduled entries and exclude draft/archive',()=>{
 const now=Date.parse('2026-12-24');assert.equal(isPublished({status:'draft',publishedAt:'2026-12-22'},now),false);assert.equal(isPublished({status:'archived'},now),false);assert.equal(isPublished({status:'scheduled',publishedAt:'2026-12-26'},now),false);assert.equal(isPublished({status:'scheduled',publishedAt:'2026-12-22'},now),true);
});
test('reject invalid category slug, reserved article slug and missing Medium URL',()=>{
 const article=loadContent().articles[0];assert.equal(articleSchema.safeParse({...article,category:'INVALID'}).success,false);
 assert.equal(articleSchema.safeParse({...article,slug:'series'}).success,false);
 assert.equal(articleSchema.safeParse({...article,mediumUrl:null}).success,false);
});

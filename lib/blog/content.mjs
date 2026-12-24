import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';
import { imageSize } from 'image-size';

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}(?:T.*)?$/).refine(s => Number.isFinite(Date.parse(s)));
const asset = z.string().regex(/^\/blog\/[\w./-]+$/).refine(s=>!s.includes('..'));
const webUrl = z.url().refine(s=>/^https:\/\//.test(s));
export const articleSchema = z.object({
 title:z.string().min(1), slug:slug.refine(s=>s!=='series'), description:z.string().min(1), author:z.string().min(1),
 category:slug,tags:z.array(z.string()).default([]),series:slug.nullish(),seriesOrder:z.number().int().nonnegative().nullish(),
 status:z.enum(['draft','scheduled','published','archived']),publishedAt:date.nullish(),updatedAt:date.nullish(),
 coverImage:asset,coverImageAlt:z.string().min(1),mediumUrl:webUrl.nullish(),canonicalSource:z.enum(['portfolio','medium']).default('portfolio'),featured:z.boolean().default(false)
}).superRefine((a,ctx)=>{
  if (a.series && a.seriesOrder == null || !a.series && a.seriesOrder != null) ctx.addIssue({code:'custom',message:'Series and seriesOrder must be provided together'});
  if (a.status==='scheduled' && !a.publishedAt) ctx.addIssue({code:'custom',message:'Scheduled articles need a publication date'});
  if (a.canonicalSource==='medium' && !a.mediumUrl) ctx.addIssue({code:'custom',message:'Medium canonical source needs the article URL'});
});
const categorySchema=z.array(z.object({slug,name:z.string().min(1),description:z.string().min(1)}));
const seriesSchema=z.array(z.object({slug,title:z.string().min(1),description:z.string().min(1),category:slug,coverImage:asset,coverImageAlt:z.string().min(1),status:z.enum(['draft','ongoing','completed','paused','archived']),plannedDays:z.number().int().positive().optional(),featured:z.boolean().default(false)}));
const walk=(dir)=>fs.existsSync(dir)?fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):e.name.endsWith('.md')?[path.join(dir,e.name)]:[]):[];
export const isPublished=(a,now=Date.now())=>(a.status==='published'||a.status==='scheduled')&&(!a.publishedAt||Date.parse(a.publishedAt)<=now);
const publicSeries=(s)=>s.status!=='draft'&&s.status!=='archived';
export const imageDimensions=(src,root=process.cwd())=>{
 if(!asset.safeParse(src).success) throw Error('Invalid local blog asset: '+src);
 const file=path.join(root,'public',src.slice(1)); if(!fs.existsSync(file)) throw Error('Missing image: '+src);
 const {width,height}=imageSize(fs.readFileSync(file)); return {width,height};
};
export function loadContent(root=process.cwd()){
 const base=path.join(root,'content/blog');
 const categories=categorySchema.parse(JSON.parse(fs.readFileSync(path.join(base,'categories.json'),'utf8')));
 const series=seriesSchema.parse(JSON.parse(fs.readFileSync(path.join(base,'series.json'),'utf8')));
 const unique=(items,key,label)=>{const seen=new Set();for(const item of items){const k=key(item);if(seen.has(k))throw Error('Duplicate '+label+': '+k);seen.add(k);}};
 unique(categories,a=>a.slug,'category');unique(series,a=>a.slug,'series');
 for(const s of series){if(!categories.some(c=>c.slug===s.category))throw Error('Unknown category in series '+s.slug); const cover=imageDimensions(s.coverImage,root);Object.assign(s,{cover});}
 const articles=walk(path.join(base,'articles')).map(file=>{
   const {data,content}=matter(fs.readFileSync(file,'utf8'));
   const a=articleSchema.parse(data);
   if(!categories.some(c=>c.slug===a.category))throw Error('Unknown category: '+a.category);
   if(a.series&&!series.some(s=>s.slug===a.series))throw Error('Unknown series: '+a.series);
   const cover=imageDimensions(a.coverImage,root);
   const images={};for(const m of content.matchAll(/!\[[^\]]*\]\((\/blog\/[^ )]+)\)/g))images[m[1]]=imageDimensions(m[1],root);
   const words=content.replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/https?:\/\/[^\s)]+/g,'').match(/\S+/g)?.length??0;
   return {...a,body:content.trim(),cover,images,wordCount:words,readingTime:Math.max(1,Math.ceil(words/220))};
 });
 unique(articles,a=>a.slug,'article slug');unique(articles.filter(a=>a.series),a=>a.series+':'+a.seriesOrder,'series position');
 return {categories,series,articles};
}
export function publicContent(root=process.cwd(),now=Date.now()){
 const data=loadContent(root);const series=data.series.filter(publicSeries);
 const articles=data.articles.filter(a=>isPublished(a,now)&&(!a.series||series.some(s=>s.slug===a.series))).sort((a,b)=>(Date.parse(b.publishedAt??'')||0)-(Date.parse(a.publishedAt??'')||0)||a.title.localeCompare(b.title));
 return {...data,series:series.filter(s=>articles.some(a=>a.series===s.slug)),articles};
}

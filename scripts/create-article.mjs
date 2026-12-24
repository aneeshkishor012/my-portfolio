import fs from 'node:fs';import path from 'node:path';import readline from 'node:readline/promises';import {stdin,stdout} from 'node:process';import {loadContent,articleSchema} from '../lib/blog/content.mjs';
const rl=readline.createInterface({input:stdin,output:stdout});
const ask=async(q)=>(await rl.question(q)).trim();
try{
 const data=loadContent();const title=await ask('Article title: ');const slug=title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 if(!slug||data.articles.some(a=>a.slug===slug))throw Error('A safe unique slug is required.');
 console.log('Categories: '+data.categories.map(c=>c.slug).join(', '));const category=await ask('Category slug: ');
 if(!data.categories.some(c=>c.slug===category))throw Error('Unknown category.');
 console.log('Series: '+data.series.map(s=>s.slug).join(', '));const series=await ask('Series slug (optional): ');
 if(series&&!data.series.some(s=>s.slug===series))throw Error('Unknown series.');
 const seriesOrder=series?Number(await ask('Series position (0 or greater): ')):null;
 const description=await ask('Short description: ');const tags=(await ask('Tags (comma separated): ')).split(',').map(t=>t.trim()).filter(Boolean);
 const imagePath='/blog/'+(series||'standalone')+'/'+slug+'/cover.webp';
 const article=articleSchema.parse({title,slug,description,author:'Aneesh Kishor K',category,tags,series:series||null,seriesOrder,status:'draft',publishedAt:null,updatedAt:null,coverImage:imagePath,coverImageAlt:title,mediumUrl:null,canonicalSource:'portfolio',featured:false});
 const dest=path.join('private-drafts',series||'standalone',slug);
 if(fs.existsSync(dest))throw Error('Draft already exists: '+dest);
 fs.mkdirSync(path.join(dest,'images'),{recursive:true});
 fs.writeFileSync(path.join(dest,slug+'.md'),'---\n'+Object.entries(article).map(([k,v])=>k+': '+JSON.stringify(v)).join('\n')+'\n---\n\n## Introduction\n\nWrite here.\n');
 console.log('Created '+dest+'. Add cover.webp and other images in its images folder. Use public /blog/ paths in Markdown, then run blog:publish.');
}catch(e){console.error(e.message);process.exitCode=1;}finally{rl.close();}

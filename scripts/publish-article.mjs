import fs from 'node:fs';import path from 'node:path';import matter from 'gray-matter';import {articleSchema,loadContent} from '../lib/blog/content.mjs';
// Moves a reviewed local draft into the deployable content store. Does not push or deploy.
const [input,dateArg]=process.argv.slice(2);
try{
 if(!input||!dateArg)throw Error('Usage: npm run blog:publish -- private-drafts/path/article.md YYYY-MM-DD');
 const root=process.cwd();const file=path.resolve(input);const privateRoot=path.resolve('private-drafts')+path.sep;
 if(!file.startsWith(privateRoot)||!file.endsWith('.md'))throw Error('Choose an article under private-drafts.');
 const {data,content}=matter(fs.readFileSync(file,'utf8'));const date=new Date(dateArg);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(dateArg)||!Number.isFinite(date.valueOf())||date.toISOString().slice(0,10)!==dateArg)throw Error('Provide a valid date as YYYY-MM-DD.');
 const a=articleSchema.parse({...data,status:date.valueOf()>Date.now()?'scheduled':'published',publishedAt:dateArg});
 const destination=path.join(root,'content/blog/articles',a.series??'standalone',a.slug+'.md');
 if(fs.existsSync(destination)||loadContent().articles.some(x=>x.slug===a.slug))throw Error('Article already exists.');
 const sourceImages=path.join(path.dirname(file),'images');const imageDest=path.join(root,'public',path.posix.dirname(a.coverImage).slice(1));
 if(fs.existsSync(imageDest))throw Error('Destination image folder already exists.');
 if(!fs.existsSync(sourceImages))throw Error('Missing draft images.');
 fs.mkdirSync(path.dirname(destination),{recursive:true});fs.mkdirSync(path.dirname(imageDest),{recursive:true});
 try{
   fs.cpSync(sourceImages,imageDest,{recursive:true,errorOnExist:true});
   fs.writeFileSync(destination,'---\n'+Object.entries(a).map(([k,v])=>k+': '+JSON.stringify(v)).join('\n')+'\n---\n\n'+content.trim()+'\n');
   loadContent();
 }catch(e){fs.rmSync(destination,{force:true});fs.rmSync(imageDest,{recursive:true,force:true});throw e;}
 console.log('Prepared '+destination+' ('+a.status+'). Preview and commit manually. Private draft retained.');
}catch(e){console.error(e.message);process.exitCode=1;}

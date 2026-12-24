import {loadContent,publicContent} from '../lib/blog/content.mjs';
try{
 const data=loadContent();const visible=publicContent();
 console.log(`Validated ${data.articles.length} content article(s), ${data.categories.length} categories and ${data.series.length} series. ${visible.articles.length} article(s) eligible for public output.`);
 for(const a of data.articles)if(a.status==='published'&&!a.publishedAt)console.warn('Publication date not set (legacy migration): '+a.slug);
}catch(error){console.error(error);process.exitCode=1;}

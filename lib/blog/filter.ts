import type { ArticleCardData } from './types';
export type Sort='newest'|'oldest'|'az'|'za';
export function filterArticles(articles:ArticleCardData[],query:string,category:string,sort:Sort,seriesTitles:Record<string,string>={},categoryTitles:Record<string,string>={}){
 const tokens=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const filtered=articles.filter(a=>{
  const haystack=[a.title,a.description,a.category,categoryTitles[a.category],a.series&&seriesTitles[a.series],...a.tags].filter(Boolean).join(' ').toLowerCase();
  return (category==='all'||a.category===category)&&tokens.every(t=>haystack.includes(t));
 });
 const time=(a:ArticleCardData)=>Date.parse(a.publishedAt??'')||0;
 return filtered.sort((a,b)=>{
  if(sort==='az')return a.title.localeCompare(b.title);
  if(sort==='za')return b.title.localeCompare(a.title);
  // Unknown publication dates come last in either chronological order.
  if(!time(a)&&time(b))return 1;if(time(a)&&!time(b))return -1;
  return (sort==='oldest'?time(a)-time(b):time(b)-time(a))||a.title.localeCompare(b.title);
 });
}

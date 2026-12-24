import 'server-only';
import { cache } from 'react';
import { publicContent } from './content.mjs';
import type { Article, ArticleCardData, Category, Series } from './types';

export const getBlog=cache(()=>publicContent() as {articles:Article[];categories:Category[];series:Series[]});
export function articleCard(a:Article):ArticleCardData {
  // Never serialize article bodies or unpublished metadata into client lists.
  const {body: _body,images: _images,...card}=a;
  void _body;void _images;
  return card;
}
export const getArticle=(slug:string)=>getBlog().articles.find(a=>a.slug===slug);
export const getSeries=(slug:string)=>getBlog().series.find(s=>s.slug===slug);
export const seriesArticles=(slug:string)=>getBlog().articles.filter(a=>a.series===slug).sort((a,b)=>(a.seriesOrder??0)-(b.seriesOrder??0));
export function relatedArticles(a:Article){
 const tags=new Set(a.tags.map(t=>t.toLowerCase()));
 const score=(b:Article)=>(a.series&&a.series===b.series?100:0)+b.tags.filter(t=>tags.has(t.toLowerCase())).length*5+(a.category===b.category?1:0);
 return getBlog().articles.filter(b=>a.slug!==b.slug).sort((a1,b)=>score(b)-score(a1)).slice(0,3);
}

'use client';
import { useEffect,useState } from 'react';
import { Search,X,ChevronDown } from 'lucide-react';
import ArticleCard from './ArticleCard';
import { filterArticles,type Sort } from '@/lib/blog/filter';
import type { ArticleCardData,Category } from '@/lib/blog/types';
const sorts:Sort[]=['newest','oldest','az','za'];
export default function BlogListing({articles,categories,seriesTitles}:{articles:ArticleCardData[];categories:Category[];seriesTitles:Record<string,string>}){
 const [query,setQuery]=useState(''),[category,setCategory]=useState('all'),[sort,setSort]=useState<Sort>('newest'),[limit,setLimit]=useState(9);
 useEffect(()=>{
  const read=()=>{const p=new URLSearchParams(window.location.search);setQuery(p.get('q')??'');const c=p.get('category');setCategory(categories.some(x=>x.slug===c)?c!:'all');const s=p.get('sort') as Sort;setSort(sorts.includes(s)?s:'newest');setLimit(9);};
  read();window.addEventListener('popstate',read);return()=>window.removeEventListener('popstate',read);
 },[categories]);
 const change=(q:string,c:string,s:Sort)=>{
  setQuery(q);setCategory(c);setSort(s);setLimit(9);
  const url=new URL(window.location.href); [['q',q],['category',c==='all'?'':c],['sort',s==='newest'?'':s]].forEach(([key,val])=>val?url.searchParams.set(key,val):url.searchParams.delete(key));
  window.history.replaceState(null,'',url);
 };
 const available=categories.filter(c=>articles.some(a=>a.category===c.slug));
 const matches=filterArticles(articles,query,category,sort,seriesTitles,Object.fromEntries(categories.map(c=>[c.slug,c.name])));
 return <section className="blog-listing" aria-labelledby="articles-title">
  <div className="blog-shelf-heading"><h2 id="articles-title">All articles</h2><label className="blog-sort">Sort <select value={sort} onChange={e=>change(query,category,e.target.value as Sort)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="az">Title A–Z</option><option value="za">Title Z–A</option></select></label></div>
  <div className="blog-search"><Search size={19} aria-hidden="true"/><input aria-label="Search articles" value={query} onChange={e=>change(e.target.value,category,sort)} placeholder="Search articles by topic, title or keyword…"/>{query&&<button type="button" aria-label="Clear search" onClick={()=>change('',category,sort)}><X size={18}/></button>}</div>
  <div className="blog-filters" role="group" aria-label="Filter by category"><button aria-pressed={category==='all'} onClick={()=>change(query,'all',sort)}>All</button>{available.map(c=><button key={c.slug} aria-pressed={category===c.slug} onClick={()=>change(query,c.slug,sort)}>{c.name}</button>)}</div>
  <p className="blog-result-count" aria-live="polite">{matches.length} {matches.length===1?'article':'articles'}</p>
  {matches.length?<div className="blog-grid">{matches.slice(0,limit).map(a=><ArticleCard key={a.slug} article={a} category={categories.find(c=>c.slug===a.category)}/>)}</div>:<div className="blog-empty"><Search size={26}/><h3>No matching articles</h3><p>Try a different keyword or category.</p><button className="button-secondary" onClick={()=>change('','all','newest')}>Clear filters</button></div>}
  {matches.length>limit&&<div className="blog-load"><button className="button-secondary" onClick={()=>setLimit(x=>x+9)}>Load more articles <ChevronDown size={16}/></button></div>}
 </section>;
}

import Link from 'next/link';
import {ArrowLeft,ArrowRight} from 'lucide-react';
import type {Article,Series} from '@/lib/blog/types';
import {articlePath,seriesPath} from '@/lib/blog/urls';
export default function SeriesNavigation({article,series,articles}:{article:Article;series?:Series;articles:Article[]}){
 const index=articles.findIndex(a=>a.slug===article.slug);const prev=articles[index-1],next=articles[index+1];
 if(!series)return <Link className="button-secondary" href="/blog/"><ArrowLeft size={15}/> All articles</Link>;
 return <section className="series-navigation" aria-label="Series navigation"><div className="series-nav-heading"><div><p className="blog-kicker">Article series</p><h2>{series.title}</h2></div><Link className="blog-inline-link" href={seriesPath(series.slug)}>View complete series <ArrowRight size={15}/></Link></div><div className="series-nav-links">{prev?<Link href={articlePath(prev.slug)}><ArrowLeft size={18}/><div><span>Previous article</span><strong>{prev.title}</strong></div></Link>:<Link href="/blog/"><ArrowLeft size={18}/><div><span>Back</span><strong>All articles</strong></div></Link>}{next&&<Link href={articlePath(next.slug)}><div><span>Next article</span><strong>{next.title}</strong></div><ArrowRight size={18}/></Link>}</div></section>;
}

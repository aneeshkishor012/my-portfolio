import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowUpRight,ArrowRight,BookOpen} from 'lucide-react';
import {getBlog,getSeries,seriesArticles} from '@/lib/blog/articles';
import {seriesMetadata} from '@/lib/blog/metadata';
import {articlePath,assetUrl,formatDate} from '@/lib/blog/urls';
import Breadcrumb from '@/app/components/blog/Breadcrumb';
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return getBlog().series.map(s=>({slug:s.slug}));}
export async function generateMetadata({params}:Props){const s=getSeries((await params).slug);return s?seriesMetadata(s):{};}
export default async function SeriesPage({params}:Props){
 const s=getSeries((await params).slug);if(!s)notFound();const articles=seriesArticles(s.slug);const category=getBlog().categories.find(c=>c.slug===s.category);
 return <div className="blog-page"><div className="blog-shell">
  <Breadcrumb current={s.title}/><div className="series-hero"><Image src={assetUrl(s.coverImage)} alt={s.coverImageAlt} width={s.cover.width} height={s.cover.height} sizes="(max-width:700px) 95vw,1100px"/><div className="series-intro"><p className="blog-kicker">{category?.name} · {s.status}</p><h1>{s.title}{!/[.!?]$/.test(s.title)&&<span>.</span>}</h1><p>{s.description}</p><div className="series-summary"><span><BookOpen size={18}/> {articles.length} published {articles.length===1?'article':'articles'}</span>{s.plannedDays&&<span>{s.plannedDays}-day learning journey</span>}{articles[0]&&<Link href={articlePath(articles[0].slug)} className="button-primary">Start reading <ArrowRight size={16}/></Link>}</div></div></div>
  <section className="blog-listing"><div className="blog-shelf-heading"><h2>Articles in this series</h2><span className="blog-result-count">Read in order</span></div><ol className="series-list">{articles.map(a=><li key={a.slug}><Link href={articlePath(a.slug)}><div className="series-day">{String(a.seriesOrder??0).padStart(2,'0')}</div><div><p className="blog-kicker">Day {String(a.seriesOrder??0).padStart(2,'0')}</p><h3>{a.title}</h3><p>{a.description}</p><span>{a.readingTime} min read {formatDate(a.publishedAt)?' · '+formatDate(a.publishedAt):''}</span></div><ArrowUpRight size={21}/></Link></li>)}</ol></section>
 </div></div>;
}

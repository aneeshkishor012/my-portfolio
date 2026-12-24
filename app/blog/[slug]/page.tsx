import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getBlog,getArticle,getSeries,seriesArticles,relatedArticles,articleCard} from '@/lib/blog/articles';
import {articleMetadata,canonical} from '@/lib/blog/metadata';
import {getHeadings} from '@/lib/blog/markdown';
import {absoluteUrl,articlePath,assetUrl,formatDate,seriesPath} from '@/lib/blog/urls';
import Breadcrumb from '@/app/components/blog/Breadcrumb';
import ArticleContent from '@/app/components/blog/ArticleContent';
import TableOfContents from '@/app/components/blog/TableOfContents';
import ReadingProgress from '@/app/components/blog/ReadingProgress';
import ShareArticle from '@/app/components/blog/ShareArticle';
import SeriesNavigation from '@/app/components/blog/SeriesNavigation';
import ArticleCard from '@/app/components/blog/ArticleCard';
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return getBlog().articles.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:Props){const a=getArticle((await params).slug);return a?articleMetadata(a):{};}
export default async function ArticlePage({params}:Props){
 const a=getArticle((await params).slug);if(!a)notFound();
 const {categories}=getBlog();const category=categories.find(c=>c.slug===a.category);
 const series=a.series?getSeries(a.series):undefined;const headings=getHeadings(a.body);const related=relatedArticles(a);const url=absoluteUrl(articlePath(a.slug));
 const jsonLd={'@context':'https://schema.org','@type':'BlogPosting',headline:a.title,description:a.description,image:[absoluteUrl(a.coverImage)],author:{'@type':'Person',name:a.author,url:absoluteUrl('/#about')},mainEntityOfPage:canonical(a),url,wordCount:a.wordCount,...(a.publishedAt?{datePublished:a.publishedAt}:{}),...(a.updatedAt?{dateModified:a.updatedAt}:{})};
 const crumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:absoluteUrl('/')},{'@type':'ListItem',position:2,name:'Blog',item:absoluteUrl('/blog/')},{'@type':'ListItem',position:3,name:a.title,item:url}]};
 return <div className="blog-page article-page"><ReadingProgress/><div className="blog-shell">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([jsonLd,crumbs]).replace(/</g,'\\u003c')}}/>
  <Breadcrumb current={a.title} series={series?{title:series.title,href:seriesPath(series.slug)}:undefined}/>
  <article id="article-reading">
   <header className="article-header"><p className="blog-kicker">{category?.name??a.category}{a.seriesOrder!=null?' · Day '+String(a.seriesOrder).padStart(2,'0'):''}</p><h1>{a.title}{!/[.!?]$/.test(a.title)&&<span>.</span>}</h1><p className="article-subtitle">{a.description}</p>
    <div className="article-byline"><div className="author-block"><Image src={assetUrl('/heroImg.png')} width={48} height={48} alt="" className="author-avatar"/><div><Link href="/#about" className="author-name">{a.author}</Link><div className="author-detail">{formatDate(a.publishedAt)?formatDate(a.publishedAt)+' · ':''}{a.readingTime} min read · Software Engineer &amp; MES Developer</div>{a.updatedAt&&<div className="author-detail">Updated {formatDate(a.updatedAt)}</div>}</div></div><ShareArticle title={a.title} url={url} mediumUrl={a.mediumUrl}/></div>
   </header>
   <Image className="article-cover" src={assetUrl(a.coverImage)} width={a.cover.width} height={a.cover.height} alt={a.coverImageAlt} sizes="(max-width:700px) 95vw,1100px" priority/>
   <div className="article-reading-grid"><div className="article-content-column"><ArticleContent article={a}/><div className="article-tags">{a.tags.map(t=><Link key={t} href={'/blog/?q='+encodeURIComponent(t)}>{t}</Link>)}</div></div>
    <aside className="article-aside"><TableOfContents headings={headings}/>{series&&<div className="article-series-note"><p className="blog-kicker">Article series</p><Link href={seriesPath(series.slug)}>{series.title}</Link></div>}</aside>
   </div>
  </article>
  <SeriesNavigation article={a} series={series} articles={series?seriesArticles(series.slug):[]}/>
  {related.length>0&&<section className="blog-related"><div className="blog-shelf-heading"><h2>Related articles</h2></div><div className="blog-grid">{related.map(r=><ArticleCard key={r.slug} article={articleCard(r)} category={categories.find(c=>c.slug===r.category)}/>)}</div></section>}
 </div></div>;
}

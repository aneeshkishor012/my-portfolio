import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getBlog,articleCard } from '@/lib/blog/articles';
import FeaturedSeries from './FeaturedSeries';
import FeaturedArticle from './FeaturedArticle';
import ArticleCard from './ArticleCard';
export default function HomeBlogSection(){
 const {articles,series,categories}=getBlog();const featured=series.find(s=>s.featured);const featuredArticle=articles.find(a=>a.featured);
 if(!articles.length) return null;
 return <section id="blog" className="section-wrap blog-home scroll-mt-24">
  <div className="section-inner mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
   <div className="section-heading" data-reveal><p className="eyebrow">Technical writing / insights</p><h2>Beyond the code.</h2></div>
   <div className="section-content mt-10 md:mt-14">
    {featured?<FeaturedSeries series={featured} categoryName={categories.find(c=>c.slug===featured.category)?.name??featured.category} count={articles.filter(a=>a.series===featured.slug).length}/>:featuredArticle?<FeaturedArticle article={articleCard(featuredArticle)} categoryName={categories.find(c=>c.slug===featuredArticle.category)?.name??featuredArticle.category}/>:null}
    <div className="blog-shelf-heading" data-reveal><h3>Latest articles</h3><Link className="blog-inline-link" href="/blog/">View all articles <ArrowUpRight size={16}/></Link></div>
    <div className="blog-grid">{articles.slice(0,3).map(a=><div key={a.slug} data-reveal><ArticleCard article={articleCard(a)} category={categories.find(c=>c.slug===a.category)}/></div>)}</div>
   </div>
  </div>
 </section>;
}

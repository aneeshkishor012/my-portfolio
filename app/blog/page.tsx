import type { Metadata } from 'next';
import { getBlog,articleCard } from '@/lib/blog/articles';
import { absoluteUrl } from '@/lib/blog/urls';
import FeaturedSeries from '../components/blog/FeaturedSeries';
import FeaturedArticle from '../components/blog/FeaturedArticle';
import BlogListing from '../components/blog/BlogListing';
import Breadcrumb from '../components/blog/Breadcrumb';
export const metadata:Metadata={title:'Blog | Aneesh Kishor K',description:'Technical writing on Manufacturing IT, software engineering, modern frontend and connected systems.',alternates:{canonical:absoluteUrl('/blog/')},openGraph:{title:'Blog | Aneesh Kishor K',description:'Technical writing on Manufacturing IT and software engineering.',url:absoluteUrl('/blog/'),type:'website'}};
export default function BlogPage(){
 const {articles,series,categories}=getBlog();const featured=series.find(s=>s.featured);const featuredArticle=articles.find(a=>a.featured);
 return <div className="blog-page"><div className="blog-shell">
  <Breadcrumb current="Blog"/><header className="blog-page-intro"><p className="eyebrow">Technical writing / insights</p><h1>Ideas, insights &amp; experiences<span>.</span></h1><p>Exploring software engineering, modern technologies and the systems powering smart manufacturing.</p></header>
  {featured?<FeaturedSeries headingLevel={2} series={featured} categoryName={categories.find(c=>c.slug===featured.category)?.name??featured.category} count={articles.filter(a=>a.series===featured.slug).length}/>:featuredArticle?<FeaturedArticle headingLevel={2} article={articleCard(featuredArticle)} categoryName={categories.find(c=>c.slug===featuredArticle.category)?.name??featuredArticle.category}/>:null}
  <BlogListing articles={articles.map(articleCard)} categories={categories} seriesTitles={Object.fromEntries(series.map(s=>[s.slug,s.title]))}/>
 </div></div>;
}

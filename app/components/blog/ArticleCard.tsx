import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { articlePath,assetUrl,formatDate } from '@/lib/blog/urls';
import type { ArticleCardData,Category } from '@/lib/blog/types';

export default function ArticleCard({article,category}:{article:ArticleCardData;category?:Category}){
 const date=formatDate(article.publishedAt);
 return <Link className="blog-card" href={articlePath(article.slug)}>
  <div className="blog-card-cover"><Image src={assetUrl(article.coverImage)} alt={article.coverImageAlt} width={article.cover.width} height={article.cover.height} sizes="(max-width:700px) 90vw,(max-width:1000px) 45vw,360px" /></div>
  <div className="blog-card-copy">
   <p className="blog-kicker">{category?.name??article.category}{article.seriesOrder!=null?' · Day '+String(article.seriesOrder).padStart(2,'0'):''}</p>
   <h3>{article.title}</h3><p className="blog-description">{article.description}</p>
   <div className="blog-card-meta"><span>{date?date+' · ':''}{article.readingTime} min read</span><ArrowUpRight size={18} aria-hidden="true"/></div>
  </div>
 </Link>;
}

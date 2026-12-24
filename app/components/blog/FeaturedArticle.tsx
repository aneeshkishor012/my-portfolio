import Image from 'next/image';
import Link from 'next/link';
import {ArrowUpRight,BookOpen} from 'lucide-react';
import type {ArticleCardData} from '@/lib/blog/types';
import {assetUrl,articlePath} from '@/lib/blog/urls';
export default function FeaturedArticle({article,categoryName,headingLevel=3}:{article:ArticleCardData;categoryName:string;headingLevel?:2|3}){
 const Heading=headingLevel===2?'h2':'h3';
 return <article className="blog-feature" data-reveal={headingLevel===3?true:undefined}>
  <div className="blog-feature-image"><Image src={assetUrl(article.coverImage)} alt={article.coverImageAlt} width={article.cover.width} height={article.cover.height} sizes="(max-width:700px) 95vw,550px" loading={headingLevel===2?"eager":"lazy"} fetchPriority={headingLevel===2?"high":"auto"}/></div>
  <div className="blog-feature-copy"><p className="blog-kicker">Featured article · {categoryName}</p><Heading>{article.title}{!/[.!?]$/.test(article.title)&&<span>.</span>}</Heading><p>{article.description}</p><div className="blog-feature-footer"><span><BookOpen size={15}/> {article.readingTime} min read</span><Link className="button-primary" href={articlePath(article.slug)}>Read article <ArrowUpRight size={15}/></Link></div></div>
 </article>;
}

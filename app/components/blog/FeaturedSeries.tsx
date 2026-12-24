import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { assetUrl,seriesPath } from '@/lib/blog/urls';
import type { Series } from '@/lib/blog/types';
export default function FeaturedSeries({series,count,categoryName,headingLevel=3}:{series:Series;count:number;categoryName:string;headingLevel?:2|3}){
 const Heading=headingLevel===2?"h2":"h3";
 return <article className="blog-feature" data-reveal={headingLevel===3?true:undefined}>
  <div className="blog-feature-image blog-feature-photo"><Image src={assetUrl(series.coverImage)} alt={series.coverImageAlt} width={series.cover.width} height={series.cover.height} sizes="(max-width:700px) 95vw,550px" loading={headingLevel===2?"eager":"lazy"} fetchPriority={headingLevel===2?"high":"auto"}/></div>
  <div className="blog-feature-copy">
   <p className="blog-kicker">Featured series · {categoryName}</p>
   <Heading>{series.title}{!/[.!?]$/.test(series.title)&&<span>.</span>}</Heading>
   <p>{series.description}</p>
   <div className="blog-feature-footer"><span><BookOpen size={15} aria-hidden="true"/> {count} published · {series.plannedDays??'Multi-part'}{series.plannedDays?' days':''}</span><Link className="button-primary" href={seriesPath(series.slug)}>Explore series <ArrowUpRight size={15}/></Link></div>
  </div>
 </article>;
}

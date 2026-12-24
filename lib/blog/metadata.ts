import type { Metadata } from 'next';
import type { Article,Series } from './types';
import { absoluteUrl,articlePath,seriesPath } from './urls';
export const canonical=(a:Article)=>a.canonicalSource==='medium'&&a.mediumUrl?a.mediumUrl:absoluteUrl(articlePath(a.slug));
export function articleMetadata(a:Article):Metadata{
 const url=absoluteUrl(articlePath(a.slug));const title=a.title+' | Aneesh Kishor K';
 return {title,description:a.description,authors:[{name:a.author,url:absoluteUrl('/#about')}],keywords:a.tags,alternates:{canonical:canonical(a)},openGraph:{title,description:a.description,url,type:'article',images:[{url:absoluteUrl(a.coverImage),alt:a.coverImageAlt}],authors:[a.author],...(a.publishedAt?{publishedTime:a.publishedAt}:{}),...(a.updatedAt?{modifiedTime:a.updatedAt}:{})},twitter:{card:'summary_large_image',title,description:a.description,images:[absoluteUrl(a.coverImage)]}};
}
export function seriesMetadata(s:Series):Metadata{
 const url=absoluteUrl(seriesPath(s.slug));return {title:s.title+' | Aneesh Kishor K',description:s.description,alternates:{canonical:url},openGraph:{title:s.title,description:s.description,url,images:[absoluteUrl(s.coverImage)]},twitter:{card:'summary_large_image',title:s.title,description:s.description,images:[absoluteUrl(s.coverImage)]}};
}

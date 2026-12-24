import type {MetadataRoute} from 'next';
import {getBlog} from '@/lib/blog/articles';
import {absoluteUrl,articlePath,seriesPath} from '@/lib/blog/urls';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{
 const {articles,series}=getBlog();
 return [{url:absoluteUrl('/')},{url:absoluteUrl('/blog/')},...series.map(s=>({url:absoluteUrl(seriesPath(s.slug))})),...articles.filter(a=>a.canonicalSource==='portfolio').map(a=>({url:absoluteUrl(articlePath(a.slug)),...(a.updatedAt||a.publishedAt?{lastModified:a.updatedAt??a.publishedAt??undefined}:{})}))];
}

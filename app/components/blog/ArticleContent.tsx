import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeHighlight from 'rehype-highlight';
import {assetUrl} from '@/lib/blog/urls';
import type {Article} from '@/lib/blog/types';
import CodeBlock from './CodeBlock';
import type {Components} from 'react-markdown';

export default function ArticleContent({article}:{article:Article}){
 const components:Components={
  img:({src,alt})=>{
   if(typeof src!=='string')return null;
   const size=article.images[src];
   if(!size)return <span>{alt??'Image unavailable'}</span>;
   return <Image className="article-image" src={assetUrl(src)} alt={alt??''} width={size.width} height={size.height} sizes="(max-width:700px) 92vw,740px"/>;
  },
  a:({href,children})=><a href={href} {...(href?.startsWith('http')?{target:'_blank',rel:'noreferrer'}:{})}>{children}</a>,
  table:({children})=><div className="article-table" tabIndex={0} role="region" aria-label="Scrollable table"><table>{children}</table></div>,
  pre:({children})=><CodeBlock>{children}</CodeBlock>,
 };
 return <div className="article-prose"><ReactMarkdown skipHtml remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug,[rehypeHighlight,{detect:false}]]} components={components}>{article.body}</ReactMarkdown></div>;
}

import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import { toString } from 'mdast-util-to-string';
import GithubSlugger from 'github-slugger';
import type { Heading } from './types';
export function getHeadings(markdown:string):Heading[]{
 const slugger=new GithubSlugger(); const headings:Heading[]=[];
 const tree=unified().use(remarkParse).use(remarkGfm).parse(markdown);
 for(const node of tree.children) {
  if(node.type==='heading'){
   const text=toString(node);const id=slugger.slug(text);
   if(node.depth>=2&&node.depth<=3) headings.push({id,text,level:node.depth});
  }
 }
 return headings;
}

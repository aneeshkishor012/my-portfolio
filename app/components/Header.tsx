"use client";
import {useSyncExternalStore} from "react";
import {useTheme} from "next-themes";
import {usePathname} from "next/navigation";
import Link from "next/link";
import {Moon,Sun,ArrowUpRight} from "lucide-react";
const subscribe=()=>()=>{};
const tabs=[["about","About"],["focus","Focus"],["work","Impact"],["experience","Experience"],["projects","Projects"],["skills","Stack"],["blog","Blog"],["contact","Contact"]];
export default function Header(){
 const {resolvedTheme,setTheme}=useTheme();const mounted=useSyncExternalStore(subscribe,()=>true,()=>false);const path=usePathname();const onBlog=path?.startsWith('/blog');
 const homeHref=(hash:string)=>onBlog?'/#'+hash:'#'+hash;
 return <header className="site-header sticky top-0 z-30"><div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
  <Link href={onBlog?'/':'#top'} className="brand-mark" aria-label="AK. Aneesh home"><span>AK</span><i>.</i></Link>
  <nav aria-label="Main navigation" className="header-nav flex items-center gap-1 overflow-x-auto">{tabs.map(([id,label])=>id==='blog'?<Link key={id} href="/blog/" data-nav={id} data-active={onBlog?true:undefined} aria-current={onBlog?'page':undefined} className="nav-link">{label}</Link>:<Link key={id} href={homeHref(id)} data-nav={id} className="nav-link">{label}</Link>)}</nav>
  <div className="flex shrink-0 items-center gap-2"><Link href={homeHref('contact')} className="nav-cta hidden sm:inline-flex">Let&apos;s talk <ArrowUpRight size={14}/></Link><button aria-label="Switch colour theme" onClick={()=>setTheme(resolvedTheme==='dark'?'light':'dark')} className="theme-toggle">{mounted&&resolvedTheme==='dark'?<Sun size={17}/>:<Moon size={17}/>}</button></div>
 </div></header>;
}

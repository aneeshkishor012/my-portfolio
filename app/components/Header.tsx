"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, ArrowUpRight } from "lucide-react";

const tabs = [["about", "About"], ["focus", "Focus"], ["work", "Impact"], ["experience", "Experience"], ["projects", "Projects"], ["skills", "Stack"], ["contact", "Contact"]];
export default function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return <header className="site-header sticky top-0 z-30">
    <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
      <a href="#top" className="brand-mark" aria-label="Aneesh home"><span>AK</span><i>.</i></a>
      <nav aria-label="Main navigation" className="flex items-center gap-1 overflow-x-auto">
        {tabs.map(([id, label]) => <a key={id} href={`#${id}`} data-nav={id} className="nav-link">{label}</a>)}
      </nav>
      <div className="flex shrink-0 items-center gap-2">
        <a href="#contact" className="nav-cta hidden sm:inline-flex">Let's talk <ArrowUpRight size={14}/></a>
        <button aria-label="Switch colour theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className="theme-toggle">{mounted && resolvedTheme === "dark" ? <Sun size={17}/> : <Moon size={17}/>}</button>
      </div>
    </div>
  </header>;
}

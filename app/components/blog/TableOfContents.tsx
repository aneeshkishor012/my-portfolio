'use client';
import {useEffect,useState,useRef} from 'react';
import {List} from 'lucide-react';
import type {Heading} from '@/lib/blog/types';
export default function TableOfContents({headings}:{headings:Heading[]}){
 const detailsRef=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{if(detailsRef.current&&window.matchMedia("(max-width: 980px)").matches)detailsRef.current.open=false;},[]);
 const [active,setActive]=useState(headings[0]?.id??'');
 useEffect(()=>{const update=()=>{let next=headings[0]?.id??'';for(const h of headings){const el=document.getElementById(h.id);if(el&&el.getBoundingClientRect().top<145)next=h.id;}setActive(next);};update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update);},[headings]);
 if(!headings.length)return null;
 return <details className="toc" open ref={detailsRef}><summary><List size={17}/> On this page</summary><nav aria-label="Article contents">{headings.map(h=><a className={h.level===3?'toc-sub':''} key={h.id} href={'#'+h.id} aria-current={active===h.id?'location':undefined}>{h.text}</a>)}</nav></details>;
}

'use client';
import {useEffect,useState} from 'react';
export default function ReadingProgress(){
 const [progress,setProgress]=useState(0);
 useEffect(()=>{let frame=0;const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const el=document.getElementById('article-reading');if(!el)return;const rect=el.getBoundingClientRect();const available=Math.max(1,rect.height-window.innerHeight+96);setProgress(Math.min(100,Math.max(0,(96-rect.top)/available*100)));});};update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};},[]);
 return <div className="reading-progress" aria-hidden="true"><div style={{width:progress+'%'}}/></div>;
}

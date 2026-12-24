'use client';
import {useRef,useState} from 'react';
import {Copy,Check} from 'lucide-react';
export default function CodeBlock({children}:{children:React.ReactNode}){
 const ref=useRef<HTMLPreElement>(null);const [copied,setCopied]=useState(false);const [error,setError]=useState(false);
 return <div className="article-code"><button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(ref.current?.textContent??'');setCopied(true);setError(false);}catch{setError(true);}}} aria-label="Copy code">{copied?<Check size={14}/>:<Copy size={14}/>} {error?'Copy unavailable':copied?'Copied':'Copy'}</button><pre ref={ref}>{children}</pre></div>;
}

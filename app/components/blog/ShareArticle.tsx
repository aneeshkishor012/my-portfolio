'use client';
import {useState} from 'react';
import {Link2,Linkedin,MessageCircle,ExternalLink} from 'lucide-react';
export default function ShareArticle({title,url,mediumUrl}:{title:string;url:string;mediumUrl?:string|null}){
 const [status,setStatus]=useState('');
 const copy=async()=>{try{await navigator.clipboard.writeText(url);setStatus('Link copied');}catch{setStatus('Copy unavailable. Select the page URL in your browser.');}};
 return <div className="share-wrap"><div className="share-actions">
  <a className="social-link" aria-label="Share on LinkedIn" href={'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url)} target="_blank" rel="noreferrer"><Linkedin size={16}/></a>
  <a className="social-link" aria-label="Share on WhatsApp" href={'https://wa.me/?text='+encodeURIComponent(title+' '+url)} target="_blank" rel="noreferrer"><MessageCircle size={16}/></a>
  <button className="social-link" aria-label="Copy article link" onClick={copy}><Link2 size={16}/></button>
  {mediumUrl&&<a className="button-secondary" href={mediumUrl} target="_blank" rel="noreferrer">Read on Medium <ExternalLink size={14}/></a>}
 </div><span className="share-status" role="status">{status}</span></div>;
}

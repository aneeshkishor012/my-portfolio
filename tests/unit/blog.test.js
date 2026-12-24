import React from 'react';
import {render,screen,fireEvent} from '@testing-library/react';
import BlogListing from '@/app/components/blog/BlogListing';
import {filterArticles} from '@/lib/blog/filter';
jest.mock('next/image',()=>({__esModule:true,default:({src,alt})=>React.createElement('img',{src,alt})}));
jest.mock('next/link',()=>({__esModule:true,default:({href,children,...props})=>React.createElement('a',{href,...props},children)}));
const base={author:'Aneesh',status:'published',coverImage:'/blog/cover.png',coverImageAlt:'Cover',cover:{width:320,height:200},canonicalSource:'portfolio',featured:false,readingTime:5,wordCount:1000};
const articles=[{...base,slug:'mes',title:'MES Fundamentals',description:'Manufacturing execution',category:'manufacturing-it',tags:['Production'],publishedAt:'2026-12-20',series:'factory'}, {...base,slug:'react',title:'React Forms',description:'Reusable UI',category:'frontend',tags:['TypeScript'],publishedAt:'2026-12-22'}, {...base,slug:'old',title:'A Factory Tour',description:'Shop floor',category:'manufacturing-it',tags:['Factory'],publishedAt:null}];
const categories=[{slug:'manufacturing-it',name:'Manufacturing IT',description:''},{slug:'frontend',name:'Frontend Engineering',description:''}];
test('all four sorting options, unknown dates last',()=>{
 expect(filterArticles(articles,'','all','newest').map(x=>x.slug)).toEqual(['react','mes','old']);
 expect(filterArticles(articles,'','all','oldest').map(x=>x.slug)).toEqual(['mes','react','old']);
 expect(filterArticles(articles,'','all','az').map(x=>x.slug)).toEqual(['old','mes','react']);
 expect(filterArticles(articles,'','all','za').map(x=>x.slug)).toEqual(['react','mes','old']);
});
test('search combines multiple case insensitive keywords and category',()=>{
 expect(filterArticles(articles,'PRODUCTION MES','manufacturing-it','newest')).toHaveLength(1);
 expect(filterArticles(articles,'typescript','manufacturing-it','newest')).toHaveLength(0);
 expect(filterArticles(articles,'smart factory','all','newest',{factory:'Smart Factory'}).map(x=>x.slug)).toEqual(['mes']);
});
test('blog listing filters, search clears, updates URL and category state',()=>{
 render(<BlogListing articles={articles} categories={categories} seriesTitles={{factory:'Smart Factory'}}/>);
 const search=screen.getByRole('textbox',{name:'Search articles'});
 fireEvent.change(search,{target:{value:'typescript'}});
 expect(screen.getByRole('heading',{name:'React Forms'})).toBeInTheDocument();
 expect(screen.queryByRole('heading',{name:'MES Fundamentals'})).not.toBeInTheDocument();
 expect(location.search).toContain('q=typescript');
 fireEvent.click(screen.getByRole('button',{name:'Manufacturing IT'}));
 expect(screen.getByText('No matching articles')).toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:'Clear filters'}));
 expect(screen.getByRole('heading',{name:'MES Fundamentals'})).toBeInTheDocument();
});
test('load more reveals additional cards',()=>{
 const many=Array.from({length:12},(_,i)=>({...articles[0],slug:'item-'+i,title:'Article '+i}));
 render(<BlogListing articles={many} categories={categories} seriesTitles={{}}/>);
 expect(screen.getAllByRole('link')).toHaveLength(9);
 fireEvent.click(screen.getByRole('button',{name:'Load more articles'}));
 expect(screen.getAllByRole('link')).toHaveLength(12);
 expect(screen.queryByRole('button',{name:'Load more articles'})).not.toBeInTheDocument();
});

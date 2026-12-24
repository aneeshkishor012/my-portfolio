export const basePath=process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/,'')??'';
export const siteUrl=(process.env.NEXT_PUBLIC_SITE_URL??'https://aneeshkishor012.github.io/my-portfolio').replace(/\/$/,'');
export const assetUrl=(path:string)=>path.startsWith('/')?basePath+path:path;
export const absoluteUrl=(path:string)=>siteUrl+(path.startsWith('/')?path:'/'+path);
export const articlePath=(slug:string)=>'/blog/'+slug+'/';
export const seriesPath=(slug:string)=>'/blog/series/'+slug+'/';
export const formatDate=(date?:string|null)=>date?new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(date)):null;

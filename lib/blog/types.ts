export type Dimensions = { width:number; height:number };
export type Category = {slug:string;name:string;description:string};
export type Series = {slug:string;title:string;description:string;category:string;coverImage:string;coverImageAlt:string;cover:Dimensions;status:string;plannedDays?:number;featured:boolean};
export type Article = {title:string;slug:string;description:string;author:string;category:string;tags:string[];series?:string|null;seriesOrder?:number|null;status:string;publishedAt?:string|null;updatedAt?:string|null;coverImage:string;coverImageAlt:string;cover:Dimensions;mediumUrl?:string|null;canonicalSource:'portfolio'|'medium';featured:boolean;body:string;images:Record<string,Dimensions>;wordCount:number;readingTime:number};
export type ArticleCardData = Omit<Article,'body'|'images'>;
export type Heading = {id:string;text:string;level:number};

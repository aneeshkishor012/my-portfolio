import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const base='/my-portfolio';
test('portfolio → blog → search, article, Medium, series and home',async({page,isMobile})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/');await expect(page.locator('#top h1')).toContainText('Interfaces');await expect(page.getByRole('link',{name:'Download resume'})).toHaveAttribute('href',base+'/Aneesh_Kishor_K_Resume.pdf');
 await expect(page.locator('#blog')).toContainText('Beyond the code.');
 await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Blog',exact:true}).click();
 await expect(page).toHaveURL(/\/blog\/$/);await expect(page.getByRole('heading',{name:'All articles'})).toBeVisible();
 const search=page.getByRole('textbox',{name:'Search articles'});await search.fill('no such article');await expect(page.getByText('No matching articles')).toBeVisible();await page.getByRole('button',{name:'Clear filters'}).click();
 await search.fill('manufacturing');await expect(page.getByRole('heading',{name:'Before We Enter the Factory'})).toBeVisible();
 await expect(page).toHaveURL(/q=manufacturing/);
 await page.getByRole('link',{name:/Before We Enter the Factory/}).click();
 await expect(page.getByRole('heading',{level:1,name:'Before We Enter the Factory.'})).toBeVisible();
 await expect(page.getByRole('link',{name:'Read on Medium'})).toHaveAttribute('href',/ccb61eba4559$/);
 await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href',/medium\.com\/.*ccb61eba4559/);
 await expect(page.locator('.article-image')).toHaveCount(3);
 if(isMobile) await page.locator(".toc summary").click();
 await expect(page.getByRole('navigation',{name:'Article contents'})).toBeVisible();
 await page.getByRole('navigation',{name:'Article contents'}).getByRole('link',{name:'Key takeaways',exact:true}).click();
 await expect(page).toHaveURL(/#key-takeaways/);
 await expect(page.locator('#key-takeaways')).toBeInViewport();
 await page.getByRole('link',{name:'View complete series'}).click();
 await expect(page.getByRole('heading',{level:1})).toContainText('Inside the Smart Factory');
 await expect(page.getByRole('link',{name:'Start reading'})).toBeVisible();
 await expect(page.locator('.series-list li')).toHaveCount(1);
 await page.getByRole('link',{name:'AK. Aneesh home'}).click();
 await expect(page).toHaveURL(/my-portfolio\/$/);
 expect(errors).toEqual([]);
});
test('deep link, mobile width, theme switching and images',async({page})=>{
 await page.goto(base+'/blog/before-we-enter-the-factory/');await expect(page.getByRole('heading',{level:1})).toBeVisible();
 await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.getByRole('button',{name:'Switch colour theme'}).click();await expect(page.locator('html')).toHaveClass(/dark/);
 await page.reload();await expect(page.locator('html')).toHaveClass(/dark/);
 await page.locator('.article-cover').scrollIntoViewIfNeeded();
 await expect.poll(()=>page.locator('.article-cover').evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBe(true);
 await page.getByRole('button',{name:'Switch colour theme'}).click();await expect(page.locator('html')).not.toHaveClass(/dark/);
});
test('accessibility audit of blog listing and article',async({page})=>{
 for(const route of ['/blog/','/blog/before-we-enter-the-factory/']){
  await page.goto(base+route);await page.waitForTimeout(700);
  const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  expect(results.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
  await page.getByRole('button',{name:'Switch colour theme'}).click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  const darkAudit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  expect(darkAudit.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
  await page.getByRole('button',{name:'Switch colour theme'}).click();
 }
});

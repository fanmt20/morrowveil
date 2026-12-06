// Full-page capture must load offscreen images and let the browser paint them.
export async function prepareImages(page){
 const position=await page.evaluate(()=>({x:scrollX,y:scrollY}));
 for(const img of await page.locator('img').all()){
  if(!await img.isVisible())continue;
  await img.scrollIntoViewIfNeeded();
  await img.evaluate(async image=>{await image.decode();if(!image.complete||!image.naturalWidth)throw Error('Image not loaded: '+image.getAttribute('src'));await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))) });
 }
 await page.evaluate(async pos=>{scrollTo(pos.x,pos.y);await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))},position);
}
export async function capturePage(page,options){await prepareImages(page);return page.screenshot(options)}

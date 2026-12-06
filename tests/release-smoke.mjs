import {chromium} from '@playwright/test';import fs from 'node:fs';
const base=process.env.TEST_URL||'http://127.0.0.1:4173/morrowveil/';
const b=await chromium.launch({proxy:process.env.TEST_PROXY?{server:process.env.TEST_PROXY}:undefined,executablePath:process.env.CHROME_PATH||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':undefined)});
const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});const results=[],errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto(base);await p.evaluate(()=>localStorage.setItem('morrowveil',JSON.stringify({onboarded:true,lang:'en',records:[],charms:[],feedback:[],moods:{}})));await p.reload();
for(const lang of ['en','ja','ko'])for(const kind of ['tarot','connection','dream','coffee','omikuji']){
 await p.goto(base+'#guide/'+kind);await p.locator('header select').selectOption(lang);await p.locator('.guide-top-actions .primary').waitFor();
 const route=p.url();await p.locator('.guide-learn').click();if(p.url()!==route||!await p.locator('.guide-steps').isVisible())throw Error('learn changed route '+kind);
 if(await p.locator('.guide-start .primary').count()!==1)throw Error('bottom start missing');
 await p.locator('.guide-top-actions .primary').scrollIntoViewIfNeeded();const bounds=await p.locator('.guide-top-actions .primary').boundingBox(),nav=await p.locator('nav').boundingBox();if(bounds.y+bounds.height>nav.y)throw Error('start covered by navigation');
 await p.locator('.guide-top-actions .primary').click();if(!await p.locator('.ritual.'+kind).isVisible())throw Error('top start failed '+kind);
 p.once('dialog',d=>d.accept());await p.locator('nav button').nth(1).click();results.push({lang,kind,topStart:true,learnKeepsRoute:true,bottomStartRetained:true,navigationClear:true});
}
if(errors.length)throw Error(errors.join('\n'));fs.mkdirSync('work/release',{recursive:true});fs.writeFileSync('work/release/top-actions-test.json',JSON.stringify({base,results,errors},null,2));console.log('PASS 15 language/ritual combinations: top Start, Learn, bottom Start, mobile navigation, no page errors');await b.close();

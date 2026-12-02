const {chromium}=require(process.env.QA_PLAYWRIGHT);
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const out=path.join(__dirname,'depois');fs.mkdirSync(out,{recursive:true});
function luminance(color){return color.match(/\d+/g).slice(0,3).map(n=>+n/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0)}
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});const results=[];
 for(const [width,height] of [[320,568],[375,667],[390,844],[768,1024],[1366,768],[667,375]]){
  const page=await browser.newPage({viewport:{width,height}});await page.goto('http://localhost:8080');
  const click=async a=>page.locator(`[data-action="${a}"]`).click();
  const contrast=async selector=>{const c=await page.locator(selector).evaluate(e=>({color:getComputedStyle(e).color,background:getComputedStyle(e).backgroundColor}));if(selector==='header span')c.background='rgb(245, 245, 239)';const [lo,hi]=[luminance(c.color),luminance(c.background)].sort((a,b)=>a-b);const ratio=(hi+.05)/(lo+.05);assert(ratio>=7);return {...c,ratio}};
  const header=await contrast('header span');
  await click('start');for(let i=0;i<3;i++)await page.locator(`input[name=q${i}]`).first().check();await page.locator('#quiz button').click();await click('ad');
  const panel=async(selector,name)=>{
   const trigger=page.locator(selector);await trigger.click();
   await page.locator('#panel-body').evaluate(e=>e.scrollTop=e.scrollHeight);
   const geometry=await page.evaluate(()=>{const close=document.querySelector('#close-panel').getBoundingClientRect(),dialog=document.querySelector('#panel').getBoundingClientRect(),body=document.querySelector('#panel-body');return {close:{top:close.top,bottom:close.bottom,left:close.left,right:close.right,height:close.height},dialog:{top:dialog.top,bottom:dialog.bottom},body:{scrollTop:body.scrollTop,scrollHeight:body.scrollHeight,clientHeight:body.clientHeight},overflow:document.documentElement.scrollWidth>innerWidth}});
   assert(geometry.close.top>=0&&geometry.close.bottom<=height&&geometry.close.left>=0&&geometry.close.right<=width);assert(geometry.close.height>=48);assert(!geometry.overflow);
   await page.screenshot({path:path.join(out,`${width}x${height}_${name}_final.png`)});
   await page.locator('#close-panel').click();assert(!await page.locator('#panel').isVisible());assert(await trigger.evaluate(e=>e===document.activeElement));
   results.push({width,height,name,...geometry,closed:true,focusRestored:true});
  };
  await panel('#tips','anuncio-dicas');await click('store');await panel('#tips','loja-dicas');
  for(const key of ['url','preco','avaliacoes','empresa'])await panel(`[data-inspect="inspecionou_${key}"]`,key);
  await panel('[data-action=urgency]','urgencia');
  await page.locator('#tips').click();await page.setViewportSize({width:height,height:width});await page.locator('#panel-body').evaluate(e=>e.scrollTop=e.scrollHeight);assert(await page.locator('#close-panel').evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}));await page.screenshot({path:path.join(out,`${width}x${height}_orientacao.png`)});await page.locator('#close-panel').click();await page.setViewportSize({width,height});
  await click('buy');const disabled=await contrast('button:disabled');await page.screenshot({path:path.join(out,`${width}x${height}_checkout.png`),fullPage:true});await panel('#tips','checkout-dicas');await panel('[data-inspect="inspecionou_destinatario"]','destinatario');await panel('[data-inspect="inspecionou_pagamento"]','pagamento');
  results.push({width,height,contrast:{header,disabled}});await page.close();
 }
 fs.writeFileSync(path.join(out,'reteste.json'),JSON.stringify({browser:await browser.version(),cssSha256:require('crypto').createHash('sha256').update(fs.readFileSync('css/main.css')).digest('hex'),results},null,2));await browser.close();console.log(`Passou: ${results.length} registros, seis dimensões.`);
})().catch(e=>{console.error(e);process.exitCode=1});

const {chromium}=require(process.env.QA_PLAYWRIGHT);
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const out=__dirname,results=[];
async function main(){
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 const metadata={date:'2026-10-06',browser:await browser.version(),os:process.platform,files:{}};
 for(const f of ['index.html','js/app.js','js/model.js','css/main.css'])metadata.files[f]=crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
 for(const [width,height] of [[320,568],[375,667],[390,844],[768,1024],[1366,768],[667,375]]){
  const context=await browser.newContext({viewport:{width,height},permissions:['clipboard-read','clipboard-write']});
  const page=await context.newPage(); const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://localhost:8080');
  const click=async action=>page.locator(`[data-action="${action}"]`).click();
  const shot=async name=>{await page.screenshot({path:path.join(out,`${width}x${height}_${name}.png`),fullPage:true});};
  const measure=async(name)=>{
   await shot(name);
   const data=await page.evaluate(()=>{
    const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
    const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}};
    const describe=e=>({tag:e.tagName,text:e.textContent.trim().slice(0,100),...rect(e)});
    const bg=e=>{for(let n=e;n;n=n.parentElement){const c=getComputedStyle(n).backgroundColor;if(c!=='rgba(0, 0, 0, 0)')return c}return 'rgb(255, 255, 255)'};
    return {title:document.querySelector('h1').textContent,viewport:{width:innerWidth,height:innerHeight},scrollWidth:document.documentElement.scrollWidth,
     overflow:[...document.querySelectorAll('main *')].filter(visible).filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+1||r.left< -1}).map(describe),
     fonts:[...document.querySelectorAll('p,li,legend,label,h1,h2,h3,th,td,.step,.notice')].filter(visible).map(e=>({...describe(e),size:parseFloat(getComputedStyle(e).fontSize)})),
     targets:[...document.querySelectorAll('button,a,label,input,textarea')].filter(visible).map(describe),
     colors:[...document.querySelectorAll('p,li,legend,label,h1,h2,h3,button,a,span,th,td')].filter(visible).filter(e=>e.textContent.trim()).map(e=>({text:e.textContent.trim().slice(0,70),color:getComputedStyle(e).color,background:bg(e),size:parseFloat(getComputedStyle(e).fontSize),weight:getComputedStyle(e).fontWeight})),
     images:[...document.images].map(e=>({src:e.getAttribute('src'),loaded:e.complete&&e.naturalWidth>0,ratio:e.width/e.height,naturalRatio:e.naturalWidth/e.naturalHeight}))};
   });results.push({width,height,name,...data});
  };
  const quiz=async(kind)=>{await page.locator('#quiz button').click();await shot(`${kind}_incompleto`);results.push({width,height,name:`${kind}_incompleto`,error:await page.locator('#quiz-error').textContent(),focus:await page.evaluate(()=>document.activeElement.name)});for(let i=0;i<3;i++)await page.locator(`input[name=q${i}]`).first().check();await page.locator('#quiz button').click()};
  const panel=async(selector,name)=>{const trigger=page.locator(selector);await trigger.click();await shot(name);await page.keyboard.press('Shift+Tab');const trapped=await page.evaluate(()=>document.querySelector('#panel').contains(document.activeElement));await page.keyboard.press('Escape');const restored=await trigger.evaluate(e=>e===document.activeElement);results.push({width,height,name,trapped,restored,closed:!await page.locator('#panel').isVisible()})};
  await measure('V01_boas-vindas');await click('start');await measure('V02_quiz-inicial');await quiz('pre');await measure('V03_guia');await click('ad');await measure('V04_anuncio');await panel('#tips','V10_anuncio_dicas');await click('store');await measure('V05_loja');
  for(const key of ['url','preco','avaliacoes','empresa'])await panel(`[data-inspect="inspecionou_${key}"]`,`V11_${key}`);
  await panel('[data-action="urgency"]','V11_urgencia');await panel('#tips','V10_loja_dicas');
  await page.locator('#tips').click();await page.setViewportSize({width:height,height:width});await shot('V16_painel_orientacao');await page.keyboard.press('Escape');await page.setViewportSize({width,height});
  await click('buy');await measure('V06_checkout');await panel('#tips','V10_checkout_dicas');await panel('[data-inspect="inspecionou_destinatario"]','V11_destinatario');await panel('[data-inspect="inspecionou_pagamento"]','V11_pagamento');await click('confirm');await measure('V07_espelho');await click('post');await measure('V08_quiz-final');await quiz('post');await measure('V09_resultado');await click('copy');results.push({width,height,name:'V18_copiar',message:await page.locator('#share-status').textContent()});await click('share');await shot('V18_compartilhar');if(await page.locator('#panel').isVisible())await page.keyboard.press('Escape');await click('restart');results.push({width,height,name:'reinicio',title:await page.locator('h1').textContent(),radios:await page.locator('input:checked').count(),errors});
  // Percurso sem inspeções e desistência em todos os pontos disponíveis.
  for(const route of ['rapida','desistir-anuncio','desistir-loja','desistir-checkout']){
   await page.reload();await click('start');for(let i=0;i<3;i++)await page.locator(`input[name=q${i}]`).first().check();await page.locator('#quiz button').click();await click('ad');
   if(route!=='desistir-anuncio')await click('store');if(['rapida','desistir-checkout'].includes(route))await click('buy');await click(route==='rapida'?'confirm':'quit');await shot(`percurso_${route}`);await click('post');for(let i=0;i<3;i++)await page.locator(`input[name=q${i}]`).first().check();await page.locator('#quiz button').click();results.push({width,height,name:route,finished:await page.locator('[data-action=restart]').isVisible()});
  }
  await context.close();
 }
 fs.writeFileSync(path.join(out,'medicoes.json'),JSON.stringify({metadata,results},null,2));await browser.close();console.log(`Concluído: ${results.length} registros`);
}
main().catch(e=>{console.error(e);process.exitCode=1});

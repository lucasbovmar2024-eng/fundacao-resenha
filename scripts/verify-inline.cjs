/* Regressão de leitura: complementos não substituem o dossiê nem seu endereço. */
const assert=require('node:assert/strict'),path=require('node:path');
let chromium;try{({chromium}=require('playwright'))}catch{({chromium}=require(path.resolve(__dirname,'../../previa-qa/node_modules/playwright')))}
const base=process.env.SITE_QA_URL||'http://127.0.0.1:8776/';
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'}:{})});
 const errors=[],report=[];
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1000}});page.on('pageerror',e=>errors.push(e.message));
  async function go(route){await page.goto(base+'#'+route);await page.waitForFunction(r=>document.querySelector('#content')?.dataset.pageRoute===r,route);}
  async function open(route){
   const before=page.url(),history=await page.evaluate(()=>window.history.length);
   const link=page.locator('#content a.inline-file-link[href="#'+route+'"]').first();await link.click();
   const id=await link.getAttribute('aria-controls');assert.ok(id,'Disclosure link: '+route);
   const panel=page.locator('#'+id);await panel.locator('.inline-file-body').waitFor();await page.waitForFunction(id=>{const p=document.getElementById(id);return p?.open&&!p.querySelector('[aria-busy="true"]')&&p.querySelector('.inline-file-body').textContent.trim().length>30},id);
   assert.equal(await panel.locator('[data-inline-retry]').count(),0,'Loaded '+route);assert.equal(page.url(),before);assert.equal(await page.evaluate(()=>window.history.length),history);return panel;
  }
  await go('scp-0672');
  await page.locator('#content a[href="#cela-0672"]').first().click();assert.equal(new URL(page.url()).hash,'#scp-0672');const cell=page.locator('#cela-0672');assert.ok((await cell.innerText()).includes('0672'));
  assert.ok(await cell.locator('img').count()>0);const image=cell.locator('img').first();await image.scrollIntoViewIfNeeded();await page.waitForFunction(src=>[...document.images].some(i=>i.getAttribute('src')===src&&i.complete&&i.naturalWidth>0),await image.getAttribute('src'));
  await image.click();assert.equal(await page.locator('dialog[open]').count(),1,'Image enlargement');await page.keyboard.press('Escape');
  const incident=await open('inc-043');assert.ok((await incident.innerText()).includes('043'));await incident.locator('[data-inline-close]').click();assert.equal(await incident.getAttribute('open'),null);await incident.locator('summary').press('Enter');assert.notEqual(await incident.getAttribute('open'),null);report.push('cela local, imagem ampliada, teclado, relatório sem troca de rota');
  await go('scp-0707');const species=await open('ilha-0707-f01');assert.ok((await species.innerText()).includes('Cortador'));
  const bestiary=await open('ilha-0707-bestiario');const nestedLink=bestiary.locator('a.inline-file-link[href^="#ilha-0707-f"]').first();assert.ok(await nestedLink.count());await nestedLink.click();await bestiary.locator('.inline-file-body .inline-file-body').first().waitFor();
  const duplicateIds=await page.evaluate(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.filter((id,i)=>ids.indexOf(id)!==i)});assert.deepEqual(duplicateIds,[]);report.push('espécies, complementos aninhados e IDs únicos');
  await go('mtf-13');const nex=await open('scp-666');assert.ok((await nex.innerText()).includes('Nex'));report.push('ficha relacionada da tropa');
  await go('dr-joana');await open('inc-035');report.push('relatório na ficha de pessoal');
  await go('goi-002');const interview=await open('ent-cs-02');assert.ok((await interview.innerText()).length>600);report.push('entrevista no grupo de interesse');
  await go('scp-6767');await open('dr-bovas');const summon=page.locator('.inline-file-body [data-summon]').first();await summon.click();assert.equal(await page.locator('#summon[open]').count(),1);await page.keyboard.press('Escape');report.push('controles e modal dentro do complemento');
  await go('dr-bovas');const demiurge=await open('demiurgo');const initial=await demiurge.innerText();await demiurge.locator('[data-dm-toggle]').click();assert.notEqual(await demiurge.innerText(),initial);await demiurge.locator('[data-dm-toggle]').click();report.push('interferência preservada e leitura opcional do Demiurgo');
  await go('deb-sentinela');const local=page.locator('#content a[href="#deb-ala-01"]').first();await local.click();assert.ok(await page.locator('#deb-ala-01').evaluate(el=>!!el.closest('details')?.open||el.matches('details[open]')));assert.equal(new URL(page.url()).hash,'#deb-sentinela');report.push('ala local abre sem trocar o endereço');
  await go('scp-2424');const native=page.locator('.rei-manifest-details').first();await native.locator('summary').click();assert.notEqual(await native.getAttribute('open'),null);assert.equal(await native.locator('.inline-file').count(),0);report.push('extensões originais do 2424 preservadas');
  await go('scp-0672');const direct=await open('inc-043');await direct.locator('[data-full-page]').click();await page.waitForFunction(()=>document.querySelector('#content')?.dataset.pageRoute==='inc-043');assert.equal(new URL(page.url()).hash,'#inc-043');report.push('link direto permanece navegável');
  await go('arquivo');assert.equal(await page.locator('#content .inline-file-link').count(),0);await page.locator('#content a[href="#scp-0672"]').first().click();await page.waitForFunction(()=>document.querySelector('#content')?.dataset.pageRoute==='scp-0672');report.push('diretório principal mantém navegação');
  const manifest=await page.evaluate(async()=>await(await fetch('site-manifest.json')).json());const failed=manifest.routes['pc-0672'].file;await page.route('**/'+failed,route=>route.fulfill({status:503,body:'unavailable'}));
  const failureLink=page.locator('#content a.inline-file-link[href="#pc-0672"]').first();await failureLink.click();const failureId=await failureLink.getAttribute('aria-controls');const failurePanel=page.locator('#'+failureId);await failurePanel.locator('[data-inline-retry]').waitFor();assert.equal(new URL(page.url()).hash,'#scp-0672');await page.unroute('**/'+failed);await failurePanel.locator('[data-inline-retry]').click();await failurePanel.locator('.inline-file-body h1').waitFor();report.push('falha de rede e nova tentativa sem perder a ficha');
  for(const theme of ['dark','light']){await page.setViewportSize({width:390,height:844});await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);await go('scp-0707');await open('ilha-0707-f01');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Mobile overflow '+theme);await page.screenshot({path:path.resolve(__dirname,'../../previa-qa/inline-'+theme+'-390.png'),fullPage:false});}
  report.push('celular nos temas claro e escuro');assert.deepEqual(errors,[]);console.log(JSON.stringify({base,checks:report,errors}));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

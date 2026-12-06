/* Compila as fontes conectadas em páginas independentes. Nenhum texto é reescrito. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto');
let chromium;try{({chromium}=require('playwright'))}catch{({chromium}=require(path.resolve(__dirname,'../../previa-qa/node_modules/playwright')))}
const root=path.resolve(__dirname,'..'),hash=s=>crypto.createHash('sha256').update(s).digest('hex').slice(0,16);
const read=f=>fs.readFileSync(path.join(root,f),'utf8'),write=(f,s)=>{fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true});fs.writeFileSync(path.join(root,f),s)};
const images=JSON.parse(read('assets/optimized/manifest.json'));
const imageMap=Object.fromEntries(Object.entries(images).map(([a,b])=>[a,b.src]));
const dimensions=JSON.parse(read('assets/optimized/dimensions.json'));
function optimize(html){for(const [a,b] of Object.entries(imageMap))html=html.split(a).join(b);return html.replace(/<img\b[^>]*>/g,tag=>{const src=tag.match(/src="([^"]+)"/)?.[1],meta=dimensions[src];if(!meta)return tag;if(!/\bwidth=/.test(tag))tag=tag.replace('<img',`<img width="${meta.width}"`);if(!/\bheight=/.test(tag))tag=tag.replace('<img',`<img height="${meta.height}"`);return tag;});}
const server=http.createServer((req,res)=>{const name=decodeURIComponent(new URL(req.url,'http://local').pathname).slice(1)||'arquivo-fonte.html';const file=path.resolve(root,name);if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}fs.readFile(file,(e,bytes)=>{if(e){res.writeHead(404).end();return;}res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.svg':'image/svg+xml'})[path.extname(file)]||'application/octet-stream');res.end(bytes)})});
(async()=>{
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const port=server.address().port;
const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'}:{})});
try{
 const p=await browser.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',route=>['image','font','media'].includes(route.request().resourceType())?route.abort():route.continue());
 await p.goto(`http://127.0.0.1:${port}/arquivo-fonte.html#inicio`);await p.waitForFunction(()=>typeof render==='function'&&document.querySelector('.site-start'));
 const seed=await p.evaluate(()=>({arcs:readingArcs,visit:firstVisitSteps,timeline:timelineThreads.map(x=>({people:x.people,groups:x.groups})),brainrots,bindings:[bindIncidentDirectory,bindChronicleDirectory,bindChroniclePage,bindTimeline,bindInstallationDirectory,bindGoiResourceShortcuts].map(f=>f.toString()),routes:[...new Set(['inicio','primeira-visita','plantao','historias','glossario','arquivo','doutores','agentes','soldados','visitantes','ftms','suporte','extraplanetar','resenhinhos-armadura','resenhinhos-armas','mtf-10-armas','scp-666','scp-8080','scp-6767','scp-1999','scp-7777','scp-0404','pessoal','fundacao','cronicas','incidentes','contencao','primeiros-contatos','linha-do-tempo','gois','pesquisa','instalacao','arcos','relacoes',...debRoutes,...axRoutes,...islandRoutes,...readingArcRoutes,...incidentReports.map(x=>x.id.toLowerCase()),...chronicleRecords.map(x=>'cron-'+x.id),...installationWings.map(x=>'ala-'+x.id),...firstContactRecords.map(x=>'pc-'+x.id)])]}));
 const bindings=`/* Gerado das funções de interface nas fontes de autoria. */\nlet timelineThreads=[];\n${seed.bindings.join('\n')}\nwindow.siteBindPage=function(data){timelineThreads=data.timeline||[];if(document.getElementById('incident-search'))bindIncidentDirectory();if(document.querySelector('[data-chronicle-topic]'))bindChronicleDirectory();if(document.querySelector('[data-chronicle-chapter]'))bindChroniclePage();if(document.getElementById('timeline-person'))bindTimeline();if(document.getElementById('installation-staff-search'))bindInstallationDirectory();bindGoiResourceShortcuts();};`;
 write('site-bindings.js',bindings);
 const revision=hash(read('arquivo-fonte.html')+fs.readdirSync(root).filter(x=>/\.(js|css)$/.test(x)).sort().map(read).join('')+read('scripts/build-site.cjs')+JSON.stringify(images)+JSON.stringify(dimensions));
 const routes={},records=[],queue=seed.routes.filter(x=>typeof x==='string'&&!x.includes('undefined')),seen=new Set();let home='';
 while(queue.length){
  const route=queue.shift();if(seen.has(route)||!/^[a-z0-9-]+$/i.test(route))continue;seen.add(route);
  const result=await p.evaluate(route=>{
   history.replaceState(null,'','#'+route);render();
   const host=document.getElementById('content'),title=host.querySelector('h1')?.innerText.replace(/\s+/g,' ').trim()||route;
   // Corrige referências antigas que usavam o nome do participante como fragmento.
   const named={'Camera Man':'camera-man','Dr. Bovas':'dr-bovas','Dra. Joana':'dr-joana','Kanecomus':'scp-6767','Quórum':'scp-0444','Júnior':'scp-199-c','SCP-199-C':'scp-199-c','D-041':'classe-d','D-042':'classe-d','SCP-1212':'scp-1212'};
   for(const a of host.querySelectorAll('a[href^="#"]')){const name=a.getAttribute('href').slice(1).split(' / ')[0];if(named[name])a.setAttribute('href','#'+named[name]);}

   const links=[...document.querySelectorAll('a[href]')].flatMap(a=>{try{const url=new URL(a.getAttribute('href'),location.href);if(url.pathname!==location.pathname||!url.hash)return[];const id=url.hash.slice(1);if(host.querySelector('#'+CSS.escape(id))&&!/^(scp-|cela-|pacto-|rb-|deb-|resenhinhos-|mtf-)/.test(id))return[];return[id]}catch{return[]}});
   let anchor=null;const aliases={'resenhinhos-armadura':'armadura-resenhinhos','resenhinhos-armas':'armamento-resenhinhos','mtf-10-armas':'armamento-decimo','deb-vacuo':'deb-ultimo-folego','scp-199-charadas':'trio-charadas'};
   if(aliases[route])anchor=aliases[route];else if(route.startsWith('scp-199-'))anchor='trio-'+route.slice(-1);else if(route.startsWith('equipamentos-'))anchor='recursos-goi-'+route.slice(13);else if(document.getElementById(route))anchor=route;
   const summary=(host.querySelector('[data-entry-hook],.intro,.chronicle-lead')?.textContent||'').replace(/\s+/g,' ').trim().slice(0,180);
   const extras={};if(route==='dr-bovas')extras.brainrots=brainrots;if(route==='linha-do-tempo')extras.timeline=timelineThreads.map(x=>({people:x.people,groups:x.groups}));if(route==='demiurgo'){dm01Readable=true;extras.readable=demiurgePage();dm01Readable=false;}
   return{html:host.innerHTML,title,summary,links,anchor,extras,isArchive:!!host.querySelector('#search'),nav:document.querySelector('[data-nav].active')?.dataset.nav||'',images:[...host.querySelectorAll('img[src]')].map(x=>x.getAttribute('src'))};
  },route);
  if(result.isArchive&&route!=='arquivo')continue;
  if(/Registro indisponível|Crônica não encontrada|Registro não encontrado/.test(result.title))throw Error('Rota inválida: '+route);
  for(const id of result.links)if(!seen.has(id))queue.push(id);
  const payload={html:optimize(result.html),title:result.title,nav:result.nav,anchor:result.anchor,...result.extras};if(payload.readable)payload.readable=optimize(payload.readable);
  const serialized=JSON.stringify(payload),file='pages/'+hash(serialized)+'.json';write(file,serialized);routes[route]={file,nav:result.nav,anchor:result.anchor};
  if(route==='inicio')home=payload.html;
  if(!/^(cela-|pc-|rb-|pacto-|equipamentos-|ar-cs-|scp-199-|scp-4824-mentais|agente-corte-seco|padre-daycaros)/.test(route))records.push({route,title:route==='demiurgo'?'Demiurgo / DM-01':result.title,type:route.startsWith('scp-')?'SCP':route.startsWith('inc-')?'Incidente':route.startsWith('cron-')?'Crônica':route.startsWith('ilha-0707-f')?'Espécie / SCP-0707':route.startsWith('dr-')?'Pesquisador':'Arquivo',summary:route==='demiurgo'?'Registro sob interferência.':result.summary});
 }
 if(errors.length)throw Error(errors.join('\n'));if(!home||Object.keys(routes).length<200)throw Error('Compilação incompleta');
 const uniqueRecords=records.filter((x,i)=>records.findIndex(y=>y.type===x.type&&y.title===x.title)===i);
 write('site-manifest.json',JSON.stringify({revision,routes,arcs:seed.arcs,visit:seed.visit},null,0));write('search-index.json',JSON.stringify(uniqueRecords));
 const used=new Set(Object.values(routes).map(x=>path.basename(x.file)));let compatibilityPages=0;
 // Preserva a geração pública anterior para leitores com manifesto em memória/cache.
 const previousResponse=await fetch('https://lucasbovmar2024-eng.github.io/fundacao-resenha/site-manifest.json?compat='+revision,{signal:AbortSignal.timeout(20000)});
 if(previousResponse.ok){
  const previous=await previousResponse.json(),files=[...new Set(Object.values(previous.routes||{}).map(x=>x.file))].filter(file=>/^pages\/[a-f0-9]{16}\.json$/.test(file)&&!used.has(path.basename(file)));let nextFile=0;
  await Promise.all(Array.from({length:4},async()=>{while(nextFile<files.length){const file=files[nextFile++];let body=fs.existsSync(path.join(root,file))?read(file):null;if(!body||hash(body)!==path.basename(file,'.json')){const response=await fetch('https://lucasbovmar2024-eng.github.io/fundacao-resenha/'+file,{signal:AbortSignal.timeout(20000)});if(!response.ok)throw Error('Página anterior indisponível: '+file);body=await response.text();}if(hash(body)!==path.basename(file,'.json')||typeof JSON.parse(body).html!=='string')throw Error('Página anterior inválida: '+file);write(file,body);used.add(path.basename(file));compatibilityPages++;}}));
 }else if(previousResponse.status!==404)throw Error('Manifesto anterior indisponível: '+previousResponse.status);
 for(const name of fs.readdirSync(path.join(root,'pages')))if(/^[a-f0-9]{16}\.json$/.test(name)&&!used.has(name))fs.unlinkSync(path.join(root,'pages',name));
 let shell=read('arquivo-fonte.html').replace(/<script(?: defer)? src="[^"]+"><\/script>/g,'').replace('<link rel="stylesheet" href="site.css?v=1">','');
 shell=shell.replace(/<main id="content"[^>]*>[\s\S]*?<\/main>/,`<main id="content" tabindex="-1">${home}</main>`);
 if(!shell.includes(home))throw Error('Conteúdo inicial não inserido');
 const meta=`<link rel="icon" type="image/svg+xml" href="favicon.svg"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Fundação Resenha"><meta property="og:title" content="Fundação Resenha — Aguentar a resenha"><meta property="og:description" content="Anomalias, doutores e protocolos de competência questionável. Entre para conhecer a Fundação Resenha."><meta property="og:url" content="https://lucasbovmar2024-eng.github.io/fundacao-resenha/"><meta property="og:image" content="https://lucasbovmar2024-eng.github.io/fundacao-resenha/compartilhar.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Selo da Fundação Resenha e o lema Assegurar. Conter. Aguentar a resenha."><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="https://lucasbovmar2024-eng.github.io/fundacao-resenha/compartilhar.jpg"><link rel="stylesheet" href="site.css?v=${revision}">`;
 shell=shell.replace('</head>',meta+'</head>');
 const search=`<form id="global-search-form" class="global-search" role="search"><label for="global-search">Buscar em toda a Fundação</label><div class="global-search-field"><input id="global-search" type="search" placeholder="Nome, SCP ou incidente…" autocomplete="off" aria-controls="global-search-results"><button type="submit" aria-label="Buscar">⌕</button></div><div id="global-search-status" class="search-status" role="status" aria-live="polite"></div><ul id="global-search-results" hidden></ul></form>`;
 shell=shell.replace('<aside>','<aside id="site-directory"><button type="button" class="directory-toggle" aria-expanded="false" aria-controls="directory-content">Diretório e busca <span aria-hidden="true">⌄</span></button><div id="directory-content">'+search).replace('</aside>','</div></aside>');
 if(!shell.includes('global-search-form'))throw Error('Terminal lateral não encontrado');
 shell=shell.replace('</body>',`<button type="button" id="back-to-top" hidden aria-label="Voltar ao topo">↑ <span>Topo</span></button><div id="page-status" class="page-status" role="status" aria-live="polite"></div><script id="site-state" type="application/json">${JSON.stringify({revision,title:'Fundação Resenha — Arquivo Restrito'})}</script><script defer src="theme.js?v=14"></script><script defer src="lightbox.js?v=2"></script><script defer src="site.js?v=${revision}"></script></body>`);
 shell=optimize(shell);write('index.html',shell);
 // Mantém URLs antigas disponíveis: páginas e scripts em cache ainda podem usá-las.
 const out=path.resolve(root,'_site');if(path.dirname(out)!==root||path.basename(out)!=='_site')throw Error('Destino público fora do projeto');fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
 for(const name of fs.readdirSync(root)){
  if((/\.(?:html|css|svg)$/.test(name)&&name!=='arquivo-fonte.html')||['site-manifest.json','search-index.json'].includes(name))fs.writeFileSync(path.join(out,name),optimize(read(name)));
  if(name.endsWith('.js'))fs.copyFileSync(path.join(root,name),path.join(out,name));
 }
 // Copiar binários como bytes (os textos acima são regravados abaixo quando necessário).
 for(const name of fs.readdirSync(root).filter(x=>/\.(png|webp|jpg)$/.test(x)))fs.copyFileSync(path.join(root,name),path.join(out,name));
 for(const folder of ['pages','assets/optimized'])fs.cpSync(path.join(root,folder),path.join(out,folder),{recursive:true});
 fs.writeFileSync(path.join(out,'.nojekyll'),'');
 const report={revision,routes:Object.keys(routes).length,compatibilityPages,searchRecords:uniqueRecords.length,sourceScripts:(read('arquivo-fonte.html').match(/<script(?: defer)? src=/g)||[]).length,initialScripts:3,images:{count:Object.keys(images).length,before:Object.values(images).reduce((a,x)=>a+x.before,0),after:Object.values(images).reduce((a,x)=>a+x.after,0)},errors};write('build-report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
}finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exit(1)});

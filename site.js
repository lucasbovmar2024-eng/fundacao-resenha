/* Navegação leve: carrega uma página compilada por vez, mantendo as fontes de autoria separadas. */
(()=>{
 'use strict';
 const state=JSON.parse(document.getElementById('site-state').textContent),content=document.getElementById('content');
 const home=content.innerHTML,cache=new Map(),search=document.getElementById('global-search'),results=document.getElementById('global-search-results'),searchStatus=document.getElementById('global-search-status'),pageStatus=document.getElementById('page-status');
 const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 let manifestPromise,manifestData,indexPromise,bindingsPromise,current='inicio',sequence=0,currentData={},searchSequence=0;
 async function json(url){const res=await fetch(url);if(!res.ok){const error=Error('Não foi possível carregar o arquivo.');error.status=res.status;throw error}return res.json();}
 function manifest(fresh=false){if(fresh)manifestPromise=null;return manifestPromise||(manifestPromise=json('site-manifest.json?v='+(fresh?Date.now():state.revision)).then(data=>{manifestData=data;return data}).catch(e=>{manifestPromise=null;throw e}));}
 function index(){return indexPromise||(indexPromise=json('search-index.json?v='+state.revision).catch(e=>{indexPromise=null;throw e}));}
 function bindings(){return bindingsPromise||(bindingsPromise=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='site-bindings.js?v='+state.revision;script.onload=resolve;script.onerror=()=>{script.remove();bindingsPromise=null;reject(Error('A interface não carregou. Tente novamente.'))};document.head.append(script)}));}
 function reveal(el,focus=false){if(!el)return false;for(let parent=el;parent&&parent!==content;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;el.scrollIntoView({behavior:reduced()?'instant':'smooth',block:'start'});if(focus){el.setAttribute('tabindex','-1');el.focus({preventScroll:true})}return true;}
 function moveTo(id,focus=false){return reveal(document.getElementById(id),focus);}
 function markNav(nav){document.querySelectorAll('[data-nav]').forEach(a=>{const active=a.dataset.nav===nav;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});document.querySelectorAll('[data-nav-group]').forEach(group=>group.open=group.dataset.navGroup===nav);}
 function closeDirectory(){const button=document.querySelector('.directory-toggle');button.setAttribute('aria-expanded','false');document.getElementById('site-directory').classList.remove('directory-open');}
 function tables(){content.querySelectorAll('table').forEach(table=>{if(table.parentElement.classList.contains('table-scroll'))return;const wrap=document.createElement('div');wrap.className='table-scroll';wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Tabela; role para os lados quando necessário');table.before(wrap);wrap.append(table);if(table.rows[0]?.cells.length>=4)table.classList.add('wide-table')});}
 // Complementos são lidos sob demanda, sem trocar a ficha nem o endereço atual.
 const inlineRoutes=/^(?:scp-|dr-|goi-|mtf-|soldado-|agente-|investigador-|ilha-0707-|deb-|ent-|pc-|op-|inc-|cron-|cela-|rb-|pacto-|equipamentos-|ala-|protocolo-|exp-|inv-|resenhinhos-|ar-cs-)/;
 const inlineNames=new Set(['resenhinhos','camera-man','padre-daycaros','bovas-artifice','demiurgo','classe-d','d-014','corte-seco-cotidiano','jjj-encontros','operacoes-bovas','tropa-x','festa-01','ax-entrevistas','classificacoes','fundacao']);
 const inlineExcluded='.breadcrumb,.document-end,.end,.reading-context,.first-visit-context,.deb-nav,.deb-return,.ax-nav,.rei-manifest-details,.rei-permalink,[data-full-page]';
 const inlineRecords=new WeakMap(),inlineLinks=new WeakMap();let inlineSerial=0;
 function isDossier(route){return inlineRoutes.test(route)||inlineNames.has(route);}
 function inlineScope(node){return node.closest('.inline-file-body')||content;}
 function localTarget(scope,id){return scope.querySelector('#'+CSS.escape(id));}
 function inlineRoute(a){
  if(!a||a.closest(inlineExcluded)||a.hasAttribute('download')||a.target==='_blank')return null;
  const url=new URL(a.getAttribute('href'),location.href);if(url.origin!==location.origin||url.pathname!==location.pathname||url.search!==location.search||!url.hash)return null;
  const route=decodeURIComponent(url.hash.slice(1));return manifestData?.routes[route]&&isDossier(route)?route:null;
 }
 function prepareInline(scope){
  if(!isDossier(current))return;
  scope.querySelectorAll('a[href]').forEach(a=>{const route=inlineRoute(a);if(!route||localTarget(scope,route))return;a.classList.add('inline-file-link');a.setAttribute('title','Abrir ou recolher complemento nesta página');a.setAttribute('aria-expanded','false');});
 }
 function inlineFragment(page){
  const template=document.createElement('template');template.innerHTML=page.html;
  if(page.anchor){
   const anchor=template.content.querySelector('#'+CSS.escape(page.anchor));
   if(anchor){const unit=anchor.closest('details')||anchor;const fragment=document.createDocumentFragment();fragment.append(unit);return fragment;}
  }
  template.content.querySelectorAll('.breadcrumb,.reading-context,.first-visit-context').forEach(el=>el.remove());
  return template.content;
 }
 function namespaceInline(fragment,prefix){
  const ids=new Map();fragment.querySelectorAll('[id]').forEach(el=>{const old=el.id;el.dataset.inlineOriginalId=old;el.id=prefix+'-'+old;ids.set(old,el.id)});
  fragment.querySelectorAll('*').forEach(el=>{
   for(const attr of ['for','aria-controls','aria-labelledby','aria-describedby'])if(el.hasAttribute(attr))el.setAttribute(attr,el.getAttribute(attr).split(/\s+/).map(id=>ids.get(id)||id).join(' '));
   if(el.matches('a[href^="#"]')){const id=el.getAttribute('href').slice(1);if(ids.has(id))el.setAttribute('href','#'+ids.get(id));}
   for(const attr of ['data-weapon-target','data-installation-plan','data-installation-room','data-goi-scroll'])if(ids.has(el.getAttribute(attr)))el.setAttribute(attr,ids.get(el.getAttribute(attr)));
  });
 }
 function renderInline(panel,page,readable=false){
  const record=inlineRecords.get(panel),body=panel.querySelector('.inline-file-body');
  const fragment=inlineFragment(readable?{...page,html:page.readable}:page);namespaceInline(fragment,panel.id);body.replaceChildren(fragment);record.readable=readable;body.removeAttribute('aria-busy');tables();prepareInline(body);
 }
 async function loadInline(panel){
  const record=inlineRecords.get(panel),body=panel.querySelector('.inline-file-body');if(record.loading||record.page)return;record.loading=true;
  body.setAttribute('aria-busy','true');body.innerHTML='<p role="status">Abrindo ficha complementar…</p>';
  try{
   let data=await manifest(),entry=data.routes[record.route];if(!entry)throw Error('Arquivo indisponível.');
   let page=cache.get(entry.file);
   if(!page){try{page=await json(entry.file)}catch(error){if(error.status!==404)throw error;data=await manifest(true);entry=data.routes[record.route];if(!entry)throw error;page=await json(entry.file)}if(cache.size>=12)cache.delete(cache.keys().next().value);cache.set(entry.file,page);}
   if(!panel.isConnected)return;record.page=page;panel.querySelector('[data-inline-title]').textContent='Ficha complementar: '+page.title;renderInline(panel,page);
  }catch(error){if(panel.isConnected){body.removeAttribute('aria-busy');body.innerHTML='<p role="alert">Esta ficha não carregou. Tente novamente ou abra a página completa.</p><button type="button" data-inline-retry>Tentar novamente</button>';}}
  finally{record.loading=false;}
 }
 function openInline(a,route){
  const scope=inlineScope(a),existing=localTarget(scope,route);if(existing){reveal(existing,true);return;}
  // Um link para a ficha já aberta revela a origem em vez de gerar recursão.
  for(let ancestor=a.closest('.inline-file');ancestor;ancestor=ancestor.parentElement.closest('.inline-file'))if(inlineRecords.get(ancestor)?.route===route){reveal(ancestor.querySelector('summary'),true);return;}
  if(route===current){reveal(content.querySelector('h1')||content,true);return;}
  let panel=inlineLinks.get(a);
  if(!panel?.isConnected){
   panel=document.createElement('details');panel.className='inline-file';panel.id='inline-file-'+(++inlineSerial);
   const label=a.textContent.replace(/\s+/g,' ').trim();panel.innerHTML='<summary><span data-inline-title></span><small>Complemento nesta página</small></summary><div class="inline-file-body"></div><div class="inline-file-actions"><button type="button" data-inline-close>Recolher ficha</button><a data-full-page>Abrir página completa ↗</a></div>';
   panel.querySelector('[data-inline-title]').textContent='Ficha complementar: '+label;
   const full=panel.querySelector('[data-full-page]');full.href=a.getAttribute('href');
   const record={route,source:a,page:null,loading:false};inlineRecords.set(panel,record);inlineLinks.set(a,panel);a.setAttribute('aria-controls',panel.id);
   // O bloco fica fora de parágrafos, tabelas e cartões clicáveis.
   const host=a.closest('svg')||a.closest('tr')?.closest('.table-scroll,table')||a.closest('.file-card,figure,p,li')||a;
   host.after(panel);
   panel.addEventListener('toggle',()=>{a.setAttribute('aria-expanded',String(panel.open));if(panel.open)loadInline(panel)});
  }
  panel.open=!panel.open;a.setAttribute('aria-expanded',String(panel.open));if(panel.open){loadInline(panel);reveal(panel.querySelector('summary'),true);}
 }
 // Captura apenas os links de leitura; diretórios e links diretos mantêm a navegação.
 content.addEventListener('click',e=>{
  const target=e.target.closest('button,a');if(!target||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
  const panel=target.closest('.inline-file'),record=panel&&inlineRecords.get(panel),scope=inlineScope(target);
  const handled=()=>{e.preventDefault();e.stopImmediatePropagation()};
  if(target.matches('[data-inline-close]')){handled();panel.open=false;record.source.focus({preventScroll:true});return;}
  if(target.matches('[data-inline-retry]')){handled();loadInline(panel);return;}
  if(record&&target.matches('[data-dm-toggle]')){handled();renderInline(panel,record.page,!record.readable);panel.querySelector('[data-dm-toggle]')?.focus({preventScroll:true});return;}
  if(record&&target.matches('[data-filter]')){handled();scope.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===target);b.setAttribute('aria-pressed',String(b===target))});scope.querySelectorAll('[data-group]').forEach(card=>card.hidden=target.dataset.filter!=='all'&&card.dataset.group!==target.dataset.filter);return;}
  if(record&&target.matches('[data-summon]')){
   handled();const unit=record.page.brainrots?.find(x=>x.id===target.dataset.summon),find=id=>document.getElementById(id);
   if(unit){find('summon-title').textContent=unit.name+' em campo.';find('summon-text').textContent=unit.result;const img=find('summon-image');img.src=unit.image+'.webp';img.alt=unit.visual;find('summon-power').textContent=unit.power;find('summon').showModal()}return;
  }
  if(record&&target.matches('.close,.close-action')){handled();target.closest('dialog')?.close();return;}
  const jump=target.dataset.goiScroll||target.dataset.weaponTarget||target.dataset.installationPlan||target.dataset.installationRoom;
  if(record&&(jump||target.hasAttribute('data-kane-cosmic-jump')||target.hasAttribute('data-0672-jump'))){handled();const id=jump||(target.hasAttribute('data-kane-cosmic-jump')?'kane-cosmico':'cela-0672');reveal(localTarget(scope,id)||scope.querySelector('[data-inline-original-id="'+id+'"]'),true);return;}
  if(!target.matches('a')||!isDossier(current)||target.closest(inlineExcluded))return;
  const url=new URL(target.getAttribute('href'),location.href);if(url.origin!==location.origin||url.pathname!==location.pathname||url.search!==location.search||!url.hash||target.getAttribute('target')==='_blank'||target.hasAttribute('download'))return;
  const id=decodeURIComponent(url.hash.slice(1)),local=localTarget(scope,id);
  if(local){handled();reveal(local,true);return;}
  const route=inlineRoute(target);if(route){handled();openInline(target,route);}
 },true);
 function connections(){const select=document.getElementById('connection-person');if(!select)return;const type=document.querySelector('[data-connection-type][aria-pressed="true"]')?.dataset.connectionType||'todos';let count=0;content.querySelectorAll('[data-connection]').forEach(card=>{card.hidden=Boolean((select.value&&!card.dataset.people.split(' ').includes(select.value))||(type!=='todos'&&card.dataset.type!==type));if(!card.hidden)count++});document.getElementById('connection-count').textContent=count+(count===1?' relação encontrada':' relações encontradas');document.getElementById('connection-empty').hidden=count>0;}
 function arcContext(data,route){
  const params=new URLSearchParams(location.search),arc=data.arcs.find(a=>a.id===params.get('arco'));if(!arc)return;
  const matches=step=>step.route===route||step.docs.some(([id])=>id===route);let i=Number(params.get('etapa'));if(!params.has('etapa')||!Number.isInteger(i)||!arc.steps[i]||!matches(arc.steps[i]))i=arc.steps.findIndex(matches);if(i<0)return;
  const link=(route,title,step)=>{const url=new URL(location.href);url.hash=route;url.searchParams.delete('vinculo');if(step===undefined){url.searchParams.delete('arco');url.searchParams.delete('etapa')}else{url.searchParams.set('arco',arc.id);url.searchParams.set('etapa',step)}return `<a href="${esc(url.search+url.hash)}">${esc(title)}</a>`};
  const step=arc.steps[i],support=step.route!==route;
  const html=`<section class="reading-context" aria-label="Leitura do arco ${esc(arc.name)}"><div class="reading-step-label">${esc(arc.name)} · ETAPA ${i+1} / ${arc.steps.length}${support?' · DOCUMENTO DE APOIO':''}</div><p>${esc(step.title)}</p><div class="reading-context-actions">${i?link(arc.steps[i-1].route,'Leitura anterior',i-1):'<span>Começo do percurso</span>'}${support?link(step.route,'Voltar à leitura principal',i):''}${link('arco-'+arc.id,'Ver o percurso completo')}${i<arc.steps.length-1?link(arc.steps[i+1].route,'Próxima leitura: '+arc.steps[i+1].title,i+1):link('arcos','Escolher outro arco')}</div></section>`;
  const host=(route.startsWith('cela-')&&document.getElementById(route))||content;host.insertAdjacentHTML('afterbegin',html);host.insertAdjacentHTML('beforeend',html);
 }
 function firstVisitContext(data,route){
  const steps=data.visit||[],params=new URLSearchParams(location.search),raw=params.get('visita');let i=raw?Number(raw)-1:route==='primeira-visita'?0:-1;
  if(!Number.isInteger(i)||i<0||i>=steps.length||steps[i].route!==route)return;
  function link(index,label,attrs=''){const url=new URL(location.href);url.searchParams.delete('arco');url.searchParams.delete('etapa');url.searchParams.delete('vinculo');url.searchParams.set('visita',String(index+1));url.hash=steps[index].route;return `<a ${attrs} href="${esc(url.search+url.hash)}">${esc(label)}</a>`}
  const exit=new URL(location.href);exit.searchParams.delete('visita');exit.searchParams.delete('arco');exit.searchParams.delete('etapa');exit.hash='arquivo';
  const html=`<section class="first-visit-context" aria-label="Percurso de primeira visita"><div class="first-visit-progress">PRIMEIRA VISITA · ETAPA ${i+1} / ${steps.length}</div><p>${esc(steps[i].title)}</p><div class="welcome-actions">${i?link(i-1,'← Leitura anterior'):'<span>Começo do percurso</span>'}${i<steps.length-1?link(i+1,'Próxima leitura: '+steps[i+1].title+' →','data-visit-next'):'<span>Escolha um percurso nesta página para continuar.</span>'}<a data-visit-exit href="${esc(exit.pathname+exit.search+exit.hash)}">${i===steps.length-1?'Concluir e explorar livremente':'Sair para o arquivo livre'} ↗</a></div></section>`;
  content.insertAdjacentHTML('afterbegin',html);content.insertAdjacentHTML('beforeend',html);
 }
 async function navigate({focus=false,scroll=true}={}){
  const route=location.hash.slice(1)||'inicio',ticket=++sequence;pageStatus.textContent='';
  if(route==='inicio'){content.innerHTML=home;content.dataset.pageRoute=route;current=route;currentData={};markNav('inicio');document.title=state.title;content.removeAttribute('aria-busy');tables();if(scroll)window.scrollTo(0,0);if(focus)content.focus({preventScroll:true});return;}
  content.setAttribute('aria-busy','true');pageStatus.textContent='Abrindo arquivo…';
  try{
   let data=await manifest(),entry=data.routes[route];if(ticket!==sequence)return;
   if(!entry){content.innerHTML='<h1>Arquivo não encontrado</h1><p>Confira o endereço ou use a busca no diretório.</p><a href="#inicio">Voltar ao panorama</a>';document.title='Arquivo não encontrado — Fundação Resenha';return;}
   let page=cache.get(entry.file);if(!page){try{page=await json(entry.file)}catch(error){if(error.status!==404)throw error;data=await manifest(true);entry=data.routes[route];if(!entry)throw error;page=await json(entry.file)}if(cache.size>=12)cache.delete(cache.keys().next().value);cache.set(entry.file,page)}
   if(ticket!==sequence)return;
   const interactive=/data-chronicle-chapter|data-chronicle-topic|id="(?:incident-search|timeline-person|installation-staff-search)"|data-goi-scroll/.test(page.html);
   if(interactive)await bindings();if(ticket!==sequence)return;
   content.innerHTML=page.html;content.dataset.pageRoute=route;current=route;currentData=page;markNav(page.nav);document.title=page.title+' — Fundação Resenha';
   if(interactive)window.siteBindPage(page);firstVisitContext(data,route);arcContext(data,route);tables();prepareInline(content);
   const person=document.getElementById('connection-person'),value=new URLSearchParams(location.search).get('vinculo');if(person&&value&&[...person.options].some(x=>x.value===value))person.value=value;connections();
   if(scroll){if(page.anchor&&document.getElementById(page.anchor)){moveTo(page.anchor)}else window.scrollTo(0,0)}
   if(focus)content.focus({preventScroll:true});
  }catch(e){if(ticket!==sequence)return;content.innerHTML='<h1>O arquivo não chegou</h1><p>Confira a conexão e tente abrir novamente.</p><button type="button" data-retry-page>Tentar novamente</button> · <a href="#inicio">Voltar ao panorama</a>';pageStatus.textContent=e.message;}
  finally{if(ticket===sequence){content.removeAttribute('aria-busy');if(!content.querySelector('[data-retry-page]'))pageStatus.textContent='';}}
 }
 async function runSearch(){
  const query=normal(search.value.trim()),ticket=++searchSequence;results.replaceChildren();
  if(!query){results.hidden=true;searchStatus.textContent='';return;}
  searchStatus.textContent='Consultando o arquivo…';
  try{const data=await index();if(ticket!==searchSequence)return;const words=query.split(/\s+/),rank=item=>{const title=normal(item.title+' '+item.route.replace(/-/g,' '));return words.every(w=>title.includes(w))?0:words.every(w=>normal(title+' '+item.summary).includes(w))?1:2};const matches=data.map(item=>({item,score:rank(item)})).filter(x=>x.score<2).sort((a,b)=>a.score-b.score||a.item.title.localeCompare(b.item.title,'pt-BR')).slice(0,12);
   for(const {item} of matches){const li=document.createElement('li'),a=document.createElement('a'),label=document.createElement('span'),title=document.createElement('b'),description=document.createElement('small');a.href='#'+item.route;label.textContent=item.type;title.textContent=item.title;description.textContent=item.summary;a.append(label,title,description);li.append(a);results.append(li)}
   results.hidden=!matches.length;searchStatus.textContent=matches.length?matches.length+(matches.length===1?' resultado':' resultados')+(matches.length===12?' · mostrando os primeiros':''):'Nenhum arquivo encontrado. Tente um nome ou número.';
  }catch{if(ticket===searchSequence)searchStatus.textContent='A busca não carregou. Digite novamente para tentar.';}
 }
 search.addEventListener('input',runSearch);search.addEventListener('focus',()=>{index().catch(()=>{});if(search.value.trim())runSearch()});
 document.getElementById('global-search-form').addEventListener('submit',e=>{e.preventDefault();runSearch()});
 search.addEventListener('keydown',e=>{if(e.key==='ArrowDown'&&!results.hidden){e.preventDefault();results.querySelector('a')?.focus()}if(e.key==='Escape'){results.hidden=true;searchStatus.textContent=''}});
 results.addEventListener('keydown',e=>{const links=[...results.querySelectorAll('a')],i=links.indexOf(document.activeElement);if(e.key==='Escape'){results.hidden=true;search.focus()}if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const next=i+(e.key==='ArrowDown'?1:-1);if(next<0)search.focus();else links[Math.min(next,links.length-1)]?.focus()}});
 document.addEventListener('change',e=>{if(e.target.matches('[data-connection-person]'))connections()});
 document.addEventListener('click',e=>{
  const target=e.target.closest('button,a');if(!target)return;
  if(target.matches('.directory-toggle')){const open=target.getAttribute('aria-expanded')!=='true';target.setAttribute('aria-expanded',String(open));document.getElementById('site-directory').classList.toggle('directory-open',open);return;}
  if(target.matches('#back-to-top')){window.scrollTo({top:0,behavior:reduced()?'instant':'smooth'});return;}
  if(target.matches('[data-retry-page]')){navigate({focus:true});return;}
  if(target.matches('[data-connection-type]')){content.querySelectorAll('[data-connection-type]').forEach(b=>b.setAttribute('aria-pressed',String(b===target)));connections();return;}
  if(target.matches('[data-panorama-filter]')){const kind=target.dataset.panoramaFilter;content.querySelectorAll('[data-panorama-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===target)));let shown=0;content.querySelectorAll('[data-panorama-case]').forEach(card=>{card.hidden=kind!=='todos'&&card.dataset.kind!==kind;if(!card.hidden)shown++});document.getElementById('panorama-result-count').textContent=shown+(shown===1?' caso no panorama':' casos no panorama');return;}
  if(target.matches('[data-dm-toggle]')){const readable=content.querySelector('[data-dm-state="readable"]');content.innerHTML=readable?currentData.html:currentData.readable;tables();prepareInline(content);content.querySelector('[data-dm-toggle]')?.focus({preventScroll:true});return;}
  const jumps=[['data-weapon-target',target.dataset.weaponTarget],['data-installation-plan',target.dataset.installationPlan],['data-installation-room',target.dataset.installationRoom],['data-kane-cosmic-jump','kane-cosmico'],['data-0672-jump','cela-0672']];
  for(const [attr,id] of jumps)if(target.hasAttribute(attr)){e.preventDefault();moveTo(id,true);if(attr==='data-installation-room'){content.querySelectorAll('[data-room-selected]').forEach(x=>x.removeAttribute('data-room-selected'));document.getElementById(id)?.setAttribute('data-room-selected','')}return;}
  if(target.matches('[data-summon]')){const unit=currentData.brainrots?.find(x=>x.id===target.dataset.summon);if(unit){document.getElementById('summon-title').textContent=unit.name+' em campo.';document.getElementById('summon-text').textContent=unit.result;const img=document.getElementById('summon-image');img.src=unit.image+'.webp';img.alt=unit.visual;document.getElementById('summon-power').textContent=unit.power;document.getElementById('summon').showModal()}return;}
  if(target.matches('.close,.close-action'))document.getElementById('summon').close();
  if(target.matches('[data-filter]')){content.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===target);b.setAttribute('aria-pressed',String(b===target))});content.querySelectorAll('[data-group]').forEach(card=>card.hidden=target.dataset.filter!=='all'&&card.dataset.group!==target.dataset.filter);return;}
  if(target.tagName!=='A'||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||target.hasAttribute('download')||target.target==='_blank')return;
  const url=new URL(target.href,location.href);if(url.origin!==location.origin||url.pathname!==location.pathname||!url.hash)return;
  const route=url.hash.slice(1);
  if(target.matches('[data-ax-chapter],[data-chronicle-chapter]')||document.getElementById(route)&&!manifestData?.routes[route]){e.preventDefault();moveTo(route,true);return;}
  e.preventDefault();history.pushState(null,'',url);results.hidden=true;closeDirectory();navigate({focus:true});
 });
 function bindArchive(){const input=document.getElementById('search');if(!input)return;input.addEventListener('input',()=>{const term=normal(input.value),cards=[...content.querySelectorAll('#results .file-card')];let count=0;cards.forEach(card=>{card.hidden=!normal(card.textContent).includes(term);if(!card.hidden)count++});content.querySelectorAll('[data-archive-category]').forEach(group=>group.hidden=![...group.querySelectorAll('.file-card')].some(card=>!card.hidden));document.getElementById('count').textContent=String(count).padStart(2,'0')+' REGISTROS ENCONTRADOS';let empty=document.getElementById('search-empty');if(!empty){empty=document.createElement('div');empty.id='search-empty';empty.className='empty';empty.textContent='Nenhum arquivo encontrado. Tente outro nome ou número.';document.getElementById('results').append(empty)}empty.hidden=count>0})}
 const observer=new MutationObserver(()=>{const input=document.getElementById('search');if(input&&!input.dataset.siteBound){input.dataset.siteBound='true';bindArchive()}});observer.observe(content,{childList:true});
 let scrollPending=false;window.addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(()=>{document.getElementById('back-to-top').hidden=scrollY<650;scrollPending=false})}},{passive:true});
 window.addEventListener('popstate',()=>navigate());window.addEventListener('hashchange',()=>navigate());
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDirectory()});
 if(location.hash&&location.hash!=='#inicio')navigate();else{content.dataset.pageRoute='inicio';markNav('inicio');tables();}
})();

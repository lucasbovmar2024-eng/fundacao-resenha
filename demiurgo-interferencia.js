/* Interferência visual restrita ao DM-01; o arquivo legível preserva a lore. */
const dm01ReligiousGlyphs=['☉','☽','☥','☧','☨','✝','✟','✠','✡','☪','☸','☯','⊙','⟡'];
let dm01Readable=false;
function dm01Encode(text,index,parent){
 const original=text.trim();
 if(!original)return text;
 const limit=parent.closest('h1')?7:parent.closest('h2,h3')?21:parent.closest('.tag,.eyebrow,a')?26:parent.closest('th,td')?64:160;
 const count=Math.min(limit,Math.max(5,Math.ceil(original.length*.55)));
 let seed=Array.from(original).reduce((n,c)=>(n+c.codePointAt(0)*17)%997,index*31+19);
 const out=[];
 for(let i=0;i<count;i++){
  seed=(seed*37+43+i)%997;
  out.push(dm01ReligiousGlyphs[seed%dm01ReligiousGlyphs.length]);
  if(i%5===4)out.push(' ');
 }
 return out.join(' ');
}
function dm01CorruptHTML(html){
 const template=document.createElement('template');template.innerHTML=html;
 const walker=document.createTreeWalker(template.content,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach((node,index)=>{
  const parent=node.parentElement;
  if(!parent||!node.nodeValue.trim())return;
  const link=parent.closest('a');
  if(link&&!link.hasAttribute('aria-label'))link.setAttribute('aria-label',link.textContent.trim());
  node.nodeValue=dm01Encode(node.nodeValue,index,parent);
 });
 return template.innerHTML;
}
function demiurgePage(){
 const state=dm01Readable?'readable':'corrupted';
 const label=dm01Readable?'Reativar os símbolos da ficha':'Restaurar a leitura do arquivo DM-01';
 const raw=demiurgeReadablePage();
 return '<section class="dm01-page" data-dm-state="'+state+'"><div class="dm01-toolbar"><span class="dm01-seal" aria-hidden="true">☥ ⟡ ✡ ⟡ ☧ ⟡ ☸</span><button type="button" class="dm01-switch" data-dm-toggle aria-label="'+label+'" title="'+label+'" aria-pressed="'+dm01Readable+'">'+(dm01Readable?'⊗':'⊕')+'</button></div>'+(dm01Readable?raw:dm01CorruptHTML(raw))+'</section>';
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-dm-toggle]');
 if(!button||location.hash!=='#demiurgo')return;
 dm01Readable=!dm01Readable;
 render();
 requestAnimationFrame(()=>document.querySelector('[data-dm-toggle]')?.focus({preventScroll:true}));
});
window.addEventListener('hashchange',()=>{if(location.hash!=='#demiurgo')dm01Readable=false;});

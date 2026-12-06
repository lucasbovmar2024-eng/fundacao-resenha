/* Apresentação editorial; capacidades e registros permanecem nas fontes originais. */
const siteHooks={
 'scp-1717':'Ela guarda o almoço. A escala vem de brinde.',
 'scp-6767':'Ele come o que encontra. A Fundação ainda está tentando descobrir onde termina o cardápio.',
 'scp-1999':'Ele diz “eu sou do comando”. O problema começa quando alguém acredita.',
 'scp-0404':'O Camera Man está trabalhando. O outro Camera Man quer que você conecte o cabo.',
 'scp-8080':'Um coração quente, um corpo de máquina e um limite de carga que a missão insiste em ignorar.',
 'scp-7777':'Ele entra sem autorização, conversa com todo mundo e come o acabamento da instalação.',
 'scp-199':'Um corre, outro vira carro e o terceiro fala como se a resposta estivesse óbvia.',
 'scp-005':'Olhou para ele na tela? A resolução da sua cara pode deixar de ser o maior problema.',
 'scp-0672':'A dupla aperta as mãos, a balada abre e a vontade de ir embora desaparece antes da fome.',
 'scp-0400':'São quatro passageiros, uma moto e mais fugas do que a guarnição gostaria de explicar.',
 'scp-0901':'Ele volta inteiro depois de cada bolada. A memória das defesas que quase fez também volta.',
 'scp-0444':'Quatro cabeças precisam dividir um corpo. A concordância ficou para a próxima reunião.',
 'scp-1313':'A água muda de lugar. O Megaladron não costuma pedir licença a quem estava no destino.',
 'scp-0808':'A Fundação construiu um mar para ele. O síndico ainda tem reclamações.',
 'scp-4824':'Ele veio para ajudar. A Fundação reservou uma máquina para recebê-lo.',
 'scp-1212':'A placa pede liberdade ou resenha. As mangas estão cheias de argumentos.',
 'scp-0303':'A obra entrega amanhã. Quem entra pode passar o resto da vida trabalhando nessa promessa.',
 'scp-0303-1':'O servente saiu da obra, cimentou quem tentou pará-lo e sumiu antes de bater o ponto.',
 'scp-0707':'A ilha está cheia de dinossauros mortos. Continuam dando trabalho para quem está vivo.'
};
function editorialEnhance(page){
 const host=document.getElementById('content');
 if(typeof entryAfterRender==='function')entryAfterRender(page);
 if(page==='inicio'&&typeof firstVisitHome!=='function'&&!host.querySelector('.site-start')){
  const first=host.querySelector('.panorama-counts');
  first?.insertAdjacentHTML('afterend',`<section class="site-start"><div class="eyebrow">PRIMEIRA VISITA?</div><h2>Comece pela resenha</h2><p>Uma ficha curta para conhecer o absurdo, um conto para conhecer o pessoal e um percurso para acompanhar os casos.</p><div class="site-start-links"><a href="#scp-0842"><b>01 / Conheça o Homem da Salsicha</b><span>Os ingredientes fazem parte da explicação. Infelizmente.</span></a><a href="#cron-zoeira-reboco"><b>02 / O padre comeu a garantia</b><span>Um dia de manutenção que virou degustação.</span></a><a href="#arcos"><b>03 / Escolha uma história para seguir</b><span>Leia os acontecimentos em sequência, com os documentos de apoio.</span></a></div></section>`);
 }
 if(siteHooks[page]&&!host.querySelector('[data-entry-hook]')){
  const title=host.querySelector('h1');
  title?.insertAdjacentHTML('afterend',`<p class="intro entry-hook" data-entry-hook>${siteHooks[page]}</p>`);
 }
 if(page==='arquivo')host.querySelectorAll('.file-card[href]').forEach(card=>{
  const hook=siteHooks[card.getAttribute('href').slice(1)];
  if(hook){const p=card.querySelector('.card-body > p');if(p)p.textContent=hook;}
 });
}

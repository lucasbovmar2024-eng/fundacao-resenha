/* O catálogo descreve componentes de SCP-0707, não arquivos SCP separados. */
const islandFauna = [
  {id:'f01',code:'0707-F01',name:'Cortador',body:'Raptoriforme / perseguidor de trilha',
   image:'scp-0707-f01.webp',habitat:'Manguezais, trilhas estreitas e bordas de clareira.',
   look:'Bípede baixo, cauda longa e dois membros anteriores prolongados em lâminas de osso irregular. Fibras escuras ligam placas claras e mantêm juntas que parecem deslocadas.',
   behavior:'Ataca em pequenos grupos, explora o flanco de quem acompanha um alvo maior e volta a percorrer áreas aparentemente limpas.',
   ability:'Aceleração curta, escalada de obstáculos baixos e golpes de corte com grande alcance em relação ao corpo.',
   limit:'Perde mobilidade quando a estrutura das pernas é interrompida. Isso neutraliza aquele contato; não impede o aparecimento de outros Cortadores na mesma área.',
   record:'Na campanha, equipes registraram novos Cortadores na trilha de desembarque depois da primeira limpeza. A gravação não demonstra que todos fossem os mesmos indivíduos.',
   field:'Contato rápido e de difícil conferência. O silêncio de uma trilha não confirma ausência.'},
  {id:'f02',code:'0707-F02',name:'Bastião',body:'Ceratopsiforme / defesa de passagem',
   image:'scp-0707-f02.webp',habitat:'Vales de acesso e corredores entre afloramentos claros.',
   look:'Quadrúpede pesado, três projeções frontais, escudo craniano alargado e placas sobrepostas. O peito fica quase escondido atrás da cabeça.',
   behavior:'Permanece diante de passagens e investe contra aproximações. O giro é mais lento que a carga frontal.',
   ability:'A carapaça mineralizada absorve impactos e permite deslocar obstáculos físicos com a cabeça e os ombros.',
   limit:'A proteção não é invulnerável. O Décimo rompeu uma placa cuja resposta já havia sido analisada; a passagem aberta não permaneceu livre durante toda a campanha.',
   record:'F02 sustentou uma das defesas do vale. Aurora Rosa e Rosa Corte foram empregados sobre estruturas compatíveis já marcadas, com consumo e saturação registrados.',
   field:'O escudo craniano é parte do corpo. Rompê-lo não neutraliza a ilha.'},
  {id:'f03',code:'0707-F03',name:'Coro',body:'Hadrossauriforme / emissão de pulsos',
   image:'scp-0707-f03.webp',habitat:'Margens alagadas e áreas onde a Trama aparece próxima da superfície.',
   look:'Corpo alongado, focinho largo e crista craniana oca e ramificada. O pescoço tem estruturas rígidas semelhantes a câmaras de ressonância.',
   behavior:'Permanece junto de outros morfotipos e emite chamadas graves. Deslocamentos próximos foram observados depois dessas emissões.',
   ability:'Produz pulsos acústicos que atravessam a vegetação e dificultam escuta e comunicação local.',
   limit:'A associação com a movimentação dos demais não demonstra comando consciente. Não há fala humana, imitação de militares ou controle mental comprovados.',
   record:'Chamadas de F03 e sinais do centro foram registrados no mesmo período de reaparecimento. A ordem temporal sustenta investigação, não uma cadeia causal completa.',
   field:'Silenciar um emissor local não interrompeu todos os sinais da ilha.'},
  {id:'f04',code:'0707-F04',name:'Porta-Lâminas',body:'Estegossauriforme / interdição de terreno',
   image:'scp-0707-f04.webp',habitat:'Ravinas, encostas e trechos cobertos por samambaias.',
   look:'Quadrúpede com cabeça baixa, duas fileiras de placas dorsais altas e cauda com projeções cortantes assimétricas.',
   behavior:'Cruza rotas e golpeia lateralmente. Placas quebradas permanecem no terreno como obstáculos perigosos.',
   ability:'Grande alcance lateral e capacidade de espalhar fragmentos rígidos pelo deslocamento e pelos impactos.',
   limit:'As placas têm massa e podem se quebrar. Não são munição infinita nem lâminas que atravessam qualquer material.',
   record:'Fragmentos de F04 foram separados como referência para o estudo do osso laminado. Nenhum uso em armadura da Fundação foi homologado.',
   field:'O terreno continua perigoso depois que a criatura para de se mover.'},
  {id:'f05',code:'0707-F05',name:'Tambor',body:'Anquilossauriforme / ruptura por impacto',
   image:'scp-0707-f05.webp',habitat:'Solo compacto, raízes grossas e áreas de proteção dos vales.',
   look:'Corpo muito baixo e largo, cabeça recuada, carapaça espessa e uma massa irregular na extremidade da cauda.',
   behavior:'Usa a própria cobertura para se aproximar e golpeia estruturas ou alvos que permaneçam perto do flanco.',
   ability:'Impacto pesado de cauda, estabilidade no solo e resistência elevada nas placas do dorso.',
   limit:'A estrutura não o torna imóvel ou indestrutível. Foi possível interromper o movimento de um exemplar; sua remoção exigiu recursos e tempo.',
   record:'O setor de análise identificou resposta compatível em placas mineralizadas. O uso especial do Décimo ficou restrito a esses alvos, sem garantia sobre todo o corpo.',
   field:'A massa no fim da cauda explica o apelido. Ninguém foi autorizado a conferir o som de perto.'},
  {id:'f06',code:'0707-F06',name:'Veleiro',body:'Espinossauriforme / predador de canal',
   image:'scp-0707-f06.webp',habitat:'Canais de maré, mangue e águas rasas junto à costa.',
   look:'Focinho longo, membros anteriores robustos e grande vela dorsal formada por hastes claras e membranas escuras.',
   behavior:'Acompanha movimento na água e aproximações pela margem. Pode aparecer onde um sensor costeiro já havia registrado passagem livre.',
   ability:'Deslocamento entre água e terra e força suficiente para comprometer estruturas leves de desembarque.',
   limit:'A atuação confirmada está nos canais e águas costeiras observados. Não foi demonstrado alcance oceânico ilimitado ou controle de água.',
   record:'Um ataque ao apoio de desembarque matou um Resenhinho e feriu quatro. Essas perdas integram o balanço único do INC-070.',
   field:'O cerco precisa observar a água, não apenas a linha das árvores.'},
  {id:'f07',code:'0707-F07',name:'Torre',body:'Saurópode alterado / megafauna de deslocamento',
   image:'scp-0707-f07.webp',habitat:'Mata alta e faixas entre as encostas e a bacia central.',
   look:'Quatro membros colunares, pescoço muito longo, cabeça pequena e arcos de osso sobre o dorso. Parte da silhueta ultrapassa as copas.',
   behavior:'Desloca-se lentamente em relação às formas menores. Sua passagem muda o terreno e derruba vegetação, mesmo sem perseguição individual.',
   ability:'Massa e alcance capazes de provocar colapso local de encostas, rotas e estruturas.',
   limit:'O tamanho completo não foi medido com precisão. F07 não é a formação C-0: a Torre tem corpo dinossauriano observado, enquanto o centro continua sem identificação.',
   record:'O deslocamento de uma Torre precedeu o colapso que matou três integrantes do Décimo. A passagem foi abandonada; não houve confronto vitorioso contra toda a megafauna.',
   field:'A aproximação pode ser percebida pelo terreno antes de a cabeça aparecer.'},
  {id:'f08',code:'0707-F08',name:'Rei-Vazio',body:'Tiranossauriforme / predador de grande porte',
   image:'scp-0707-f08.webp',habitat:'Cristas de rocha e passagem entre o vale e o anel central.',
   look:'Crânio maciço e recuado entre placas claras, membros anteriores pequenos, pernas muito fortes e carapaça com arcos semelhantes a costelas externas.',
   behavior:'Pressiona ameaças próximas e mantém a perseguição durante a retirada. A reação observada não confirmou compreensão social da provocação de Nex.',
   ability:'Impacto de grande porte e manutenção temporária do movimento apesar de danos severos. Fibras ligadas à Trama foram vistas entre placas.',
   limit:'Uma ação combinada do Pacto interrompeu um contato e permitiu retirada. Não matou uma entidade central, não eliminou o morfotipo e não provou que cada retorno seja o mesmo exemplar.',
   record:'Véspera marcou a assinatura observada, Ferro-Vivo abriu uma placa, Sino rompeu o obstáculo e Mortalha sustentou seis segundos de fixação local. A equipe saiu com feridos e equipamento esgotado.',
   field:'Era o maior predador do catálogo inicial da campanha. O Regente Oco foi registrado depois, no subsolo; a formação C-0 permanece fora dessas identificações.'}
];

const islandEscape = value => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const islandLinks = links => links.map(([route,text])=>'<a class="file-link" href="#'+route+'">'+islandEscape(text)+'</a>').join(' · ');
const islandParagraphs = list => list.map(text=>'<p>'+islandEscape(text)+'</p>').join('');
function islandFigure(file,alt,caption) {
  return '<figure class="island-figure"><img src="'+file+'" alt="'+islandEscape(alt)+'" loading="lazy"><figcaption>'+islandEscape(caption)+'</figcaption></figure>';
}
function islandFaunaCards() {
  return '<div class="island-fauna-grid">'+islandFauna.map(item=>'<a class="island-fauna-card" data-no-lightbox href="#ilha-0707-'+item.id+'"><img src="'+item.image+'" alt="Reconstituição do morfotipo '+item.name+'" loading="lazy"><div><div class="eyebrow">SCP-'+item.code+'</div><h3>'+item.name+'</h3><p>'+item.body+'</p><p>'+item.field+'</p><span class="file-link">Consultar descrição, capacidades e registro</span></div></a>').join('')+'</div>';
}
function islandBestiary() {
  return crumb('SCP-0707 / BESTIÁRIO')+'<article class="island-dossier"><div class="eyebrow">NECROFAUNA SAURIANA / ONZE FORMAS CATALOGADAS</div><h1>Bestiário da Carcaça Viva</h1><p class="intro">Os nomes são de campo. O catálogo separa corpos e comportamentos observados, sem afirmar espécies biológicas estáveis ou uma origem paleontológica comprovada.</p><p>A ilha, a Trama e sua fauna compõem um único arquivo SCP. Onze morfotipos não significam onze novos SCPs, nem uma contagem da população.</p>'+islandFaunaCards()+'<p>'+islandLinks([['ilha-0707-caverna','F09 a F11 / descoberta na Contramaré'],['inc-071','Resgate dos GOYS']])+'</p><p>'+islandLinks([['scp-0707','Dossiê da ilha'],['inc-070','Campanha de extermínio'],['ilha-0707-nucleo','A formação não identificada']])+'</p><div class="document-end">FIM DO CATÁLOGO DE CAMPO / SCP-0707</div></article>';
}
function islandSpeciesPage(route) {
  const item=islandFauna.find(record=>route==='ilha-0707-'+record.id);
  if(!item)return crumb('NECROFAUNA / INDISPONÍVEL')+'<h1>Registro não encontrado</h1><a href="#ilha-0707-bestiario">Voltar ao bestiário</a>';
  return crumb('SCP-0707 / '+item.code)+'<article class="island-dossier"><div class="eyebrow">COMPONENTE DO LOCAL / MORFOTIPO '+item.code+'</div><h1>'+item.name+'</h1><span class="tag">NECROFAUNA / HOSTIL</span><p class="intro">'+item.body+'</p>'+islandFigure(item.image,'Morfotipo '+item.name+' na ilha','RECONSTITUIÇÃO ILUSTRATIVA / A aparência organiza os registros de campo; não é uma fotografia pericial ou uma identificação taxonômica definitiva.')+'<h2>Descrição</h2><p>'+item.look+'</p><h2>Onde foi observado</h2><p>'+item.habitat+'</p><h2>Comportamento</h2><p>'+item.behavior+'</p><h2>Capacidade</h2><p>'+item.ability+'</p><h2>Limites conhecidos</h2><p>'+item.limit+'</p><h2>Registro operacional</h2><p>'+item.record+'</p>'+caveSpeciesSupplement(item)+'<div class="warning">Neutralizar um contato não demonstra extinção do morfotipo. Novos corpos e reconstituições locais precisam ser distinguidos; a contagem da campanha não é um censo.</div><p>'+islandLinks([['ilha-0707-bestiario','Todos os morfotipos'],['op-0707-01','Operação Segunda Extinção'],['scp-0707','Dossiê principal']])+'</p><div class="document-end">FIM DO REGISTRO / '+item.code+'</div></article>';
}

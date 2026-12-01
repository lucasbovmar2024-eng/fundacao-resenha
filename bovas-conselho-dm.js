/* Revisão do Conselho Superior da Resenha / Central BR. Não confirma DM-01. */
const dmCouncilRecord={
 id:'ent-dm-01',code:'ENT-DM-01',title:'O senhor consegue pedir que ele responda?',
 blocks:[
  {title:'1 / O arquivo que o Conselho recebeu',lines:[
   ['Conselho','Doutor Bovas, por que o registro do Demiurgo está cheio de símbolos religiosos?'],
   ['Bovas','Eu não sei.'],
   ['Conselho','O arquivo é associado à sua pesquisa e à sua crença. Foi o senhor que substituiu a escrita?'],
   ['Bovas','Não fiz essa substituição e não pedi que alguém fizesse. A versão que consigo consultar também abre assim.'],
   ['Conselho','Algum desses sinais é uma mensagem que o senhor reconhece?'],
   ['Bovas','Reconheço vários símbolos. Não reconheço uma frase. Saber o nome de uma letra não traduz o livro.'],
   ['Conselho','Então o senhor não sabe o que está escrito.'],
   ['Bovas','Hoje, eu nem sei se isso deve ser lido como escrita.'],
   ['Conselho','A consulta da cópia legível preservada funciona. Isso não significa que o arquivo tenha sido tomado por uma entidade.'],
   ['Bovas','Concordo. Também não responde quem fez a substituição.'],
   ['Conselho','É essa pergunta que estamos fazendo ao responsável pelo estudo.'],
   ['Bovas','E a minha resposta continua menos interessante do que o problema. Não sei.']
  ]},
  {title:'2 / A diferença entre acreditar e explicar',lines:[
   ['Conselho','O senhor declarou ter conversado com o Demiurgo. Acredita que foi ele?'],
   ['Bovas','Acho possível. Achar possível não me dá autoria, motivo ou tradução.'],
   ['Conselho','Existe gravação de uma ordem, aviso ou ameaça?'],
   ['Bovas','Não.'],
   ['Conselho','Uma alteração na estátua?'],
   ['Bovas','Não vi alteração física. A peça continua no gabinete.'],
   ['Conselho','O senhor invocou alguma entidade ao consultar a página?'],
   ['Bovas','Nenhum brainrot. E não vou chamar um para ocupar uma lacuna na resposta.'],
   ['Conselho','Estamos perguntando por fenômenos observáveis.'],
   ['Bovas','Eu entendi. Está sendo uma reunião desagradavelmente bem organizada.'],
   ['Conselho','O senhor consegue pedir que ele responda?'],
   ['Bovas','Posso tentar. Não tenho uma forma demonstrada de obrigá-lo.']
  ]},
  {title:'3 / A tentativa',lines:[
   ['Registro','Bovas vira a cadeira para a estátua existente no gabinete. A chamada com o Conselho permanece aberta. Ele deixa as mãos sobre a mesa e não manifesta brainrots.'],
   ['Bovas','Se isso foi você, eu preciso de uma resposta que não dependa de adivinhar.'],
   ['Registro','Bovas aguarda. Nenhuma voz adicional é registrada.'],
   ['Bovas','Eu não estou pedindo que explique o mundo. Estou perguntando pelo arquivo.'],
   ['Registro','A estátua não apresenta movimento registrado. O enquadramento da página continua com símbolos.'],
   ['Bovas','Você está me ouvindo?'],
   ['Registro','Segue-se um minuto de silêncio de Bovas, contado pela equipe de registro. A chamada continua ativa. O som ambiente e os ruídos normais do gabinete permanecem no arquivo.'],
   ['Conselho','Doutor?'],
   ['Bovas','Estou aqui.'],
   ['Conselho','Recebeu alguma resposta?'],
   ['Bovas','Não. Nem uma palavra.'],
   ['Conselho','Mesmo sem uma voz audível para os demais?'],
   ['Bovas','Também não. Não vi um sinal, não ouvi nada e não tenho uma resposta para acrescentar.']
  ]},
  {title:'4 / O que ficou na ata',lines:[
   ['Conselho','O silêncio mudou a sua avaliação?'],
   ['Bovas','Mudou o que posso dizer sobre esta tentativa. Eu tentei e não houve resposta.'],
   ['Conselho','Não responder não demonstra que exista alguém escolhendo ficar em silêncio.'],
   ['Bovas','Eu sei. E não resolve tudo que relatei antes. As duas coisas podem ficar no mesmo documento.'],
   ['Conselho','O senhor mantém a crença?'],
   ['Bovas','Mantenho. Só não vou chamar a minha crença de laudo porque passei vergonha numa videoconferência.'],
   ['Conselho','A apresentação com símbolos e a cópia legível serão preservadas. Sua declaração de que não fez a substituição será registrada como depoimento. A origem permanece em investigação.'],
   ['Bovas','Preservem também o minuto em que nada aconteceu.'],
   ['Conselho','Ele faz parte do registro.'],
   ['Bovas','Ótimo. É a única parte desta conversa que não precisa de tradução.']
  ]}
 ]
};
function dmCouncilNote(){return '<section class="entity-conduct"><div class="eyebrow">ENT-DM-01 / REVISÃO DA CENTRAL BR</div><h2>O Conselho pediu uma explicação</h2><p>Questionado sobre os símbolos no registro do Demiurgo, Bovas declara não saber a origem. Tenta obter uma resposta durante a sessão, mas não recebe nenhuma. A ata preserva a tentativa e o silêncio.</p><p><a class="file-link" href="#ent-dm-01">Ler a entrevista com o Conselho Superior da Resenha</a></p></section>';}
function dmCouncilPage(){return crumb('CENTRAL BR / ENT-DM-01')+'<article class="rescue072"><div class="eyebrow">ENT-DM-01 / CONSELHO SUPERIOR DA RESENHA</div><h1>O senhor consegue pedir que ele responda?</h1><p class="intro">O Conselho pergunta pelos símbolos. Bovas tenta perguntar ao Demiurgo. Nenhuma resposta chega.</p><span class="tag">ENTREVISTA REGISTRADA</span> <span class="tag">ORIGEM NÃO ESCLARECIDA</span><h2>Contexto da sessão</h2><p>O Conselho Superior da Resenha, autoridade da Central brasileira, solicita esclarecimentos sobre a apresentação do arquivo DM-01. A sessão é remota, com Bovas no gabinete da BR-67 e preservação audiovisual por Camera Man. As identidades dos conselheiros permanecem compartimentadas.</p><p>O registro abre com a escrita substituída por símbolos de tradições diferentes. A cópia legível preservada continua acessível para consulta. Isso permite estudar o conteúdo anterior sem explicar a origem da alteração visível. A reunião não conclui que os símbolos formem uma língua, uma ameaça ou uma mensagem divina.</p><h2>Transcrição</h2>'+dmCouncilRecord.blocks.map(block=>'<section class="entity-conduct"><h3>'+block.title+'</h3><blockquote>'+block.lines.map(([speaker,line])=>'<p><b>'+speaker+':</b> '+line+'</p>').join('')+'</blockquote></section>').join('')+'<h2>Resultado da tentativa</h2><p>Bovas tentou estabelecer contato e declarou não ter recebido qualquer resposta, inclusive pela experiência pessoal que antes descrevia como conversa. As gravações também não registram voz adicional, movimento da estátua ou alteração nova que responda às perguntas. Não houve emprego do Ofício ou invocação de brainrot.</p><p>A ausência de resposta não comprova nem refuta, por si só, a existência do Demiurgo. Neste registro, o que existe é a pergunta, a tentativa, o silêncio observado e o depoimento de Bovas. A autoria e a função dos símbolos continuam desconhecidas.</p><h2>Determinação do Conselho</h2><ol><li>Preservar a apresentação com símbolos e a cópia legível anterior como versões consultáveis.</li><li>Manter separadas a aparência do arquivo, a declaração de Bovas e qualquer hipótese sobre autoria.</li><li>Examinar o histórico de acesso e as cópias disponíveis. Nenhum responsável foi identificado nesta sessão.</li><li>Registrar eventual novo contato apenas se ocorrer; não tratar a expectativa de Bovas como uma resposta recebida.</li></ol><p>A revisão não altera os poderes comprovados de brainrot, não homologa o Ofício e não atribui classe SCP ao Demiurgo.</p><p>'+islandLinks([['demiurgo','Arquivo do Demiurgo'],['bovas-artifice','Relato do Ofício'],['dr-bovas','Ficha de Bovas'],['fundacao','Estrutura da Fundação']])+'</p><div class="document-end">FIM DA TRANSCRIÇÃO / ENT-DM-01 · SEM RESPOSTA OBTIDA</div></article>';}

const dmCouncilPreviousReadable=demiurgeReadablePage;
demiurgeReadablePage=function(){return rescue072Insert(dmCouncilPreviousReadable(),dmCouncilNote());};
const dmCouncilPreviousBovasDepth=bovasDepthSection;
bovasDepthSection=function(){return dmCouncilPreviousBovasDepth()+dmCouncilNote();};
const dmCouncilPreviousArtifice=artificePage;
artificePage=function(){return rescue072Insert(dmCouncilPreviousArtifice(),dmCouncilNote());};
timelineThreads.push({title:'DM-01 / a pergunta do Conselho',people:['Dr. Bovas','Camera Man'],groups:['Conselho Superior da Resenha / Central BR'],events:[
 {when:'Após o registro abrir com símbolos',title:'Pedido de esclarecimentos',text:'O Conselho pergunta a Bovas pela origem da substituição. Ele declara não tê-la feito e não consegue traduzir a sequência.',links:[['ent-dm-01','Transcrição'],['demiurgo','Arquivo alterado']]},
 {when:'Durante a mesma sessão',title:'Tentativa sem resposta',text:'Bovas pergunta ao Demiurgo pelo arquivo e não recebe resposta. A ata preserva o silêncio, mantém a autoria desconhecida e não confirma a entidade.',links:[['ent-dm-01','Resultado da tentativa'],['dr-bovas','Ficha do pesquisador']]}
]});

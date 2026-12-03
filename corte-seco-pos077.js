/* Acompanhamento do INC-077: quatro detidos já contabilizados, sem nova ocorrência. */
const csAfterDetainees=[
 {id:'01',code:'DET-077-01',alias:'Leme',role:'Declarou ter mantido um acesso interno',condition:'Sob custódia; sem nova lesão registrada',description:'Homem de cabelo curto grisalho nas têmporas e bigode. Responde depois de perguntar quanto da gravação a equipe já ouviu.',finding:'Afirma que Contratempo mostrou um clipe antes da incursão. Não identifica quem gravou ou enviou o arquivo.',lines:[
  ['Grilo','Você viu o soldado antes de ele entrar pelo serviço?'],
  ['Leme','Na tela. Quatro segundos, talvez. Bota na parede, mudança de apoio e um passo que começa antes do outro sujeito terminar.'],
  ['Grilo','Quem mostrou?'],
  ['Leme','Contratempo. Disse que ele gosta de chegar na resposta antes da pergunta.'],
  ['Bovas','Você viu o visor ou algum dado da armadura?'],
  ['Leme','Vi um homem de armadura. Não me deram a garantia junto.'],
  ['Grilo','De onde veio a gravação?'],
  ['Leme','Perguntei se ele conhecia o soldado. Ele respondeu que conhecia a pressa.'],
  ['Grilo','Isso não é uma origem.'],
  ['Leme','Foi o que eu consegui.']
 ]},
 {id:'02',code:'DET-077-02',alias:'Dobra',role:'Declarou apoio à movimentação da carga',condition:'Sob custódia; sem nova lesão registrada',description:'Mulher de cabelo curto crespo. Corrige as palavras das perguntas e tenta trocar informação por condições de custódia que os entrevistadores não prometem.',finding:'Seu equipamento apreendido guarda o clipe. Aponta R-43 como marca de recebimento, mas não fornece um endereço verificável.',lines:[
  ['Grilo','O tablet estava com você.'],
  ['Dobra','E a maleta saiu com outra pessoa. Espero que a diferença esteja no relatório.'],
  ['Grilo','O arquivo do soldado foi entregue a você?'],
  ['Dobra','O aparelho circulava. Eu cuidava do que tinha que sair.'],
  ['Bovas','Por que os analisadores?'],
  ['Dobra','Porque quem recebe já sabe o que quer medir. Eu só recebi a marca.'],
  ['Grilo','R-43?'],
  ['Dobra','Recebimento. Não é nome de rua. Se eu explicar o resto, vocês mudam minha situação?'],
  ['Grilo','Não vou prometer uma decisão que não é minha. Preciso do que você consegue localizar.'],
  ['Dobra','Então registra que eu não confirmei rua nenhuma.'],
  ['Grilo','E o lugar?'],
  ['Dobra','Eu não fui até o final da rota.']
 ]},
 {id:'03',code:'DET-077-03',alias:'Rebite',role:'Declarou cobertura da movimentação interna',condition:'Sob custódia e em acompanhamento pelo ferimento na perna já registrado no INC-077',description:'Homem jovem de rosto estreito e cabelo castanho curto. A entrevista ocorre após o atendimento, em sessão breve, com pausa quando solicitada pela equipe médica.',finding:'Descreve instruções sobre observar a reação ao primeiro movimento. Diz não ter visto a gravação antes de entrar no prédio; sua versão difere da de Leme.',lines:[
  ['Grilo','Você também viu o clipe?'],
  ['Rebite','Vi esse aparelho depois. Antes eu ouvi que era pra não correr atrás da espada.'],
  ['Grilo','O que isso queria dizer?'],
  ['Rebite','Que ele reagia ao começo. Você mexia o ombro e ele já mudava o pé. Contratempo falou pra olhar o pé, não a lâmina.'],
  ['Bovas','Ele disse como sabia disso?'],
  ['Rebite','Não. E não vi ninguém apertando botão pra desligar armadura.'],
  ['Grilo','Quem recebeu a maleta?'],
  ['Rebite','Eu estava no chão antes de ver a saída. Se eu der um nome agora, vai ser pra vocês pararem de perguntar.'],
  ['Registro','A sessão é interrompida para atendimento. A resposta sobre a saída não é completada por outro depoente.']
 ]},
 {id:'04',code:'DET-077-04',alias:'Lastro',role:'Declarou apoio de transporte',condition:'Sob custódia; sem nova lesão registrada',description:'Homem calvo de barba curta grisalha e ombros largos. Oferece uma interpretação pronta para cada marca de carga, mas muda a explicação quando pedem um ponto concreto.',finding:'Um papel de transporte apreendido com ele contém R-43. O significado da marca permanece disputado.',lines:[
  ['Grilo','R-43 é uma rua?'],
  ['Lastro','Pode ser o ramal. Quarenta e três. Tem muito pátio por aqui.'],
  ['Grilo','Você consegue apontar qual?'],
  ['Lastro','Não trouxe o mapa.'],
  ['Grilo','Você disse que era uma rua na recepção.'],
  ['Lastro','Vocês perguntaram onde eu ia. Eu estava tentando lembrar.'],
  ['Bovas','O papel traz os dois analisadores. Quem escolheu os equipamentos?'],
  ['Lastro','A carga já tinha comprador antes de entrar no prédio. Comprador ou requisitante. Não sei como chamam lá.'],
  ['Grilo','Você está dizendo que viu a pessoa?'],
  ['Lastro','Estou dizendo que me mandaram levar.'],
  ['Grilo','Isso eu consigo registrar. A identidade fica pendente.']
 ]}
];

const csAfterEvidence=[
 {id:'V-077-01',title:'O clipe de quatro segundos',status:'CORRESPONDÊNCIA CONFIRMADA / ORIGEM ABERTA',source:'Cópia preservada de um tablet apreendido com DET-077-02 durante a recepção dos mesmos quatro detidos.',known:'Mostra Corte Seco num ensaio de mobilidade anterior ao INC-077. Camera Man compara a sequência com o registro autorizado T-CS-04: a mesma interrupção de passada e a mesma posição de equipamento aparecem por outro ângulo. O ensaio foi de rotina, numa área externa de teste, sem combate ou feridos.',open:'O arquivo foi recortado e não conserva uma cadeia de origem verificável. O ângulo não coincide com a câmera oficial. Não foi identificado quem gravou, quem repassou ou em que momento Contratempo teria assistido.',next:'Conferir os pontos externos de observação do ensaio e a circulação de cópias. A galeria artística de rotina do site não é o clipe encontrado nem uma evidência da investigação.'},
 {id:'V-077-02',title:'R-43 no papel de transporte',status:'MARCA MATERIAL / DESTINO NÃO LOCALIZADO',source:'Folha dobrada apreendida com DET-077-04, mantida separada do relato verbal.',known:'A folha traz R-43 e referência compatível com os dois analisadores de LHA-03. A comparação com o inventário confirma correspondência dos itens descritos, não a localização da carga.',open:'Dobra chama a marca de recebimento; Lastro a apresenta como rua e depois como ramal. Nenhum dos dois fornece ponto verificável. Pode ser código interno de entrega, indicação parcial ou informação usada para desviar a busca.',next:'Cruzar a marca com os documentos apreendidos e os registros de trânsito disponíveis. Não tratar uma das versões como endereço confirmado.'},
 {id:'AN-077-01',title:'O que Contratempo teria visto',status:'DEPOIMENTOS PARCIALMENTE CONVERGENTES',source:'Entrevistas individuais de Leme e Rebite, confrontadas com o vídeo e com o registro da luta.',known:'Os dois descrevem atenção à reação antecipada do soldado. A telemetria da missão confirma que Corte Seco aceitou uma recomendação antes de completar a observação. O clipe demonstra que imagens anteriores dele chegaram à célula.',open:'Só Leme afirma ter visto Contratempo exibindo a gravação antes da incursão. Essa apresentação não foi registrada. O conjunto não prova acesso prévio à telemetria, invasão do sistema ou conhecimento completo da Mortalha-CS.',next:'Investigar a procedência do material e manter a diferença entre arquivo encontrado, comparação técnica e lembrança de um detido.'}
];

function csAfterLinks(){return '<p><a class="file-link" href="#ent-cs-02">ENT-CS-02 / os quatro capturados</a> · <a class="file-link" href="#inv-lha03">LHA-03 / vídeo e carga em investigação</a> · <a class="file-link" href="#cron-cot-cs-001">Ler A porta era de puxar</a></p>';}
function csAfterTranscript(lines){return '<div class="island-transcript">'+lines.map(([name,line])=>'<p><b>'+chronicleEscape(name)+':</b> '+chronicleEscape(line)+'</p>').join('')+'</div>';}
function csAfterCustodyNote(){return '<p>Os códigos identificam os <b>mesmos quatro adversários detidos no INC-077</b>. Leme, Dobra, Rebite e Lastro são indicativos declarados, sem nome civil confirmado. Contratempo continua entre os cinco que escaparam. Estes custodiados não receberam designação Classe-D nem entraram no diretório de funcionários.</p>';}

function csAftermathInterview(){
 return `${crumb('INC-077 / ACOMPANHAMENTO / ENT-CS-02')}<article><div class="eyebrow">ENTREVISTAS INDIVIDUAIS / INTELIGÊNCIA E REVISÃO TÉCNICA</div><h1>Quatro detidos.<br>Quatro versões.</h1><p class="intro">Um aparelho guarda quatro segundos do soldado. Um papel aponta R-43. Os depoimentos ajudam a escolher a próxima pergunta, mas ainda não dizem de onde veio a gravação ou onde está a maleta.</p><span class="tag">ENT-CS-02</span> <span class="tag">CUSTÓDIA MANTIDA</span>${csAfterCustodyNote()}
 <p><b>Condução:</b> Investigador Grilo, em apoio à Inteligência Anômala. <b>Questões do equipamento:</b> Bovas. <b>Arquivo:</b> Camera Man. Os quatro são ouvidos separadamente após a recepção; o atendimento de Rebite limita sua sessão. A apuração usa perguntas, documentos e registros disponíveis.</p>
 ${islandFigure('corte-seco-detidos-077.webp','Prancha em quatro quadros: 01 homem de bigode, 02 mulher de cabelo crespo curto, 03 homem jovem de rosto estreito, 04 homem calvo de barba grisalha','IDENTIFICAÇÃO ILUSTRATIVA / Quatro personagens fictícios. 01 Leme · 02 Dobra · 03 Rebite · 04 Lastro. A prancha mostra o cadastro após a captura; camisetas cinzas não são uniforme Classe-D.')}
 <div class="cell-notes">${csAfterDetainees.map(d=>`<div><h3>${d.code} / ${d.alias}</h3><p>${d.role}.</p><p><b>Estado:</b> ${d.condition}.</p></div>`).join('')}</div>
 ${csAfterDetainees.map(d=>`<section><h2>${d.code} / ${d.alias}</h2><p>${d.description}</p>${csAfterTranscript(d.lines)}<p><b>Leitura da sessão:</b> ${d.finding}</p></section>`).join('')}
 <h2>O que mudou depois das perguntas</h2><p>A inspeção do tablet localizou o vídeo. A comparação com o registro do ensaio permite reconhecer Corte Seco e a ação anterior à missão. A origem do segundo ângulo continua desconhecida. O instante em que Contratempo teria visto o arquivo depende, por enquanto, do depoimento de Leme.</p><p>A marca R-43 permanece sem destino verificável. O papel contém informação sobre os analisadores, mas não recupera a carga e não identifica quem a receberia. As condições de custódia e o balanço do INC-077 permanecem.</p>
 <h2>A captura dos mesmos quatro</h2>${islandFigure('corte-seco-captura-077.webp','Quatro adversários de rosto descoberto são tomados em custódia por quatro Resenhinhos de capacete opaco; Rebite recebe curativo na perna','RECONSTITUIÇÃO / Tomada de custódia no setor de serviço do Entreposto Linha Alta, durante o INC-077. O ferimento na perna é o já contabilizado no relatório; a imagem mostra apenas parte dos doze Resenhinhos.')}
 ${corteSecoMissionLinks()}<div class="document-end">FIM DAS ENTREVISTAS / ENT-CS-02 · ACOMPANHAMENTO DO INC-077</div></article>`;
}

function csCargoInvestigation(){
 return `${crumb('INC-077 / INVESTIGAÇÃO / LHA-03')}<article><div class="eyebrow">DOSSIÊ DE ACOMPANHAMENTO / CARGA ROUBADA</div><h1>Quem já estava olhando?</h1><p class="intro">A célula tinha um vídeo anterior do Corte Seco. A Fundação reconheceu o treino, mas ainda não reconheceu quem estava do outro lado da câmera.</p><span class="tag red">LHA-03 NÃO RECUPERADA</span> <span class="tag">ORIGEM DO CLIPE NÃO IDENTIFICADA</span>
 <h2>Estado da investigação</h2><p>LHA-03 continua com destino desconhecido. A maleta contém os dois analisadores de campo e as cópias de calibração descritos no INC-077. As outras duas maletas foram preservadas. O clipe foi encontrado num aparelho apreendido, não dentro da carga roubada.</p>
 ${csAfterEvidence.map(e=>`<section class="entity-conduct"><div class="eyebrow">${e.id} / ${e.status}</div><h2>${e.title}</h2><p><b>Fonte:</b> ${e.source}</p><p><b>Confirmado:</b> ${e.known}</p><p><b>Em aberto:</b> ${e.open}</p><p><b>Próxima verificação:</b> ${e.next}</p></section>`).join('')}
 <h2>O que a equipe procura agora</h2><ol><li>Reconstruir de onde o segundo ângulo do ensaio poderia ter sido registrado e quem recebeu cópias daquele material.</li><li>Conferir R-43 nos documentos e nos registros associados à célula, sem transformar cada versão em uma nova operação de campo.</li><li>Identificar a circulação dos dois analisadores e das cópias de calibração sem presumir que já foram utilizados, reproduzidos ou ligados a um sistema rival.</li></ol>
 <p>Uma câmera externa, uma cópia repassada e um vazamento interno são hipóteses diferentes. Nenhuma delas foi confirmada como origem. O arquivo não demonstra hack, precognição ou acesso aos comandos da armadura. Os dirigentes da Frente e sua ala civil não foram vinculados a esse material por esta apuração.</p>
 <h2>Consequência imediata</h2><p>Segurança revê a cobertura das áreas externas de teste e a distribuição dos registros. Bovas mantém a revisão das previsões da Mortalha-CS. Corte Seco continua afastado; não foi enviada uma nova equipe à procura da maleta nesta atualização.</p>${corteSecoMissionLinks()}<div class="document-end">LHA-03 / INVESTIGAÇÃO ABERTA · SEM NOVA INCURSÃO</div></article>`;
}

const csRecoveryStory={
 id:'cot-cs-001',title:'A porta era de puxar',subtitle:'Depois do INC-077, a armadura vai para a oficina. O soldado também precisa parar.',
 kind:'cotidiano',topic:'cotidiano',relatedIncident:'INC-077',group:'interno',category:'Cotidiano da instalação • recuperação',
 cover:'corte-seco-op-01-retirada.webp',coverAlt:'Reconstituição da retirada anterior de Corte Seco, ferido, enquanto Resenhinhos acompanham funcionários',
 coverCaption:'Imagem de referência do INC-077, anterior ao conto. A história começa depois da missão, com a Mortalha-CS fora de serviço e os feridos em acompanhamento.',
 summary:'Sem a assistência da armadura, Corte Seco precisa esperar por reparo, aceitar ajuda e descobrir por que está parado diante de uma porta comum. Enquanto isso, Grilo chega com quatro versões e um vídeo que alguém já tinha visto.',
 notice:'Conto de cotidiano nos dias seguintes ao INC-077. Os ferimentos e a manutenção são os já registrados; não há nova missão, fuga ou alta automática. O clipe e os depoimentos pertencem ao acompanhamento ENT-CS-02.',
 relatedLinks:[['inc-077','Relatório da missão'],['cron-cs-001','A entrada e a retirada'],['ent-cs-02','Entrevistas dos capturados'],['inv-lha03','Vídeo e carga em investigação'],['soldado-corte-seco','Estado atual do soldado'],['resenhinhos','Equipe de campo']],
 chapters:[
  {title:'I — Peso próprio',paras:[
   'Sem as placas, a cadeira parecia grande demais. Corte Seco estava de camiseta escura e roupa de serviço, com um curativo escondido no flanco. A armadura ocupava uma bancada em outro setor. O recolhedor esquerdo não estava nem na mesma sala que o restante do conjunto.',
   'Ele se inclinou para alcançar a garrafa e parou no meio do gesto. O movimento puxou a região machucada. Esperou a dor baixar antes de tentar de novo. Não havia uma correção automática para terminar a trajetória.',
   'O Resenhinho da cadeira ao lado pegou a garrafa com a mão que estava livre e a aproximou. O antebraço lesionado continuava protegido. Era o mesmo militar ferido na escada, agora fora da cobertura e dentro de uma escala de atendimento.',
   '— Não precisa fazer demonstração — disse ele.',
   'Corte Seco agradeceu. Ficou alguns segundos girando a tampa, atento demais a uma tarefa pequena.',
   'Os seis funcionários tinham saído vivos. O colega de tornozelo machucado seguia seu próprio atendimento. Aquilo não tornava o flanco menos dolorido, mas impedia que o soldado resumisse a missão à hora em que a seta errara.'
  ]},
  {title:'II — A peça não voltou',paras:[
   'A visita à oficina veio depois, no horário permitido. Corte Seco encontrou a Mortalha-CS aberta nos apoios e um espaço vazio onde esperava ver o lançador. O técnico apontou uma bandeja com a carcaça avariada.',
   '— Isso voltou. A linha ficou lá.',
   'O soldado examinou a deformação sem tocar. Na missão, o puxão tinha durado pouco. Na bancada, havia tempo para ver o caminho da força passando por uma peça que não fora feita para receber carga daquele lado.',
   '— Troca o recolhedor e fecha?',
   '— Primeiro eu descubro o que sofreu junto. Depois eu fecho. Depois alguém testa. Depois Medicina vê você.',
   'A lista retirava qualquer chance de vestir o conjunto escondido e provar que estava bem. A espada, com o fio marcado, também continuava fora de sua mão.',
   'O Resenhinho que o acompanhava olhou a bota presa ao suporte.',
   '— Pelo menos o chão aqui não vai tentar fugir.',
   '— Hoje eu vou deixar ele ganhar — respondeu Corte Seco.'
  ]},
  {title:'III — Quatro segundos',paras:[
   'Grilo chegou ao encontro com um bloco e a claridade verde que tornava desnecessário perguntar de qual corredor vinha. Bovas trouxe a comparação do treino. Camera Man havia separado o arquivo apreendido do registro oficial, sem preencher as partes que faltavam.',
   'Na primeira imagem, Corte Seco começava uma mudança de apoio. Na segunda, vista de outro ângulo, o mesmo passo parava no mesmo ponto. O clipe tinha quatro segundos. O ensaio arquivado era anterior à missão.',
   '— O material estava com a célula — disse Grilo. — Leme diz que Contratempo mostrou antes de entrar. Rebite diz que não viu antes. Não vou juntar os dois numa pessoa mais informada que qualquer um deles.',
   'Corte Seco reconheceu o movimento. Tinha esquecido o pequeno ajuste da bota até vê-lo repetido nas duas telas.',
   '— Não é o nosso ângulo — observou.',
   'Camera Man confirmou. O trecho não vinha da tomada oficial que estavam comparando. Quem fizera a outra gravação e por quais mãos ela passara ainda eram perguntas.',
   'Bovas manteve o vídeo parado na correção de apoio. O soldado passou a olhar o fundo, procurando um ponto que dissesse de onde alguém o observara. Quatro segundos não traziam uma resposta inteira.'
  ]},
  {title:'IV — O visor não decide',paras:[
   'A revisão da luta continuou sem a armadura. Bovas pôs a sugestão de trajetória ao lado do movimento que a produzira. O ombro adversário começava a subir. A previsão aparecia. Corte Seco mudava o apoio. Só então o adversário interrompia o gesto.',
   '— Eu podia ter esperado — disse o soldado.',
   '— Em alguns momentos, sim. Em outros, esperar também teria custo — respondeu Bovas. — Precisamos distinguir isso no treino. Não trocar uma confiança absoluta por outra.',
   'A nova sequência de exercícios ficou no planejamento. Não seria executada naquela tarde. O flanco ainda precisava de acompanhamento, o braço do Resenhinho não estava liberado e o conjunto permanecia aberto na bancada.',
   'Grilo deixou as quatro versões separadas no arquivo. R-43 aparecia num papel e em explicações que não concordavam. Não havia endereço para entregar ao soldado junto com uma ordem de saída.',
   '— Quando tiver um lugar, me chama — pediu Corte Seco.',
   '— Quando tiver um lugar, eu aviso quem decide a missão — respondeu Grilo. — Você ainda tem uma conversa com a Medicina antes dessa.'
  ]},
  {title:'V — A porta era de puxar',paras:[
   'Na saída da área de avaliação, Corte Seco parou diante de uma porta comum. A placa dizia PUXE. Ele manteve a mão perto da maçaneta por tempo suficiente para o colega perceber.',
   '— Tá esperando o quê?',
   '— Ela abrir.',
   '— Essa é de puxar.',
   'O soldado olhou a placa, puxou a folha e deu passagem. A pausa tinha sido um hábito procurando uma confirmação que já não aparecia no visor. O flanco reclamou quando girou o corpo depressa demais.',
   '— Minha carreira acabou.',
   '— Acabou nada. Agora você entra no prédio sem mandar orçamento antes.',
   'Os dois seguiram pelo corredor num ritmo que os ferimentos permitiam. A arma não voltou da oficina, a escala não recebeu uma alta e o arquivo da maleta continuou aberto. Mesmo assim, a conversa conseguiu ficar leve por alguns metros.',
   'Atrás deles, a porta fechou inteira. Pela primeira vez naquela semana, ninguém precisou explicar isso à manutenção.'
  ]}
 ]
};
csRecoveryStory.reading=Math.ceil(csRecoveryStory.chapters.flatMap(c=>c.paras).join(' ').split(/\s+/).length/180)+' min de leitura';
chronicleRecords.push(csRecoveryStory);

function csAfterReportNote(){return `<section class="entity-conduct"><h2>Acompanhamento / quatro detidos e um clipe anterior</h2><p>As entrevistas individuais e a análise posterior do tablet apreendido estão no ENT-CS-02. Há um trecho correspondente a um ensaio de mobilidade anterior; sua origem e o momento em que Contratempo teria assistido continuam em apuração. LHA-03 não foi recuperada.</p>${csAfterCustodyNote()}${islandFigure('corte-seco-captura-077.webp','Os quatro detidos do INC-077 sob custódia de Resenhinhos, com atendimento do ferido na perna','RECONSTITUIÇÃO COMPLEMENTAR / Os mesmos quatro detidos, durante a custódia no entreposto. Nenhuma nova captura ou lesão é acrescentada ao balanço.')}${csAfterLinks()}</section>`;}
const csAfterMissionLinksBase=corteSecoMissionLinks;
corteSecoMissionLinks=function(){return csAfterMissionLinksBase()+csAfterLinks();};
const csAfterIncidentBase=incidentPage;
incidentPage=function(route){const html=csAfterIncidentBase(route);return route==='inc-077'?html.replace('<div class="document-end">',csAfterReportNote()+'<div class="document-end">'):html;};
const csAfterGriloBase=griloDossier;
griloDossier=function(){return csAfterGriloBase().replace('<div class="document-end">','<section class="entity-conduct"><h2>ENT-CS-02 / quatro versões</h2><p>Grilo conduz as entrevistas convencionais dos quatro detidos do INC-077, comparando cada relato com o clipe e o papel apreendidos. Não usa Six Seven nem trata as respostas como leitura direta de memória. A origem da gravação e o destino de LHA-03 permanecem desconhecidos.</p>'+csAfterLinks()+'</section><div class="document-end">');};

timelineThreads.push({title:'Depois do INC-077 / quatro versões e uma porta inteira',people:['Soldado Corte Seco','Investigador Grilo','Dr. Bovas','Camera Man'],groups:['Resenhinhos','Inteligência Anômala','Frente da Ruptura'],events:[
 {when:'Recepção e sessões posteriores',title:'Os quatro capturados são ouvidos',text:'DET-077-01 a04 declaram os indicativos Leme, Dobra, Rebite e Lastro. Quatro custodiados mantidos, um ainda acompanhado pelo ferimento na perna. Contratempo continua fugitivo.',links:[['ent-cs-02','Entrevistas e identificação'],['inc-077','Balanço original']]},
 {when:'Comparação do material apreendido',title:'Um clipe anterior, outro ângulo',text:'Um tablet apreendido guarda trecho correspondente ao ensaio T-CS-04, anterior à missão. Camera Man compara registros e Bovas avalia o movimento. Origem e circulação do arquivo seguem abertas; a alegação sobre Contratempo não vira filmagem de briefing.',links:[['inv-lha03','Fontes e pendências']]},
 {when:'Durante o afastamento',title:'Recuperação sem nova escala',text:'Corte Seco e o Resenhinho lesionado continuam em acompanhamento. A Mortalha-CS e a espada aguardam revisão, sem alta automática ou nova missão. A marca R-43 ainda não identifica o destino da maleta.',links:[['cron-cot-cs-001','Ler A porta era de puxar'],['soldado-corte-seco','Ficha do soldado']]}
]});

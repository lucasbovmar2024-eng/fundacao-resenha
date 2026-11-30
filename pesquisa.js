/* Approved research has its own registry; planned losses are not unplanned incidents. */
const researchProtocol={
 id:'protocolo-1313-01',code:'PR-1313-01',name:'Baixa de Patrimônio',
 status:'AUTORIZADO / REVISÃO APÓS PRIMEIRA EXECUÇÃO',
 objective:'Observar o reservatório intermediário associado à transferência de água de SCP-1313 durante uma janela de contrafluxo após alimentação. O procedimento busca informação de procedência e passagem; não produz amnésticos ou uma substância universal de contenção.',
 hypothesis:'A alimentação com um organismo humano vivo pode prolongar a divergência entre a água do tanque e o percurso aparente da entidade. O sujeito serve como marcador de travessia. A hipótese foi aprovada antes de alternativas não humanas terem sido esgotadas.',
 authority:'Diretoria autoriza a perda prevista. Bovas assume a validação científica. O supervisor aquático conduz o ciclo; os Resenhinhos mantêm a área seca e a custódia até a entrega. Camera Man preserva os registros. Joana não participa desta execução.',
 stages:[
  ['Autorização','Conferir a requisição de pesquisa, a disponibilidade de um Classe D adulto e o isolamento dos setores adjacentes. A perda de um sujeito faz parte da dotação aprovada, não de uma fuga de contenção.'],
  ['Linha de base','Comparar o tanque, o volume de reserva e os dois registros de imagem. Marcas da aparelhagem e do sujeito identificam o que pertence à instalação. O corpo completo do Megaladron não tem posição física garantida pelo sonar.'],
  ['Entrega','Conduzir o Classe D ao acesso de serviço já separado da galeria seca. Informar tarefas simples de observação. O despacho interno não prevê recuperação do sujeito após o início da alimentação. A informação fornecida a ele não inclui esse despacho.'],
  ['Janela de contrafluxo','Manter o registro remoto do percurso e recolher no circuito de reserva somente o que retornar. A ocorrência de imagem útil após a alimentação é a hipótese em teste; não há garantia de abertura ou duração da passagem.'],
  ['Encerramento e baixa','Conferir a posição da entidade e o nível da água. Preservar os dados, separar o material de retorno e encerrar a matrícula operacional do sujeito perdido. A equipe não entra na água para recuperar o corpo.'],
  ['Validação','Comparar o registro com fontes externas independentes. Uma leitura sugestiva não se torna localização confirmada por constar no relatório. A direção decide novas alocações após a análise do resultado.']
 ],
 abort:[
  'Movimento de água para fora do perímetro isolado: suspender nova entrega, retirar a equipe e executar o Plano B da T-1313.',
  'Perda da capacidade de conferir a posição da entidade ou a galeria seca: interromper a coleta e manter o isolamento.',
  'Falha de registro antes da entrega: não iniciar outro ciclo até restabelecer a instrumentação.',
  'Pedidos de retirada do Classe D e perda do seu sinal não constituem, por si, critérios de interrupção após a entrega. O despacho preserva a coleta enquanto a equipe e a instalação estiverem fora do risco definido.'
 ],
 assessment:'A primeira execução produziu um registro utilizável e terminou com a morte de D-028. Não provou que o sacrifício humano seja indispensável, que a janela sempre se abra ou que cada perda traga informação nova. A direção manteve a autorização do protocolo e aprovou a preparação de outro ciclo. Nenhuma segunda execução está registrada.'
};
const researchExecution={
 id:'exp-1313-001',code:'EXP-1313-001',title:'A janela de retorno',
 subject:'D-028 / adulto / identidade civil omitida no extrato público',
 result:'OBJETIVO PARCIALMENTE ATINGIDO / UMA PERDA PREVISTA',
 phases:[
  ['Antes da entrega','D-028 foi retirado da custódia para um procedimento descrito a ele como observação de passagem. A ordem interna já previa a alimentação de SCP-1313 e a perda do sujeito. O recebimento foi assinado pelo setor aquático.'],
  ['Acesso de serviço','A entidade interrompeu as voltas ao perceber o sujeito junto à água. O supervisor manteve o registro. D-028 recebeu a ordem de descrever o que visse além do fundo aparente.'],
  ['Alimentação','A corrente arrastou D-028 para a boca. Ele pediu retirada pelo comunicador. O pedido foi ouvido no controle e anotado; a entrega não foi revertida. A entidade o consumiu. A imagem do sujeito deixou de existir como enquadramento identificável e a equipe manteve a coleta.'],
  ['Contrafluxo','Após a alimentação, o circuito de reserva recebeu água incompatível com o abastecimento local. Uma câmera do percurso transmitiu 23 segundos de um corredor submerso com um balcão, uma placa de setor e três marcas consecutivas numa parede. O local retomava elementos do REG-T1313-04, mas não demonstrava que fosse o mesmo corredor.'],
  ['Validação','A placa e as três marcas foram comparadas a uma planta de manutenção de um reservatório de serviço desativado ligado ao clube do INC-053. Uma inspeção externa de superfície confirmou a identificação do setor, não a posição do corredor submerso. A água do tanque e a imagem continuam sem percurso físico inteiramente mapeado.'],
  ['Fechamento','D-028 foi registrado como morto durante o consumo. Nenhum corpo foi recuperado. Não houve outra baixa ou ferimento na equipe. O despacho manteve a expressão perda prevista e encaminhou uma requisição de substituição.']
 ],
 transcript:[
  ['D-028','Era só para olhar o fundo?'],
  ['Supervisor aquático','Descreva a passagem quando aparecer.'],
  ['D-028','Tem alguma coisa puxando.'],
  ['Controle','Posição de SCP-1313 confirmada. Manter registro.'],
  ['D-028','Eu não consigo voltar. Puxa daqui.'],
  ['Supervisor aquático','Pedido de retirada registrado.'],
  ['D-028','Registrado não. Me tira.'],
  ['Bovas','A corrente ainda está dentro do setor isolado. Continuar a coleta.'],
  ['Registro','A alimentação prossegue. D-028 deixa de responder.'],
  ['Camera Man','Contrafluxo no retorno. A imagem mudou.'],
  ['Bovas','Preserva essa sequência. Não substitui pela câmera do tanque.'],
  ['Registro','Vinte e três segundos de imagem utilizável. Nenhum procedimento de resgate foi acionado.']
 ],
 conclusion:'A morte foi prevista, autorizada e consumada. O registro não a atribui a falha de equipamento ou iniciativa da entidade fora do teste. O ganho foi uma correspondência verificável de setor e uma janela de imagem; a necessidade de empregar outro ser humano permanece não demonstrada.'
};

function researchLinks(){return `<p><a class="file-link" href="#protocolo-1313-01">PR-1313-01 / BAIXA DE PATRIMÔNIO ↗</a> · <a class="file-link" href="#exp-1313-001">PRIMEIRA EXECUÇÃO ↗</a> · <a class="file-link" href="#cron-exp-001">CONTO / A VIA QUE FICOU NO BALCÃO ↗</a></p>`;}
function researchRelated(route){
 const notes={
  'scp-1313':'Após os REG-T1313-04/05 e o INC-057, a Fundação autorizou uma pesquisa de passagem durante a alimentação. EXP-1313-001 terminou com a morte prevista de D-028 e 23 segundos de imagem de retorno. O dado orientou uma correspondência externa de setor; não localizou todo o reservatório intermediário. A pesquisa não constitui requisito de contenção e não altera a classe Keter.',
  'dr-bovas':'Bovas validou o objetivo científico de PR-1313-01 e mandou manter a coleta após o pedido de retirada de D-028. A morte constava da autorização. O resultado parcial foi encaminhado para justificar a preparação de outro ciclo; nenhuma segunda execução foi registrada.',
  'camera-man':'Camera Man preservou separadamente o registro do tanque e os 23 segundos do contrafluxo. O arquivo contém o pedido de retirada de D-028 e a ordem de continuar. Não houve resgate, edição para esconder a perda ou falha técnica que explique a morte.',
  'resenhinhos':'Os Resenhinhos mantiveram a área seca e entregaram D-028 ao setor aquático conforme a ordem autorizada. Não entraram no tanque. Não houve confronto, feridos na equipe ou tentativa de resgate.',
  'classe-d':'D-028, adulto sob custódia, foi alocado ao PR-1313-01 e morreu consumido pelo Megaladron na primeira execução. Seu pedido de retirada foi registrado sem suspensão. O setor encerrou a matrícula e solicitou substituição. D-014 não participou desta pesquisa.'
 };
 return notes[route]?`<section class="entity-conduct"><div class="eyebrow">PESQUISA AUTORIZADA / PR-1313-01</div><h2>Baixa de Patrimônio</h2><p>${notes[route]}</p>${researchLinks()}</section>`:'';
}
function researchDirectory(){return `${crumb('PESQUISA / EXPERIMENTOS E PROTOCOLOS')}<div class="eyebrow">DIREÇÃO CIENTÍFICA / ARQUIVO DE PESQUISA</div><h1>Experimentos<br>e protocolos</h1><p class="intro">Objetivos autorizados, execuções e resultados. Uma perda prevista pode ser registrada como procedimento satisfatório.</p><div class="incident-counts"><span><b>03</b> protocolos</span><span><b>02</b> execuções registradas</span><span><b>01</b> Classe D morto</span><span><b>02</b> Classes D retidos no SCP-0303</span></div><div class="warning"><b>DISTINÇÃO DO ARQUIVO:</b> as execuções registradas foram autorizadas. Mortes e retenções de pesquisa têm registro próprio; dados obtidos não significam retorno das cobaias. Acidentes, fugas e falhas operacionais continuam no arquivo de incidentes.</div><a class="file-card" href="#protocolo-1313-01"><div class="file-photo"><img src="tanque-1313-ocupado.webp" alt="Imagem de referência do Megaladron na unidade aquática" loading="lazy"></div><div class="card-body"><div class="card-id">PR-1313-01 / SCP-1313</div><h2>Baixa de Patrimônio</h2><span class="tag red">PERDA HUMANA AUTORIZADA</span><p>Observar o lado de lá durante a alimentação. O primeiro ciclo forneceu uma imagem de 23 segundos. O formulário já previa a substituição do sujeito.</p><span class="file-link">CONSULTAR PROTOCOLO ↗</span></div></a>${researchLinks()}${quorumResearchCard()}${obraResearchCard()}<div class="document-end">FIM DO ÍNDICE / <a href="#classe-d">PROGRAMA CLASSE-D ↗</a></div>`;}
function researchProtocolPage(){const p=researchProtocol;return `${crumb('PESQUISA / '+p.code)}<article><div class="eyebrow">${p.code} / PROCEDIMENTO AUTORIZADO</div><h1>${p.name}</h1><span class="tag red">${p.status}</span><p class="intro">O sujeito entra no protocolo como dotação. A saída dele não faz parte do objetivo.</p><h2>01 / Objetivo e hipótese</h2><p>${p.objective}</p><p>${p.hypothesis}</p><h2>02 / Autoridade e responsabilidade</h2><p>${p.authority}</p><div class="warning">Este é um procedimento de pesquisa exploratória. O funcionamento da T-1313 não exige sacrifícios humanos. A autorização da direção não demonstra necessidade científica nem garante repetibilidade.</div><h2>03 / Etapas previstas</h2>${p.stages.map(([title,text],i)=>`<section class="entity-conduct"><div class="eyebrow">ETAPA ${String(i+1).padStart(2,'0')}</div><h3>${title}</h3><p>${text}</p></section>`).join('')}<h2>04 / Critérios de interrupção</h2><ul>${p.abort.map(x=>`<li>${x}</li>`).join('')}</ul><h2>05 / Revisão após execução</h2><p>${p.assessment}</p><h2>06 / O que o resultado não autoriza concluir</h2><p>A pista revelou um setor, sem explicar a origem da criatura ou todo o caminho do outro lado. O atendente ouvido por Grilo continua sem identificação. O Megaladron permanece no tanque com sua alimentação usual; o sacrifício humano não foi demonstrado como necessário à contenção.</p>${researchLinks()}<p><a class="file-link" href="#scp-1313">DOSSIÊ DO MEGALADRON ↗</a> · <a class="file-link" href="#pesquisa">TODOS OS PROTOCOLOS ↗</a></p></article>`;}
function researchExecutionPage(){const r=researchExecution;return `${crumb('PESQUISA / '+r.code)}<article><div class="eyebrow">${r.code} / EXECUÇÃO DE PR-1313-01</div><h1>${r.title}</h1><span class="tag red">${r.result}</span><p class="intro">${r.subject}</p><h2>01 / Registro da execução</h2>${r.phases.map(([title,text])=>`<h3>${title}</h3><p>${text}</p>`).join('')}<h2>02 / Comunicação preservada</h2><blockquote>${r.transcript.map(([name,line])=>`<p><b>${name}</b> — ${line}</p>`).join('')}</blockquote><h2>03 / Resultado e destinação</h2><p>${r.conclusion}</p><ul><li>Uma morte confirmada: D-028. Corpo não recuperado.</li><li>Nenhum outro morto ou ferido na execução.</li><li>Vinte e três segundos de imagem utilizável e uma correspondência externa parcial de setor.</li><li>Próximo ciclo em preparação; não executado neste registro.</li></ul><h2>04 / Despacho da direção</h2><blockquote>Resultado aproveitável. Manter o protocolo autorizado. Separar a validação da hipótese da disponibilidade de pessoal. Encaminhar nova requisição.</blockquote><p>A requisição de substituição foi aberta antes da conclusão da análise do corredor.</p>${researchLinks()}<div class="document-end">FIM DA EXECUÇÃO / <a href="#pesquisa">ARQUIVO DE PESQUISA ↑</a></div></article>`;}

const researchStory={
 id:'exp-001',title:'A via que ficou no balcão',subtitle:'D-028 assinou o recebimento da roupa. A outra assinatura já estava no processo.',
 kind:'pesquisa',topic:'pesquisa',group:'interno',category:'Pesquisa autorizada',archiveReference:'EXP-1313-001',reading:'7 min de leitura',
 cover:'tanque-1313-ocupado.webp',coverAlt:'Imagem de referência do Megaladron no tanque, observado da galeria seca',
 coverCaption:'Reconstituição anterior da T-1313, usada como referência de ambiente. Não é uma fotografia da execução.',
 summary:'Um Classe D recebe instruções para observar uma passagem. No controle, sua perda já foi autorizada. Um conto da primeira execução do Protocolo Baixa de Patrimônio.',
 notice:'Conto fictício de uma execução deliberadamente letal com um Classe D adulto. O registro técnico é EXP-1313-001, não um novo incidente. D-014 e Joana não participam.',
 relatedLinks:[['protocolo-1313-01','Protocolo Baixa de Patrimônio'],['exp-1313-001','Execução e resultado'],['scp-1313','Dossiê do Megaladron'],['classe-d','Programa de Desresenha']],
 chapters:[
  {title:'I — Material entregue',paras:[
   'O homem do balcão não perguntou se a roupa servia. Pediu que D-028 abrisse os braços, conferiu o número no peito e marcou a primeira linha. O tecido laranja estava seco e tinha cheiro de armário fechado. Na manga havia uma dobra mais clara, deixada por alguém que a usara antes.',
   'D-028 perguntou se era para entrar na água. O homem virou a prancheta para a outra assinatura. Ainda não. Primeiro precisava confirmar que tinha recebido a roupa. Ele procurou um campo com as instruções. Havia uma lista de peças, uma matrícula e dois quadrados para assinalar. Completo. Incompleto.',
   'Assinou completo. O homem separou uma via e deixou a outra no balcão. Quando D-028 estendeu a mão para recebê-la, ele já estava apontando a porta da escolta. A via do custodiado era o nome que o formulário dava à folha; ninguém havia estabelecido que ela precisasse ficar com o custodiado.',
   'Os dois Resenhinhos esperavam no corredor. Capacetes fechados, pescoços cobertos, o sorriso pintado acima do equipamento. Um deles olhou a matrícula antes de abrir a passagem. O outro conferiu que o homem do balcão havia assinado a entrega. Nenhum quis saber o nome que D-028 usava antes daquele número.',
   'Na pasta, o despacho tinha sido aprovado no turno anterior. Uma perda prevista. Era uma linha curta. Cabia ao lado do espaço reservado à reposição.'
  ]},
  {title:'II — O tanque',paras:[
   'D-028 ouviu a água antes de ver o vidro. Esperava um laboratório com uma mesa. Encontrou uma galeria acima de um tanque e o som grave de uma corrente que não parecia caber no prédio. Havia luz suficiente para enxergar o fundo, mas a sombra abaixo da barbatana continuava descendo depois dele.',
   'A cabeça apareceu junto à janela. Um rosto barbado, olhos atentos e uma boca que tornava difícil olhar para o restante. O Megaladron passou devagar e virou de lado, como se estivesse conferindo uma entrega. D-028 recuou. A escolta deixou que recuasse até a marca no piso, depois mandou que permanecesse nela.',
   'O supervisor aquático falou pelo interfone. Disse que a tarefa era observar a passagem. D-028 perguntou o que precisava fazer para terminar. Descrever o que aparecesse. Perguntou como voltaria. O supervisor pediu que confirmasse se conseguia ouvi-lo.',
   'Na sala de controle, Bovas comparava a água do tanque à reserva. Camera Man mantinha os dois quadros abertos em canais separados. Uma discrepância entre eles era justamente o que procuravam. A voz de D-028 entrou no registro junto do número do lote e da conferência do nível.',
   'O Megaladron voltou à superfície. “Essa visita vem com papel?” O supervisor não respondeu à entidade. Pediu à custódia que confirmasse o recebimento. O Resenhinho junto à porta leu a matrícula. A partir daquele ponto, o setor aquático respondia pela movimentação.'
  ]},
  {title:'III — O acesso de serviço',paras:[
   'A galeria seca ficou para trás quando o conduziram ao acesso de serviço. D-028 olhou por cima do ombro. O soldado permanecia do lado de fora, com os dois pés na faixa sem água. O supervisor pediu que descrevesse a parede. Ele disse cinza. Perguntaram se havia alguma marca. Ele disse que não.',
   'A água começou a correr na direção errada. D-028 sentiu a roupa apertar contra as pernas e procurou apoio na parede. Não encontrou a mesma distância que tinha visto ao entrar. O fundo parecia se afastar sob seus pés. A cabeça barbada ficou visível onde deveria existir apenas concreto.',
   '“Tem alguma coisa puxando.” Ninguém o contradisse. No controle, a posição da entidade tinha sido confirmada. Bovas pediu que mantivessem a imagem. D-028 ouviu a ordem como uma resposta a outra pessoa e repetiu o que estava acontecendo. Dessa vez pediu que o tirassem.',
   'O supervisor disse que o pedido estava registrado. D-028 levantou um braço para o vidro. A mão bateu numa superfície que parecia estar mais longe. Conseguiu ver um dos soldados na galeria seca. O capacete se moveu para acompanhá-lo. O soldado não abriu a passagem.',
   '“Registrado não. Me tira.” O rosto do Megaladron ocupou o espaço entre ele e a luz. A corrente o virou de lado. O primeiro impacto lhe tirou o ar. Ele ainda tentou prender os dedos na borda do acesso, mas foi arrastado antes de firmar a mão.',
   'Os dentes atravessaram o tecido na altura do ombro. D-028 sentiu a pressão antes de conseguir reconhecer a dor. O braço parou de acompanhar o movimento do corpo. Ele gritou no comunicador, com a voz quebrada pela água, e o controle recebeu o som junto de uma imagem instável do teto.',
   '“A corrente ainda está dentro do setor isolado”, disse Bovas. “Continuar a coleta.” D-028 não soube se o doutor tinha ouvido o grito. O registro demonstra que tinha: a fala veio depois, no mesmo canal aberto.',
   'A boca se fechou novamente. O corpo deixou de oferecer resistência à corrente. A última imagem identificável foi a manga laranja passando diante da lente. Não houve ordem de resgate. O silêncio do sujeito abriu espaço para a leitura dos instrumentos.'
  ]},
  {title:'IV — Vinte e três segundos',paras:[
   'A água chegou à reserva depois que D-028 deixou de responder. Camera Man viu o quadro mudar e chamou a atenção para o canal de percurso. A câmera mostrava um corredor submerso, um balcão e uma placa inclinada. Não havia corpo no enquadramento.',
   'Bovas pediu que preservasse a sequência sem substituir a câmera do tanque. Na outra imagem, a barbatana continuava circulando. A presença do Megaladron na unidade não explicava a distância aparente do corredor. A divergência foi marcada como parte do resultado.',
   'Três marcas atravessavam a parede ao lado da placa. O supervisor tentou ler as letras. A primeira leitura estava errada. Camera Man voltou alguns quadros e anotou o ponto em que a placa ficava mais nítida. Aos vinte e três segundos, a imagem deixou de mostrar o corredor e voltou ao circuito de reserva.',
   'O Megaladron ergueu a cabeça. “Agora vão achar a espreguiçadeira?” Ninguém respondeu de imediato. O supervisor ainda procurava a matrícula do sujeito na tela do controle. O campo de estado exigia atualização antes de permitir o encerramento do lote.',
   'Bovas solicitou a planta de manutenção do clube. Em nenhum momento afirmou ter provado que precisavam de uma pessoa para conseguir aquela imagem. A dúvida continuava aberta. A autorização para perder outra pessoa também.'
  ]},
  {title:'V — Resultado aproveitável',paras:[
   'A comparação encontrou um setor de reservatório de serviço desativado. A placa coincidia, e as três marcas apareciam num desenho antigo de manutenção. Uma inspeção de superfície confirmou qual estrutura o desenho representava. Não encontrou o balcão nem permitiu explicar por que o corredor aparecera sob o tanque.',
   'O ganho era limitado, mas real. A direção recebeu a identificação do setor como avanço de procedência. O relatório preservou a hipótese não demonstrada e a ausência de repetição. Essas ressalvas não impediram a aprovação de preparação do próximo ciclo.',
   'O supervisor tentou fechar a matrícula de D-028 como não recuperado. O sistema exigiu uma categoria mais específica. Consumo observado. Confirmado. Perda prevista. Assinalou as três opções. Não havia um campo para a diferença entre o pedido de retirada e a resposta que dera.',
   'Camera Man preservou a gravação inteira. A ordem de continuar permanecia logo depois do grito. O documento que autorizava o procedimento tinha sido assinado antes dos dois. Nenhum arquivo precisou ser adulterado para tornar a execução aceitável à direção.',
   'No balcão da custódia, a via de D-028 continuava debaixo de outra prancheta. Um funcionário procurou a assinatura de entrega, conferiu a baixa e grampeou a requisição seguinte. A próxima roupa ainda não tinha sido separada.',
   'O resultado dizia satisfatório. O homem que assinara a primeira folha não voltaria para ler a última.'
  ]}
 ]
};
chronicleRecords.push(researchStory);
timelineThreads.push({title:'PR-1313-01 / Baixa de Patrimônio',people:['SCP-1313 / Megaladron','D-028 / Classe D','Dr. Bovas','Camera Man'],groups:['Pesquisa / setor aquático','Resenhinhos (MTF-R)','Pessoal Classe-D'],events:[
 {when:'Após REG-T1313-04/05 e INC-057',title:'Autorização de pesquisa letal',text:'A direção autoriza a entrega de um Classe D adulto para observar uma possível janela de retorno durante a alimentação. Alternativas não humanas não foram esgotadas.',links:[['protocolo-1313-01','Protocolo aprovado']]},
 {when:'EXP-1313-001',title:'Uma perda prevista',text:'D-028 é consumido. O pedido de retirada é registrado sem interrupção. A coleta fornece 23 segundos de imagem; nenhuma outra baixa ou ferimento ocorre.',links:[['exp-1313-001','Registro completo'],['cron-exp-001','A via que ficou no balcão']]},
 {when:'Após validação parcial',title:'Preparar outro ciclo',text:'Uma correspondência externa de setor é confirmada, sem mapeamento completo da passagem. A direção mantém a autorização. Nenhuma segunda execução foi registrada.',links:[['pesquisa','Arquivo de pesquisa'],['scp-1313','Dossiê atualizado']]}
]});

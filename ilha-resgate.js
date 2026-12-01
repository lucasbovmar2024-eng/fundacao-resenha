/* INC-072: missão posterior à Contramaré e à integração de Abnete. */
const rescue072={
 code:'INC-072',title:'Uma criança. O resto que espere.',
 route:'ilha-0707-resgate',comic:'ilha-0707-hq',story:'cron-0707-003',
 cover:'scp-0707-resgate-combate.webp',exit:'scp-0707-resgate-retirada.webp',
 pages:['scp-0707-resgate-hq-01.webp','scp-0707-resgate-hq-02.webp'],
 duration:'47 minutos em terra',neutralizations:61,
 balance:'Uma criança retirada viva; três integrantes de campo retornaram. Zero mortos e zero novos desaparecidos nesta missão. Dois feridos leves: Bovas e Argatha. Abnete voltou com exaustão, sem lesão detectada na avaliação inicial.'
};
const rescue072Phases=[
 ['Antes do desembarque / sinal inesperado','Um drone da Z-707 registra uma criança na plataforma de um abrigo de observação costeiro desativado. Dois ângulos mostram movimentos espontâneos; a criança responde ao alto-falante. O acesso por terra está cercado e a plataforma não permite retirada aérea segura. A Central BR autoriza oralmente uma extração de emergência. O despacho escrito chega depois da saída.'],
 ['H+00 a H+12 / abrir a pedreira','Bovas, Abnete e Argatha desembarcam numa enseada de basalto no setor leste, fora da Contramaré e da bacia central. A equipe marítima mantém recepção fora da faixa de ataque. Abnete toca a hematita trazida da BR-67 em H+04 e assume a forma mineral. Patapim e Sahur fecham flancos; blocos e lâmina derrubam as primeiras ondas de Cortadores.'],
 ['H+12 a H+23 / alcançar o abrigo','Abnete usa somente basalto exposto e blocos soltos para formar anteparos e quebrar cargas. Argatha protege a aproximação e a entrada. Sahur é dispensado em H+18; Cappuccino Assassino ocupa seu lugar, corta o laço metálico na porta e é dispensado em H+23. A criança é encontrada responsiva, com sede e escoriações superficiais antigas.'],
 ['H+23 a H+34 / tirar o bloqueio do caminho','Uma carga de Bastião entorta a borda do escudo de Argatha. Abnete constrói uma rampa lateral e desvia o corpo pelo impacto de uma laje, sem manipular a carapaça. Bovas mantém a criança atrás de cobertura e manifesta Lirilì em H+32: uma única lentidão de cinco segundos num trecho separado dos aliados. Argatha sai do arco da carga. Lirilì termina em seguida.'],
 ['H+34 a H+47 / voltar com quatro','Patapim é encerrado em H+34. Tralalero aparece em H+36 para manter acessível o cabo de atracação e afastar obstáculos leves na água. Abnete encaixa uma passarela curta sobre apoios de pedra já existentes. Bovas carrega a criança; Argatha guarda a retaguarda. Os quatro deixam a faixa terrestre em H+47. Abnete reverte a bordo em H+48, após 44 minutos de transformação, e Tralalero é dispensado.']
];
const rescue072Incident={
 id:'INC-072',title:'Uma criança. O resto que espere.',group:'externo',severity:'alta',
 location:'Setor costeiro leste de SCP-0707 / pedreira de basalto e abrigo desativado / cenário fictício',
 period:'Após o acompanhamento do INC-071 e a integração de Abnete / 47 minutos em terra',
 status:'ENCERRADO / CRIANÇA RESGATADA; ORIGEM EM INVESTIGAÇÃO',
 people:[['Dr. Bovas / invocações','dr-bovas'],['Dr. Abnete / geomateriais','dr-abnete'],['Soldado de Argatha / proteção da retirada','soldado-argatha'],['SCP-0707 / local','scp-0707'],['Camera Man / arquivo remoto','camera-man']],
 summary:'Um drone localizou uma criança desconhecida num abrigo costeiro cercado por necrofauna. Bovas, Abnete e o Soldado de Argatha entraram para recuperá-la. A intervenção destruiu ou imobilizou dezenas de contatos no corredor de resgate, sem tentar tomar a ilha. A criança e os três participantes saíram vivos. Não foi esclarecido como ela chegou a uma área interditada.',
 conflict:'A rota curta concentrava Cortadores e formas pesadas entre dois paredões. O trio precisava atravessar, abrir o abrigo e trazer uma pessoa que não conseguiria correr no mesmo ritmo. A destruição local produzia espaço; fibras e novos contatos voltavam a ocupar o caminho atrás deles.',
 failure:'A câmera fixa do abrigo estava indisponível desde uma avaria anterior. A vigilância remota não cobria continuamente a plataforma e não registrou a chegada da criança. O cerco era parcial antes do incidente e continua parcial. Nenhum funcionário foi responsabilizado por um ingresso cuja origem ainda não foi demonstrada.',
 sequence:rescue072Phases.map(([a,b])=>a+': '+b).join('\n\n'),
 impacts:[
  rescue072.balance,
  'Bovas: corte superficial no braço esquerdo por fragmento de rocha em H+29. Argatha: contusão no ombro esquerdo no impacto do Bastião em H+27. Tratamento e repouso prescritos; sem liberação automática para outra missão.',
  '61 registros de neutralização local: 54 Cortadores (F01), 4 Bastiões (F02), 2 Porta-Lâminas (F04) e 1 Tambor (F05). Há possível repetição de corpos; não é censo de indivíduos nem prova de mortes permanentes.',
  'Escudo do Limiar com borda entortada, duas placas da Armadura de Vigília danificadas, um sensor de campo perdido e parte do abrigo comprometida. Lâmina preservada; nenhuma nova arma foi incorporada.',
  'Pico de duas invocações simultâneas. Cinco tipos empregados em momentos diferentes: Patapim, Sahur, Cappuccino Assassino, Lirilì e Tralalero. Não houve uso do Ofício ou manifestação comprovada do Demiurgo.',
  'Criança sob cuidado médico e proteção temporária, identificada apenas como CR-072 no registro reservado. Isso não é uma matrícula Classe-D nem classificação SCP. Nome, responsáveis e meio de chegada seguem desconhecidos.',
  'Sem entrada na Gruta da Contramaré, contato com F11 ou aproximação a C-0. Os dois desaparecidos do INC-070 permanecem desaparecidos. Nenhuma perda anterior foi resolvida por este resgate.'
 ],
 demonstration:'O trio abriu uma faixa curta com força mineral, proteção de passagem e invocações complementares. A violência do avanço permitiu uma retirada urgente; não interrompeu a atividade da ilha. Abnete moveu matéria mineral comum disponível em alcance local, sem controlar a Trama ou minérios dentro das criaturas.',
 dialogue:[['Arquivo remoto','A criança respondeu. A plataforma está cercada.'],['Bovas','Central, solicito extração imediata. Três em terra, recepção no mar.'],['Central BR','Extração autorizada. Sem desvio para pesquisa ou captura.'],['Abnete','Pega a amostra de hematita. Hoje o jaleco vai sair caro.'],['Argatha','Eu seguro a volta.'],['Criança','Vocês são professores?'],['Bovas','Hoje é excursão ao contrário.'],['Abnete','A ilha continua fabricando problema. Já pegamos o nosso passageiro.'],['Bovas','Então acabou o expediente dela com a gente.']],
 outcome:rescue072.balance+'\n\nA criança foi recebida por Medicina em área de observação separada do material da ilha. Não há demonstração inicial de alteração anômala ou imunidade. A entrevista será gradual; a pergunta sobre a porta não foi tomada como prova de outro ocupante.\n\nA porta tinha um laço metálico fechado por fora quando a equipe chegou. O laço foi recolhido, sem autor identificado. A criança perguntou quem o havia colocado. Os registros disponíveis não respondem. A Central BR ampliou a revisão de imagens e manteve o cerco. A origem da criança, o tempo de permanência e a sequência que levou ao fechamento seguem em aberto.'
};
incidentReports.push(rescue072Incident);

const rescue072Story={
 id:'0707-003',title:'A ilha ficou para depois',subtitle:'Três adultos e uma autorização que chegou depois',incident:'INC-072',group:'externo',category:'Resgate • Bovas, Abnete e Argatha',
 cover:rescue072.cover,coverAlt:'Bovas com Patapim, Abnete de corpo mineral e Argatha abrindo caminho entre dinossauros necromorfos na costa',
 coverCaption:'Reconstituição ilustrativa do corredor de resgate. A destruição dos contatos não encerrou a atividade de SCP-0707.',
 summary:'Uma criança aparece onde não deveria haver civis. Bovas chama Abnete e Argatha. Em quarenta e sete minutos, o trio transforma uma trilha de dinossauros necromorfos num caminho de volta.',
 notice:'Crônica ficcional do INC-072, posterior à Contramaré. Combate intenso contra criaturas. Diálogos e movimentos são reconstrução narrativa; o balanço oficial permanece no relatório. A identidade da criança não é revelada.',
 relatedLinks:[['ilha-0707-hq','Ler o quadrinho em duas páginas'],['ilha-0707-resgate','Operação e galeria'],['dr-bovas','Bovas'],['dr-abnete','Abnete'],['soldado-argatha','Argatha'],['scp-0707','Ilha da Carcaça Viva']],
 chapters:[
  {title:'I — O movimento que não estava na lista',paras:[
   'A primeira imagem parecia um pedaço de lona laranja preso à grade. Camera Man pediu ao operador que voltasse a câmera. A lona recuou, levantou uma mão e desapareceu atrás da porta do abrigo.',
   'Era uma criança. Tinha botas amarelas, cabelo escuro e os dois braços inteiros agarrados ao corrimão. Embaixo da plataforma, três Cortadores raspavam as lâminas no metal. Um deles já alcançava o primeiro degrau.',
   'O alto-falante do drone estalou. A criança virou a cabeça. Quando pediram que levantasse a mão outra vez, levantou. Não havia nome correspondente nas listas do cerco, nos embarques ou nas equipes perdidas. Também não havia um caminho filmado até aquela porta.',
   'Bovas assistiu ao trecho de pé. Ao lado dele, Abnete ainda segurava um copo de café. O Soldado de Argatha estava sendo chamado para acompanhar uma inspeção, e recebeu uma imagem muito diferente da que esperava.',
   '— Eu preciso que aproxime — disse Bovas.',
   '— A imagem ou o barco? — perguntou Camera Man.',
   'Bovas já estava discando para a Central. A criança se abaixou quando uma lâmina atravessou o corrimão. O pedido de emergência saiu com o local, os meios disponíveis e uma prioridade única: tirar aquela pessoa dali.',
   'A autorização veio por voz antes do embarque. O documento escrito chegaria depois. Argatha conferiu a correia do escudo; Abnete pousou o café sem beber.',
   '— Três pessoas para buscar uma? — perguntou o operador de recepção.',
   '— Se voltar quatro, a conta está boa — respondeu Abnete.'
  ]},
  {title:'II — A pedreira aprende um nome novo',paras:[
   'Eles desembarcaram no setor leste, longe da entrada da Contramaré. Dois paredões conduziam ao abrigo. O chão tinha blocos de basalto partidos, trechos de fibra escura e marcas de cauda que continuavam depois da espuma. O barco recuou para manter a recepção fora daquele alcance.',
   'Argatha foi o primeiro a perceber o movimento pelo piso. A água escondia parte do ruído, mas a pedra devolveu uma sequência curta de impactos. Ele ergueu o escudo. O primeiro Cortador caiu sobre a borda com as duas foices abertas.',
   'O golpe empurrou a ponta do escudo para baixo. Argatha acompanhou a queda com o joelho, tirou o corpo da linha da outra lâmina e golpeou a articulação da perna. O animal tombou. O segundo saltou por cima dele e encontrou o mesmo escudo, agora erguido.',
   'Abnete retirou uma amostra do estojo. Tocou a hematita às H+04. O brilho de sua mão ficou escuro e metálico, avançou pelo pescoço e cobriu o rosto. Os óculos continuaram no lugar. O jaleco ganhou um peso que o cabide da BR-67 jamais deveria conhecer.',
   'Três blocos soltos se levantaram. Abnete girou o primeiro de lado e o arremessou contra a carga. A pedra derrubou dois Cortadores, abriu no meio e espalhou fragmentos por uma terceira carcaça. O segundo bloco entrou logo atrás, baixo, varrendo as pernas dos que vinham escalando os corpos.',
   '— Doutor, o senhor está brilhando — avisou Bovas.',
   '— Hematita. Não é iluminação de ambiente.',
   'Ele fechou a mão. O terceiro bloco bateu contra o paredão e esmagou o corredor de avanço numa nuvem de pó branco e basalto. Antes que ela baixasse, Argatha já tinha atravessado o espaço aberto. Espada curta, passo curto, escudo sempre entre a garra e os dois pesquisadores.',
   'Atrás deles, alguma coisa arrastou uma placa partida para fora do monte. Abnete viu e apontou a direção do abrigo. O serviço não terminaria com o chão limpo.'
  ]},
  {title:'III — O jardim e o segurança',paras:[
   'Bovas manifestou Patapim no trecho em que havia espaço para as raízes. A figura coberta de musgo apoiou os pés enormes e fechou um dos flancos. Os primeiros Cortadores bateram na grade vegetal; os seguintes subiram pelas costas deles.',
   'Sahur apareceu na outra lateral, com o taco na mão e a expressão de quem já tinha recebido aquela reclamação antes. Três batidas cortaram o barulho da pedreira. A quarta veio de um osso que se partiu no escudo de Argatha.',
   '— Não disputa ritmo com ele — pediu Bovas. — Fecha a esquerda.',
   'O empurrão sônico desviou um animal no salto. Abnete o recebeu com uma laje. A criatura bateu na pedra, perdeu a linha do corpo e caiu sobre os que avançavam por baixo. Patapim fincou novas raízes no mesmo trecho. A abertura apareceu entre um impacto e outro, e os três passaram.',
   'Um Porta-Lâminas entrou atravessado na trilha. A cauda atingiu a rocha acima de Bovas e abriu uma chuva de placas. Argatha puxou o pesquisador pelo colarinho para trás de seu escudo. Abnete levantou um anteparo, recebeu os fragmentos e deslocou o próprio corpo para golpear a lateral do quadrúpede.',
   'Ele não tentou arrancar o minério da carapaça. Levantou a pedra sob o flanco exposto e a fez bater como uma marreta. O animal perdeu apoio. Argatha cortou a ligação que ainda arrastava uma das pernas; a cauda caiu longe da passagem.',
   'Mais adiante, o Tambor girou a clava. Abnete recuou, deixou o golpe passar e fechou duas massas de basalto ao redor da cauda estendida. O tranco levantou lascas do próprio corpo mineral. Ele soltou a prisão antes de ser arrastado, mudou o ângulo e usou o paredão como apoio para outro golpe.',
   'O Tambor parou atravessado. Depois dele, a trilha ficou coberta de marfim quebrado, galhos e corpos que ainda tentavam completar movimentos. A cada nova onda, o trio esmagava o contato mais próximo e atravessava antes que os de trás o alcançassem.',
   'O arquivo contaria sessenta e uma neutralizações naquela missão. Em campo, Bovas contava outra coisa: quantos metros faltavam até a escada.'
  ]},
  {title:'IV — Quem trancou por fora',paras:[
   'Às H+18, Bovas encerrou Sahur. A umidade já encharcava a madeira, e o abrigo exigia precisão. Cappuccino Assassino tomou seu lugar, correu junto do corrimão e parou diante da porta. Um laço de cabo metálico prendia a folha pelo lado de fora.',
   '— Isso é da nossa montagem? — perguntou Bovas pelo rádio.',
   'Não houve confirmação. O copo ninja encaixou uma lâmina sob o laço e cortou o metal. Abnete sustentou a escada por baixo com uma coluna curta de pedra. Argatha ocupou a entrada sem dar as costas ao terreno.',
   'A criança estava encolhida atrás de uma caixa vazia. Havia bebido a água que se acumulara numa tampa. O drone tinha conseguido pedir que permanecesse ali; nenhum alto-falante conseguiria transformar aquele pedido numa saída.',
   'Bovas se abaixou. Pela primeira vez desde o desembarque, suas mãos ficaram à vista e vazias.',
   '— Você consegue ficar de pé?',
   'A criança assentiu e olhou o jaleco, os óculos de Abnete sobre o rosto mineral e a espada na porta.',
   '— Vocês são professores?',
   'Bovas olhou para o campo destruído atrás de Argatha.',
   '— Hoje é excursão ao contrário.',
   'A criança não riu. Ele esperou que estendesse a mão, conferiu se conseguiria pegá-la no colo e avisou antes de levantar. O corte no cabo foi guardado num saco separado. Às H+23, o ninja desapareceu. Não havia razão para ocupar concentração com a porta já aberta.',
   '— Como você chama? — perguntou Abnete.',
   'A resposta saiu baixa demais para a gravação. Bovas pediu que repetisse depois, num lugar onde pudesse ouvir. Um impacto atingiu o corrimão. Argatha apertou o punho da espada.'
  ]},
  {title:'V — O escudo não era o fim da fila',paras:[
   'O primeiro Bastião surgiu entre os blocos e investiu de cabeça baixa. Argatha puxou a proteção da entrada para a frente da escada. O impacto deslocou seus pés e dobrou a borda de bronze do escudo. O ombro esquerdo bateu contra a própria placa. O soldado soltou o ar num ruído que o elmo não conseguiu esconder.',
   'Abnete fez o basalto ao lado do animal subir numa rampa torta. O Bastião tentou corrigir o rumo. Uma laje atingiu seu flanco e o lançou de lado, raspando a carapaça no paredão. Argatha saiu do espaço entre o corpo e a pedra por menos de um passo.',
   '— Ombro? — perguntou Bovas.',
   '— Ainda está comigo.',
   '— Não foi o que eu perguntei.',
   'Outro Bastião começou a subir sobre o primeiro. Patapim recuou as raízes para não fechar a escada. Abnete concentrou os blocos próximos, perdeu a sustentação de uma lasca menor e ouviu o aviso de Argatha. A lasca atingiu o braço esquerdo de Bovas antes que ele conseguisse recolhê-lo. O corte ficou no jaleco e na pele. Ele manteve a criança atrás da coluna.',
   'Não havia como disputar aquele corredor para sempre. Abnete já estava gastando força em levantar matéria, receber impactos e conservar um corpo que pesava muito mais que o normal. O problema não era a quantidade de pedra. Era continuar escolhendo cada movimento antes que o seguinte chegasse.',
   'Bovas apontou um trecho isolado da rampa. Argatha recuou para fora dele. Abnete soltou a laje em queda e também saiu da faixa. Só então Lirilì apareceu, relógio à frente, sandálias enormes sobre o basalto.',
   'Cinco segundos. A cabeça do Bastião demorou a completar o giro. A poeira à sua volta pareceu pesada. Do outro lado da cobertura, Bovas apertou a criança junto do peito e correu na velocidade que ainda tinha.',
   'Abnete empurrou a laje lateralmente. Quando a lentidão terminou, o choque já havia colocado o animal fora da rota. Argatha atravessou o último espaço e recebeu o ataque de um Cortador que vinha por cima. O escudo cedeu mais um pouco. A espada interrompeu a perna da criatura.',
   'Lirilì sumiu. Patapim encerraria dois minutos depois. Bovas não pediu mais tempo a nenhum dos dois.'
  ]},
  {title:'VI — O mar não tinha corredor',image:'scp-0707-resgate-retirada.webp',alt:'Bovas carrega a criança, Abnete encaixa a passagem de basalto e Argatha protege a retaguarda junto ao barco',caption:'Retirada costeira / o trio leva a criança ao barco; a fauna continua ativa atrás deles.',paras:[
   'A água agora cobria parte do acesso. O cabo de atracação tinha sido empurrado para trás de um pedaço de estrutura. Bovas chamou Tralalero às H+36. O tubarão passou entre as pedras, prendeu o suporte solto na mordida e manteve o cabo ao alcance do marinheiro que aguardava fora do quadro da encosta.',
   '— O tubarão tem tênis — disse a criança.',
   'Bovas desceu um degrau com cuidado.',
   '— Tem. Não começa a reparar no resto agora.',
   'Abnete encostou a mão metálica numa rocha comum da margem. Sentiu uma fissura, abandonou aquele apoio e escolheu o bloco seguinte. Levantou duas peças de basalto, girou a maior e a encaixou sobre a faixa firme. A passarela não ficaria voando quando ele perdesse a concentração. Precisava continuar de pé depois do último passo.',
   'Argatha recuava olhando a mata. Um Cortador passou por cima de outro e saltou. O soldado recebeu a foice com a borda já torta, rodou o quadril e devolveu o corpo para a praia. A lâmina entrou num contato instável que ainda tentava apoiar a pata. Não houve clarão que apagasse a ilha. Houve metal, esforço e a espada presa por um segundo longo demais.',
   'Abnete arremessou uma pedra por cima da cobertura de Argatha. O golpe tirou o perseguidor da lâmina. O soldado puxou a espada livre e deu mais dois passos de costas sobre a passarela.',
   'Bovas entregou a criança à recepção e voltou a estender a mão. Abnete alcançou a borda com o jaleco rasgado e o rosto mineral coberto de lama. Argatha veio por último. O escudo raspou na pedra, deixando uma linha de bronze no caminho.',
   'H+47. Três adultos a bordo. Uma criança recebida. O barco se afastou com a passarela inteira ainda apoiada na costa.',
   'Um minuto depois, Abnete encerrou a transformação. Tinha permanecido mineral por quarenta e quatro minutos. O retorno ao corpo humano não trouxe alívio suficiente para ficar de pé; ele sentou onde a equipe indicou e deixou que conferissem suas mãos.'
  ]},
  {title:'VII — O que entrou no relatório',paras:[
   'Bovas recebeu um curativo no braço. Argatha deixou que examinassem o ombro e entregou o escudo à manutenção sem afastar a mão antes de outra pessoa assumir o peso. Abnete tremia de cansaço. Quando ofereceram café, ele pediu água.',
   'A criança estava enrolada numa manta. A equipe verificava respiração, circulação e as pequenas lesões que já trazia. Não havia nome confirmado, responsável localizado ou explicação para sua presença. CR-072 era apenas o modo de manter os registros juntos sem publicar sua identidade.',
   'Pelo rádio, perguntaram a Bovas se tinham recuperado material científico.',
   '— Um cabo cortado e o que ficou nas roupas. Não houve desvio de rota.',
   '— E a atividade na costa?',
   'Camera Man respondeu do apoio. Havia fibras puxando fragmentos em dois trechos filmados. Em outros, novos contatos surgiam depois de intervalos sem imagem. A ilha continuava. Os sessenta e um registros não cabiam na palavra “limpeza”.',
   'Bovas começou a ditar a lista de invocações. Abnete corrigiu o tempo da forma mineral. Argatha informou o momento em que o escudo perdera a borda. Ninguém retirou do relatório o corte, a contusão ou os pontos que não conseguiram ver.',
   'A autorização escrita chegou ao terminal quando já estavam em atendimento. O operador perguntou qual seria o nome da operação.',
   '— A ilha ficou para depois — disse Abnete.',
   'Bovas conferiu de novo a contagem de embarque. Três tinham descido. Quatro estavam ali. Deixou o campo de identificação em aberto e enviou o pedido para localizar os responsáveis.'
  ]},
  {title:'VIII — A pergunta que voltou com eles',paras:[
   'Antes de adormecer, a criança segurou a manga boa do jaleco de Bovas. Ele se inclinou para ouvir.',
   '— Quem fechou a porta por fora?',
   'Bovas pediu que explicasse. A criança olhou para o mar e não completou a frase. A equipe médica interrompeu as perguntas; haveria outro momento, se ela estivesse em condições.',
   'No arquivo, o laço cortado apareceu numa imagem limpa. Era uma peça física, recolhida na entrada. Ninguém tinha visto quem a colocara ali. A falta de gravação não entregava um nome, uma espécie ou uma intenção.',
   'O abrigo era da Fundação. A criança não constava em embarque algum. A porta tinha sido presa pelo lado de fora. Essas eram as três coisas que podiam escrever juntas sem inventar a quarta.',
   'Argatha conferiu a passagem do compartimento antes de sentar. Abnete fechou o estojo de hematita e passou a mão humana sobre a tampa. Bovas deixou o terminal aberto no pedido de revisão das imagens.',
   'Atrás do barco, a ilha diminuiu até virar uma linha escura. Continuava cheia de coisas que eles não tinham vencido.',
   'Naquela viagem, quatro pessoas saíram dela.'
  ]}
 ]
};
rescue072Story.reading=Math.ceil(rescue072Story.chapters.flatMap(c=>c.paras).join(' ').split(/\s+/).length/180)+' min de leitura';
chronicleRecords.push(rescue072Story);
chronicleByIncident['INC-072']=rescue072Story;

const rescue072Panels=[
 [
  ['O sinal','O drone encontra a criança na plataforma. “Há uma criança na ilha.”'],
  ['O pedido','Bovas obtém autorização oral de extração e reúne o trio. “Então buscamos.”'],
  ['A matriz','Abnete toca hematita trazida da BR-67. “Agora é serviço pesado.”'],
  ['O corredor','Blocos de basalto atingem os Cortadores. “Abre caminho.”'],
  ['O flanco','Patapim ergue as raízes enquanto Bovas acompanha a passagem. “Ronaldo. Fecha o flanco.”'],
  ['A entrada','Argatha ocupa a porta, cobrindo a aproximação. “A passagem fica comigo.”']
 ],
 [
  ['O encontro','Bovas alcança a criança. “Vocês são professores?”'],
  ['A resposta','Ele oferece a mão antes de levantá-la. “Hoje é excursão ao contrário.”'],
  ['A carga','Um Bastião danifica o escudo. Abnete usa basalto para desviar a carga. “O escudo cede. Ele, não.”'],
  ['A janela','Lirilì retarda por cinco segundos uma faixa separada dos aliados. Bovas e a criança estão em cobertura. “Cinco segundos. Vão!”'],
  ['A passagem','Basalto apoiado, Tralalero no cabo e Argatha na retaguarda. “Todo mundo para fora.”'],
  ['O retorno','Após os 47 minutos em terra, quatro pessoas a bordo. “Quem fechou a porta por fora?”']
 ]
];
function rescue072Links(){return islandLinks([['cron-0707-003','Ler a história ilustrada'],['ilha-0707-hq','Ler o quadrinho'],['inc-072','Relatório do resgate'],['ilha-0707-resgate','Missão e galeria']]);}
function rescue072Section(){return '<section class="rescue072-related"><div class="eyebrow">INC-072 / RESGATE POSTERIOR À CONTRAMARÉ</div><h2>Uma criança. O resto que espere.</h2><p>Bovas, Abnete e o Soldado de Argatha entram pelo setor leste para retirar uma criança de origem desconhecida. Quarenta e sete minutos em terra, 61 registros de neutralização local e quatro pessoas retiradas vivas. A ilha continua ativa.</p><p>'+rescue072Links()+'</p></section>';}
function rescue072Page(){return crumb('SCP-0707 / OP-0707-03')+'<article class="rescue072"><div class="eyebrow">OPERAÇÃO DE RESGATE / INC-072</div><h1>Uma criança.<br>O resto que espere.</h1><p class="intro">Bovas. Abnete. Argatha. Uma pessoa que não deveria estar na ilha.</p>'+islandFigure(rescue072.cover,rescue072Story.coverAlt,'Reconstituição ilustrativa / avanço no setor costeiro leste.')+'<nav class="rescue072-nav" aria-label="Formatos do resgate">'+rescue072Links()+'</nav><div class="rescue072-facts"><div><b>47 minutos</b><span>em terra</span></div><div><b>4 retornos</b><span>trio e criança</span></div><div><b>61 registros</b><span>neutralização local</span></div></div><h2>O objetivo era uma pessoa</h2><p>Um drone encontra uma criança num abrigo costeiro desativado. Não há civil autorizado ou embarque correspondente. A Central BR autoriza a extração oralmente; o documento escrito chega após a missão. Bovas faz a coordenação do trio na emergência, Argatha decide a proteção tática das passagens e Abnete avalia os apoios minerais. Não há nova unidade MTF ou campanha de erradicação.</p><h2>O que cada um levou</h2><div class="rescue072-team"><section><h3>Dr. Bovas</h3><p>Invocações reais de brainrot, rádio e observação de campo. Escolhe funções diferentes a cada trecho; pico de duas simultâneas. Ofício e Demiurgo não são empregados para resolver o confronto.</p><a href="#op-bov-008">Consultar a sequência das invocações</a></section><section><h3>Dr. Abnete</h3><p>Amostra de hematita, Corpo de Minério e litocinese sobre basalto disponível. Corpo e manipulação externa funcionam juntos. Mantém o emprego no alcance conhecido de quarenta metros e apoia as peças antes de liberá-las.</p><a href="#dr-abnete">Consultar poderes e equipamentos</a></section><section><h3>Soldado de Argatha</h3><p>Armadura de Vigília, Escudo do Limiar e Lâmina de Vigília. Protege entrada e retaguarda, recebe cargas e perde integridade no equipamento. A lâmina exige golpes físicos; o escudo satura.</p><a href="#soldado-argatha">Consultar a ficha e o arsenal</a></section></div><h2>Do sinal à retirada</h2><div class="combat-sequence">'+rescue072Phases.map(([a,b])=>'<section class="combat-beat"><h3>'+a+'</h3><p>'+b+'</p></section>').join('')+'</div>'+islandFigure(rescue072.exit,'O trio retira a criança pela passagem de basalto junto ao barco','Retirada / a recepção marítima permanece fora do alcance imediato da fauna.')+'<h2>O preço do caminho</h2><p>'+rescue072.balance+'</p><p>O registro conta 54 F01, quatro F02, dois F04 e um F05 neutralizados localmente. Há corpos possivelmente repetidos e atividade posterior: não são 61 mortes definitivas. Escudo e placas de Argatha seguem para manutenção; o sensor perdido não foi recuperado.</p><h2>A criança e a porta</h2><p>CR-072 é uma referência reservada de atendimento. A criança não se tornou Classe-D ou SCP por ter sido encontrada ali. A identificação e os responsáveis são procurados; o atendimento inclui observação e precauções de contato. A origem continua desconhecida. O cabo que prendia a porta por fora foi recolhido; ninguém identificou quem o colocou.</p><p>O resgate não ocorreu na Contramaré e não revela a cavidade atrás de F11. O Regente continua livre, C-0 continua não identificado e os dois desaparecidos do INC-070 permanecem sem localização.</p><blockquote>“Se voltar quatro, a conta está boa.” — Abnete, antes do desembarque.</blockquote><p>'+rescue072Links()+'</p></article>';}
function rescue072ComicPage(){return crumb('QUADRINHOS / SCP-0707')+'<article class="rescue072 rescue072-comic"><div class="eyebrow">QUADRINHO DE AÇÃO / DUAS PÁGINAS / INC-072</div><h1>A ilha ficou para depois</h1><p class="intro">Uma criança para buscar. Uma costa inteira no caminho.</p><p>Adaptação ilustrada do resgate, com cenas condensadas. As falas completas, a sequência e as consequências estão na crônica e no relatório.</p><p>'+islandLinks([['cron-0707-003','Ler a história completa'],['inc-072','Consultar o relatório'],['ilha-0707-resgate','Ver a operação']])+'</p>'+rescue072.pages.map((src,i)=>'<section class="rescue072-comic-page" aria-labelledby="rescue-page-'+i+'"><h2 id="rescue-page-'+i+'">Página '+(i+1)+' / '+(i?'Voltar com quatro':'Abrir caminho')+'</h2><p class="rescue072-zoom">Toque na página para ampliar. Use as setas do visualizador para trocar de página.</p><figure><img src="'+src+'" alt="Página '+(i+1)+' do quadrinho: '+rescue072Panels[i].map(p=>p[0]).join(', ')+'. Transcrição disponível logo abaixo." loading="'+(i?'lazy':'eager')+'"><figcaption>Adaptação ficcional em seis quadros / página '+(i+1)+'.</figcaption></figure><details><summary>Ler a transcrição dos seis quadros</summary><ol>'+rescue072Panels[i].map(([a,b])=>'<li><h3>'+a+'</h3><p>'+b+'</p></li>').join('')+'</ol></details></section>').join('')+'<div class="rescue072-ending"><h2>A ilha continuou. Eles voltaram.</h2><p>'+rescue072.balance+'</p><p>A última pergunta permanece aberta. Não há identidade confirmada para quem fechou a porta.</p>'+rescue072Links()+'</div></article>';}

bovasOperationReports.push({id:'op-bov-008',title:'Uma criança. O resto que espere.',incident:'inc-072',where:'SCP-0707 / setor costeiro leste / OP-0707-03',status:'EXTRAÇÃO CONCLUÍDA / ORIGEM DA CRIANÇA EM ABERTO',peak:2,
 trigger:'Um drone localiza uma criança em abrigo desativado cercado por necrofauna. Bovas entra com Abnete e Argatha após autorização oral de extração da Central BR.',
 reason:'Raízes para separar flancos, empurrão para quebrar saltos, corte preciso da trava, cinco segundos para retirar aliados e apoio anfíbio no retorno. A troca de invocações evita ocupar concentração com funções já encerradas.',
 units:[['patapim','H+06 a H+34: grades de raízes e apoio local nos flancos. Não assume a Trama; é encerrado antes da recepção marítima.'],['sahur','H+07 a H+18: alerta e empurrões sônicos no corredor. Dispensado quando a madeira encharca e a porta exige precisão.'],['assassino','H+18 a H+23: corta o laço metálico por fora da porta. Sai depois do acesso; não combate ao lado de todas as outras invocações.'],['lirili','H+32: uma janela de cinco segundos, após os aliados saírem da zona de lentidão. Termina em seguida; não congela a ilha.'],['tralalelo','H+36 a H+48: mantém o cabo acessível na água e afasta obstáculo leve. Não transporta a criança na boca nem derrota um Veleiro.']],
 steps:rescue072Phases.map(([a,b])=>a+': '+b),result:rescue072.balance,
 cost:'Bovas tem corte superficial no braço e termina fatigado. Abnete volta exausto; Argatha sofre contusão e dano no escudo. A ação não homologa o Ofício, não elimina a necrofauna e não encerra o cerco.',lesson:'O limite de três não obriga a manter três em campo. O objetivo era levar uma criança ao barco.'});

islandRoutes.push('ilha-0707-resgate','ilha-0707-hq','op-0707-03');
const rescue072PreviousRender=islandRender;
islandRender=function(route){if(route==='ilha-0707-hq')return rescue072ComicPage();if(['ilha-0707-resgate','op-0707-03'].includes(route))return rescue072Page();return rescue072PreviousRender(route);};
function rescue072Insert(html,section){const p=html.lastIndexOf('</article>');return p<0?html+section:html.slice(0,p)+section+html.slice(p);}
const rescue072PreviousDossier=islandDossier;
islandDossier=function(){return rescue072Insert(rescue072PreviousDossier(),rescue072Section());};
const rescue072PreviousIncidentLinks=islandIncidentLinks;
islandIncidentLinks=function(id){return id==='INC-072'?rescue072Section():rescue072PreviousIncidentLinks(id);};
const rescue072PreviousRelated=islandRelated;
islandRelated=function(route){return rescue072PreviousRelated(route)+(['dr-bovas','camera-man'].includes(route)?rescue072Section():'');};
const rescue072PreviousAbnete=abneteDossier;
abneteDossier=function(){return rescue072Insert(rescue072PreviousAbnete(),rescue072Section());};
const rescue072PreviousArgatha=argatha;
argatha=function(){return rescue072Insert(rescue072PreviousArgatha(),rescue072Section());};
timelineThreads.push({title:'INC-072 / quatro pessoas para fora da ilha',people:['Dr. Bovas','Dr. Abnete','Soldado de Argatha','Camera Man'],groups:['BR-67 / Pesquisa e Contenção','Cerco Z-707'],events:[
 {when:'Após o acompanhamento da Contramaré e a integração de Abnete',title:'Uma criança no abrigo',text:'O drone registra resposta e movimento. Central BR autoriza extração; a origem do ingresso não foi filmada.',links:[['inc-072','Relatório'],['ilha-0707-resgate','Operação']]},
 {when:'47 minutos em terra',title:'O trio abre o corredor',text:'Bovas alterna cinco tipos de brainrot com pico de dois; Abnete emprega hematita e basalto; Argatha protege as passagens. A criança é retirada viva.',links:[['cron-0707-003','História ilustrada'],['ilha-0707-hq','Quadrinho'],['op-bov-008','Invocações']]},
 {when:'Recepção e acompanhamento',title:'Duas lesões leves e uma pergunta',text:'Bovas e Argatha são tratados; Abnete fica em recuperação. A criança recebe cuidado e identificação reservada. O fechamento externo da porta continua sem autor. Ilha ativa; F11 e C-0 sem alteração de estado.',links:[['inc-072','Balanço e investigação'],['scp-0707','Dossiê']]}
]});

/* INC-076 / primeira operação da Guarda do Vazio detalhada neste arquivo. */
const debReturnOperation = {
  incident:'INC-076', story:'deb-001', name:'Voz de Retorno',
  approachImage:'deb-op-01-aproximacao.webp', retreatImage:'deb-op-01-retirada.webp',
  military:{boarded:15,dead:1,wounded:3,uninjured:11,survivors:14},
  flightCrew:{deployed:6,dead:0,wounded:0},
  civilian:{manifest:6,rescued:2,deadRecovered:2,unlocated:2},
  duration:'1 h 36 min, do lançamento ao retorno dos dois transportes',
  phases:[
    ['H+00 a H+08 / aproximação','Uma Sentinela despacha uma Carcará com 15 militares e três tripulantes. Outra Carcará, com três tripulantes, permanece preparada para evacuação. O cargueiro brasileiro fictício Santa Inércia está sem contato regular há quarenta horas. A autorização cobre socorro e investigação dessa embarcação.'],
    ['H+08 a H+17 / entrada','Os 15 entram pelo acesso de serviço conferido. Encontram refeições presas às mesas, ferramentas soltas e nenhuma pessoa nos primeiros compartimentos. O Drone Fofoqueiro examina o corredor de carga; trechos atrás das divisórias ficam fora da observação.'],
    ['H+17 / primeira voz','Um alto-falante do cargueiro reproduz a voz atribuída ao comandante da patrulha: “O Fofoqueiro caiu na malha.” O comandante nega ter emitido a frase. A gravação local do traje e a recepção da Sentinela preservam o episódio separadamente.'],
    ['H+24:14 a H+28 / coincidência e sobreviventes','Uma armação de manutenção atinge o drone junto de uma malha de retenção de carga. O comandante usa espontaneamente a mesma frase, sete minutos e quatorze segundos depois. A equipe encontra dois civis vivos num refúgio de emergência e dois corpos em compartimentos acessíveis. Dois outros tripulantes continuam sem localização.'],
    ['H+33 a H+38 / contato hostil','Três armações vazias de manutenção avançam pelas guias industriais e manipulam placas e cabos. Disparos danificam partes externas e articulações visíveis, sem esclarecer o que as move. Um braço atinge GV-12 contra uma estrutura e rompe seu capacete. Socorro confirma a morte. GV-03, GV-08 e GV-14 são feridos por impactos e fragmentos.'],
    ['H+38 a H+52 / retirada médica','O comando suspende a busca além do limite já observado. Bastilha protege parte da passagem; cabos, apoios e breves correções de Ícaro ajudam a retirada. Um circuito de manutenção é isolado manualmente: duas armações param; a terceira ainda se move e é bloqueada por uma comporta. A segunda Carcará recebe três militares feridos, os dois civis vivos e o corpo de GV-12 numa configuração de evacuação reduzida.'],
    ['H+52 a H+01:01 / saída final','Os onze militares sem lesão deixam o cargueiro pela primeira Carcará. Os dois corpos civis são levados em berços de translado que substituem lugares do transporte; a carga é conferida antes do embarque. A patrulha ouve novamente GV-12 pedindo retorno a um corredor já abandonado, enquanto o corpo do militar está sob custódia médica na outra nave. Ninguém volta por causa da voz.'],
    ['H+01:36 / recepção','As duas Carcarás regressam à Sentinela. Os 14 militares sobreviventes, seis tripulantes dos transportes, dois civis vivos e três corpos são recebidos. O cargueiro permanece isolado e acompanhado à distância. A recuperação dos dois civis ainda não localizados depende de uma nova decisão de missão.']
  ],
  evidence:[
    ['Confirmado','Há transmissões com vozes reconhecidas pela equipe. Uma frase coincide com fala posterior do comandante após um intervalo de 7 min 14 s. A presença das gravações em dois pontos reduz a hipótese de um único aparelho defeituoso, mas não esclarece a origem da mensagem.'],
    ['Confirmado','Uma ordem transmitida para abandonar um acesso não foi seguida. A patrulha verificou a rota e conseguiu usá-la. As mensagens não são uma descrição infalível do que ocorrerá.'],
    ['Confirmado','Três armações de manutenção vazias se moveram de forma hostil. Duas pararam após o isolamento de um circuito; a terceira continuou se movendo naquele intervalo. Não há neutralização definitiva comprovada.'],
    ['Em investigação','Antecipação de acontecimentos, imitação de voz e mensagens capazes de induzir decisões são hipóteses concorrentes. Não foi demonstrado um ciclo temporal, uma consciência central ou controle mental.'],
    ['Sem vínculo demonstrado','A ocorrência não foi atribuída ao Error, ao SCP-0404 ou a qualquer outro arquivo existente. Nenhum novo SCP recebeu numeração ou classe nesta operação.']
  ]
};

const debReturnIncident = {
  id:'INC-076',title:'O pedido de socorro chegou com a nossa voz',scope:'extraplanetar',
  location:'Corredor orbital sob coordenação brasileira / cargueiro fictício Santa Inércia e Sentinela de apoio',
  period:'Após a consolidação da Guarda do Vazio / '+debReturnOperation.duration,
  status:'EQUIPE RETIRADA / CARGUEIRO ISOLADO, BUSCA INCOMPLETA',
  people:[['Guarda do Vazio / patrulha de 15','deb-guarda-do-vazio'],['Duas Carcarás / seis tripulantes','deb-carcara'],['Sentinela / comando, tráfego e hospital','deb-sentinela']],
  summary:'Uma patrulha da Guarda do Vazio entra no Santa Inércia após quarenta horas sem contato regular. Transmissões com as vozes dos próprios militares descrevem partes da retirada antes de elas acontecerem. O encontro com três armações de manutenção hostis deixa um militar morto e três feridos. Dois civis são resgatados; dois corpos civis são recuperados e dois tripulantes continuam sem localização.',
  conflict:'A equipe precisa socorrer pessoas e manter uma rota física de saída enquanto recebe ordens e pedidos de ajuda com vozes familiares. O perigo não se limita à transmissão: guias, braços e placas de manutenção atingem os operadores em corredores com pressão irregular e microgravidade.',
  failure:'O reconhecimento inicial não alcança os espaços fechados do cargueiro. A primeira coincidência entre mensagem e fala posterior aumenta a confiança de parte da patrulha nas transmissões; uma ordem seguinte aponta uma rota que a própria observação contradiz. A blindagem do traje não impede a ruptura do capacete de GV-12 sob impacto direto.',
  sequence:debReturnOperation.phases.map(([title,text])=>title+': '+text).join('\n\n'),
  impacts:[
    'Guarda do Vazio: 15 militares embarcados no cargueiro; 1 morto, 3 feridos e 11 sem lesão registrada. Os 3 feridos integram os 14 sobreviventes. Nenhum militar desaparecido; o corpo de GV-12 foi recuperado.',
    'Transporte: 6 tripulantes distribuídos entre duas Carcarás, três em cada. Nenhum morto ou ferido entre eles. Não entram na conta dos 15 militares da patrulha.',
    'Manifesto civil de seis pessoas: 2 resgatadas vivas e debilitadas, 2 mortes confirmadas com corpos recuperados, 2 pessoas sem localização. A causa e o horário das duas mortes civis não foram determinados no local.',
    'Drone Fofoqueiro destruído, um traje inutilizado e outros três encaminhados para reparo. Bastilha danificada, reservas médicas e de manobra consumidas. As duas Carcarás retornam operacionais; não há perda de Sentinela.',
    'Evacuação em dois transportes: a segunda Carcará leva 3 militares feridos, 2 civis vivos e o corpo militar em configuração reduzida. A primeira leva 11 militares sem lesão e 2 corpos civis, com berços de translado ocupando parte dos lugares normais. Não houve 17 passageiros acrescentados a uma cabine para 15.',
    'Busca suspensa com dois civis ainda sem localização. O cargueiro continua isolado e observado, sem declaração de segurança interna ou de destruição da origem do fenômeno.'
  ],
  demonstration:'A Guarda preservou uma retirada sob ameaça física e informações contraditórias, utilizando observação, cobertura, reparos temporários e dois transportes. Seus equipamentos continuaram sujeitos a pressão, consumo, avarias e impacto. Uma coincidência com o futuro foi registrada; previsões universais e destino inevitável não foram comprovados.',
  dialogue:[
    ['Reconhecimento, na entrada','Refeição presa à mesa. Ferramenta solta. Nenhuma pessoa no trecho.'],
    ['Alto-falante / voz atribuída ao comando, H+17','O Fofoqueiro caiu na malha.'],
    ['Comando, no mesmo momento','Eu não falei isso. Guardem a gravação.'],
    ['Comando, H+24:14','O Fofoqueiro caiu na malha.'],
    ['Alto-falante / voz atribuída ao comando','Não usem o acesso de serviço. Não tem ninguém para receber vocês.'],
    ['Carcará de extração / canal confirmado','Estamos no acesso de serviço. Temos contato visual com a antecâmara.'],
    ['Socorro / após GV-12 ser atingido','Óbito confirmado. Vou levar ele. Preciso de cobertura.'],
    ['Alto-falante / voz atribuída a GV-12','Volta. Ainda estou aqui.'],
    ['Comando','A custódia confirma onde ele está. Não regressar por transmissão.']
  ],
  outcome:'Em H+01:36 as duas Carcarás retornam à Sentinela. São recebidos 14 militares vivos, seis tripulantes dos transportes, dois civis vivos e três corpos — GV-12 e dois tripulantes civis. Os três militares feridos seguem para atendimento, sem recuperação completa declarada nesta ocorrência.\n\nO Santa Inércia fica isolado, com acompanhamento externo e reentrada dependente de nova autorização. Dois tripulantes civis continuam sem localização. A retirada é concluída; o resgate da tripulação inteira não é registrado como cumprido.\n\nAs gravações ficam preservadas como evidência, com consulta por pessoal designado. Não são usadas como instruções automáticas. Duas armações paradas e uma bloqueada por comporta não equivalem à neutralização do fenômeno. As fichas da Guarda, da Sentinela e da Carcará recebem o mesmo balanço. O caso permanece uma ocorrência em investigação.'
};
incidentReports.push(debReturnIncident);

const debReturnStory = {
  id:'deb-001',title:'O pedido de socorro chegou com a nossa voz',subtitle:'Operação Voz de Retorno / Guarda do Vazio',
  incident:'INC-076',group:'externo',topic:'operacoes',category:'Resgate orbital • Guarda do Vazio',
  cover:debReturnOperation.approachImage,coverAlt:'Carcará em forma de arraia mecânica se aproxima do cargueiro Santa Inércia',
  coverCaption:'Reconstituição ilustrativa da aproximação no INC-076. A Carcará mantém casco fechado e acesso controlado; a segunda unidade é a reserva de evacuação.',
  summary:'O cargueiro está em silêncio há quarenta horas. Dentro dele, as refeições continuam nas mesas e alguém usa as vozes dos soldados para narrar uma retirada que ainda não começou. A Guarda precisa decidir em que confiar antes de ficar sem caminho de volta.',
  notice:'Conto ficcional do INC-076. Combate, morte e ferimentos. Os diálogos e as cenas ampliam o relatório; o efetivo, as perdas e o estado final são os mesmos. Os códigos GV identificam funções e participantes fictícios desta patrulha, sem nomear pessoas nas imagens.',
  relatedLinks:[['inc-076','Relatório e balanço'],['deb-guarda-do-vazio','Guarda do Vazio'],['deb-sentinela','Sentinela'],['deb-carcara','Carcará'],['deb-arsenal','Equipamentos em uso']],
  chapters:[
    {title:'I — Quinze vagas para o desconhecido',paras:[
      'O nome do cargueiro apareceu no visor do hangar antes da imagem: Santa Inércia. Quarenta horas sem contato regular. Depois, um sinal de socorro curto e uma localização suficientemente estável para a Sentinela enviar gente.',
      'Os quinze militares esperavam junto da Carcará. As placas claras do Último Fôlego tinham marcas de uso nas bordas. Por trás das viseiras âmbar, todos os rostos permaneciam ocultos. Um conferia o colar do outro; ninguém conseguia olhar a própria vedação inteira.',
      '— Quinze militares na primeira. Três tripulantes na cabine. A segunda fica preparada para evacuação — informou o responsável pelo embarque.',
      'Um operador ergueu a mão antes de prender as luvas ao apoio.',
      '— A segunda tem lugar para arrependimento?',
      '— Só se você declarar antes de fechar a carga.',
      'A piada terminou na conferência seguinte. Pressão, comunicação, reservas, cabos. O comandante, GV-01, passou pelos lugares e ouviu as confirmações. Os códigos daquele turno eram mais úteis que nomes num canal cheio de respiração.',
      'A Carcará deixou o hangar com as laterais largas e a cauda alinhada. Não havia passarela exposta nem janela aberta para a paisagem. Dentro, o espaço era ocupado por corpos presos aos assentos, equipamento amarrado e uma quantidade finita de ar.',
      'Do lado de fora, o cargueiro cresceu devagar. Um trecho da Terra passou por trás dele. O casco não tinha uma grande ferida oferecendo explicação. Havia algumas luzes, antenas imóveis e uma nave inteira que deixara de responder.'
    ]},
    {title:'II — O almoço ficou esperando',paras:[
      'O acesso de serviço aceitou a aproximação. A tripulação da Carcará conferiu o contato e a diferença de pressão antes de liberar a passagem. A porta interna permaneceu fechada até a câmara terminar seu trabalho.',
      'Reconhecimento entrou primeiro com o Fofoqueiro. O drone avançou entre os apoios do corredor e transmitiu o primeiro refeitório. Duas bandejas estavam presas à mesa por tiras. Uma embalagem de molho girava perto de uma grade de ventilação. Ninguém vinha buscá-la.',
      'O interior trabalhava em microgravidade. Os soldados usavam pontos de apoio, linhas de segurança e, onde o metal permitia, as botas de fixação. Cada impulso precisava terminar em algum lugar. Uma mochila que se soltasse não cairia obedientemente aos pés do dono.',
      'GV-12 recolheu uma ferramenta que atravessava o corredor. Estendeu-a ao técnico, que prendeu o objeto a uma bolsa de retenção.',
      '— Pelo menos aqui ninguém deixa cair nada no chão.',
      '— Aqui o chão também não quis vir trabalhar.',
      'O Oráculo mediu pressão e temperatura no trecho. O técnico leu os valores e pediu para manterem os capacetes fechados. O aparelho podia dizer o que havia no ar; não explicava por que seis pessoas do manifesto tinham desaparecido do percurso esperado.',
      'O drone passou por uma divisória e perdeu a vista de um nicho lateral. Reconhecimento marcou a lacuna. O mapa da nave dizia manutenção. A câmera só mostrava uma borda escura e uma malha que segurava volumes de carga.',
      'Uma luz do alto-falante acendeu. A voz do comandante ocupou o corredor.',
      '— O Fofoqueiro caiu na malha.',
      'O drone continuava à frente, inteiro, transmitindo. GV-01 olhou para o indicador do próprio transmissor. Não havia falado.'
    ]},
    {title:'III — Sete minutos e quatorze segundos',paras:[
      'O comandante mandou preservar o áudio. A Sentinela confirmou que também recebera a frase pelo canal externo do cargueiro. A voz parecera a mesma aos operadores, mas o canal não era o da patrulha. Essa diferença passou a constar de cada chamada.',
      'Continuaram por compartimentos já vistos pelo drone. Socorro examinou uma marca escura no batente de uma porta. Não havia ferido junto dela. Mais à frente, uma divisória de emergência estava fechada pelo lado de dentro.',
      'Reconhecimento tentou alcançar o nicho que o primeiro ângulo deixara oculto. A câmera encontrou uma armação industrial presa a uma guia superior: braços, placas de apoio, cabos. Parecia equipamento de manutenção guardado fora do caminho.',
      'Um dos braços se abriu. O movimento foi rápido demais para o operador recolher o drone. A imagem virou, mostrou uma placa muito perto e terminou numa trama de tiras de retenção. A transmissão caiu.',
      '— O Fofoqueiro caiu na malha — disse GV-01.',
      'Ninguém respondeu durante um segundo. Depois o técnico leu o horário. A mesma frase tinha saído do alto-falante sete minutos e quatorze segundos antes. Agora havia um aparelho perdido, uma câmera interrompida e uma linha em dois registros separados.',
      '— A gravação confirmou minha morte? — perguntou alguém, tentando recuperar o tom de antes. — Pergunta se confirmou minha folga também.',
      'O comandante pediu a contagem. Ouviu quinze respostas. Em seguida, disse que nenhuma mensagem dispensaria uma verificação. A frase do drone podia ser um aviso, uma armadilha ou o resultado de algo que eles ainda não sabiam medir.',
      'Foi nesse momento que ouviram batidas na divisória. Não saíam do alto-falante. Uma ferramenta atingia o metal pelo outro lado. Socorro se aproximou com o técnico, enquanto o restante mantinha a passagem observada.'
    ]},
    {title:'IV — A nave ainda tinha gente',paras:[
      'Dois tripulantes estavam no refúgio de emergência. Tinham usado as reservas locais quando o corredor começara a responder com vozes erradas. Um conseguia segurar o apoio. O outro precisava de ajuda para acompanhar a conversa. A qualidade do ar explicava parte do estado dos dois; o restante exigiria exame.',
      'Socorro colocou os recursos de emergência em uso e informou que precisariam de retirada. O Lázaro fornecia material para estabilizar. Não tinha espaço para transformar aquele nicho num hospital.',
      'O tripulante que ainda falava perguntou quantos tinham entrado. O comandante respondeu. Ele pediu que repetisse o número.',
      '— Na primeira vez também disseram que eram quinze.',
      'A frase entrou no registro como depoimento. O manifesto não trazia uma patrulha anterior e a Sentinela não confirmava outra equipe enviada ao Santa Inércia. GV-01 não transformou o susto em uma explicação pronta.',
      'Encontraram dois corpos em compartimentos acessíveis perto do refúgio. Socorro confirmou as mortes e marcou os lugares para o translado. Nenhum deles explicava onde estavam as outras duas pessoas do manifesto. A equipe ainda tinha busca pela frente, além dos vivos que já precisava tirar.',
      'O comando pediu a segunda Carcará. Ela sairia preparada para macas e atendimento, com menos lugares que a configuração normal. A primeira continuaria no acesso até a última passagem da patrulha.',
      'O alto-falante tornou a falar. Agora a ordem, com a voz de GV-01, era não usar o acesso de serviço. Dizia que ninguém estaria lá para recebê-los.',
      'A tripulação da primeira Carcará respondeu no canal confirmado. Tinha contato visual com a antecâmara e permanecia na posição. O comandante pediu uma conferência pelo trecho observado. A rota existia. A mensagem havia acabado de perder o direito de ser tratada como certeza.'
    ]},
    {title:'V — O que se mexia nas guias',image:'deb-op-01-retirada.webp',alt:'Guarda do Vazio dá cobertura à retirada de um civil em maca enquanto armações de manutenção avançam no corredor',caption:'Reconstituição do contato e da retirada. A cena mostra parte dos quinze militares; todos usam o Último Fôlego fechado. As armações estão vazias, sem ocupantes identificados.',paras:[
      'A primeira armação apareceu acima da curva do corredor. Veio pelas guias de manutenção, puxando um braço de cada vez. Atrás dela, outra soltou uma placa do próprio suporte. A terceira desceu do nicho onde o drone fora perdido.',
      'Não havia ninguém sentado nos encaixes. Os suportes de peito e quadril estavam vazios. Cabos arrastavam atrás das estruturas, presos em algum ponto além da divisória. Uma delas abriu a placa à frente do corpo e continuou se aproximando.',
      'A Guarda recuou para dar espaço às macas. Bastilha foi aberto entre Socorro e a curva. A primeira pancada fez o escudo girar contra o braço do operador. Um colega segurou seu apoio antes de o movimento levá-lo para fora da passagem.',
      'GV-03 encontrou uma parte externa da articulação e disparou a Eclipse. Fragmentos bateram na lateral. O braço da estrutura deixou de completar o arco, mas o conjunto continuou avançando pela outra guia. O tiro havia quebrado uma peça. Não havia resolvido a nave.',
      'Mais perto, a Ruptura de GV-08 atingiu a placa que a segunda armação trazia à frente. O impacto desviou a borda e deu passagem para Socorro mover a primeira maca. O disparo também lançou fragmentos pelo corredor. Todos estavam perto demais de metal para aquela vantagem sair limpa.',
      'Uma peça atingiu GV-08 na perna. O traje manteve pressão, mas ele não conseguiu voltar ao apoio sem ajuda. GV-03 sofreu uma pancada no ombro quando o escudo recuou. GV-14 bateu o capacete numa travessa e deixou de responder direito às perguntas por alguns segundos.',
      'GV-12 viu o caminho da segunda maca fechar. Prendeu uma linha no apoio e puxou a carga para a lateral, abrindo espaço suficiente para o colega passar. Uma das armações alcançou o trecho por cima do escudo.',
      'O braço atingiu seu capacete e o levou contra a estrutura. A perda de pressão apareceu no visor do socorrista antes de ele conseguir chegar. GV-12 já não acompanhava o movimento das próprias mãos.',
      'Socorro tentou estabilizá-lo e chamou outra pessoa para segurar o corpo. Depois confirmou a morte. A frase saiu curta, pelo canal correto. Pediu cobertura para levá-lo junto.'
    ]},
    {title:'VI — Não deixa a voz escolher a porta',paras:[
      'O comandante encerrou o avanço. Ainda faltavam dois civis, mas a patrulha tinha perdido um militar, acumulava feridos e começava a perder a passagem que mantinha os vivos alcançáveis. Mandou registrar a busca incompleta. Não chamou aquilo de resgate concluído.',
      'O técnico alcançou um isolamento de manutenção já identificado no mapa e conferido visualmente. Quando o circuito foi separado, duas armações pararam nas guias. A terceira ainda se moveu. A própria interrupção mostrava que a explicação de uma máquina comum não bastava para todas elas.',
      'Fecharam uma comporta entre a estrutura que restava e a última maca. O metal sofreu uma pancada do outro lado. Bastilha estava danificada, o braço do operador tremia e um dos cabos de segurança tinha de ser passado adiante a cada travessa.',
      'Uma breve correção do Ícaro impediu que a maca girasse ao mudar de apoio. O operador encerrou o impulso assim que o conjunto alinhou. Ainda teria de voltar com a própria reserva. Não podia gastar combustível para tornar o caminho confortável.',
      'GV-14 seguia entre dois colegas. Socorro pediu que continuassem falando com ele, perguntas simples, uma de cada vez. GV-08 acompanhava a maca e usava o braço de outra pessoa para mudar de ponto. Ninguém dava uma ordem longa esperando que o ferido adivinhasse o resto.',
      'A voz de GV-12 apareceu no alto-falante.',
      '— Volta. Ainda estou aqui.',
      'Socorro parou o olhar no corpo que a equipe já transportava. Conferiu a identificação e confirmou a custódia. O comandante repetiu a posição do militar e ordenou que prosseguissem.',
      'A voz chamou mais uma vez. Soava perto e cansada. Não havia como fingir que aquilo não atingia quem o conhecera durante a missão. Mesmo assim, a equipe continuou levando o corpo para a saída que conseguia ver.'
    ]},
    {title:'VII — Duas naves para fechar a conta',paras:[
      'A segunda Carcará recebeu três militares feridos, dois civis vivos e GV-12. Seus assentos tinham sido reorganizados para a evacuação. Os três tripulantes permaneceram nos postos da cabine; não eram seis lugares inventados em cima de quinze já ocupados.',
      'Na primeira, a equipe conferiu onze militares sem lesão e dois berços de translado para os corpos civis. Os berços ocupavam lugares da configuração normal. O material que podia ficar foi deixado no cargueiro. O responsável pela carga fechou a lista antes de liberar o retorno.',
      'A última dupla atravessou a antecâmara. Atrás dela, a luz do corredor continuou acesa. O alto-falante começou uma frase com a voz do comandante. A câmara fechou antes de a mensagem terminar.',
      'No canal da Carcará, GV-01 pediu a confirmação das duas unidades. O transporte médico respondeu primeiro. O outro informou a passagem dos últimos militares e o fechamento do acesso. O cargueiro ficou do lado de fora.',
      'Durante o retorno, ninguém tentou comparar cada palavra com o que a gravação dizia que fariam. Socorro tinha pessoas para acompanhar. O comandante tinha uma lista que não poderia entregar abreviada.',
      'Na Sentinela, o tráfego liberou a recepção e o hospital recebeu os feridos. Duas naves voltaram, ambas operacionais. Isso não apagou o traje que não voltaria a ser usado nem as duas linhas do manifesto civil que continuavam sem resposta.',
      'Havia quatorze militares vivos, seis tripulantes dos transportes, dois civis vivos e três corpos. A conferência terminou em H+01:36. Nenhum dos números precisou ser corrigido para a missão parecer melhor.'
    ]},
    {title:'VIII — O canal que continuou aberto',paras:[
      'O Santa Inércia permaneceu acompanhado à distância. A Sentinela não o levou para dentro de um hangar e não declarou seguro o que a patrulha só conseguira abandonar. Qualquer retorno dependeria de outra preparação e outra ordem.',
      'Na revisão, separaram a frase coincidente das mensagens contraditas pela observação. O caso do drone tinha um intervalo medido. A falsa ordem sobre o acesso tinha uma rota que continuara utilizável. A voz de GV-12 tinha sido ouvida enquanto seu corpo já estava sob custódia.',
      'Uma analista de bordo perguntou se as gravações poderiam estar mostrando possibilidades. Outro registro levantava a hipótese de que as mensagens procurassem produzir as próprias cenas. As duas ideias ficaram como hipóteses. Nenhuma explicava o conjunto inteiro.',
      'Os dois sobreviventes civis permaneceram em atendimento. O depoimento sobre quinze homens anteriores precisaria ser retomado quando ambos estivessem em condições. Não havia uma segunda patrulha confirmada só porque uma pessoa assustada falara dela.',
      'Um operador entregou a bolsa onde GV-12 guardara a ferramenta recolhida na entrada. O objeto tinha saído junto do material de atendimento. Foi registrado, separado e deixado com as outras peças sob custódia. Ninguém o transformou numa lembrança antes de conferir a procedência.',
      'A patrulha recebeu a ordem de descanso. Mais tarde, ainda haveria depoimentos, manutenção e a comunicação da perda. Naquele momento, a resenha do embarque não voltou.',
      'A estação externa recebeu outra chamada do cargueiro. A voz parecia a do comandante. Pedia que abrissem o acesso de serviço e dizia que agora todos podiam voltar.',
      'O operador marcou o horário, preservou o áudio e manteve a nave afastada.',
      'O canal continuou aberto. A porta, não.'
    ]}
  ]
};
debReturnStory.reading=Math.ceil(debReturnStory.chapters.flatMap(c=>c.paras).join(' ').split(/\s+/).length/180)+' min de leitura';
chronicleRecords.push(debReturnStory);
chronicleByIncident['INC-076']=debReturnStory;

function debReturnLinks(){return `<p class="deb-links"><a href="#inc-076">Relatório INC-076</a><a href="#cron-deb-001">Ler a crônica Voz de Retorno</a><a href="#deb-guarda-do-vazio">Guarda do Vazio</a><a href="#deb-sentinela">Sentinela</a><a href="#deb-carcara">Carcará</a></p>`;}
function debReturnFeature(){return `<section class="deb-operation-feature"><div class="eyebrow">HISTÓRICO OPERACIONAL / INC-076</div><h2>Voz de Retorno</h2><p>O Santa Inércia pediu socorro com as vozes da patrulha. Quinze militares entraram; quatorze voltaram vivos. Dois civis foram resgatados e a busca por outros dois continua pendente.</p><p><strong>1 militar morto · 3 militares feridos · 2 civis resgatados · 2 corpos civis recuperados.</strong></p><p>O cargueiro está isolado. O efetivo das fichas é nominal; a baixa e os afastamentos reduzem a disponibilidade da unidade até reposição e liberação. O relatório registra a operação e seus limites; a crônica acompanha a aproximação, o combate e a retirada.</p>${debReturnLinks()}</section>`;}
function debReturnReportEvidence(){return `<section class="deb-operation-evidence"><h2>Registros visuais e evidências</h2>${debFigure(debReturnOperation.approachImage,debReturnStory.coverAlt,'Reconstituição ilustrativa / Carcará na aproximação ao Santa Inércia. Não é fotografia documental.')}${debFigure(debReturnOperation.retreatImage,'Guarda do Vazio protege uma retirada médica no corredor do cargueiro','Reconstituição ilustrativa / contato com as armações e retirada; a imagem mostra um recorte da patrulha.')}<h3>O que os registros permitem afirmar</h3>${debReturnOperation.evidence.map(([status,text])=>`<div class="deb-evidence-note"><p><strong>${debEscape(status)}:</strong> ${debEscape(text)}</p></div>`).join('')}${debReturnLinks()}</section>`;}

// Os mesmos três dossiês recebem o mesmo adendo; não são criadas abas globais.
for(const key of Object.keys(debPages))debPages[key]+=debReturnFeature();
const debReturnPreviousIncidentPage=incidentPage;
incidentPage=function(route){const html=debReturnPreviousIncidentPage(route);return route==='inc-076'?html.replace('<div class="document-end">',debReturnReportEvidence()+'<div class="document-end">'):html;};

timelineThreads.push({title:'Voz de Retorno / a primeira operação detalhada da Guarda do Vazio',people:['Guarda do Vazio / patrulha GV','Tripulação civil do Santa Inércia'],groups:['Divisão Espacial Brasileira','Guarda do Vazio','Tripulações da Carcará'],events:[
  {when:'Quarenta horas sem contato regular',title:'Socorro autorizado ao Santa Inércia',text:'Uma Sentinela envia quinze militares e prepara uma segunda Carcará para evacuação. A operação cobre uma embarcação brasileira fictícia; não amplia a jurisdição da DEB.',links:[['deb-sentinela','Nave de apoio'],['deb-carcara','Transportes']]},
  {when:'INC-076 / H+17 a H+24:14',title:'A frase chega antes do fato',text:'Uma transmissão com a voz do comandante antecede em 7 min 14 s uma fala coincidente. Outras mensagens são contraditas pela observação; previsão infalível não foi demonstrada.',links:[['inc-076','Evidências e hipóteses']]},
  {when:'H+33 a H+01:01',title:'Contato e retirada em duas Carcarás',text:'Três armações hostis atingem a equipe. Um militar morre, três são feridos. A patrulha retira dois civis vivos e recupera três corpos, incluindo o militar.',links:[['cron-deb-001','Ler a crônica'],['deb-arsenal','Equipamento da Guarda']]},
  {when:'H+01:36 e acompanhamento',title:'Retorno à Sentinela, cargueiro isolado',text:'Quatorze militares e seis tripulantes dos transportes voltam vivos. Dois civis seguem em atendimento e dois continuam sem localização. A origem das transmissões permanece em investigação.',links:[['inc-076','Estado final'],['deb-guarda-do-vazio','Histórico da tropa']]}
]});

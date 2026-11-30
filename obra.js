/* SCP-0303 é um local. Pessoas retidas e equipamentos não são novos SCPs. */
const obraEscape = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const obraLinks = links => links.map(([route, text]) => '<a class="file-link" href="#' + route + '">' + obraEscape(text) + '</a>').join(' · ');
const obraParagraphs = texts => texts.map(text => '<p>' + obraEscape(text) + '</p>').join('');
function obraFigure(file, alt, caption, className) {
  return '<figure class="' + (className || 'obra-figure') + '"><img src="' + file + '" alt="' + obraEscape(alt) + '" loading="lazy"><figcaption>' + obraEscape(caption) + '</figcaption></figure>';
}

entityConductProfiles['0303'] = {
  name: 'A Obra que Entrega Amanhã',
  classification: 'Euclid',
  stance: 'Nocivo / retenção e incorporação compulsórias',
  relationship: 'Local sob isolamento territorial',
  state: 'Perímetro estável no P-303; interior ativo e pessoas não recuperadas',
  agency: 'O prédio retém visitantes e os converte progressivamente em trabalhadores. A voz do Encarregado distribui ordens, mas sua fonte e a existência de uma consciência dirigente não foram demonstradas.',
  reason: 'A localização e os limites externos permanecem estáveis. A Fundação impede novas entradas por controle de área, enquanto o interior exige monitoramento e exploração remota. Euclid descreve os requisitos de isolamento; não indica que as vítimas estejam seguras ou que a transformação tenha sido interrompida.'
};

const obraStages = [
  ['01 / Desorientação', 'A pessoa procura a saída e ainda consegue explicar quem é, onde entrou e por que quer sair. Portas, corredores e escadas deixam de corresponder ao caminho percorrido. Vozes oferecem uma próxima tarefa como se ela ajudasse a chegar ao térreo.'],
  ['02 / Redução da autonomia', 'O raciocínio fica lento, lembranças pessoais perdem clareza e ordens simples de trabalho passam a dominar a atenção. Pedidos de retirada cedem lugar a frases como “preciso terminar isso primeiro”. A pessoa pode trabalhar enquanto tenta pedir ajuda.'],
  ['03 / Deformação funcional', 'Antebraços se alongam, mãos engrossam e a pele adquire placas ásperas semelhantes a cimento. Postura e articulações passam a favorecer movimentos repetitivos. O rosto perde expressão. As mudanças não são apenas roupa suja ou poeira sobre a pele.'],
  ['04 / Operário incorporado', 'A identidade fica profundamente comprometida. O indivíduo reconhece tarefas e ferramentas, mas pode não responder ao próprio nome. O corpo continua trabalhando por tempo indeterminado, com cansaço e dor. Breves respostas pessoais não demonstram recuperação.']
];

const obraEquipment = [
  {
    name: 'Olheiro / drone de reconhecimento', code: 'E-303',
    form: 'Aeronave compacta com rotores protegidos, câmera e luz de inspeção.',
    use: 'Reconhece desníveis, registra os pavimentos acessíveis e procura pessoas sem colocar um operador no interior.',
    operation: 'Executa trajetos curtos, grava localmente e tenta regressar quando perde comunicação ou atinge a reserva definida para a missão.',
    limit: 'Bateria, poeira, impacto e falta de rota de retorno. Um corredor conhecido pode deixar de levar ao ponto de lançamento.'
  },
  {
    name: 'Rodapé / robô terrestre', code: 'R-303',
    form: 'Plataforma de esteiras com câmera elevada, manipulador e caixa de dados.',
    use: 'Examina pisos, recolhe objetos e transporta sensores em trechos compatíveis com o porte.',
    operation: 'O braço manuseia materiais de observação. O registro local conserva o percurso mesmo sem transmissão ao posto.',
    limit: 'Escadas, entulho e mudanças de passagem podem imobilizá-lo. Manipular uma ferramenta encontrada não autoriza executar uma ordem da obra.'
  },
  {
    name: 'Andaime / humanoide autônomo', code: 'H-303',
    form: 'Robô bípede industrial, sem pele ou rosto humano, com mãos articuladas e cabeça de sensores.',
    use: 'Opera portas comuns, sobe escadas compatíveis, conversa por alto-falante e tenta acompanhar uma vítima até uma saída.',
    operation: 'Usa autonomia local de navegação e tarefas limitadas. Comandos de missão vêm do posto externo; mensagens do interfone são registradas como dados do ambiente.',
    limit: 'Pode se perder, sofrer avarias ou retornar sem a pessoa. O INC-069 não demonstrou contaminação da inteligência artificial nem resgate humano.'
  },
  {
    name: 'Estação externa / comando e arquivo', code: 'P-303',
    form: 'Posto de controle, equipamentos de recepção e armazenamento fora do prédio.',
    use: 'Confere entradas de máquinas, recebe dados recuperados e mantém o relógio externo de referência.',
    operation: 'Compara versões de mapa, integridade dos arquivos e imagens dos dois lados do acesso. Falta de sinal não é preenchida como filmagem contínua.',
    limit: 'O posto não vê os setores sem sensor e não recupera dados de uma máquina que ainda não voltou. O mapa é um registro de percurso, não uma planta permanente.'
  }
];

containmentUnits['0303'] = {
  name: 'A Obra que Entrega Amanhã',
  title: 'P-303 / Perímetro de interdição',
  risk: 'Retenção espacial, perda de autonomia e deformação de pessoas',
  intro: 'A contenção fica no terreno original, fora da BR-67. A Fundação adquiriu o lote por uma empresa de fachada e mantém a aparência de obra interditada por risco estrutural. A fachada tem quatro pavimentos; o interior não cabe nessa geometria. Postos, operadores e manutenção ficam fora do prédio.',
  points: [
    ['01 / Perímetro e cobertura', 'Tapumes, cercas e controle do lote impedem entrada de curiosos. A cobertura administrativa sustenta a interdição. O perímetro externo permanece estável e é conferido por referências de fora.'],
    ['02 / Limite de ingresso', 'Os acessos do prédio ficam fechados e monitorados. A retenção observada começa ao atravessar uma entrada; tocar uma ferramenta não é requisito. Não se faz inspeção humana informal para conferir uma porta.'],
    ['03 / Lançamento de máquinas', 'Drones, plataformas e humanoides partem de um apoio externo. Cada saída recebe identificador, objetivo e conferência de retorno. As máquinas não têm tarefa de reparo ou construção.'],
    ['04 / Posto e arquivo', 'Operadores comparam relógio externo, áudio, dados locais e trajetos. As câmeras dos Classes D forneceram trechos iniciais; o acompanhamento posterior depende de reencontros pelas máquinas. Não existe imagem contínua de todo o prédio.'],
    ['05 / Recepção e inspeção', 'Máquinas que regressam são identificadas antes da descarga dos arquivos. A chegada de equipamento não encerra uma busca humana. Até o registro atual, ninguém preso foi retirado com sucesso.']
  ],
  limit: 'O isolamento impede novas entradas e preserva o sigilo. Não controla os corredores, não interrompe o trabalho dos incorporados e não demonstra reversão cognitiva ou corporal. A continuidade interna não é registrada como rompimento do perímetro externo.',
  plans: [
    {code: 'A', name: 'Obra interditada',
      trigger: 'Limites externos estáveis e nenhum ingresso indevido.',
      lead: 'Segurança e administração do P-303; Resenhinhos no perímetro.',
      steps: [
        ['Conferir por fora', 'Comparar marcos externos, fechamentos, imagens da fachada e registros de acesso. Não contar pavimentos internos pelas janelas.'],
        ['Manter a interdição', 'Impedir ingresso civil e circulação junto às entradas. Encaminhar manutenção do perímetro sem atravessar o prédio.'],
        ['Passar o plantão', 'Registrar pessoas externas presentes, máquinas em missão, pendências e últimos contatos internos.']
      ],
      done: 'Perímetro íntegro, equipe externa conferida e ingressos sob controle.',
      failure: 'Pessoa atravessou um acesso: Plano C. Mudança externa: Plano D.'
    },
    {code: 'B', name: 'Exploração sem operador dentro',
      trigger: 'Missão robótica aprovada e apoio externo pronto.',
      lead: 'Contenção e Engenharia executa; Pesquisa define objetivo; Camera Man acompanha o arquivo autorizado.',
      steps: [
        ['Preparar uma missão limitada', 'Escolher equipamento e tarefa de observação. Conferir gravação local e política de retorno. Nenhuma rotina inclui obedecer ao Encarregado ou terminar serviços.'],
        ['Registrar cada passagem', 'Anotar equipamento, relógio externo e versão do percurso. Mapas antigos entram como referência, sujeitos a mudança.'],
        ['Tratar perda de sinal', 'A máquina conserva dados e aplica sua rotina local de retorno. A equipe externa não entra para restabelecer o rádio.'],
        ['Conferir a recepção', 'Identificar a máquina, descarregar arquivos e registrar danos. Material recuperado não é uma pessoa recuperada.']
      ],
      done: 'Equipamento recebido e dados conferidos, ou perda registrada com última posição conhecida.',
      failure: 'Ausência mantém a máquina como não recuperada. Nova tentativa exige objetivo próprio, sem transformar um robô perdido em motivo automático para enviar gente.'
    },
    {code: 'C', name: 'Pessoa retida',
      trigger: 'Ingresso humano ou impossibilidade de retornar pelo acesso observado.',
      lead: 'Comando do P-303 com Pesquisa e suporte médico externo.',
      steps: [
        ['Impedir entradas em cadeia', 'Fechar o acesso externo para terceiros e preservar o último percurso. Uma pessoa perdida não autoriza outra a segui-la.'],
        ['Estabelecer contato', 'Pedir nome ou matrícula, posição e descrição do caminho, enquanto houver compreensão e comunicação. Registrar pedidos de retirada.'],
        ['Tentar localização remota', 'Empregar as máquinas em percurso autorizado. Retorno acompanhado, quando tentado, continua experimental.'],
        ['Atualizar o estado', 'Separar localizado, comunicante, retido, incorporado e recuperado. Nenhuma imagem de uma pessoa trabalhando comprova que ela escolheu permanecer.']
      ],
      done: 'Uma eventual saída só será confirmada por recepção física fora do prédio e avaliação independente. Esse resultado ainda não ocorreu.',
      failure: 'Manter registro de retenção e acompanhamento possível. Perda de contato não confirma morte nem autoriza declarar resgate.'
    },
    {code: 'D', name: 'Mudança além da fachada',
      trigger: 'Suspeita de alteração do lote externo ou de acesso anômalo fora dos limites conhecidos.',
      lead: 'Comando territorial e Contenção e Engenharia.',
      steps: [
        ['Conferir fontes externas', 'Comparar marcos, registro independente e observadores que não entraram. Não usar apenas um sensor interno como prova de expansão.'],
        ['Afastar o perímetro', 'Se houver alteração confirmada, retirar o apoio da área afetada e impedir aproximação civil.'],
        ['Reavaliar a contenção', 'Solicitar nova avaliação de limites e classe. Este plano é contingência: não registra expansão externa já ocorrida.']
      ],
      done: 'Suspeita esclarecida ou novo perímetro estabelecido com despacho próprio.',
      failure: 'Manter exclusão ampliada e escalar a resposta conforme o risco verificado.'
    },
    {code: 'E', name: 'Ingresso humano excepcional',
      trigger: 'Despacho específico do Colegiado para pesquisa humana, fora da rotina robótica.',
      lead: 'Direção autoriza a perda prevista; Bovas responde pelo objetivo científico; custódia e arquivo registram a execução.',
      steps: [
        ['Conferir o despacho', 'Identificar objetivo, pessoas alocadas e consequências aceitas. A voz da obra não integra a autoridade da Fundação.'],
        ['Abrir registro próprio', 'Preservar identidade de custódia, condição inicial, comunicação e decisão de prosseguir diante de falha.'],
        ['Separar resultado de retorno', 'Dados úteis não autorizam marcar a pessoa como recuperada. Entrada adicional depende da autorização específica, não da promessa de que a próxima porta sai no pátio.']
      ],
      done: 'Execução documentada com localização e condição atuais de cada custodiado.',
      failure: 'Pedido de retirada ou impossibilidade de retorno permanece no arquivo. A execução EXP-0303-001 terminou com dois custodiados retidos; nenhum novo ingresso é realizado automaticamente por este plano.'
    }
  ]
};

const obraIncidents = [
  {
    id: 'INC-068', title: 'A portaria ficava no oitavo', scope: 'externo',
    location: 'Obra fictícia do Pátio das Palmeiras / interior de São Paulo',
    period: 'Após o INC-067 / descoberta de SCP-0303',
    status: 'ENCERRADO / ISOLAMENTO TERRITORIAL ESTABELECIDO',
    people: [['SCP-0303 / a obra', 'scp-0303'], ['Resenhinhos / perímetro', 'resenhinhos'], ['Dr. Bovas / análise', 'dr-bovas'], ['Camera Man / arquivo', 'camera-man'], ['Contenção e Engenharia', 'fundacao']],
    summary: 'Relatos de trabalhadores desaparecidos levaram a Fundação a um prédio inacabado de quatro pavimentos. Uma inspeção por equipamento remoto mostrou escadas e corredores excedentes. Três adultos distintos continuavam trabalhando no interior, com alterações de postura, mãos e expressão. Nenhum foi retirado.',
    conflict: 'O acesso visto da rua deixava de corresponder à passagem observada por dentro. A mesma porta filmada pelo equipamento dava para um depósito, enquanto a equipe externa continuava diante do pátio.',
    sequence: 'Os Resenhinhos impediram novas entradas e retiraram curiosos do entorno. Contenção e Engenharia colocou uma câmera de inspeção no acesso, sem ingresso humano. A passagem visível não correspondia ao espaço do lado de fora. A conexão foi interrompida depois de mostrar uma escada que seguia para além dos pavimentos externos.\n\nA observação posterior por drone registrou três trabalhadores em pontos diferentes. Eles repetiam serviços e respondiam de forma limitada. Uma voz pelo interfone informou que a portaria ficava no oitavo. Bovas manteve a descoberta como retenção espacial em estudo; não tratou a indicação como rota de evacuação.\n\nO lote foi adquirido por cobertura administrativa, os acessos foram fechados e o posto P-303 foi preparado fora do prédio. Camera Man preservou os arquivos recebidos, incluindo suas interrupções.',
    impacts: ['Três trabalhadores anteriores distintos foram observados no interior, sem recuperação. O total de pessoas presas permanece desconhecido.', 'Nenhum novo ingresso humano da Fundação ou ferimento da equipe ocorreu nesta resposta. Nenhuma morte foi confirmada.', 'Uma câmera de inspeção deixou de transmitir e não foi recuperada. O lote e a fachada permaneceram estáveis.'],
    demonstration: 'O volume interno excede a fachada e as conexões podem mudar. O isolamento externo foi estabelecido; controlar o terreno não libertou seus ocupantes.',
    dialogue: [['Operador', 'Estou diante da porta. A câmera deveria mostrar este pátio.'], ['Registro remoto', 'A imagem mostra uma sala de materiais e outra escada.'], ['Interfone sem fonte localizada', 'A portaria fica no oitavo.'], ['Resenhinho', 'O prédio tem quatro.'], ['Interfone', 'Então ainda falta metade.'], ['Bovas', 'Ninguém acompanha a câmera. Fechem o acesso externo.']],
    outcome: 'SCP-0303 passou à contenção territorial no P-303. Os três trabalhadores observados permaneceram no interior. A pesquisa humana posterior pertence a EXP-0303-001; suas duas retenções não ocorreram durante este primeiro isolamento.'
  },
  {
    id: 'INC-069', title: 'A saída levou ao almoxarifado', scope: 'externo',
    location: 'Interior de SCP-0303 / missão robótica controlada do P-303',
    period: 'Após o encerramento documental de EXP-0303-001',
    status: 'ENCERRADO / DADOS RECUPERADOS, PESSOAS RETIDAS',
    people: [['SCP-0303', 'scp-0303'], ['D-041 e D-042 / custodiados retidos', 'exp-0303-001'], ['Contenção e Engenharia / máquinas', 'fundacao'], ['Bovas / objetivo científico', 'dr-bovas'], ['Camera Man / conferência', 'camera-man'], ['Resenhinhos / posto externo', 'resenhinhos']],
    summary: 'Olheiro E-303-01, Rodapé R-303-01 e Andaime H-303-01 entraram para localizar os dois Classes D e testar um retorno acompanhado. As máquinas reencontraram os custodiados. H-303-01 conduziu D-042 até uma passagem antes usada como saída, mas os dois chegaram a um almoxarifado interno. A pessoa voltou ao trabalho; o robô regressou sozinho.',
    failure: 'O percurso recuperado na ida não permanecia equivalente quando repetido com a pessoa. A autonomia de navegação permitiu continuar a missão, mas não tornou o mapa uma estrutura fixa.',
    sequence: 'O equipamento reencontrou D-041 trabalhando numa parede. A matrícula e a câmera presa ao peito permitiram comparar o avistamento com os registros anteriores. D-042 foi localizado perto de um carrinho de materiais e respondeu ao alto-falante por frases curtas.\n\nH-303-01 pediu que D-042 o acompanhasse. Na passagem prevista para o pátio, ambos entraram numa sala de estoque. O custodiado pediu uma colher de pedreiro e retornou à atividade. A máquina não o levou ao exterior. Durante a movimentação no corredor, a queda de um fragmento de tijolo danificou a câmera esquerda do humanoide.\n\nR-303-01 filmou uma página do livro de ponto com as duas matrículas e a indicação de primeiro dia. E-303-01 perdeu contato e não retornou. H-303-01 e R-303-01 encontraram um acesso externo e foram recebidos no posto, sem pessoa transportada. Os arquivos locais mostraram o desvio e conservaram a conversa. Nenhum operador humano atravessou a entrada para recuperar o drone.',
    impacts: ['Nenhuma pessoa foi libertada. D-041 e D-042 continuaram retidos, vivos nos últimos avistamentos da missão.', 'Nenhuma nova morte ou lesão humana foi confirmada neste incidente.', 'Um drone E-303-01 não recuperado; uma câmera de H-303-01 avariada. R-303-01 retornou sem dano registrado.'],
    demonstration: 'Robôs podem reencontrar pessoas e recuperar dados, mas continuam sujeitos à geometria variável. O episódio não demonstrou alteração da inteligência artificial ou obediência dos equipamentos ao Encarregado.',
    dialogue: [['Andaime / mensagem do posto', 'D-042, acompanhe até o acesso indicado.'], ['D-042', 'É para buscar material?'], ['Posto', 'É para sair.'], ['Registro local', 'A passagem termina num almoxarifado, sem pátio visível.'], ['D-042', 'A colher fica aqui.'], ['Operador externo', 'Humanoide recebido. Não trouxe ninguém.'], ['Interfone gravado no interior', 'Estamos há quarenta e três dias sem registrar acidentes.']],
    outcome: 'Dois equipamentos e seus arquivos foram recebidos fora do prédio. O drone permaneceu não recuperado, sem destruição confirmada. Os dois custodiados continuaram no interior. A rotina de exploração passou a depender de máquinas, sem declarar um método eficaz de resgate ou imunidade espacial dos robôs.'
  }
];
incidentReports.push(...obraIncidents);

const obraContact = {
  id: '0303', code: 'PC-0303', name: 'A Obra que Entrega Amanhã',
  title: 'Quatro andares vistos da rua', isLocation: true,
  admissionTitle: 'Reconhecimento e isolamento territorial', admissionLabel: 'Custódia territorial',
  mode: 'Descoberta e isolamento de local',
  when: 'Após o INC-067 / descoberta registrada no INC-068',
  place: 'Canteiro fictício do Pátio das Palmeiras / interior de São Paulo',
  image: 'scp-0303-exterior.webp',
  people: [['Resenhinhos', 'resenhinhos'], ['Dr. Bovas', 'dr-bovas'], ['Camera Man', 'camera-man'], ['Contenção e Engenharia', 'fundacao']],
  summary: 'A investigação de desaparecimentos encontrou um prédio cujo interior excedia os quatro pavimentos externos. A Fundação conteve a exposição pública e estabeleceu um perímetro permanente no próprio terreno.',
  arrival: 'O local não foi transportado à BR-67. O lote foi adquirido por cobertura administrativa e o P-303 passou a impedir entradas e apoiar observação remota.',
  result: 'Perímetro externo estabelecido. Três trabalhadores anteriores observados permaneceram no interior; nenhuma libertação foi demonstrada.',
  discovery: [
    'Relatos de falta de retorno se acumulavam em torno de uma obra que seguia anunciando entrega para o dia seguinte. A fachada tinha quatro pavimentos e sinais de paralisação. Durante observação externa, era possível ouvir trabalho em horários nos quais nenhum acesso havia sido aberto.',
    'A Fundação conferiu os registros disponíveis e isolou o entorno antes de colocar equipamento no acesso. Uma câmera mostrou uma sala que não correspondia ao pátio visto pelos observadores de fora. A primeira transmissão terminou sem recuperar a câmera.'
  ],
  contact: [
    'Os primeiros contatos ocorreram por alto-falante e equipamento remoto. Três trabalhadores distintos foram filmados repetindo serviços, com respostas limitadas e alterações corporais. A origem individual e o número total de ocupantes não puderam ser estabelecidos.',
    'A voz chamada Encarregado indicou uma portaria num pavimento excedente. Nenhum corpo associado à voz foi localizado. A equipe não tratou uma instrução do interfone como autorização para mandar agentes ao interior.'
  ],
  stages: [
    ['Restringir a aproximação', 'Os Resenhinhos fecharam acessos do entorno e mantiveram pessoal fora do prédio. O registro inicial foi feito sem entrada humana da Fundação.'],
    ['Conferir a diferença espacial', 'Imagens externas e trajetos de equipamento mostraram que a escada interna não correspondia aos quatro pavimentos da fachada. O mapa foi mantido como registro parcial.'],
    ['Estabelecer o P-303', 'A cobertura administrativa adquiriu o lote e sustentou a interdição por risco estrutural. Postos e apoio técnico ficaram fora do acesso anômalo.'],
    ['Separar isolamento de resgate', 'A contenção foi registrada por controle territorial. A permanência dos trabalhadores não foi descrita como recuperação ou tratamento.']
  ],
  dialogue: [['Resenhinho', 'O prédio está fechado. Ainda tem serviço lá dentro.'], ['Bovas', 'Conferimos daqui. Ninguém atravessa por iniciativa própria.'], ['Interfone', 'Quem está na entrada pode ajudar a descarregar.'], ['Operador', 'É para responder?'], ['Bovas', 'Registre a mensagem.']],
  aftermath: [
    'O INC-068 registra o mesmo reconhecimento e isolamento. A câmera não recuperada e os três trabalhadores observados pertencem àquela ocorrência, sem nova contagem de vítimas neste relato.',
    'EXP-0303-001, posterior, alocou D-041 e D-042 no interior. As duas retenções e a transformação observada fazem parte da execução de pesquisa. O INC-069 acompanha a exploração robótica realizada depois.'
  ],
  lessons: ['O próprio local é o SCP; seus ocupantes não são novos números SCP.', 'Uma fachada estável pode ocultar trajetos variáveis.', 'Um perímetro fechado impede entradas, mas não demonstra libertação de quem já está dentro.'],
  followups: [['inc-068', 'Descoberta e isolamento'], ['exp-0303-001', 'Exposição dos Classes D'], ['inc-069', 'Exploração robótica'], ['cela-0303', 'Perímetro e planos']],
  staff: ['dr-bovas', 'resenhinhos', 'camera-man']
};
firstContactRecords.push(obraContact);
firstContactById['0303'] = obraContact;

const obraInterviews = [
  {
    id: 'ent-0303-01', code: 'ENT-0303-01', title: 'A porta não dá mais lá',
    when: 'Primeira fase de EXP-0303-001 / D-041 ainda comunicante',
    people: [['D-041 / custodiado', 'exp-0303-001'], ['Dr. Bovas', 'dr-bovas'], ['Camera Man / arquivo', 'camera-man']],
    setup: 'Conversa pelo circuito da câmera corporal, antes da perda de transmissão. Bovas e o operador permanecem no apoio externo. O trecho não representa comunicação contínua durante os dias seguintes.',
    purpose: 'Conferir orientação, memória recente e tentativa de retorno pelo acesso de entrada.',
    lines: [
      ['Bovas', 'Informe a matrícula e o caminho por onde entrou.'],
      ['D-041', 'Quarenta e um. Pela porta de ferro. Subi oito degraus, não subi um andar inteiro.'],
      ['Bovas', 'Volte pelo mesmo caminho.'],
      ['D-041', 'Eu voltei. A porta agora dá num depósito. Eu consigo ouvir o pátio, mas não chego nele.'],
      ['Bovas', 'Descreva o que está diante de você.'],
      ['D-041', 'Saco de cimento. Uma mesa com nome de gente. Não quero assinar isso.'],
      ['Interfone', 'O material não vai subir sozinho.'],
      ['D-041', 'Doutor, me tira daqui.'],
      ['Bovas', 'A posição está registrada. Aponte a câmera para a escada.'],
      ['D-041', 'Você está vendo que eu estou voltando para o mesmo lugar?'],
      ['Bovas', 'Estou vendo o trecho transmitido. Precisamos conferir a ligação entre as portas.'],
      ['D-041', 'Não manda outro cara. Fecha isso por fora.'],
      ['Registro', 'A transmissão mostra o custodiado diante da porta. A imagem seguinte retorna ao depósito.']
    ],
    outcome: 'D-041 permaneceu no interior. O pedido de retirada foi preservado. O despacho da execução permitiu a segunda alocação comparativa; D-042 entrou depois, sem que o retorno do primeiro tivesse sido obtido.',
    links: [['protocolo-0303-01', 'Autorização'], ['exp-0303-001', 'Execução e retenções'], ['scp-0303', 'Dossiê']]
  },
  {
    id: 'ent-0303-02', code: 'ENT-0303-02', title: 'Depois do acabamento',
    when: 'Reencontro robótico posterior à execução / registro do INC-069',
    people: [['D-042 / retido', 'exp-0303-001'], ['Dra. Joana / avaliação remota', 'dr-joana'], ['Camera Man / áudio recuperado', 'camera-man']],
    setup: 'Perguntas de avaliação transmitidas pelo alto-falante do humanoide, com armazenamento local dos trechos. Joana permanece no posto externo. Não houve sessão presencial nem retirada do custodiado.',
    purpose: 'Avaliar reconhecimento da matrícula e compreensão da proposta de saída.',
    lines: [
      ['Joana', 'Qual é a sua matrícula?'],
      ['D-042', 'Está no ponto.'],
      ['Joana', 'Como você era chamado antes de entrar?'],
      ['D-042', 'Hoje é o primeiro dia.'],
      ['Joana', 'O registro externo acompanha você há vários dias.'],
      ['D-042', 'Então está atrasado.'],
      ['Joana', 'D-042, olhe para a câmera. Você quer sair deste prédio?'],
      ['D-042', 'Depois do acabamento.'],
      ['Joana', 'O acabamento termina quando?'],
      ['D-042', 'Amanhã.'],
      ['Joana', 'Você consegue parar de mover essa peça enquanto responde?'],
      ['Registro local', 'O custodiado interrompe o gesto por alguns segundos, mantém a mão na ferramenta e retoma a tarefa.'],
      ['D-042', 'Se eu largar, fica para quem?'],
      ['Interfone', 'Pedido de saída registrado como abandono de função.'],
      ['Joana', 'Anote a resposta à matrícula e a interrupção breve. Não registrem isso como recuperação.']
    ],
    outcome: 'O contato mostrou compreensão limitada e retorno rápido à tarefa. A tentativa de condução posterior terminou no almoxarifado, como registra o INC-069. A avaliação não demonstrou reversão nem libertação.',
    links: [['inc-069', 'Missão e retorno das máquinas'], ['exp-0303-001', 'Histórico de D-042'], ['scp-0303', 'Arquivo da obra']]
  }
];

const obraExecutionStages = [
  ['Autorização e primeira alocação', 'O Colegiado aprovou PR-0303-01 com previsão de perda de retorno e comprometimento dos sujeitos. Bovas definiu o objetivo científico. D-041, adulto sob custódia, recebeu câmera e comunicação e foi conduzido até o acesso; a escolta permaneceu fora. A ordem não dependia de consentimento.'],
  ['Falha de retorno', 'D-041 atravessou a entrada e não conseguiu reencontrar a saída. A fala ainda era coerente, e o pedido de retirada ficou gravado em ENT-0303-01. A primeira transmissão terminou depois. O trecho não mostra todos os movimentos seguintes.'],
  ['Segunda alocação', 'O despacho permitia uma comparação entre dois sujeitos. Depois da falha do primeiro, Bovas mandou prosseguir com D-042 para verificar se as conexões e os relatos se repetiam. D-042 também não retornou. A segunda entrada não foi uma equipe de resgate.'],
  ['Acompanhamento por reencontros', 'Nos dias seguintes, máquinas localizaram os dois em tarefas repetitivas. A primeira observação de deformação em D-041 antecedeu a de D-042. No décimo segundo dia externo, ambos apresentavam perda acentuada de autonomia e alterações de mãos, braços e postura. Os intervalos sem imagem permaneceram no arquivo.'],
  ['Encerramento documental', 'A direção encerrou essa execução com os dois custodiados retidos e vivos nos últimos avistamentos. Dados de orientação, linguagem e deformação foram considerados obtidos. Não houve retorno humano, corpo recuperado, reversão ou morte confirmada. O monitoramento possível continuou.']
];

function obraResearchCard() {
  return '<section class="entity-conduct"><div class="eyebrow">PR-0303-01 / SCP-0303</div><h2>Incorporação ao Quadro</h2><p>Uma execução registrada, dois Classes D retidos e nenhuma libertação confirmada. A direção obteve dados de exposição e manteve os custodiados como não recuperados.</p><p>' + obraLinks([['protocolo-0303-01', 'Protocolo e autorização'], ['exp-0303-001', 'Execução e consequências'], ['cron-0303-001', 'Amanhã eu vou embora']]) + '</p></section>';
}

function obraProtocolPage() {
  return crumb('PESQUISA / PR-0303-01') + '<article class="obra-dossier"><div class="eyebrow">PR-0303-01 / AUTORIZAÇÃO DE EXPOSIÇÃO HUMANA</div><h1>Incorporação ao Quadro</h1><span class="tag red">EXECUÇÃO REGISTRADA / DOIS RETIDOS</span><p class="intro">Observar o que acontece com uma pessoa que entra, tenta sair e permanece exposta ao prédio.</p><h2>Objetivo e autoridade</h2>' +
    obraParagraphs([
      'O Colegiado Diretivo autorizou a exposição comparativa de dois Classes D adultos ao SCP-0303, com risco expresso de não retorno, perda de autonomia e alterações físicas. Bovas respondeu pela condução científica. A autorização não ofereceu um método de retirada comprovado.',
      'A investigação buscava comparar caminho de entrada, tentativa de retorno, linguagem e progressão corporal. A segunda alocação foi mantida após o primeiro sujeito informar que não conseguia sair. A perda de retorno não interrompeu automaticamente a ordem.'
    ]) +
    '<h2>Sequência autorizada</h2><ol><li>Registrar estado inicial, matrícula e equipamento de cada custodiado.</li><li>Conduzir o primeiro ao acesso, preservando o pessoal da Fundação do lado externo.</li><li>Solicitar descrição do caminho e tentativa de retorno; conservar pedidos de retirada.</li><li>Realizar a segunda alocação conforme o despacho comparativo e registrar a decisão de prosseguir.</li><li>Acompanhar pelos meios disponíveis e encerrar a execução com o estado real dos sujeitos, mesmo que não retornem.</li></ol>' +
    '<h2>Resultado não equivale a libertação</h2><p>EXP-0303-001 forneceu observações dos dois custodiados, que permaneceram presos. A direção encerrou a execução pelos dados obtidos; a impossibilidade de retorno permaneceu nos prontuários. O arquivo preserva a ordem e suas consequências.</p>' +
    '<h2>Regime posterior</h2><p>A exploração rotineira passou às máquinas. Um novo ingresso humano exige despacho específico do Plano E e registro próprio; não há outra alocação executada nesta atualização. O Programa de Desresenha continua vigente.</p>' +
    '<p>' + obraLinks([['exp-0303-001', 'Ler a execução'], ['scp-0303', 'Dossiê'], ['pesquisa', 'Arquivo de pesquisa']]) + '</p><div class="document-end">FIM DO PROTOCOLO / PR-0303-01</div></article>';
}

function obraExecutionPage() {
  return crumb('PESQUISA / EXP-0303-001') + '<article class="obra-dossier"><div class="eyebrow">EXP-0303-001 / EXECUÇÃO ENCERRADA, RETENÇÃO EM CURSO</div><h1>Dois nomes no ponto</h1><span class="tag red">D-041 E D-042 / NÃO RECUPERADOS</span><p class="intro">Os custodiados entraram. As câmeras trouxeram trechos da experiência; as pessoas continuaram na obra.</p>' +
    obraFigure('scp-0303-incorporados.webp', 'Reconstituição dos adultos D-041 e D-042 deformados e trabalhando no interior da obra', 'RECONSTITUIÇÃO ILUSTRATIVA / D-041 e D-042 após exposição. A cena não é uma fotografia contínua nem uma instalação de pesquisa construída pela Fundação dentro do SCP.') +
    '<h2>Alocação e condição inicial</h2><p>Dois Classes D adultos, D-041 e D-042, em uniformes laranja e com câmeras corporais. Não eram funcionários voluntários nem integrantes de uma MTF. D-014 e D-028 não participaram. Os três trabalhadores anteriores já observados pertencem ao histórico do local.</p>' +
    '<h2>Como a execução prosseguiu</h2><div class="combat-sequence">' + obraExecutionStages.map(([title, text]) => '<section class="combat-beat"><h3>' + title + '</h3><p>' + text + '</p></section>').join('') + '</div>' +
    '<h2>Condições observadas</h2>' + obraParagraphs([
      'Os tempos foram contados pelo posto externo. A sequência das placas e dos relógios internos não foi usada como medida confiável. As primeiras câmeras forneceram trechos limitados; observações posteriores vieram de máquinas que reencontraram os custodiados.',
      'D-041 perdeu clareza de linguagem antes das alterações de braço e mão se tornarem acentuadas. D-042 apresentou progressão diferente. No décimo segundo dia externo, ambos estavam ocupados em tarefas repetitivas, com deformação funcional e resposta pessoal limitada. Esse intervalo não é um prazo universal da anomalia.',
      'Os corpos permaneceram ativos sem abastecimento convencional observado suficiente para aquele período. A obra parece sustentar funções básicas e prolongar a atividade; cansaço, dor e danos não desaparecem. Não foi demonstrada imortalidade ou duração literalmente infinita.'
    ]) +
    '<h2>Decisões preservadas</h2><blockquote><p><b>D-041:</b> Doutor, me tira daqui.</p><p><b>Registro:</b> O pedido foi anexado. A posição não permitiu retirada.</p><p><b>Operador:</b> O primeiro não voltou. A segunda alocação continua?</p><p><b>Bovas:</b> Continua conforme o despacho. Registre a comparação desde a entrada.</p></blockquote>' +
    '<h2>Estado dos custodiados</h2><div class="cell-notes"><div><h3>D-041</h3><p>Retido, vivo no último avistamento, com perda acentuada de autonomia e deformação de braços, mãos e postura. Indisponível para novas alocações. A câmera continuou presa ao corpo após deixar de transmitir.</p></div><div><h3>D-042</h3><p>Retido, vivo no último avistamento, com compreensão limitada e retorno compulsivo ao serviço. A condução robótica do INC-069 não o retirou do prédio. Não foi registrado como morto ou recuperado.</p></div></div>' +
    '<h2>Resultado</h2><p>Uma execução, duas retenções humanas, nenhuma libertação e nenhuma morte confirmada neste registro. A direção considerou obtidos dados da incorporação. O acompanhamento continuou por meios remotos, sem reclassificar o sofrimento como adesão voluntária ao trabalho.</p>' +
    '<p>' + obraLinks([['ent-0303-01', 'Pedido de retirada de D-041'], ['ent-0303-02', 'Avaliação posterior de D-042'], ['inc-069', 'Tentativa por máquinas'], ['cron-0303-001', 'Ler o conto'], ['protocolo-0303-01', 'Autorização'], ['pesquisa', 'Arquivo de pesquisa']]) + '</p><div class="document-end">FIM DA EXECUÇÃO / EXP-0303-001</div></article>';
}

function obraCard() {
  return '<a class="file-card" href="#scp-0303"><div class="file-photo"><img src="scp-0303-exterior.webp" alt="Prédio inacabado de quatro pavimentos dentro de um perímetro de interdição" loading="lazy"></div><div class="card-body"><div class="card-id">OBJETO Nº SCP-0303 / LOCAL ANÔMALO</div><h2>A Obra que Entrega Amanhã</h2><span class="tag">EUCLID</span> <span class="tag">CONTENÇÃO TERRITORIAL</span><p>A Fundação fechou o terreno. Lá dentro, o turno continua e ninguém encontrou a saída.</p><span class="file-link">ABRIR DOSSIÊ COMPLETO</span></div></a>';
}

function obraContainment(showPhoto = true) {
  const unit = containmentUnits['0303'];
  return '<section class="containment-unit" id="cela-0303"><div class="eyebrow">ÁREA EXTERNA / P-303 / LOCAL SOB ISOLAMENTO</div><h2>' + unit.title + '</h2><p>' + unit.intro + '</p>' +
    (showPhoto ? obraFigure('scp-0303-exterior.webp', 'Vista externa do prédio isolado, com tapumes, cercas, controle e apoio fora da estrutura', 'CONTENÇÃO TERRITORIAL / Reconstituição do perímetro. O prédio permanece no terreno original.') + obraFigure('scp-0303-interior.webp', 'Máquinas exploram o interior variável e encontram trabalhadores incorporados', 'INTERIOR / Reconstituição de exploração remota. O isolamento externo não interrompe a atividade dos presos.') : '') +
    '<figure class="cell-plate"><img src="cela-0303.svg" width="1200" height="800" loading="lazy" alt="Mapa do perímetro externo do P-303 com cinco componentes e uma área interna marcada como variável, sem planta definitiva"><figcaption>PLANTA DE CONTENÇÃO / O desenho explica o perímetro externo. Não é um mapa permanente do interior.</figcaption></figure><div class="cell-notes">' +
    unit.points.map(([title, text]) => '<div><h3>' + title + '</h3><p>' + text + '</p></div>').join('') +
    '</div><div class="warning"><b>LIMITE:</b> ' + unit.limit + '</div>' + containmentPlans('0303') +
    '<blockquote>“A continuidade das atividades internas não caracteriza falha de contenção, desde que o perímetro externo permaneça estável.”<br>— Diretriz de isolamento do P-303.</blockquote><p>' + obraLinks([['scp-0303', 'Dossiê da obra'], ['contencao', 'Unidades e áreas de contenção']]) + '</p></section>';
}

function obraInterviewPage(route) {
  const record = obraInterviews.find(item => item.id === route);
  if (!record) return crumb('ENTREVISTA / INDISPONÍVEL') + '<h1>Registro não encontrado</h1><a href="#scp-0303">Voltar à obra</a>';
  return crumb('SCP-0303 / ' + record.code) + '<article><div class="eyebrow">' + record.code + ' / ' + record.when + '</div><h1>' + record.title + '</h1><h2>Participantes</h2><p>' + obraLinks(record.people) + '</p><h2>Condições</h2><p>' + record.setup + '</p><p><b>Objetivo:</b> ' + record.purpose + '</p><h2>Transcrição</h2><blockquote>' +
    record.lines.map(([who, text]) => '<p><b>' + obraEscape(who) + ':</b> ' + obraEscape(text) + '</p>').join('') +
    '</blockquote><h2>Resultado</h2><p>' + record.outcome + '</p><p>' + obraLinks(record.links) + '</p><div class="document-end">FIM DA ENTREVISTA / <a href="#scp-0303">VOLTAR AO DOSSIÊ</a></div></article>';
}

function obraDossier() {
  return crumb('ANOMALIAS / SCP-0303 / LOCAL') + '<article class="obra-dossier"><div class="eyebrow">SCP-0303 / ESTRUTURA E ESPAÇO ANÔMALOS</div><h1>A Obra que Entrega Amanhã</h1><span class="tag">EUCLID</span> <span class="tag">LOCAL ISOLADO / INTERIOR ATIVO</span><p class="intro">Quatro andares vistos da rua. Uma quantidade desconhecida de pessoas que ainda não terminaram o serviço.</p><div class="detail-list"><b>Estado:</b> contido por isolamento territorial no P-303.<br><b>Exterior:</b> lote e fachada estáveis.<br><b>Interior:</b> variável; trabalhadores retidos.<br><b>Resgate:</b> nenhuma libertação bem-sucedida confirmada.<br><b>Tipo de arquivo:</b> um local, não um humanoide.</div>' +
    obraFigure('scp-0303-exterior.webp', 'Prédio de quatro pavimentos cercado por tapumes e controle externo da Fundação', 'VISTA EXTERNA / Reconstituição ilustrativa do P-303. Os postos ficam fora do prédio e a interdição pública usa cobertura administrativa.') +
    conductNote('0303') +
    '<h2>01 / Descrição do local</h2>' + obraParagraphs([
      'SCP-0303 é um prédio inacabado no canteiro fictício do Pátio das Palmeiras, no interior de São Paulo. A fachada mantém quatro pavimentos, concreto aparente, alvenaria exposta e o aviso “ENTREGA AMANHÃ”. O lote externo não mudou de posição ou dimensão nos registros disponíveis.',
      'O interior contém escadas, corredores, apartamentos e áreas de serviço que excedem o volume visto da rua. Uma porta pode deixar de levar ao pátio e abrir num depósito. Subir ou descer a mesma escada não garante reencontrar o pavimento anterior. Placas como “Só Falta Pintar” e “Agora Vai” aparecem entre designações numéricas que não formam uma sequência estável.',
      'Entrar basta para ficar sujeito à retenção. A pessoa não precisa aceitar emprego, assinar papel ou tocar uma ferramenta. O trabalho compulsivo e a deformação surgem com a permanência. A quantidade de pessoas e a extensão completa dos setores internos continuam desconhecidas.'
    ]) +
    '<h2>02 / O que o prédio faz</h2><div class="cell-notes">' +
    [
      ['Retenção espacial', 'Passagens mudam e trajetos se repetem. As saídas vistas do lado de dentro não correspondem necessariamente à fachada. A Fundação ainda não demonstrou uma retirada humana bem-sucedida.'],
      ['Obra que se prolonga', 'Um serviço concluído pode revelar outro corredor ou pavimento. Também há tarefas contraditórias: uma parede é erguida e depois recebe ordem de demolição. Isso não amplia o terreno externo conhecido.'],
      ['Memória de funcionário', 'A vítima começa a agir como se já trabalhasse ali. Colegas, turnos e obrigações passam a ocupar seu relato. Essas lembranças não foram confirmadas como uma vida anterior real.'],
      ['Incorporação ao Quadro', 'A autonomia se reduz e o corpo se altera para o serviço repetitivo. A velocidade varia entre pessoas. A capacidade de responder por alguns segundos não interrompe o processo.'],
      ['Sustentação do trabalho', 'Os corpos permanecem ativos por períodos incompatíveis com o abastecimento observado. Dor e exaustão continuam. A duração máxima e a reversão não foram demonstradas; não se estabeleceu imortalidade.'],
      ['A voz do Encarregado', 'Interfones e rádios internos emitem instruções e avisos administrativos. A voz reage a situações, mas nenhum corpo ou sala de comando correspondente foi localizado. Ela é parte do fenômeno, não um funcionário autorizado da Fundação.']
    ].map(([title, text]) => '<div><h3>' + title + '</h3><p>' + text + '</p></div>').join('') +
    '</div>' +
    obraFigure('scp-0303-interior.webp', 'Exploração robótica entre escadas impossíveis e adultos deformados em tarefas de construção', 'INTERIOR / Reconstituição conceitual dos corredores variáveis, de D-041 e D-042 em laranja e de um trabalhador anterior sem matrícula. A cena não é uma gravação contínua.') +
    '<h2>03 / Incorporação e perda de autonomia</h2><p>O plantão usa “lobotomização anômala” para descrever a redução extrema da iniciativa e da resposta pessoal. Os quatro estados abaixo organizam os sinais observados. Não são um relógio universal.</p><div class="obra-stages">' +
    obraStages.map(([title, text]) => '<section class="entity-conduct"><h3>' + title + '</h3><p>' + text + '</p></section>').join('') + '</div>' +
    obraFigure('scp-0303-estagios.webp', 'Quatro estágios conceituais de um adulto em uniforme laranja até a incorporação como trabalhador deformado', 'PRANCHA DE ESTÁGIOS / Reconstituição dos quatro estados, com uma figura adulta ilustrativa sem identificação de custodiado. A progressão não tem prazo fixo e a reversão não foi demonstrada.') +
    '<h2>04 / Quem permanece lá dentro</h2>' + obraParagraphs([
      'A Fundação distingue pelo menos três trabalhadores anteriores ao isolamento e os dois Classes D enviados na execução posterior. Isso não é um censo completo do prédio. Os trabalhadores anteriores ainda não têm identificação individual estabelecida neste arquivo.',
      'D-041 e D-042 são adultos sob custódia do Programa de Desresenha. Ambos permanecem vivos nos últimos avistamentos, com deformação e perda acentuada de autonomia. Não retornaram à BR-67. Sua condição está ligada a EXP-0303-001, sem confundir esses registros com D-014 ou D-028.',
      'As vítimas não receberam novos números SCP. A frase “trabalhador em atividade” descreve uma condição imposta pela obra, não um contrato aceito. Encontrar alguém por câmera não equivale a conseguir trazê-lo para fora.'
    ]) +
    obraFigure('scp-0303-incorporados.webp', 'D-041 e D-042 com braços alongados, mãos endurecidas e expressão vazia, repetindo serviços na obra', 'INCORPORADOS / Reconstituição dos dois Classes D adultos. A câmera presa ao uniforme é equipamento de exposição; a obra não se tornou um laboratório operado pela Fundação.') +
    '<h2>05 / Primeiro contato e isolamento</h2>' + firstContactInline('0303') +
    '<h2>06 / Exploração por máquinas</h2><p>Drones e robôs substituem o ingresso de operadores na exploração rotineira. A autonomia é necessária nos trechos sem sinal. As máquinas conservam registros locais e tentam regressar, mas continuam sujeitas a desabamentos, avarias e caminhos que mudam. Nenhuma alteração de inteligência artificial foi demonstrada.</p>' +
    obraFigure('scp-0303-equipamentos.webp', 'Olheiro, Rodapé, Andaime e estação externa, com setas indicando câmeras, manipuladores e registro local', 'RECURSOS DO P-303 / Prancha ilustrativa do apoio de Contenção e Engenharia. Sensores e manipuladores servem à exploração; os equipamentos não têm armas ou poderes de contenção anômala.') +
    '<div class="obra-equipment">' + obraEquipment.map(item => '<section class="entity-conduct"><div class="eyebrow">' + item.code + '</div><h3>' + item.name + '</h3><p><b>Como é:</b> ' + item.form + '</p><p><b>Função:</b> ' + item.use + '</p><p><b>Funcionamento:</b> ' + item.operation + '</p><p><b>Limites:</b> ' + item.limit + '</p></section>').join('') + '</div>' +
    '<h2>07 / Pesquisa com Classes D</h2>' + obraResearchCard() +
    '<h2>08 / Entrevistas e transmissões</h2><div class="operation-grid">' +
    obraInterviews.map(record => '<a class="operation-card" href="#' + record.id + '"><div class="eyebrow">' + record.code + '</div><h3>' + record.title + '</h3><p>' + record.purpose + '</p><span class="file-link">Ler a transcrição</span></a>').join('') +
    '</div><h2>09 / Incidentes</h2><div class="incident-grid">' +
    obraIncidents.map(record => '<section class="incident-card"><div class="eyebrow">' + record.id + '</div><h3>' + record.title + '</h3><p>' + record.summary + '</p><p><b>Resultado:</b> ' + record.impacts[0] + '</p><a class="file-link" href="#' + record.id.toLowerCase() + '">Ler resposta e consequências</a></section>').join('') +
    '</div><h2>10 / Perímetro e planos de contenção</h2>' + obraContainment(false) +
    '<h2>11 / O que continua sem resposta</h2>' + obraParagraphs([
      'A origem do espaço excedente, a fonte do material e a identidade da voz continuam desconhecidas. Uma indicação de pavimento não garante altitude real; o livro de ponto pode chamar um trabalhador antigo de recém-chegado.',
      'Ainda não há método confirmado de libertação ou reversão. A pesquisa considera possível que pessoas nas fases iniciais conservem mais capacidade de colaborar, mas isso não virou um resgate demonstrado. Os planos registram essa diferença.',
      'O lugar é estudado por seus próprios registros. Não há ligação confirmada com o Banquete, a balada de SCP-0672, FESTA-01, o Culto do Reboco ou o Demiurgo de Bovas. A semelhança entre termos, paredes ou espaços anômalos não estabelece uma origem comum.'
    ]) +
    '<h2>12 / Crônica — Amanhã eu vou embora</h2><p>O pedido de saída, a segunda alocação e o retorno de um robô que trouxe os arquivos.</p><p>' + obraLinks([['cron-0303-001', 'Ler o conto em seis capítulos'], ['linha-do-tempo', 'Linha do tempo'], ['pesquisa', 'Protocolos e execuções']]) + '</p><div class="document-end">FIM DO DOSSIÊ / SCP-0303 · <a href="#arquivo">VOLTAR AO CATÁLOGO</a></div></article>';
}

function obraRelated(route) {
  const notes = {
    'dr-bovas': 'Bovas dirigiu o objetivo de PR-0303-01 e mandou prosseguir com D-042 após a falha de retorno de D-041, conforme o despacho comparativo. Os dados foram obtidos; os dois continuaram retidos. Nenhum brainrot ou Ofício foi usado nessa execução.',
    'dr-joana': 'Joana avaliou remotamente a compreensão de D-042 durante a exploração posterior. Registrou que uma resposta breve não significava recuperação. Permaneceu no posto externo; a conversa não concedeu saída ou proteção especial aos custodiados.',
    'camera-man': 'Camera Man preservou os trechos das câmeras corporais e confrontou os arquivos locais recuperados das máquinas. Os intervalos sem imagem continuam explícitos. A recepção de dados não foi registrada como recepção das pessoas.',
    'resenhinhos': 'A força padrão isolou o terreno e mantém os acessos externos. Os operadores de segurança não entraram na obra para seguir as cobaias ou recuperar equipamento perdido. A exploração usa recursos dedicados de Contenção e Engenharia, sem superpoderes concedidos à guarnição.',
    'classe-d': 'D-041 e D-042 foram alocados em EXP-0303-001 e permanecem retidos no prédio, vivos nos últimos avistamentos e indisponíveis. A redução de autonomia e a deformação constam de seus registros. Nenhum deles foi declarado morto, recuperado ou substituto de D-014 e D-028.'
  };
  if (!notes[route]) return '';
  return '<section class="entity-conduct"><h2>SCP-0303 / A Obra que Entrega Amanhã</h2><p>' + notes[route] + '</p><p>' +
    obraLinks([['scp-0303', 'Dossiê'], ['protocolo-0303-01', 'Autorização'], ['exp-0303-001', 'Dois custodiados retidos'], ['inc-069', 'Exploração robótica'], ['cron-0303-001', 'Crônica']]) + '</p></section>';
}

function obraIncidentLinks(id) {
  if (!obraIncidents.some(record => record.id === id)) return '';
  const links = id === 'INC-068' ? [['pc-0303', 'Descoberta e isolamento'], ['exp-0303-001', 'Exposição posterior']] :
    [['exp-0303-001', 'Histórico dos custodiados'], ['ent-0303-02', 'Avaliação pelo humanoide'], ['cron-0303-001', 'Amanhã eu vou embora']];
  return '<section class="entity-conduct"><h2>Acompanhamento da obra</h2><p>' + obraLinks([['scp-0303', 'Dossiê'], ['cela-0303', 'Perímetro'], ...links]) + '</p></section>';
}

const obraStory = {
  id: '0303-001', title: 'Amanhã eu vou embora',
  subtitle: 'A equipe encerrou a execução. O turno dos dois homens continuou.',
  kind: 'pesquisa', topic: 'pesquisa', group: 'externo', category: 'Pesquisa',
  archiveReference: 'EXP-0303-001 / INC-069',
  cover: 'scp-0303-incorporados.webp',
  coverAlt: 'Dois Classes D adultos deformados pelo trabalho compulsivo no SCP-0303',
  coverCaption: 'Reconstituição ilustrativa de D-041 e D-042. O relato acompanha a execução e a exploração posterior, sem filmagem contínua de todo o período.',
  summary: 'D-041 encontra a porta por onde entrou. Do outro lado há um depósito. A direção manda o segundo custodiado e passa a acompanhar a diferença entre os pedidos de saída e as ordens de serviço.',
  notice: 'Crônica de EXP-0303-001 e INC-069. Dois custodiados permanecem retidos, sem resgate, reversão ou morte confirmada. Os demais trabalhadores pertencem ao histórico anterior da obra.',
  relatedLinks: [['scp-0303', 'Dossiê da obra'], ['exp-0303-001', 'Execução'], ['protocolo-0303-01', 'Despacho'], ['inc-069', 'Retorno das máquinas']],
  chapters: [
    {title: 'Oito degraus', paras: [
      'D-041 contou os degraus porque o homem do rádio pedira que contasse. Oito até a primeira passagem. A câmera pesava no peito e a roupa laranja ainda estava limpa na parte que não roçara a parede.',
      'Na volta, ele procurou a claridade do pátio. Encontrou sacos de cimento. A porta era a mesma: chapa de ferro, mancha junto à dobradiça, uma ponta de tinta solta na altura da mão. Do outro lado havia uma mesa comprida e outra escada.',
      'Ele voltou a subir os oito degraus e refez a descida. O depósito continuava esperando. Ouviu alguma coisa arrastada longe e apertou o rádio antes que o barulho passasse.',
      '— A porta não dá mais lá.',
      'O operador pediu que mostrasse o batente. D-041 aproximou a câmera da mancha. Queria que vissem bem o detalhe, porque ele o reconhecia e precisava que alguém acreditasse que tinha voltado ao lugar certo.',
      'Bovas pediu uma descrição da escada. D-041 tentou responder, mas o interfone começou a chamar alguém para descarregar material.'
    ]},
    {title: 'O segundo uniforme', paras: [
      'Do lado de fora, as imagens terminavam diante de uma pilha de sacos. Camera Man guardou o trecho com o horário externo. O último pedido de retirada permaneceu junto do arquivo, sem ser reduzido à anotação de perda de sinal.',
      'O operador leu o despacho outra vez. Havia duas alocações no objetivo comparativo. A primeira não tinha voltado.',
      '— A segunda continua?',
      'Bovas olhou para o acesso fechado e depois para a tela.',
      '— Continua conforme o despacho. Registre a comparação desde a entrada.',
      'D-042 recebeu a câmera. Perguntou pelo primeiro homem. Disseram que sua tarefa era descrever o caminho e tentar o retorno. A escolta parou do lado de fora do prédio.',
      'A gravação começou com a passagem pela porta. Por alguns instantes, o pátio ainda apareceu atrás dele. Quando a câmera voltou para a entrada, havia um carrinho de materiais atravessado no depósito.'
    ]},
    {title: 'A mão ocupada', paras: [
      'D-041 não lembrava de ter escolhido a ferramenta. Ela estava na sua mão quando tentou explicar que queria sair. A lâmina espalhava uma camada sobre a parede, parava num defeito e voltava ao mesmo ponto.',
      'Nos trechos que as máquinas conseguiram registrar depois, ele ainda interrompia o movimento ao ouvir uma voz conhecida. A pausa ficava menor. Seu braço parecia comprido demais para a manga, e a mão segurava o cabo sem precisar ajustar os dedos.',
      'D-042 empurrava um carrinho. Às vezes olhava para a câmera como se estivesse prestes a contar alguma coisa importante. Então via os tijolos e voltava a conferir a carga.',
      'Uma parede subia num setor. Em outro, um trabalhador anterior derrubava uma parede parecida. Não era possível acompanhar as duas tarefas o tempo inteiro. Os arquivos conservavam visitas, corredores vazios e reencontros separados por intervalos.',
      'O posto contou os dias por fora. No livro de ponto filmado durante uma passagem, os nomes dos dois custodiados apareciam junto da indicação de primeiro dia.',
      'A obra continuava precisando de acabamento.'
    ]},
    {title: 'Depois', paras: [
      'A voz de Joana chegou pelo alto-falante do humanoide. O robô havia parado onde podia enquadrar o rosto de D-042 e o gesto da mão. O operador manteve as máquinas de apoio fora da passagem estreita.',
      'Ela pediu a matrícula. Ele apontou para o ponto. Perguntou pelo nome anterior. Ele disse que era seu primeiro dia.',
      '— Você quer sair deste prédio?',
      'D-042 olhou para a parede.',
      '— Depois do acabamento.',
      'Quando recebeu a pergunta seguinte, permaneceu alguns segundos sem trabalhar. A mão continuava fechada na ferramenta. Os dedos estavam grossos, cobertos por placas que não se soltavam como a poeira da roupa.',
      '— Se eu largar, fica para quem?',
      'No posto, a pausa foi registrada como interrupção breve. Joana pediu que a resposta não fosse lançada como recuperação. O interfone da obra informou que um pedido de saída havia sido classificado como abandono de função.'
    ]},
    {title: 'O almoxarifado', paras: [
      'Andaime repetiu a mensagem de condução e D-042 o acompanhou. O humanoide levava a versão do caminho que antes terminara no acesso. Suas câmeras registraram a aproximação da porta.',
      'O pátio não apareceu. Do outro lado havia prateleiras, latas e ferramentas. D-042 reconheceu a sala depressa. Disse onde ficava a colher e se afastou do caminho marcado.',
      'O robô tentou manter o enquadramento. Um fragmento de tijolo atingiu sua câmera esquerda durante a passagem no corredor. O equipamento conservou a gravação disponível e continuou a rotina local.',
      'Olheiro não voltou. Rodapé e Andaime encontraram uma passagem externa e foram recebidos no posto, onde o acesso era observado por fora. O humanoide não transportava nenhuma pessoa.',
      'O operador conferiu a lista. Dois equipamentos recebidos, um ausente. O campo de retorno humano permaneceu vazio.',
      'Nos arquivos locais havia o pedido para acompanhar a máquina, a mudança de sala e a voz de D-042 dizendo que a ferramenta ficava ali.'
    ]},
    {title: 'Primeiro dia', paras: [
      'O encerramento da execução não mudou o que as últimas imagens mostravam. D-041 estava na parede. D-042 continuava no serviço. Os dois eram dados como vivos nos últimos avistamentos e indisponíveis para nova designação.',
      'A direção considerou obtidas observações de orientação, linguagem e deformação. As matrículas continuaram ligadas ao prédio. A guarda externa recebeu a rotina de interdição; a exploração cotidiana passou às máquinas.',
      'Camera Man anexou o áudio recuperado. Nele, o interfone afirmava que a obra estava há quarenta e três dias sem registrar acidentes. O trecho não explicava quem contava nem o que entrava naquela conta.',
      'Em um dos reencontros, D-041 levantou o rosto por alguns segundos antes de voltar à ferramenta. Não foi possível saber se reconhecera o robô, a mensagem ou apenas uma mudança de luz.',
      'Do lado de fora, quatro pavimentos continuavam acima dos tapumes. A faixa prometia a entrega no dia seguinte.',
      'O registro final manteve os dois nomes. Ao lado de cada um, a mesma condição: retido. Dentro da obra, o turno seguia aberto.'
    ]}
  ]
};
obraStory.reading = Math.max(1, Math.round(obraStory.chapters.flatMap(chapter => chapter.paras).join(' ').split(/\s+/).length / 180)) + ' min de leitura';
chronicleRecords.push(obraStory);

timelineThreads.push({
  title: 'SCP-0303 / o terreno fechado e o turno aberto',
  people: ['A Obra que Entrega Amanhã', 'D-041', 'D-042', 'Dr. Bovas', 'Dra. Joana', 'Camera Man'],
  groups: ['Resenhinhos (MTF-R)', 'Contenção e Engenharia', 'Programa de Desresenha'],
  events: [
    {when: 'Após o INC-067 / INC-068', title: 'Quatro pavimentos e outra portaria', text: obraContact.arrival, links: [['inc-068', 'Descoberta'], ['pc-0303', 'Isolamento territorial']]},
    {when: 'Depois do isolamento', title: 'PR-0303-01 e EXP-0303-001', text: 'D-041 não consegue retornar. A segunda alocação comparativa prossegue com D-042. Ambos permanecem retidos.', links: [['protocolo-0303-01', 'Autorização'], ['exp-0303-001', 'Execução'], ['ent-0303-01', 'Pedido de retirada']]},
    {when: 'Nos dias seguintes', title: 'Incorporação ao Quadro', text: 'Reencontros por máquinas registram perda de autonomia e deformação, sem libertação ou reversão.', links: [['scp-0303', 'Estados observados'], ['cron-0303-001', 'Amanhã eu vou embora']]},
    {when: 'INC-069 / exploração posterior', title: 'As máquinas voltaram sem as pessoas', text: 'Dois equipamentos regressam, um drone permanece ausente e o retorno acompanhado termina num almoxarifado.', links: [['inc-069', 'Missão e perdas'], ['ent-0303-02', 'Avaliação de D-042'], ['cela-0303', 'Contenção atual']]}
  ]
});

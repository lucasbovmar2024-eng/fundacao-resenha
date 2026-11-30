/* SCP-1212: uma entidade colonial. Os corpos do bando não são novos arquivos SCP. */
const macacadaEscape = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const macacadaLinks = links => links.map(([route, text]) => '<a class="file-link" href="#' + route + '">' + macacadaEscape(text) + '</a>').join(' · ');
const macacadaParagraphs = list => list.map(text => '<p>' + macacadaEscape(text) + '</p>').join('');

entityConductProfiles['1212'] = {
  name: 'O Porta-Voz da Macacada',
  classification: 'Euclid',
  stance: 'Neutro / sociável / defensivo quando acuado',
  relationship: 'Residente sob contenção de sigilo e controle de dispersão',
  state: 'Contido no R-1212, com convivência supervisionada',
  agency: 'Negocia saídas, procura companhia e consegue cooperar. Quando encurralado, pode dispersar o bando e atacar quem tenta agarrar os animais. A sociabilidade não torna uma dispersão segura.',
  reason: 'A configuração corporal e a reação ao isolamento exigem acompanhamento. Barreiras adaptadas, rotina de convivência e conferência do bando têm mantido a custódia, mas uma contagem equivocada deixa corpos móveis fora do campo de observação. Euclid descreve essa necessidade; não é uma medida de força ou maldade.'
};

containmentUnits['1212'] = {
  name: 'O Porta-Voz da Macacada',
  title: 'R-1212 / Recinto de convivência e dispersão',
  risk: 'Dispersão em primatas pequenos, coordenação do bando e evasão por acessos comuns',
  intro: 'O R-1212 ocupa um recinto adaptado da ala de observação biológica. Tem área arborizada, estruturas de escalada, mesa, rede, dormitório e banheiro. A convivência ocorre dentro do perímetro fechado. O acesso de serviço passa por duas antecâmaras; a entidade não tem livre circulação pela instalação.',
  points: [
    ['01 / Habitat e descanso', 'Árvore artificial, cordas e refúgios permitem atividade sem alcançar o teto técnico. Dormitório e banheiro oferecem privacidade; as barreiras externas permanecem fechadas. Estruturas e acessos técnicos são inspecionados com o ocupante no outro compartimento.'],
    ['02 / Mesa da resenha', 'A mesa recebe entrevistas e encontros aprovados, com horário e quantidade de participantes externos definidos. Encerrar uma visita exige explicar o próximo período de convivência. Prometer uma saída que não foi autorizada aumenta o impasse.'],
    ['03 / Duas antecâmaras', 'Duas portas intertravadas separam o recinto do corredor. Um corpo de macaco na primeira antecâmara suspende a segunda abertura. Travas e comandos ficam fora do alcance dos animais; inspeção visual acompanha o indicador de fechamento.'],
    ['04 / Teto e passagens protegidos', 'Ventilação, ralos e passagens de serviço usam duas barreiras físicas e trechos acessíveis para inspeção. O bando pode escalar e manipular objetos. Uma tampa fechada, sozinha, não comprova que o interior esteja vazio.'],
    ['05 / Observação e serviço', 'Câmeras em ângulos diferentes e janelas de observação permitem conferir o recinto e os vestíbulos. A equipe registra quantos corpos saíram e quantos retornaram à fantasia. Contagem incerta mantém o setor fechado; o porta-voz dizer “está todo mundo” não encerra a conferência.']
  ],
  limit: 'As barreiras controlam passagem e reduzem oportunidades de evasão. Não retiram a consciência compartilhada, não tornam a fantasia inerte e não garantem que toda manifestação futura terá a mesma quantidade de corpos.',
  plans: [
    {
      code: 'A', name: 'Resenha com horário',
      trigger: 'Rotina estável, sem corpo fora da área autorizada.',
      lead: 'Equipe do R-1212 e Segurança; Pesquisa define as sessões.',
      steps: [
        ['Conferir o recinto', 'Inspecionar antecâmaras, passagens e posição dos corpos visíveis. Registrar a forma atual antes de entrar.'],
        ['Combinar a atividade', 'Informar horário, visitantes e local. A autorização abrange a convivência no recinto, não uma saída externa.'],
        ['Controlar os objetos', 'Deixar chaves, crachás e ferramentas no apoio. Materiais de jogo ficam no inventário da mesa.'],
        ['Encerrar e passar o turno', 'Confirmar retirada dos visitantes, posição do porta-voz e dos animais, objetos e fechamento das duas antecâmaras.']
      ],
      done: 'Ocupante e corpos manifestados dentro do perímetro, visitantes conferidos e passagem externa fechada.',
      failure: 'Dispersão ou posição incerta aciona B. Agressão e lesão têm prioridade no Plano C.'
    },
    {
      code: 'B', name: 'Ninguém ficou na manga',
      trigger: 'Dispersão parcial ou total, contagem divergente ou corpo em uma antecâmara.',
      lead: 'Resenhinhos no perímetro; equipe do R-1212 conta; Camera Man preserva os registros disponíveis.',
      steps: [
        ['Suspender a circulação', 'Manter a porta externa fechada e retirar curiosos do corredor. Não abrir as duas portas para procurar um animal.'],
        ['Localizar por setores', 'Comparar dois ângulos, conferir refúgios e observar as passagens. Usar o número visto naquela dispersão, sem tratar quatorze como máximo universal.'],
        ['Oferecer retorno', 'Falar com o porta-voz quando presente e oferecer a mesa ou o compartimento livre do recinto. Manter o caminho de retorno aberto do lado interno.'],
        ['Conferir o reagrupamento', 'Acompanhar cada retorno à fantasia e inspecionar antecâmaras e áreas acessadas antes de liberar o corredor.']
      ],
      done: 'Todos os corpos daquela dispersão localizados ou vistos retornando, compartimentos inspecionados e custódia restabelecida.',
      failure: 'Corpo não localizado mantém ocorrência aberta e amplia a busca convencional ao setor afetado. Reforços dependem do risco concreto; o Décimo não é acionado por uma piada ou classe isolada.'
    },
    {
      code: 'C', name: 'Macacada acuada',
      trigger: 'Ataque, tentativa de agarrar pessoas, ferimento ou agitação crescente após isolamento.',
      lead: 'Segurança com apoio médico; Pesquisa conduz a comunicação.',
      steps: [
        ['Retirar as pessoas', 'Interromper a sessão, afastar quem não participa da resposta e usar a separação física do recinto para permitir atendimento.'],
        ['Reduzir o confronto', 'Evitar perseguição corpo a corpo e fechar o setor externo sem prensar animais nas passagens. A contenção depende de distância e barreiras adaptadas.'],
        ['Restabelecer contato', 'Um interlocutor apresenta uma opção realizável de retorno e convivência. Os demais mantêm o perímetro, sem promessas contraditórias.'],
        ['Atender e investigar', 'Avaliar pessoas e corpos lesionados. Registrar o ferimento mesmo que desapareça de vista após o reagrupamento.']
      ],
      done: 'Agressão cessada, envolvidos atendidos, bando localizado e risco de passagem controlado.',
      failure: 'Se não houver aproximação segura, manter isolamento setorial e pedir avaliação do comando. Não declarar regeneração nem cura só porque a fantasia foi recomposta.'
    },
    {
      code: 'D', name: 'Um passageiro, vários corpos possíveis',
      trigger: 'Transporte, manutenção interna ou visita a outro espaço com autorização específica.',
      lead: 'Contenção e Engenharia prepara; Resenhinhos escoltam; Pesquisa acompanha.',
      steps: [
        ['Preparar os dois extremos', 'Conferir destino fechado, trajeto reservado e módulo com barreiras próprias para primatas pequenos. A forma humana não dispensa essas medidas.'],
        ['Separar permissões', 'Registrar destino, duração e atividade. Não levar o ocupante a outra cela ou atribuir credencial de funcionário.'],
        ['Acompanhar o percurso', 'Controlar as aberturas e observar o interior do módulo. Dispersão interrompe o deslocamento no último ponto fechado.'],
        ['Confirmar a chegada', 'Conferir corpos e compartimentos antes de abrir o acesso seguinte. Registrar retorno pela mesma disciplina de contagem.']
      ],
      done: 'Entidade recebida no destino autorizado, transporte inspecionado e nenhuma presença pendente.',
      failure: 'Abertura ou contagem divergente aciona B; agressão aciona C. A transferência fica suspensa até a conferência.'
    }
  ]
};

const macacadaIncidents = [
  {
    id: 'INC-066', title: 'A manga veio vazia', scope: 'externo',
    location: 'Centro cultural fictício Ponto do Encontro / interior de São Paulo',
    period: 'Após o INC-065 / primeiro contato com SCP-1212',
    status: 'ENCERRADO / RECOLHIMENTO COOPERATIVO',
    people: [['SCP-1212 / Porta-Voz da Macacada', 'scp-1212'], ['Resenhinhos / abordagem e transporte', 'resenhinhos'], ['Dr. Bovas / orientação científica', 'dr-bovas'], ['Camera Man / preservação dos registros', 'camera-man']],
    summary: 'Após o cancelamento de uma confraternização num centro cultural fechado ao público, um homem de fantasia se recusou a sair sem conversar. Funcionários o levaram a uma sala e bloquearam a porta. A figura perdeu volume, e catorze macacos saíram pelas mangas, pelo capuz e pelas pernas. A gravação da dispersão motivou o chamado à Fundação.',
    failure: 'Os funcionários trataram a fantasia como roupa sobre um único corpo humano. A tentativa de segurar a manga não imobilizou a entidade; deixou um animal ao alcance da mão do funcionário.',
    sequence: 'Um funcionário sofreu uma escoriação na mão ao tentar segurar um dos animais. Os demais se afastaram e fecharam os acessos externos do prédio. Um painel leve de exposição foi derrubado durante a movimentação. O primeiro vídeo terminou com a fantasia vazia sobre uma cadeira.\n\nOs Resenhinhos chegaram depois do chamado, mantiveram os funcionários na área de apoio e observaram o salão de dois ângulos. Bovas orientou uma aproximação por fala e oferta de um espaço de reunião. Os animais voltaram à fantasia; o porta-voz reapareceu e pediu que alguém sentasse antes de começar a entrevista.\n\nA equipe manteve a conversa no local enquanto Contenção e Engenharia preparava a recepção e um transporte fechado. Após conferir o salão e os corpos que retornaram, conduziu a entidade ao R-1212. Camera Man preservou a gravação recebida e os registros da abordagem, sem preencher os pontos cegos como se houvesse filmagem contínua.',
    rescueStages: [
      ['Interromper o contato físico', 'Os funcionários recuaram e o ferido recebeu atendimento. A resposta passou a manter o prédio fechado e as pessoas separadas do bando.'],
      ['Observar e conversar', 'A equipe encontrou os animais no salão e acompanhou o reagrupamento. A figura aceitou conversar e discutir uma transferência reservada.'],
      ['Preparar a custódia', 'A recepção foi adaptada antes da partida. O módulo não dependia da entidade permanecer na forma humana.'],
      ['Receber e conferir', 'A guarnição conferiu transporte, antecâmaras e recinto. O acompanhamento passou a registrar formas e corpos, além da figura de fantasia.']
    ],
    impacts: ['Um funcionário civil do centro cultural teve escoriação superficial na mão e foi atendido.', 'Um painel de exposição ficou danificado. Nenhuma morte, lesão de SCP ou ferimento entre os Resenhinhos foi registrado.', 'A entidade entrou no R-1212. Não houve dispersão para a rua após a chegada da Fundação.'],
    demonstration: 'A forma humanoide pode esvaziar, dar passagem a vários primatas e ser recomposta quando eles retornam. As gravações e a conferência registraram catorze macacos nesta dispersão; esse número não estabelece um máximo da anomalia.',
    dialogue: [['Resenhinho', 'A sala está fechada. Onde está o homem?'], ['Funcionário', 'A roupa está na cadeira.'], ['Resenhinho', 'E quem está em cima da luminária?'], ['Funcionário', 'Também parece ser ele.'], ['Bovas', 'Quando vocês voltarem, podemos conversar à mesa.'], ['Porta-Voz, após o reagrupamento', 'Agora sim. Reunião em pé já começa errada.']],
    outcome: 'Recolhimento cooperativo concluído após preparação do transporte e do recinto. O funcionário foi atendido; ninguém morreu. SCP-1212 permaneceu sob custódia no R-1212, com convivência supervisionada. A origem da fantasia e a quantidade total possível de corpos continuaram em estudo.'
  },
  {
    id: 'INC-067', title: 'A reunião teve quórum de macaco', scope: 'interno',
    location: 'R-1212 / mesa de convivência e primeira antecâmara / BR-67',
    period: 'Após o INC-066 e a primeira entrevista de admissão',
    status: 'ENCERRADO / BARREIRA SECUNDÁRIA MANTIDA',
    people: [['SCP-1212 / Porta-Voz da Macacada', 'scp-1212'], ['Dra. Joana / entrevista e comunicação', 'dr-joana'], ['Resenhinhos / controle do acesso', 'resenhinhos'], ['Camera Man / conferência das imagens', 'camera-man']],
    summary: 'Uma autorização de reunião usou a expressão “pode trazer o pessoal” sem indicar a configuração corporal esperada. O porta-voz permaneceu à mesa e manifestou catorze macacos. Durante a retirada dos visitantes, dois animais passaram para a primeira antecâmara junto do carrinho de materiais.',
    failure: 'A lista contava uma entidade, mas a inspeção da saída foi feita como se houvesse apenas um corpo móvel. A equipe iniciou a retirada dos objetos antes de localizar todos os animais. O número de arquivos SCP foi confundido com a quantidade de corpos a conferir.',
    sequence: 'Joana começou a entrevista no R-1212. O porta-voz afirmou que todos os macacos participavam da mesma conversa e pediu almoço por cabeça. Um dos animais puxou o fone de um auxiliar, que caiu e quebrou. Outro derrubou uma caneca. A sessão foi interrompida para reorganizar o material.\n\nNa primeira abertura, dois animais acompanharam o carrinho até a antecâmara. A câmera interna mostrou movimento atrás da caixa inferior. O Resenhinho do controle manteve a segunda porta fechada e suspendeu a saída. O indicador não foi usado como substituto da conferência visual.\n\nJoana pediu ao porta-voz que reunisse o bando na mesa. Os animais retornaram pelo acesso interno, e a equipe acompanhou o reagrupamento. Camera Man comparou as imagens da passagem com a contagem feita pelo plantão. O carrinho e as duas antecâmaras foram inspecionados antes da liberação do corredor.',
    rescueStages: [
      ['Manter a segunda barreira', 'O controle recusou a abertura externa assim que surgiram corpos na antecâmara. Nenhum animal alcançou o corredor da instalação.'],
      ['Desocupar a passagem', 'Visitantes aguardaram no compartimento seguro. O carrinho permaneceu parado para não transportar um animal escondido.'],
      ['Negociar o retorno', 'Joana anunciou a continuação da conversa no recinto. O porta-voz reuniu os animais e a guarnição acompanhou o caminho de volta.'],
      ['Conferir antes de reabrir', 'A equipe comparou contagens e registros, inspecionou o carrinho e recolheu os objetos quebrados.']
    ],
    impacts: ['Nenhum morto ou ferido, humano ou SCP.', 'Um fone de serviço e uma caneca foram inutilizados.', 'Dois corpos chegaram à primeira antecâmara; nenhum saiu do perímetro do R-1212. A barreira externa permaneceu fechada.'],
    demonstration: 'A convivência parcial permite a presença simultânea do porta-voz e de vários corpos animais. Uma autorização de visita não reduz a necessidade de conferir cada passagem. A entidade não abriu travas por poder anômalo.',
    dialogue: [['Joana', 'Eu autorizei um acompanhante.'], ['Porta-Voz', 'Somos uma consciência só.'], ['Joana', 'E por que há quinze pedidos de almoço?'], ['Porta-Voz', 'A fome é individual.'], ['Controle', 'Dois animais na antecâmara. Segunda porta fechada.'], ['Joana', 'O pessoal vai voltar para a mesa. Inteiro.'], ['Porta-Voz', 'Pode guardar a ata. Todo mundo ouviu.']],
    outcome: 'Todos os corpos daquela manifestação foram conferidos no retorno. O acesso foi liberado após a inspeção; SCP-1212 permaneceu contido. A autorização passou a separar quantidade de entidades, visitantes externos e corpos manifestados. Nenhuma porta de outra unidade foi aberta e não houve mobilização de elite.'
  }
];
incidentReports.push(...macacadaIncidents);

const macacadaContact = {
  id: '1212', code: 'PC-1212', name: 'O Porta-Voz da Macacada',
  title: 'A sala tinha mais gente por dentro',
  mode: 'Contato, negociação e recolhimento cooperativo',
  when: 'Após o INC-065 / ocorrência de descoberta INC-066',
  place: 'Centro cultural fictício Ponto do Encontro / interior de São Paulo',
  image: 'scp-1212-liberdade.webp',
  people: [['Dr. Bovas', 'dr-bovas'], ['Resenhinhos / MTF-R', 'resenhinhos'], ['Camera Man', 'camera-man'], ['Contenção e Engenharia', 'fundacao']],
  summary: 'O cancelamento de uma confraternização terminou com uma sala trancada, uma fantasia vazia e um bando no teto. A Fundação recebeu as imagens, conteve a exposição e negociou a entrada num recinto preparado.',
  arrival: 'A entidade se recompôs e aceitou acompanhar os Resenhinhos depois de conhecer as condições de convivência. O transporte e o R-1212 foram conferidos antes da partida. A aceitação da viagem não concedeu saída livre da instalação.',
  result: 'SCP-1212 entrou sob custódia. Um funcionário civil já havia sofrido escoriação na mão; nenhum novo ferimento ocorreu durante a abordagem e a transferência. É a mesma vítima contabilizada no INC-066.',
  discovery: [
    'O prédio estava fechado ao público. Um funcionário gravou a fantasia cedendo para dentro e pequenos primatas saindo pelas mangas. A equipe local chamou ajuda depois de perceber que fechar a porta de uma sala não mantinha todos os corpos no mesmo lugar.',
    'O vídeo chegou à Fundação com relatos divergentes sobre quantos animais existiam. A pesquisa classificou a ocorrência como suspeita de dispersão corporal. O nome e o número só foram atribuídos após a conferência; a fantasia não foi tomada como prova de que havia uma pessoa humana dentro dela.'
  ],
  contact: [
    'Os Resenhinhos encontraram os animais entre o salão, os móveis e as estruturas altas da sala. Retiraram os funcionários da área de movimentação e mantiveram fechadas as saídas externas. Não tentaram capturar cada corpo com as mãos.',
    'Bovas propôs uma conversa à mesa. O reagrupamento devolveu o rosto e a voz à fantasia. O porta-voz perguntou se o convite incluía os demais e recebeu uma explicação concreta: o transporte levaria a entidade inteira a um espaço de convivência, sob sigilo e acompanhamento.'
  ],
  stages: [
    ['Conferir o que havia no prédio', 'A contagem presencial e os ângulos disponíveis registraram catorze corpos na dispersão inicial. A equipe preservou as lacunas das gravações e inspecionou os acessos antes de aceitar a recomposição como concluída.'],
    ['Preparar um lugar adequado', 'Contenção e Engenharia adaptou um recinto existente, protegeu as passagens de serviço e montou a recepção em duas antecâmaras. A preparação antecedeu a saída do centro cultural.'],
    ['Explicar a custódia', 'O porta-voz aceitou a transferência por interesse na convivência. Foi informado de que saídas, visitas a outras unidades e transporte futuro exigiriam autorização.'],
    ['Transferir e receber', 'Os Resenhinhos usaram um módulo fechado que comportava uma nova dispersão. Na chegada, conferiram o módulo e liberaram uma barreira por vez até a entrada no R-1212.']
  ],
  dialogue: [['Porta-Voz', 'Lá tem liberdade ou resenha?'], ['Bovas', 'Tem um recinto reservado e horários de convivência. Saída externa precisa de autorização.'], ['Porta-Voz', 'Então escreve a resenha.'], ['Bovas', 'Vamos registrar o horário.'], ['Porta-Voz', 'E as cadeiras. Vocês sempre esquecem das cadeiras.']],
  aftermath: [
    'O funcionário civil foi atendido e o painel danificado ficou no registro de perdas do INC-066. O relato de admissão acompanha a mesma ocorrência; não representa outra fuga ou outra vítima.',
    'A rotina inicial definiu observação do bando e conferência de passagens. O INC-067 demonstrou que uma reunião podia manter a forma humana e vários animais simultaneamente. A segunda porta da antecâmara impediu a saída dos dois corpos que acompanharam o carrinho.'
  ],
  lessons: ['Uma entidade catalogada pode ocupar vários corpos ao mesmo tempo.', 'O transporte precisa receber a dispersão, não apenas a figura de fantasia.', 'Convivência facilita a cooperação, mas não substitui contagem e barreiras.'],
  followups: [['inc-066', 'Ocorrência de descoberta'], ['inc-067', 'Falha na conferência de saída'], ['cela-1212', 'Recinto e planos atuais']],
  staff: ['dr-bovas', 'resenhinhos', 'camera-man']
};
firstContactRecords.push(macacadaContact);
firstContactById['1212'] = macacadaContact;

const macacadaInterviews = [
  {
    id: 'ent-1212-01', code: 'ENT-1212-01', title: 'Quem veste quem?',
    when: 'Após o recolhimento do INC-066 e antes do INC-067',
    people: [['SCP-1212', 'scp-1212'], ['Dr. Bovas', 'dr-bovas'], ['Camera Man / registro', 'camera-man']],
    setup: 'Entrevista na mesa do R-1212, com a forma humanoide recomposta e acesso externo fechado. Bovas conversa; a equipe registra imagem e áudio da área comum.',
    purpose: 'Compreender a relação entre fantasia, porta-voz e bando, além do sentido atribuído à placa.',
    lines: [
      ['Bovas', 'Existe uma pessoa dentro dessa roupa?'],
      ['Porta-Voz', 'No momento, uma reunião.'],
      ['Bovas', 'Os animais pertencem a você?'],
      ['Porta-Voz', 'Pertencer é uma palavra que estraga a conversa. Somos nós.'],
      ['Bovas', 'Você sabe o que cada um vê?'],
      ['Porta-Voz', 'Se um encontra a saída, o resto deixa de procurar parede.'],
      ['Bovas', 'Isso funciona a qualquer distância?'],
      ['Porta-Voz', 'Você já quer separar o pessoal.'],
      ['Bovas', 'Quero conhecer o limite.'],
      ['Porta-Voz', 'Então começa pela pergunta. Não pela porta.'],
      ['Bovas', 'O que acontece se eu guardar a placa?'],
      ['Porta-Voz', 'Vou pedir a placa.'],
      ['Bovas', 'E se eu recusar?'],
      ['Porta-Voz', 'A reunião fica chata. O macaco continua.'],
      ['Bovas', 'Liberdade ou resenha. São as duas opções?'],
      ['Porta-Voz', 'Andar ou ter com quem ficar. Vocês inventaram um lugar que consegue proibir os dois.'],
      ['Bovas', 'Aqui a circulação continua restrita. A convivência tem horário.'],
      ['Porta-Voz', 'Então cumpre o horário.']
    ],
    outcome: 'A entidade descreve o bando como uma única consciência. A pergunta sobre distância não recebeu uma medida. A placa foi mantida como objeto de comunicação; não foi demonstrado que produza ou impeça a manifestação. A custódia e os limites de circulação permaneceram.',
    links: [['scp-1212', 'Ficha completa'], ['pc-1212', 'Descoberta e entrada'], ['cela-1212', 'Contenção']]
  },
  {
    id: 'ent-1212-02', code: 'ENT-1212-02', title: 'Um banco não faz um bando',
    when: 'Após o INC-067 / conversa supervisionada entre unidades',
    people: [['SCP-1212', 'scp-1212'], ['SCP-199-C / Júnior do Enigma', 'scp-199'], ['Dra. Joana', 'dr-joana'], ['Camera Man / circuito autorizado', 'camera-man']],
    setup: 'Áudio entre a área comum do R-1212 e o recinto R-199. Não houve deslocamento de um SCP para a unidade do outro. Só Júnior participa da conversa pelo trio; A e B não falam nem são traduzidos.',
    purpose: 'Comparar convivência e autonomia sem tratar uma mente distribuída como equivalente aos três indivíduos do J.J.J.',
    lines: [
      ['Júnior', 'Você é o homem ou os macacos?'],
      ['Porta-Voz', 'Sou o pessoal.'],
      ['Júnior', 'E quem reclama?'],
      ['Porta-Voz', 'Também o pessoal.'],
      ['Joana', 'O bando toma decisões separadas?'],
      ['Porta-Voz', 'Se um derruba a caneca, eu já sei que vão cobrar.'],
      ['Júnior', 'Lá em casa eu também sei. Mas não estava na cabeça de quem derrubou.'],
      ['Porta-Voz', 'Você responde pelos outros dois?'],
      ['Júnior', 'Não. Minha conversa é minha.'],
      ['Joana', 'E continua assim no registro.'],
      ['Porta-Voz', 'Pode vir na próxima resenha.'],
      ['Joana', 'Isso é um convite, não uma autorização de transferência.'],
      ['Júnior', 'Por áudio eu já cheguei.'],
      ['Porta-Voz', 'Só faltou a cadeira.'],
      ['Júnior', 'A cadeira está aqui. O problema é você achar que todo mundo precisa estar na mesma sala.'],
      ['Porta-Voz', 'Vou colocar o telefone na mesa.'],
      ['Joana', 'O telefone é do setor.'],
      ['Porta-Voz', 'Agora o setor participa.']
    ],
    outcome: 'Conversa encerrada no horário, sem dispersão para fora do R-1212, ferimentos ou novos poderes demonstrados. O J.J.J. continuou com três indivíduos independentes e apenas C falando. Nenhuma afinidade anômala entre as entidades foi estabelecida.',
    links: [['scp-1212', 'Porta-Voz'], ['scp-199', 'J.J.J.'], ['inc-067', 'A reunião e a conferência de corpos']]
  }
];

const macacadaObservations = [
  ['REG-1212-01 / Dispersão', 'Catorze macacos foram conferidos na descoberta. O tecido perdeu volume e a figura humana reapareceu depois do retorno.', 'Não há máximo universal estabelecido nem prova de um corpo humano independente dentro da fantasia.'],
  ['REG-1212-02 / Aprendizagem', 'Em sessão com objeto inerte, um corpo observou a abertura de um fecho simples. Depois do reagrupamento, o porta-voz reproduziu o movimento sem nova demonstração.', 'A partilha de informação se refere ao próprio bando. Não demonstra leitura de mente de terceiros, acesso a redes ou conhecimento de uma fechadura nunca observada.'],
  ['REG-1212-03 / Convivência parcial', 'O INC-067 registrou a forma humana e catorze animais simultâneos. O porta-voz conversava enquanto os corpos se movimentavam.', 'A quantidade de refeições pedidas não serve como instrumento de contagem. A origem da massa e o mecanismo de distribuição continuam em análise.'],
  ['REG-1212-04 / Reagrupamento', 'As recomposições acompanhadas exigiram o retorno físico dos corpos à fantasia. Objetos levados pelos animais foram conferidos separadamente.', 'Não foi observada reunião instantânea à distância. Recompor a roupa não comprova cura, regeneração ou desaparecimento de lesões.']
];

function macacadaFigure(file, alt, caption, className) {
  return '<figure class="' + (className || 'banquet-photo') + '"><img src="' + file + '" alt="' + macacadaEscape(alt) + '" loading="lazy"><figcaption>' + macacadaEscape(caption) + '</figcaption></figure>';
}

function macacadaCard() {
  return '<a class="file-card" href="#scp-1212"><div class="file-photo"><img src="scp-1212-liberdade.webp" alt="Porta-Voz da Macacada com a placa Liberdade ou Resenha e macacos saindo das mangas" loading="lazy"></div><div class="card-body"><div class="card-id">OBJETO Nº SCP-1212</div><h2>O Porta-Voz da Macacada</h2><span class="tag">EUCLID</span> <span class="tag">UMA CONSCIÊNCIA / VÁRIOS CORPOS</span><p>Se não der para sair, puxa uma cadeira. Só não conte os presentes pela quantidade de fantasias.</p><span class="file-link">ABRIR DOSSIÊ COMPLETO</span></div></a>';
}

function macacadaContainment() {
  const unit = containmentUnits['1212'];
  return '<section class="containment-unit" id="cela-1212"><div class="eyebrow">RECINTO R-1212 / CONVIVÊNCIA SOB CUSTÓDIA</div><h2>' + unit.title + '</h2><p>' + unit.intro + '</p>' +
    macacadaFigure('scp-1212-alojamento.webp', 'Porta-Voz e seis macacos jogando cartas dentro do R-1212, com árvore de escalada, rede, mesa e observação externa', 'VISTA INTERNA / Reconstituição ilustrativa de uma sessão de convivência. O porta-voz e os corpos do bando aparecem no próprio recinto.', 'cell-interior') +
    '<figure class="cell-plate"><img src="cela-1212.svg" width="1200" height="800" loading="lazy" alt="Planta do R-1212 com cinco componentes numerados: habitat, convivência, duas antecâmaras, passagens protegidas e observação"><figcaption>PLANTA R-1212 / Esquema conceitual sem escala. Os cinco pontos são explicados abaixo.</figcaption></figure><div class="cell-notes">' +
    unit.points.map(([title, text]) => '<div><h3>' + title + '</h3><p>' + text + '</p></div>').join('') +
    '</div><div class="warning"><b>LIMITE DA CONTENÇÃO:</b> ' + unit.limit + '</div>' + containmentPlans('1212') +
    '<p>' + macacadaLinks([['scp-1212', 'Dossiê do Porta-Voz'], ['contencao', 'Unidades e protocolos']]) + '</p></section>';
}

function macacadaInterviewPage(route) {
  const record = macacadaInterviews.find(item => item.id === route);
  if (!record) return crumb('ENTREVISTA INDISPONÍVEL') + '<h1>Registro não encontrado</h1><a href="#scp-1212">Voltar à ficha</a>';
  return crumb('SCP-1212 / ' + record.code) + '<article><div class="eyebrow">' + record.code + ' / ' + record.when + '</div><h1>' + record.title + '</h1><h2>Participantes</h2><p>' + macacadaLinks(record.people) + '</p><h2>Condições da conversa</h2><p>' + record.setup + '</p><p><b>Objetivo:</b> ' + record.purpose + '</p><h2>Transcrição</h2><blockquote>' +
    record.lines.map(([who, text]) => '<p><b>' + macacadaEscape(who) + ':</b> ' + macacadaEscape(text) + '</p>').join('') +
    '</blockquote><h2>Resultado</h2><p>' + record.outcome + '</p><h2>Arquivos relacionados</h2><p>' + macacadaLinks(record.links) + '</p><div class="document-end">FIM DA ENTREVISTA / <a href="#scp-1212">VOLTAR AO DOSSIÊ</a></div></article>';
}

function macacadaDossier() {
  return crumb('ANOMALIAS / SCP-1212') + '<article class="macacada-dossier"><div class="dossier-top"><div><div class="eyebrow">SCP-1212 / ENTIDADE COLONIAL</div><h1>O Porta-Voz da Macacada</h1><span class="tag">EUCLID</span> <span class="tag">NEUTRO / SOCIÁVEL</span><p class="intro">Liberdade ou resenha. A Fundação autorizou a mesa e fechou as duas portas.</p><div class="detail-list"><b>Estado:</b> contido no R-1212.<br><b>Vínculo:</b> residente sob sigilo e controle de dispersão.<br><b>Composição:</b> uma entidade; vários corpos possíveis.<br><b>Acesso:</b> convivência supervisionada e transporte autorizado.</div></div><figure class="portrait macacada-portrait"><img src="scp-1212-liberdade.webp" alt="Porta-Voz em fantasia marrom, placa no peito e macacos emergindo das mangas"><figcaption>REGISTRO VISUAL / Reconstituição da manifestação. As formas animais são corpos de SCP-1212.</figcaption></figure></div>' +
    conductNote('1212') +
    '<h2>01 / Descrição</h2>' + macacadaParagraphs([
      'SCP-1212 se apresenta como um adulto de rosto humano, cabelo escuro e bigode, vestido com uma fantasia marrom de macaco. O capuz tem orelhas redondas e um rosto de brinquedo; a roupa tem peito bege e cauda enrolada. Costuma carregar uma placa de papelão com a frase “LIBERDADE OU RESENHA”. Seu nome pessoal e a origem do conjunto não foram esclarecidos.',
      'A figura não é um homem acompanhado por animais de estimação. A fantasia perde volume e dá passagem a macacos de aparência semelhante a macacos-prego. Eles agem como corpos de uma consciência compartilhada. Quando retornam, o tecido recupera a forma e o porta-voz volta a se apresentar. Também existe convivência parcial: a figura humana permanece enquanto parte do bando circula.',
      'O arquivo contabiliza uma entidade colonial, não um novo SCP para cada corpo. As configurações vistas não demonstram que exista um humano independente escondido na roupa. A Fundação mantém essa questão em pesquisa.'
    ]) +
    '<h2>02 / Liberdade ou resenha</h2>' + macacadaParagraphs([
      '“Liberdade” é o nome usado no plantão para a dispersão voltada à movimentação e à procura de saída. O bando escala, usa móveis como apoio e explora aberturas por onde a forma humana não passaria. Se um corpo encontra uma passagem, os demais ajustam o caminho.',
      '“Resenha” descreve a convivência parcial. O porta-voz conversa à mesa enquanto os animais comem, brincam e participam da mesma atividade. Eles lembram do que presenciaram; discutir uma senha diante do bando é informar a entidade. A sessão não obriga visitantes a ficar nem transforma pessoas em macacos.',
      'Negar deslocamento e convivência por períodos prolongados tem sido seguido por agitação e tentativa de dispersão. Isso orienta a rotina, mas não funciona como um cronômetro fixo ou uma senha. Uma discussão pode ser resolvida por acordo; a placa não precisa ser lida em voz alta para o fenômeno ocorrer.'
    ]) +
    '<h2>03 / Capacidades e limites</h2><div class="cell-notes">' +
    [
      ['Dispersão corporal', 'Macacos emergem das mangas, do capuz e das pernas da fantasia. Catorze corpos animais já foram vistos ao mesmo tempo, inclusive com o porta-voz presente. A quantidade total possível ainda é desconhecida.'],
      ['Consciência compartilhada', 'Informação observada por um corpo pode orientar a figura recomposta e o restante do bando. Isso não concede acesso ao pensamento de funcionários ou SCPs, nem conhecimento de lugares nunca observados. A distância máxima não foi estabelecida.'],
      ['Aprendizagem prática', 'O bando observa rotinas e manipula objetos simples. Uma chave deixada ao alcance continua sendo uma chave utilizável. Não há desativação sobrenatural de trancas, invasão digital ou autoridade concedida pela placa.'],
      ['Reagrupamento', 'Os corpos vistos retornam fisicamente à roupa antes da recomposição total. Não foi demonstrado recolhimento instantâneo de um animal distante. Um corpo ausente mantém a conferência aberta.'],
      ['Força e vulnerabilidade', 'Os animais têm porte e força compatíveis com pequenos primatas. Podem morder, arranhar e derrubar material. Ferimentos prejudicam o conjunto; não há regeneração, invulnerabilidade ou reposição infinita demonstradas.'],
      ['Memória e conversa', 'O porta-voz fala em nome da própria consciência distribuída. As vocalizações dos animais, isoladamente, não foram traduzidas como depoimentos independentes. Imitação de gestos e humor não equivalem a controle mental.']
    ].map(([title, text]) => '<div><h3>' + title + '</h3><p>' + text + '</p></div>').join('') +
    '</div>' +
    macacadaFigure('scp-1212-manifestacao.webp', 'Prancha com a forma humana, macacos saindo das mangas e do capuz, e o retorno do bando à fantasia', 'PRANCHA DE MANIFESTAÇÃO / Representação conceitual da dispersão e do reagrupamento. As setas mostram passagens observadas; o desenho não revela o interior da anomalia.') +
    '<h2>04 / Personalidade e convivência</h2>' + macacadaParagraphs([
      'O porta-voz é insistente, sociável e atento às palavras dos interlocutores. Chama o bando de “o pessoal”, cobra cadeiras e negocia o encerramento das visitas. Seu humor aparece principalmente quando a burocracia conta uma entidade e esquece de conferir todos os corpos.',
      'A cooperação melhora com horários cumpridos e explicações concretas. Ele pode aceitar uma negativa e continuar reclamando. Quando acuado, os corpos procuram saída e podem ferir quem os agarra. A equipe não trata uma reclamação como ataque, nem confunde uma conversa agradável com autorização de circulação.',
      'O R-1212 é sua área de permanência. Visitas, pátio reservado e transporte têm autorização própria. Ele não integra MTF, não recebe patente e não pode visitar outras contenções por conta própria. A entrada cooperativa não suprimiu a custódia da Fundação.'
    ]) +
    '<h2>05 / Primeiro contato e recolhimento</h2>' + firstContactInline('1212') +
    '<h2>06 / Registros de observação</h2><div class="macacada-observations">' +
    macacadaObservations.map(([title, observation, limit]) => '<section class="entity-conduct"><h3>' + title + '</h3><p><b>Observado:</b> ' + observation + '</p><p><b>O que permanece em aberto:</b> ' + limit + '</p></section>').join('') + '</div>' +
    '<h2>07 / Entrevistas</h2><div class="operation-grid">' +
    macacadaInterviews.map(record => '<a class="operation-card" href="#' + record.id + '"><div class="eyebrow">' + record.code + '</div><h3>' + record.title + '</h3><p>' + record.purpose + '</p><span class="file-link">Ler a transcrição completa</span></a>').join('') +
    '</div><h2>08 / Ocorrências e consequências</h2><div class="incident-grid">' +
    macacadaIncidents.map(record => '<section class="incident-card"><div class="eyebrow">' + record.id + '</div><h3>' + record.title + '</h3><p>' + record.summary + '</p><p><b>Perdas:</b> ' + record.impacts[0] + '</p><a class="file-link" href="#' + record.id.toLowerCase() + '">Ler resposta, transcrição e resultado</a></section>').join('') +
    '</div><h2>09 / Recinto e planos de contenção</h2>' + macacadaContainment() +
    '<h2>10 / Relações e questões em aberto</h2>' + macacadaParagraphs([
      'Bovas acompanha a estrutura da manifestação e os limites de aprendizagem. Joana conduz entrevistas e negocia a convivência sem conceder acesso aos setores restritos. Os Resenhinhos controlam passagem e transporte com recursos convencionais; Camera Man preserva as imagens e suas lacunas.',
      'A conversa com Júnior do Enigma ocorreu por áudio. Os três indivíduos do J.J.J. continuam independentes, com apenas C falando. A partilha de consciência de 1212 não se estende ao trio ou a outros primatas conhecidos pela Fundação.',
      'A fantasia lembra a figura chamada O Macaco no retrato das lendas. Isso não estabelece identidade, descendência ou vínculo anômalo. Os possíveis fundadores continuam sem identificação comprovada. A origem do porta-voz, do bando e do interior da roupa permanece desconhecida.'
    ]) +
    '<p>' + macacadaLinks([['dr-bovas', 'Bovas'], ['dr-joana', 'Joana'], ['resenhinhos', 'Resenhinhos'], ['camera-man', 'Camera Man'], ['scp-199', 'J.J.J.'], ['lendas', 'Lendas da Resenha']]) + '</p>' +
    '<h2>11 / Crônica — O pessoal veio inteiro</h2><p>Acompanhe a reunião do INC-067 pela mesa, pelo carrinho e pelo controle da segunda porta.</p><p><a class="file-link" href="#cron-1212-001">Ler o conto em cinco capítulos</a></p>' +
    '<div class="document-end">FIM DO DOSSIÊ / SCP-1212 · <a href="#arquivo">VOLTAR AO CATÁLOGO</a> · <a href="#linha-do-tempo">VER A LINHA DO TEMPO</a></div></article>';
}

function macacadaRelated(route) {
  const descriptions = {
    'dr-bovas': 'Bovas orientou o primeiro contato e a transferência do INC-066. A pesquisa distingue uma entidade colonial da quantidade de corpos e mantém em estudo a distância da memória compartilhada.',
    'dr-joana': 'Joana conduziu a reunião do INC-067 e a conversa posterior com Júnior. A convivência foi mantida com limites de acesso; a segunda porta permaneceu fechada durante o retorno dos dois animais.',
    'resenhinhos': 'A força padrão conduziu o recolhimento do INC-066 e controlou a antecâmara no INC-067. Nenhum Resenhinho foi ferido nesses dois casos; o funcionário civil atendido pertence à ocorrência de descoberta.',
    'camera-man': 'Camera Man preservou o vídeo recebido na descoberta e as imagens do R-1212. No INC-067, os registros mostraram os dois animais na primeira antecâmara e permitiram comparar a conferência de retorno.',
    'scp-199': 'Júnior conversou por áudio com o Porta-Voz da Macacada sob supervisão de Joana. A e B não falaram nem foram traduzidos. As unidades continuaram separadas; não houve transferência de poderes ou consciência.',
    'lendas': 'O traje de SCP-1212 lembra o capuz do personagem chamado O Macaco. O arquivo mantém a semelhança visual separada de identificação histórica. Nenhum dos possíveis fundadores foi confirmado como o ocupante do R-1212.'
  };
  if (!descriptions[route]) return '';
  const links = route === 'lendas' ? [['scp-1212', 'Consultar o arquivo distinto']] :
    route === 'scp-199' ? [['scp-1212', 'Porta-Voz da Macacada'], ['ent-1212-02', 'Um banco não faz um bando']] :
    [['scp-1212', 'Ficha do Porta-Voz'], ['inc-066', 'Primeiro contato'], ['inc-067', 'A reunião'], ['cron-1212-001', 'O pessoal veio inteiro']];
  return '<section class="entity-conduct"><h2>SCP-1212 / Liberdade ou resenha</h2><p>' + descriptions[route] + '</p><p>' + macacadaLinks(links) + '</p></section>';
}

function macacadaIncidentLinks(id) {
  if (!macacadaIncidents.some(record => record.id === id)) return '';
  const links = id === 'INC-066' ?
    [['pc-1212', 'Relato de descoberta e admissão'], ['ent-1212-01', 'Primeira entrevista']] :
    [['cron-1212-001', 'O pessoal veio inteiro'], ['ent-1212-02', 'Conversa posterior com Júnior']];
  return '<section class="entity-conduct"><h2>Acompanhamento do SCP-1212</h2><p>' + macacadaLinks([['scp-1212', 'Dossiê'], ['cela-1212', 'Recinto e planos'], ...links]) + '</p></section>';
}

const macacadaStory = {
  id: '1212-001', title: 'O pessoal veio inteiro',
  subtitle: 'A autorização dizia um visitante. A mesa recebeu uma consciência com fome em quinze lugares.',
  kind: 'cotidiano', topic: 'cotidiano', group: 'interno', category: 'Cotidiano da instalação',
  incident: 'INC-067',
  cover: 'scp-1212-alojamento.webp',
  coverAlt: 'Porta-Voz da Macacada e corpos animais em volta da mesa de convivência',
  coverCaption: 'Reconstituição ilustrativa de convivência no R-1212. A imagem apresenta o ambiente; não reproduz a posição de todos os corpos no INC-067.',
  summary: 'Joana tenta começar uma entrevista. O bando transforma a lista de presença num problema de contagem, e o plantão precisa impedir que dois convidados acompanhem o carrinho até o corredor.',
  notice: 'Crônica do INC-067. A ocorrência terminou sem mortos ou feridos, com dois objetos inutilizados e a barreira externa fechada.',
  relatedLinks: [['scp-1212', 'Porta-Voz da Macacada'], ['dr-joana', 'Joana'], ['resenhinhos', 'Resenhinhos'], ['camera-man', 'Camera Man'], ['cela-1212', 'Recinto e planos']],
  chapters: [
    { title: 'A lista', paras: [
      'Joana encontrou o porta-voz sentado diante da placa. Ele tinha colocado uma cadeira de cada lado da sua e puxado a mesa alguns centímetros para o centro do recinto. Uma das cordas da árvore artificial ainda balançava.',
      'O auxiliar conferiu a autorização. Um SCP, uma pesquisadora e apoio. No campo de observações, alguém escrevera: “Pode trazer o pessoal”. A frase parecia inofensiva dentro de uma sala que já tinha lugar para visitantes.',
      '— Quem é o pessoal? — perguntou Joana.',
      'O porta-voz estendeu uma manga. O primeiro macaco apoiou as mãos na borda do tecido e saiu olhando a mesa. Outro apareceu pelo capuz. Depois vieram mais, por caminhos que a costura não explicava.',
      'O auxiliar virou a folha e começou uma nova contagem. Parou em catorze animais. O homem da fantasia continuava sentado.',
      '— Você trouxe todo mundo?',
      '— A senhora autorizou.',
      'Do lado de fora, o Resenhinho do controle acrescentou catorze marcas à prancheta. Manteve fechada a porta que dava para o corredor.'
    ] },
    { title: 'Quinze almoços', paras: [
      'Joana pediu que a gravação começasse. O porta-voz respondeu antes da primeira pergunta: precisariam de mais lugares para a refeição. Um macaco ocupava o encosto da cadeira do auxiliar. Outro examinava as cartas guardadas na caixa da mesa.',
      '— Eu autorizei um acompanhante.',
      '— Somos uma consciência só.',
      '— E por que há quinze pedidos de almoço?',
      'Ele olhou para a folha como se a resposta já estivesse impressa.',
      '— A fome é individual.',
      'Joana separou a autorização da lista de alimentação. Pediu ao auxiliar que anotasse a forma humana e os animais em campos diferentes. O porta-voz acompanhou a mudança com interesse. Quando a caneta parou, informou que o pessoal preferia fruta cortada.',
      'A conversa avançou por alguns minutos. O homem respondeu sobre a roupa, evitou dar uma quantidade total e reclamou da palavra “visitante”. Um dos macacos puxou o fone do auxiliar. O aparelho caiu antes que ele alcançasse o cabo. Mais adiante, uma caneca bateu no chão.'
    ] },
    { title: 'Embaixo da caixa', paras: [
      'A sessão foi interrompida para retirar o material quebrado e reorganizar a mesa. O auxiliar empilhou os objetos no carrinho. Havia espaço suficiente entre a caixa inferior e a estrutura metálica para um animal ficar fora da vista de quem empurrava.',
      'O Resenhinho abriu o acesso interno. O carrinho avançou até a primeira antecâmara. Na tela do controle, uma cauda apareceu atrás da caixa. Em seguida, outro corpo se moveu perto da roda.',
      'O guarda tirou a mão do comando externo.',
      '— Dois animais na antecâmara. Segunda porta fechada.',
      'A frase interrompeu as conversas nos dois lados do vidro. O auxiliar imobilizou o carrinho. O corredor continuava separado por uma porta inteira, conferida e fechada.',
      'Camera Man preservou aquele trecho. O ângulo mostrava a passagem dos corpos e o instante em que o movimento do carrinho cessara. Não mostrava tudo que acontecera debaixo da mesa antes da saída.',
      'Joana pediu que ninguém continuasse a retirada. O porta-voz ergueu a cabeça.',
      '— Faltou alguém?'
    ] },
    { title: 'A mesa deste lado', paras: [
      '— O pessoal vai voltar para a mesa. Inteiro — disse Joana.',
      'O homem olhou para a passagem interna, ainda disponível. Um dos animais desceu da estrutura do carrinho. O outro demorou junto à caixa, examinando a borda. O auxiliar aguardou sem tentar puxá-lo.',
      '— A conversa continua aqui — explicou Joana. — O corredor não foi autorizado.',
      'O porta-voz soltou um suspiro longo. A placa se apoiou no peito da fantasia.',
      '— Vocês precisam escrever as coisas direito.',
      '— Estamos escrevendo agora.',
      'Os dois animais atravessaram de volta. O Resenhinho acompanhou cada passagem e pediu confirmação do ângulo interno. No recinto, o bando se aproximou da fantasia. Os primeiros desapareceram pelas mangas; outros subiram pelo tecido, que recuperava volume enquanto o chão ficava livre.',
      'O controle não abriu a segunda porta quando o homem anunciou que estava pronto. Esperou a conferência, a inspeção do carrinho e a comparação com o registro de saída.'
    ] },
    { title: 'O campo que faltava', paras: [
      'Na mesa do controle ficaram duas listas. A primeira dizia uma entidade. A segunda registrava o porta-voz, catorze corpos animais, dois na antecâmara e o retorno acompanhado de todos daquela manifestação.',
      'O fone e a caneca entraram nas perdas. Não havia nome na coluna de feridos. A segunda barreira tinha continuado fechada durante a ocorrência inteira.',
      'Camera Man devolveu os horários conferidos. A autorização recebeu campos separados para visitantes externos e configuração corporal. A expressão “o pessoal” continuou no relato, cercada pelas observações que faltavam antes da reunião.',
      'Dentro do R-1212, o porta-voz ajeitou uma cadeira que permanecera afastada da mesa. Joana recolheu a folha revisada.',
      '— Na próxima, a quantidade entra antes da abertura.',
      '— Pode guardar a ata. Todo mundo ouviu.',
      'O Resenhinho esperou que ela chegasse à antecâmara, conferiu o piso e olhou atrás da caixa vazia. Só então concluiu a passagem.',
      'No turno seguinte, a equipe recebeu o novo formulário. O primeiro campo ainda era “SCP-1212”. Logo abaixo, havia espaço suficiente para contar o pessoal.'
    ] }
  ]
};
macacadaStory.reading = Math.max(1, Math.round(macacadaStory.chapters.flatMap(chapter => chapter.paras).join(' ').split(/\s+/).length / 180)) + ' min de leitura';
chronicleRecords.push(macacadaStory);
chronicleByIncident['INC-067'] = macacadaStory;

timelineThreads.push({
  title: 'SCP-1212 / liberdade, convivência e conferência',
  people: ['O Porta-Voz da Macacada', 'Dr. Bovas', 'Dra. Joana', 'Camera Man', 'Júnior do Enigma'],
  groups: ['Resenhinhos (MTF-R)', 'Pesquisa e Contenção'],
  events: [
    { when: 'Após o INC-065 / INC-066', title: 'A manga veio vazia', text: macacadaContact.arrival, links: [['inc-066', 'Descoberta e resposta'], ['pc-1212', 'Relato de primeiro contato e admissão']] },
    { when: 'Depois da admissão', title: 'ENT-1212-01 / Quem veste quem?', text: 'Bovas entrevista o porta-voz no R-1212. A consciência do bando é estudada sem fixar alcance ou quantidade máxima.', links: [['ent-1212-01', 'Entrevista'], ['cela-1212', 'Recinto preparado']] },
    { when: 'Após a primeira entrevista / INC-067', title: 'A reunião teve quórum de macaco', text: 'Dois corpos seguem o carrinho até a antecâmara. A segunda porta permanece fechada; a equipe negocia e confere o retorno.', links: [['inc-067', 'Relatório e perdas'], ['cron-1212-001', 'O pessoal veio inteiro']] },
    { when: 'Depois do INC-067', title: 'ENT-1212-02 / Um banco não faz um bando', text: 'Júnior e o porta-voz conversam por áudio. As duas unidades permanecem separadas e só C fala pelo J.J.J.', links: [['ent-1212-02', 'Conversa supervisionada'], ['scp-1212', 'Estado atual']] }
  ]
});

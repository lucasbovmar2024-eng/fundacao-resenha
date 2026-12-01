/* Históricos de descoberta e admissão. Os INCs existentes conservam seus resultados. */
const firstContactRecords = [
  {
    id: '6767', code: 'PC-6767', name: 'Kanecomus', title: 'O estoque pediu socorro',
    mode: 'Recuperação alimentar / custódia',
    when: 'Antes do INC-001 e das fugas da câmara alimentar',
    place: 'Centro de distribuição fictício Prato Fundo / interior de São Paulo',
    image: 'kanecomus.png',
    people: [['Dr. Bovas', 'dr-bovas'], ['Resenhinhos / MTF-R', 'resenhinhos'], ['Contenção e Engenharia', 'fundacao']],
    summary: 'A Fundação recebeu relatos de um invasor que consumia alimentos, embalagens e partes do próprio depósito. A recuperação dependeu de manter a fome atendida durante a transferência para uma câmara preparada.',
    arrival: 'Resenhinhos isolaram o galpão. Com orientação de Bovas e apoio técnico, conduziram Kanecomus até um módulo de transporte abastecido e conferiram a entrada na primeira câmara alimentar.',
    result: 'Entrada sob custódia, sem mortos ou feridos. A cooperação durou enquanto havia comida; não representou uma aliança operacional.',
    discovery: [
      'O primeiro chamado parecia um furto de carga. Funcionários encontraram embalagens vazias, uma prateleira parcialmente consumida e um homem perguntando onde guardavam a reposição. Uma gravação mostrou a entidade mordendo o metal da estante junto do alimento.',
      'A inteligência encaminhou o caso à pesquisa. Enquanto conferiam as imagens, o depósito enviou uma atualização: o estoque diminuíra de novo, mas a entidade continuava no mesmo corredor. O responsável pediu que levassem alguém capaz de encerrar um rodízio.'
    ],
    contact: [
      'Os Resenhinhos retiraram os trabalhadores e mantiveram distância da área de alimentação. Kanecomus respondia normalmente enquanto comia. Quando uma entrega demorou, voltou a examinar as estruturas do galpão como parte do cardápio.',
      'Bovas orientou a equipe a acompanhar a reação às porções. O reabastecimento reduziu o avanço da entidade. Fechar uma barreira entre ela e a comida apenas oferecia outro objeto para morder. A equipe passou a preparar uma transferência sustentada pela alimentação.'
    ],
    stages: [
      ['Preparar a recepção', 'Contenção e Engenharia adaptou uma câmara para reposição contínua e separou alimento para o trajeto. A equipe só iniciou a transferência depois de conferir o módulo, a rota e a recepção.'],
      ['Criar um caminho utilizável', 'Uma sequência de porções levou Kanecomus da área de estoque ao módulo de transporte. Os operadores permaneceram fora do caminho, mantendo a entrega seguinte pronta.'],
      ['Sustentar a viagem', 'Kanecomus entrou por interesse na comida. O módulo foi fechado e acompanhado com abastecimento durante o deslocamento. A equipe tratou a pausa alimentar como temporária; a porta do veículo não seria uma barreira suficiente por si só.'],
      ['Conferir a entrada', 'Na instalação, a passagem entre o transporte e a câmara foi preparada antes da abertura. A equipe confirmou a presença da entidade e a continuidade da reposição. O primeiro plantão recebeu a tarefa de acompanhar consumo, horários e sinais de retomada da fome.']
    ],
    dialogue: [
      ['Bovas', 'Você acompanha a entrega até o outro lugar?'],
      ['Kanecomus', 'Tem comida lá?'],
      ['Bovas', 'A equipe está preparando.'],
      ['Kanecomus', 'Então espera preparar. Eu já conheço esse golpe de “já tá saindo”.'],
      ['Operador', 'O senhor terminou essa porção?'],
      ['Kanecomus', 'Essa, sim.']
    ],
    aftermath: [
      'O depósito ficou com perdas de alimento e material. A recepção ocorreu sem vítimas. A restrição de saída foi estabelecida como custódia: Kanecomus cooperava com a refeição, mas ainda podia consumir as próprias barreiras.',
      'O INC-001 registra uma fuga posterior, quando a entidade comeu uma saída de emergência. O Banquete 6767 só seria documentado mais tarde, no INC-005. Nenhum dos dois acontecimentos fez parte desta recuperação inicial.'
    ],
    lessons: ['Alimento reduz o avanço por períodos curtos; a saciedade não é estável.', 'O transporte depende de reposição e recepção prontas.', 'Trancas e material resistente não bastam contra a Mordida Absoluta.'],
    followups: [['inc-001', 'Primeira fuga registrada'], ['inc-005', 'Manifestação posterior do Banquete']],
    staff: ['dr-bovas', 'resenhinhos']
  },
  {
    id: '1999', code: 'PC-1999', name: 'Senhor Larper', title: 'O consultor que veio dar ordens',
    mode: 'Captura / manipulação de autoridade',
    when: 'Antes da Fuga 1999-01 e da nomeação provisória do INC-006',
    place: 'Centro fictício de treinamento e serviços / interior de Minas Gerais',
    image: 'larper.png',
    people: [['Dr. Bovas', 'dr-bovas'], ['Resenhinhos / MTF-R', 'resenhinhos'], ['Inteligência e pesquisa', 'fundacao']],
    summary: 'Um suposto consultor passou a dirigir pessoas de um centro de treinamento sem constar de contrato algum. A investigação revelou que as confirmações de sua autoridade partiam sempre das próprias alegações.',
    arrival: 'A equipe interrompeu a cadeia de ordens, conferiu os responsáveis por fontes independentes e manteve a abordagem sob comando externo. Larper entrou no transporte tentando assumir a supervisão da operação e foi levado à unidade de verificação.',
    result: 'Captura sem mortos ou feridos. A custódia passou a exigir confirmação de ordens por fontes que Larper não controlasse.',
    discovery: [
      'Um pedido de investigação chegou depois que o mesmo homem foi apresentado como instrutor, fiscal e responsável técnico em documentos diferentes. Os funcionários confirmavam sua autoridade citando uns aos outros. Quando procuravam a origem da informação, chegavam a uma conversa com o próprio consultor.',
      'O problema ultrapassou uma fraude comum quando pessoas que tinham acabado de apontar as contradições voltaram a aceitar suas instruções após outra conversa. Larper conseguiu mandar abrir uma área de serviço interditada alegando que estava ali para verificar a interdição. A equipe local interrompeu a atividade e acionou o responsável verdadeiro.'
    ],
    contact: [
      'Os Resenhinhos chegaram com uma tarefa definida e um contato externo para conferir alterações. Larper tentou assumir a recepção. Perguntou quem os comandava e afirmou que a autorização correta estava com ele.',
      'Bovas acompanhou a revisão dos registros. Houve hesitação entre os operadores: a fala do SCP parecia dar sentido às lacunas que eles mesmos tinham identificado. A confirmação externa manteve a missão. A equipe retirou os funcionários do circuito de ordens e passou a tratar Larper como o alvo da abordagem.'
    ],
    stages: [
      ['Separar as fontes', 'Os contratos e as ordens foram conferidos diretamente com os responsáveis que os teriam emitido. Duas cópias de uma alegação de Larper deixaram de valer como duas confirmações.'],
      ['Manter a missão', 'O responsável externo confirmou quem deveria ser conduzido e o destino. Uma ordem nova recebida no local precisava dessa conferência antes de mudar a atuação da equipe.'],
      ['Conduzir o alvo', 'Larper aceitou entrar no transporte enquanto insistia que acompanharia os agentes como supervisor. A equipe informou que ele seria levado para identificação e avaliação. Na tentativa de exigir outra rota, encontrou a confirmação do destino já registrada.'],
      ['Receber sob verificação', 'A guarnição conferiu o alvo e os documentos sem usar a apresentação de Larper como credencial. Ele tentou falar em nome da própria recepção. A transferência foi encerrada com a unidade fechada e as ordens originais preservadas.']
    ],
    dialogue: [
      ['Larper', 'Vocês estão subordinados à minha avaliação.'],
      ['Operador', 'Quem autorizou?'],
      ['Larper', 'Eu sou o autorizado.'],
      ['Responsável externo, pelo rádio', 'Destino confirmado. A avaliação é dele.'],
      ['Larper', 'Nesse caso eu acompanho como consultor.'],
      ['Bovas', 'A gente vai conferir essa profissão também.']
    ],
    aftermath: [
      'Larper permaneceu sob contenção, com contato e acesso sujeitos à verificação. A captura identificou uma maneira de reduzir sua influência durante uma operação preparada. Não tornou os funcionários imunes à persuasão.',
      'A Fuga 1999-01 e os onze minutos de consultoria do INC-006 ocorreram depois. Bovas voltou a ser enganado num contexto diferente. Shalom não se manifestou neste primeiro contato; sua origem permanece uma investigação separada.'
    ],
    lessons: ['A origem de uma ordem importa mais que a quantidade de pessoas que a repetem.', 'O responsável pela confirmação precisa estar fora do circuito de influência imediato.', 'A confiança criada por contatos anteriores também pode ser explorada por Larper.'],
    followups: [['inc-006', 'Consultoria provisória e revogação'], ['inc-013', 'Recuperação posterior'], ['inc-031', 'A batalha de oito horas']],
    staff: ['dr-bovas', 'resenhinhos']
  },
  {
    id: '0400', code: 'PC-0400', name: 'Cabe Mais Um', title: 'Quatro ocupantes, nenhuma carona',
    mode: 'Entrada cooperativa / sigilo',
    when: 'Antes das fugas reunidas no INC-051',
    place: 'Posto de serviço fictício e acesso a uma rua desativada / interior paulista',
    image: 'scp-0400.webp',
    people: [['Quatro ocupantes e a moto', 'scp-0400'], ['Resenhinhos / MTF-R', 'resenhinhos'], ['Camera Man', 'camera-man'], ['Contenção e Engenharia', 'fundacao']],
    summary: 'Vídeos de um posto mostravam quatro ocupantes viajando juntos e visitantes incapazes de permanecer no banco da moto parada. A investigação também encontrou uma saída indicada como rua que já não constava do acesso atual.',
    arrival: 'O grupo aceitou acompanhar a Fundação para avaliação e estacionamento sob sigilo. A moto e os quatro ocupantes foram recebidos na G-400, com transporte preparado sem passageiro adicional no banco.',
    result: 'Admissão cooperativa, sem vítimas. O acordo de permanência não resolveu o mecanismo das rotas ou das saídas posteriores.',
    discovery: [
      'A gravação chegou ao arquivo depois que um visitante tentou sentar na moto parada e caiu imediatamente para o lado. Os ocupantes continuaram equilibrados. Outras imagens mostravam o mesmo resultado, sem empurrão visível.',
      'Camera Man separou os trechos originais. Na saída do posto, o piloto indicava uma rua que o cadastro atual marcava como desativada. A equipe ainda precisava conferir o trajeto. Os Resenhinhos foram enviados para conversar e manter a ocorrência longe do público.'
    ],
    contact: [
      'Os quatro aceitaram esperar numa área reservada. O piloto conversava; o passageiro mais velho citava nomes antigos dos acessos. O de olhos brilhantes apontava o caminho de saída. O macaco observava as pranchetas e os bolsos da equipe.',
      'O convite foi para avaliação e permanência numa garagem da Fundação, com saídas sujeitas a autorização. A equipe explicou o sigilo e a necessidade de conferir rotas e ocupantes. O piloto quis saber se a vaga comportava todos. A pergunta precisou ser respondida antes de discutirem o transporte.'
    ],
    stages: [
      ['Evitar exposição', 'A equipe reservou a área de serviço e organizou a saída dos observadores. O diálogo ocorreu com o conjunto parado. Nenhum agente precisou montar na moto.'],
      ['Preparar o transporte', 'Contenção e Engenharia conferiu uma plataforma de carga compatível. Os quatro permaneceram com a moto durante o embarque, enquanto os operadores trabalharam ao redor dela, fora do banco.'],
      ['Receber na garagem', 'O transporte seguiu para a instalação. Na G-400, a equipe confirmou veículo e quatro ocupantes antes de liberar a descarga. O macaco devolveu um objeto de serviço que havia recolhido no posto.'],
      ['Estabelecer a rotina', 'A permanência passou a incluir contato com a guarnição, acompanhamento das saídas e autorização para deslocamentos. O sigilo foi tratado como obrigação do grupo, sem atribuir patente ou função operacional aos ocupantes.']
    ],
    dialogue: [
      ['Operador', 'A vaga é para o veículo e os quatro.'],
      ['0400-A', 'Então cabe mais um de vocês?'],
      ['Operador', 'No banco, não.'],
      ['0400-C', 'A gente tentou avisar o rapaz do posto.'],
      ['0400-B', 'Ele achou que era falta de equilíbrio.'],
      ['Operador', 'Na Fundação a gente começa conferindo.']
    ],
    aftermath: [
      'A primeira entrada ocorreu com cooperação. As tentativas de embarque da equipe e os retornos de passeios seriam documentados depois. A Fundação manteve a distinção entre o comportamento pacífico dos ocupantes e a dificuldade de controlar as rotas.',
      'O INC-051 reúne falhas posteriores da garagem, incluindo saídas com acesso fechado e lacres intactos. O encontro com o goleiro SCP-0901 ocorreu apenas no INC-052. Ele não participou desta admissão.'
    ],
    lessons: ['Acolhimento cooperativo não garante que os limites da permanência serão respeitados.', 'O transporte precisa acomodar o conjunto sem acompanhante no banco.', 'Os quatro ocupantes devem ser conferidos junto do veículo.'],
    followups: [['inc-051', 'Saídas e revisão da garagem'], ['inc-052', 'Encontro posterior com o goleiro']],
    staff: ['resenhinhos', 'camera-man']
  }
  ,{
    id: '0672', code: 'PC-0672', name: 'Só Mais Uma', title: 'A porta apareceu no aperto de mão',
    mode: 'Entrada cooperativa / avaliação',
    when: 'Antes do INC-043 e da primeira observação interna com travessia',
    place: 'Salão fictício de eventos / interior de São Paulo',
    image: 'scp-0672.webp',
    people: [['Dupla SCP-0672', 'scp-0672'], ['Dr. Bovas', 'dr-bovas'], ['Resenhinhos / MTF-R', 'resenhinhos'], ['Camera Man', 'camera-man']],
    summary: 'Uma porta surgiu numa parede durante o cumprimento entre os dois indivíduos. A gravação mostrava uma pista de dança onde a planta do salão não previa outro ambiente. A dupla aceitou conversar e acompanhar a equipe.',
    arrival: 'Os Resenhinhos mantiveram o acesso desocupado. A e B seguiram em veículos separados para a BR-67, onde foram recebidos em salas distintas antes dos testes conjuntos.',
    result: 'Admissão cooperativa sem vítimas. O adiamento anômalo da saída só seria documentado no INC-043; a alteração da percepção temporal seria caracterizada no acompanhamento de Valença.',
    discovery: [
      'A manutenção do salão recebeu um pedido para verificar uma porta que não deveria existir. A imagem enviada mostrava o ambiente além da soleira: pista, luzes e uma fila incompatível com o espaço atrás da parede. Nos quadros anteriores, dois homens acabavam de apertar as mãos.',
      'A inteligência procurou os dois. Eles continuavam acessíveis e trataram o assunto como uma visita inconvenientemente bem documentada. A comentou a possibilidade de uma partida de cartas. B perguntou se o pessoal tinha guardado a comanda.'
    ],
    contact: [
      'Os Resenhinhos reservaram o corredor e pediram que ninguém atravessasse. A observação do lado de fora permitiu encerrar a conversa e afastar a equipe. Não havia um registro externo confiável que explicasse o que acontecia a uma pessoa depois de entrar.',
      'Bovas recebeu as imagens e orientou a separação dos dois durante o deslocamento. A dupla concordou em ir à instalação para esclarecer o fenômeno. Camera Man preservou os arquivos que relacionavam o cumprimento à abertura, sem usar a posição na parede como medida da extensão do salão.'
    ],
    stages: [
      ['Manter a observação do lado de fora', 'A equipe protegeu o corredor, conferiu a parede e registrou a passagem visível. O acesso ficou desocupado enquanto conversavam.'],
      ['Combinar a avaliação', 'A e B aceitaram uma visita à BR-67 com permanência em setores separados. A proposta explicou que novos encontros dependeriam de supervisão e preparação do espaço.'],
      ['Transferir separadamente', 'Cada indivíduo seguiu com uma equipe em um veículo. As recepções ocorreram em sequência, sem cumprimento entre A e B no desembarque.'],
      ['Preparar a observação interna', 'A instalação reservou salas distintas e um local para o estudo de uma abertura. A rotina inicial investigava a porta e sua relação com o aperto de mão. Ainda faltavam dados sobre a permanência de pessoas do outro lado.']
    ],
    dialogue: [
      ['Operador', 'Até a chegada, os dois seguem separados.'],
      ['0672-A', 'Nem um cumprimento?'],
      ['Operador', 'Foi pelo cumprimento que chamaram a gente.'],
      ['0672-B', 'Então guardo a comanda comigo?'],
      ['Bovas, pela comunicação', 'Guarda. E a gente começa pela porta.'],
      ['0672-A', 'Dá para começar pelas cartas enquanto isso?']
    ],
    aftermath: [
      'A dupla entrou na Fundação sem resistência e permaneceu em avaliação. A separação evitava aberturas acidentais durante a rotina. O conteúdo e os riscos do salão continuavam em investigação.',
      'O INC-043 aconteceu depois, na primeira observação interna com travessia humana: Mauro Valença ficou preso por sete dias. Sua retirada, recuperação e vontade temporária de voltar permanecem como já registradas. A revisão do acompanhamento esclarece a percepção de uma permanência muito mais curta do que os sete dias externos. Esse episódio levou ao detalhamento dos protocolos de permanência em alas separadas.'
    ],
    lessons: ['Ver a pista do corredor não equivale a estudar os efeitos da travessia.', 'O cumprimento precisa ser controlado durante transporte e recepção.', 'A cooperação da dupla permite entrevistas, mas não determina a segurança do portal.'],
    followups: [['inc-043', 'Travessia e resgate de Mauro Valença'], ['inc-047', 'Ocorrência posterior do portal']],
    staff: ['dr-bovas', 'resenhinhos', 'camera-man']
  },
  {
    id: '0444', code: 'PC-0444', name: 'Quórum', title: 'Quatro cadastros, um paciente',
    mode: 'Admissão negociada sob custódia',
    when: 'Antes da recepção à Q-444 e da inspeção do INC-058',
    place: 'Unidade fictícia de atendimento noturno / interior do Paraná',
    image: 'scp-0444-quorum.webp',
    people: [['Quórum / SCP-0444', 'scp-0444'], ['Dr. Bovas', 'dr-bovas'], ['Resenhinhos / MTF-R', 'resenhinhos'], ['Medicina e Contenção', 'fundacao']],
    summary: 'Uma entidade de quatro cabeças procurou atendimento para uma lesão no tornozelo. Cada consciência tentou apresentar um cadastro diferente. A investigação confirmou um único corpo e quatro interlocutores, mas não sua história anterior.',
    arrival: 'A equipe isolou o atendimento e negociou a transferência para avaliação sob custódia. O transporte fechado levou o corpo à Q-444, com a lesão preexistente ainda presente. O perigo de transferi-la a terceiros seria confirmado no INC-058.',
    result: 'Recolhimento sem confronto e sem feridos adicionais. A procedência anterior ao encontro permaneceu indeterminada.',
    discovery: [
      'O atendimento acionou a Fundação após receber um paciente de quatro cabeças. A tentava organizar a conversa; B interrompia a organização; C insistia que examinassem o tornozelo; D perguntava quanto custaria cada etapa. O cadastro produziu quatro versões para o mesmo corpo.',
      'A equipe local reservou uma sala e interrompeu a circulação de outros pacientes naquele trecho. A lesão no tornozelo já existia. As versões sobre quando e como o corpo compartilhado surgira eram incompatíveis.'
    ],
    contact: [
      'Os Resenhinhos mantiveram o acesso sob controle enquanto medicina e pesquisa preparavam a avaliação. Bovas pediu que cada cabeça respondesse separadamente. As falas demonstraram decisões próprias, mas não permitiram confirmar quatro biografias anteriores.',
      'A proposta de transferência previa avaliação e permanência sob custódia, com comunicação e cuidados médicos. A tentou negociar condições por todos; as outras cabeças contestaram partes do acordo. A equipe esperou que chegassem a uma decisão prática de acompanhar o transporte. Essa conversa não foi registrada como uma votação de Deliberação Somática.'
    ],
    stages: [
      ['Conferir o quadro físico', 'A equipe registrou um corpo e quatro consciências, preservando as falas individualmente. A lesão do tornozelo foi anotada antes da transferência.'],
      ['Definir as condições da admissão', 'Bovas explicou a avaliação sob custódia. Quórum não receberia função na Fundação nem liberdade de acesso por aceitar conversar. As cabeças concordaram em acompanhar o deslocamento.'],
      ['Preparar o transporte', 'Um veículo fechado compatível com o corpo foi separado. O trajeto e o apoio no desembarque foram conferidos. O fechamento preservava o sigilo durante o percurso; ainda não havia um método validado contra transferência de lesões a terceiros.'],
      ['Receber na Q-444', 'A guarnição conferiu a entrada e a condição física. A lesão do tornozelo continuava presente. A inspeção inicial por visor transparente ocorreria depois, já dentro da unidade.']
    ],
    dialogue: [
      ['0444-A', 'Podemos chegar a uma decisão administrativa.'],
      ['0444-B', 'Você decidiu começar chamando isso de administrativo.'],
      ['0444-C', 'Eu quero que olhem o tornozelo.'],
      ['0444-D', 'E que o orçamento venha antes do procedimento.'],
      ['Bovas', 'Primeiro preciso registrar quem está respondendo.'],
      ['0444-B', 'Finalmente uma pergunta que ele não pode assinar sozinho.']
    ],
    aftermath: [
      'Quórum entrou sob contenção e permaneceu em avaliação. A negociação de chegada não estabeleceu uma aliança operacional. Os relatos sobre sua existência antes do atendimento continuaram sem confirmação.',
      'O INC-058 registra a falha posterior da inspeção: A, B e D transferiram a lesão do tornozelo a um operador; C recusou. Um operador ficou ferido. O fechamento do painel e a revisão da observação são consequências daquele incidente, preservadas neste histórico.'
    ],
    lessons: ['Quatro falas independentes não significam quatro corpos ou quatro prontuários físicos.', 'A concordância com o transporte não torna a entidade previsível.', 'O risco de transferência a terceiros só foi confirmado na inspeção posterior.'],
    followups: [['inc-058', 'Transferência da lesão na inspeção'], ['cron-058', 'A ata não pede desculpa']],
    staff: ['dr-bovas', 'resenhinhos']
  }
  ,{
    id: '666', code: 'PC-666', name: 'Nex', title: 'O convite que ele levou na cantada',
    mode: 'Convite aceito / acolhimento de aliado',
    when: 'Antes da integração operacional do INC-029',
    place: 'Galpão fictício de eventos / litoral paulista',
    image: 'scp-666-nex.png',
    people: [['Nex / SCP-666', 'scp-666'], ['Dr. Bovas', 'dr-bovas'], ['Resenhinhos / contato', 'resenhinhos'], ['Camera Man / registros', 'camera-man'], ['Soldado de Argatha / recepção', 'soldado-argatha']],
    summary: 'Imagens de uma confusão num evento mostraram um humanoide violeta atraindo repetidamente o foco de um agressor. Nex aceitou conversar sobre as marcas que acompanhavam suas provocações e recebeu uma proposta de acolhimento.',
    arrival: 'O convite previa moradia, avaliação e possível trabalho com a Fundação. Nex aceitou as condições e seguiu com a equipe. Sua circulação inicial foi acompanhada; a credencial operacional seria formalizada no INC-029.',
    result: 'Entrada voluntária, sem combate contra a Fundação ou feridos na abordagem. O vínculo foi de cooperação, não de prisão.',
    discovery: [
      'A primeira gravação chegou como registro de uma briga. Entre as pessoas que tentavam sair do galpão, havia um humanoide de pelagem violeta, óculos, headset e chifres. Sempre que ele provocava um dos envolvidos, uma marca luminosa acompanhava o desafio e o homem voltava sua atenção para ele.',
      'Camera Man separou os trechos em que a reação do agressor vinha antes da marca. As imagens justificavam investigar uma influência anômala sobre a atenção. Os Resenhinhos receberam a tarefa de localizar o provocador e oferecer contato, mantendo o público afastado da conversa.'
    ],
    contact: [
      'Nex aceitou esperar numa área reservada. Explicou que tentava puxar a confusão para si enquanto outras pessoas se afastavam. A equipe registrou sua versão junto das imagens; ele não havia atacado os agentes.',
      'Bovas conduziu a conversa inicial. O interesse era avaliar a provocação como recurso de campo e estabelecer limites de uso. Nex quis saber se aquilo significava morar num laboratório. O doutor apresentou uma proposta de residência e trabalho em avaliação, sujeita à autorização institucional e às condições que seriam registradas com ele.'
    ],
    stages: [
      ['Explicar a proposta', 'A equipe apresentou o sigilo da Fundação, os objetivos da avaliação e a possibilidade de atuação cooperativa. A conversa distinguiu um convite de uma ordem de prisão.'],
      ['Definir os limites iniciais', 'Nex concordou em evitar provocações anômalas contra funcionários fora de atividades consentidas. O acesso inicial seria acompanhado, com áreas restritas mantidas fora da credencial.'],
      ['Conferir a recepção', 'Argatha verificou a autorização e o percurso até a área preparada para acolhimento. A visita inicial foi acompanhada; Nex conheceu as condições antes de aceitar permanecer.'],
      ['Encaminhar a integração', 'A residência e a avaliação antecederam o vínculo operacional do Pacto. Os testes de equipe e a credencial de residente aliado foram registrados no INC-029, antes do primeiro combate conjunto.']
    ],
    dialogue: [
      ['Nex', 'Bonitão, vocês vieram me cercar ou ensaiar pedido de namoro?'],
      ['Operador', 'Viemos conversar.'],
      ['Nex', 'Ótimo. Essa era a alternativa que gastava menos armadura de vocês.'],
      ['Bovas', 'A proposta inclui avaliação e uma função que ainda precisa ser aprovada.'],
      ['Nex', 'E quarto?'],
      ['Bovas', 'Moradia. Não uma cela de visitação.'],
      ['Nex', 'Então começa pela chave. A entrevista eu capricho.']
    ],
    aftermath: [
      'Nex aceitou permanecer e participou da avaliação. O acolhimento não lhe concedeu acesso aos laboratórios, ao comando ou às outras contenções. Discordar de uma proposta não foi tratado como rebelião.',
      'O INC-029 formalizou a integração dos cinco integrantes do Pacto; o INC-030 registrou seu primeiro combate conjunto. Sua condição atual de aliado operacional Thaumiel decorre desse desenvolvimento, e não apenas do fato de ter aceitado o convite.'
    ],
    lessons: ['Um contato cooperativo precisa estabelecer trabalho, moradia e limites de acesso com clareza.', 'A provocação depende de percepção e reação; o primeiro vídeo não demonstrou controle absoluto.', 'A integração operacional é uma etapa posterior ao acolhimento.'],
    followups: [['inc-029', 'Integração supervisionada'], ['inc-030', 'Primeiro combate do Pacto'], ['mtf-13', 'MTF-13 / Pacto da Resenha']],
    staff: ['dr-bovas', 'resenhinhos', 'camera-man', 'soldado-argatha', 'mtf-13']
  },
  {
    id: '8080', code: 'PC-8080', name: 'Ferro-Vivo', title: 'Entrada pela oficina',
    mode: 'Convite aceito / acolhimento técnico',
    when: 'Antes da integração operacional do INC-029',
    place: 'Oficina industrial fictícia / região Sudeste',
    image: 'scp-8080-ferro-vivo.png',
    people: [['Ferro-Vivo / SCP-8080', 'scp-8080'], ['Dr. Bovas', 'dr-bovas'], ['Resenhinhos / perímetro', 'resenhinhos'], ['Contenção e Engenharia', 'fundacao'], ['Camera Man / arquivo', 'camera-man'], ['Soldado de Argatha / recepção', 'soldado-argatha']],
    summary: 'Um pedido de apoio técnico levou a Fundação a um ciborgue de grande porte que procurava condições para manter seu chassi. A equipe ofereceu avaliação e uma estrutura de residência, com possibilidade de trabalho cooperativo.',
    arrival: 'Ferro-Vivo aceitou a proposta após discutir manutenção, privacidade e acesso a sistemas. Engenharia preparou o transporte pesado e a rota de entrada; a recepção ocorreu pela área técnica, com posterior instalação no loft adaptado.',
    result: 'Entrada voluntária, sem combate ou feridos. Sua história anterior à oficina e a origem completa do chassi continuaram em investigação.',
    discovery: [
      'A inteligência recebeu o registro de uma solicitação incomum de manutenção. O equipamento que precisava de atendimento respondia às perguntas, tinha rosto humano e não caberia na área comum de reparo da oficina. O pedido incluía condições de carga e espaço que a equipe local não podia atender.',
      'A Fundação confirmou a presença do ciborgue e enviou apoio técnico com perímetro dos Resenhinhos. Ferro-Vivo permaneceu no local por decisão própria e aceitou conversar. O encontro estabeleceu onde foi encontrado; não explicou quem construíra seu corpo ou quanto dele substituíra um organismo anterior.'
    ],
    contact: [
      'Bovas falou com a entidade antes de autorizar qualquer interface. Ferro-Vivo indicou pontos de inspeção e aceitou medição isolada. A equipe manteve os circuitos de trabalho separados das redes da instalação. Quando um aviso de aquecimento apareceu, a sessão foi interrompida.',
      'O convite ofereceu manutenção compatível, residência adaptada e avaliação para atuação conjunta. Ferro-Vivo perguntou quem poderia acessar seus sistemas e o que aconteceria se recusasse uma conexão. As condições limitaram o trabalho aos meios autorizados e às interfaces previamente examinadas.'
    ],
    stages: [
      ['Conferir integridade e necessidades', 'Engenharia levantou as condições mínimas de apoio com a colaboração de Ferro-Vivo. A avaliação não presumiu carga infinita ou compatibilidade com qualquer equipamento.'],
      ['Registrar o acordo', 'A proposta definiu privacidade, manutenção e circulação por credencial. Residir na Fundação não autorizaria conexão livre a redes, pesquisas ou sistemas de contenção.'],
      ['Preparar a transferência', 'A equipe conferiu plataforma de carga, trajeto, capacidade dos acessos e espaço de desembarque. Ferro-Vivo acompanhou as verificações e embarcou sem confronto. Os Resenhinhos mantiveram o perímetro; o transporte ficou com o apoio técnico.'],
      ['Receber e integrar', 'Argatha conferiu a recepção e a passagem autorizada. O acolhimento técnico precedeu a instalação no loft adaptado. A integração operacional ao Pacto foi formalizada depois, no INC-029.']
    ],
    dialogue: [
      ['Bovas', 'Você aceita trabalhar em equipamento isolado?'],
      ['Ferro-Vivo', 'Aceito começar pelo equipamento que não vai cozinhar meu braço.'],
      ['Técnico', 'A plataforma vai precisar de outra rota de entrada.'],
      ['Ferro-Vivo', 'A porta também concordou com isso.'],
      ['Camera Man, pela comunicação', 'E para uma impressora comum?'],
      ['Ferro-Vivo', 'Você está negociando residência ou tentando me arrumar serviço antes de eu chegar?']
    ],
    aftermath: [
      'Ferro-Vivo permaneceu como residente em avaliação, com apoio técnico e áreas de circulação definidas. A Fundação manteve as perguntas sobre seu passado em aberto. O acolhimento não forneceu acesso automático a sistemas restritos.',
      'No INC-029, recebeu a credencial operacional junto da integração do Pacto. O INC-030 mostrou os limites de calor e carga em combate. Sua moradia continua separada das contingências de emergência; nenhum contato lhe concedeu imunidade ao clone SCP-0404.'
    ],
    lessons: ['Cooperação técnica exige interfaces examinadas e circuitos autorizados.', 'Transporte e recepção devem ser preparados antes de mover um corpo desse porte.', 'A manutenção oferecida no convite não resolve a origem desconhecida do chassi.'],
    followups: [['inc-029', 'Integração e teste isolado'], ['inc-030', 'Carga e aquecimento em combate'], ['mtf-13', 'MTF-13 / Pacto da Resenha']],
    staff: ['dr-bovas', 'resenhinhos', 'camera-man', 'soldado-argatha', 'mtf-13']
  }
];

const firstContactById = Object.fromEntries(firstContactRecords.map(record => [record.id, record]));
const contactEscape = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const contactLinks = links => links.map(([route, label]) => `<a class="file-link" href="#${route}">${contactEscape(label)}</a>`).join(' · ');

const existingFirstContacts = [
  { id: '199', name: 'J.J.J.', mode: 'Recuperação cooperativa', summary: 'Localização conjunta, abordagem discreta, transporte e recepção no R-199 pelos Resenhinhos, com orientação de Bovas.', links: [['inc-032', 'Primeiro contato e recuperação']] },
  { id: '005', name: 'Error', mode: 'Contato e isolamento experimental', summary: 'A figura aparece num monitor, afeta Camera Man e é observada por Bovas. O terminal E-005 é separado para investigação; a contenção continua experimental.', links: [['inc-034', 'Primeiro contato e resposta']] },
  { id: '0404', name: 'Camera Man Corrompido', mode: 'Manifestação e quarentena', summary: 'O vírus cria uma cópia do funcionário. A equipe identifica o clone, isola o circuito e estabelece o Q-404.', links: [['inc-019', 'Manifestação e captura do clone']] },
  { id: '0901', name: 'Foi Quase', mode: 'Contato e recolhimento cooperativo', summary: 'O goleiro é observado durante a pelada do INC-052. Após a suspensão da partida, aceita sair do campo para conversar com Joana e é recolhido para avaliação.', links: [['inc-052', 'Partida e recolhimento']] },
  { id: '0808', name: 'Síndico do Abismo', mode: 'Contato marítimo e transferência preparada', summary: 'O primeiro encontro no mar e a retirada dos sobreviventes antecedem a preparação do H-808. A operação posterior atrai a entidade para o mar artificial.', links: [['inc-059', 'Primeiro contato'], ['op-h808-01', 'Transferência para o H-808']] },
  { id: '1313', name: 'Megaladron', mode: 'Recuperação cooperativa', summary: 'A piscina desaparecida leva ao reservatório de serviço. Resenhinhos e técnicos aquáticos preparam o circuito de recepção, seguido pela entidade até o T-1313.', links: [['inc-053', 'Descoberta e recuperação']] },
  { id: '4824', name: 'Aquele que veio ajudar', mode: 'Transferência / histórico compartimentado', summary: 'A cópia brasileira descreve uma chegada voluntária anterior e a transferência para a BR-67. A sequência entre esse primeiro encontro e o aprisionamento no equipamento não foi entregue à equipe local.', links: [['op-4824-01', 'Transferência recebida pela BR-67'], ['scp-4824', 'Documentação disponível']] },
  { id: '7777', name: 'Padre Daycaros', mode: 'Contato / não contido', summary: 'O encontro documenta a tentativa de manter o visitante numa sala monitorada. O padre continua fora de contenção eficaz.', links: [['inc-008', 'Encontro e tentativa de contenção']] },
  { id: '0842', name: 'Homem da Salsicha', mode: 'Contato / captura malsucedida', summary: 'REG-0842-01 registra a aproximação no supermercado e a tentativa de imobilização. A entidade escapa; sua situação permanece de monitoramento externo.', links: [['scp-0842', 'Registro de campo e decisão de monitoramento']] }
];

function firstContactDirectory() {
  const entries = [
    ...firstContactRecords.map(record => ({ ...record, links: [['pc-' + record.id, record.code + ' / relato completo']] })),
    ...existingFirstContacts
  ].sort((a, b) => Number(a.id) - Number(b.id));
  return `${crumb('PRIMEIROS CONTATOS E ADMISSÕES')}<div class="eyebrow">ARQUIVO HISTÓRICO / ${entries.length} FICHAS SCP</div><h1>Como a Fundação os encontrou.</h1>
    <p class="intro">Descobertas, capturas, convites, transferências e isolamento de locais. Cada registro acompanha o contato e a situação de entrada. Alguns SCPs cooperaram; outros continuam fora de contenção.</p>
    <div class="incident-grid">${entries.map(entry => `<article class="incident-card"><div class="eyebrow">SCP-${entry.id}</div><h2>${contactEscape(entry.name)}</h2><span class="tag">${contactEscape(entry.mode)}</span><p>${contactEscape(entry.summary)}</p><p>${contactLinks(entry.links)}</p><p><a class="file-link" href="#scp-${entry.id}">Consultar a ficha</a></p></article>`).join('')}</div>
    <div class="document-end">ARQUIVO DE DESCOBERTA E ENTRADA · <a href="#arquivo">VOLTAR ÀS ANOMALIAS</a></div>`;
}

function firstContactInline(id) {
  const record = firstContactById[id];
  if (!record) return '';
  const title = {
    '0303': 'Descoberta e isolamento territorial',
    '0707': 'Descoberta e cerco da ilha',
    '1212': 'Primeiro contato e recolhimento da Macacada',
    '6767': 'Primeiro contato e recuperação alimentar',
    '1999': 'Primeiro contato e captura inicial',
    '0400': 'Primeiro contato e acolhimento sob sigilo',
    '0672': 'Primeiro contato e entrada para avaliação',
    '0444': 'Primeiro contato e admissão sob custódia',
    '666': 'Primeiro encontro e convite',
    '8080': 'Primeiro encontro e convite'
  }[id];
  return `<section class="entity-conduct"><div class="eyebrow">${record.code} / ${contactEscape(record.when)}</div><h2>${title}</h2><p>${contactEscape(record.summary)}</p><p><b>${contactEscape(record.admissionLabel || 'Entrada na Fundação')}:</b> ${contactEscape(record.arrival)}</p><p><b>Resultado:</b> ${contactEscape(record.result)}</p><a class="file-link" href="#pc-${id}">Ler ${record.code} / descoberta e entrada</a></section>`;
}

function firstContactPage(route) {
  const record = firstContactById[route.slice(3)];
  if (!record) return `${crumb('PRIMEIRO CONTATO / INDISPONÍVEL')}<h1>Registro não encontrado</h1><a href="#primeiros-contatos">Voltar ao índice</a>`;
  return `${crumb('PRIMEIROS CONTATOS / ' + record.code)}<article>
    <div class="dossier-top"><div><div class="eyebrow">${record.code} / REGISTRO DE DESCOBERTA E ADMISSÃO</div><h1>${contactEscape(record.title)}</h1><p class="intro">SCP-${record.id} / ${contactEscape(record.name)}</p><span class="tag">${contactEscape(record.mode)}</span><div class="detail-list"><b>Referência temporal:</b> ${contactEscape(record.when)}<br><b>Local:</b> ${contactEscape(record.place)}</div></div><figure class="portrait"><img src="${record.image}" alt="Referência visual de ${contactEscape(record.name)}"><figcaption>${record.isLocation ? 'Vista de referência do local anômalo.' : 'Retrato de referência do arquivo. A imagem identifica o SCP.'}</figcaption></figure></div>
    <p>${contactEscape(record.summary)}</p><h2>Equipe e envolvidos</h2><p>${contactLinks(record.people.map(([name, route]) => [route, name]))}</p>
    <h2>Como a Fundação soube</h2>${record.discovery.map(text => `<p>${contactEscape(text)}</p>`).join('')}
    <h2>O primeiro contato</h2>${record.contact.map(text => `<p>${contactEscape(text)}</p>`).join('')}
    <h2>${contactEscape(record.admissionTitle || 'Aproximação e entrada na Fundação')}</h2><div class="combat-sequence">${record.stages.map(([title, text]) => `<section class="combat-beat"><h3>${contactEscape(title)}</h3><p>${contactEscape(text)}</p></section>`).join('')}</div>
    <h2>Transcrição associada</h2><blockquote>${record.dialogue.map(([who, text]) => `<p><b>${contactEscape(who)}:</b> ${contactEscape(text)}</p>`).join('')}</blockquote>
    <h2>Resultado e acompanhamento</h2><p><b>Resultado do registro:</b> ${contactEscape(record.result)}</p>${record.aftermath.map(text => `<p>${contactEscape(text)}</p>`).join('')}
    <h2>O que passou a orientar a equipe</h2><ul>${record.lessons.map(text => `<li>${contactEscape(text)}</li>`).join('')}</ul>
    <h2>Acontecimentos posteriores</h2><p>${contactLinks(record.followups)}</p>
    <div class="document-end">FIM DO REGISTRO / ${record.code} · <a href="#scp-${record.id}">VOLTAR À FICHA</a> · <a href="#primeiros-contatos">VER OS PRIMEIROS CONTATOS</a></div>
  </article>`;
}

function firstContactStaffLinks(route) {
  const records = firstContactRecords.filter(record => record.staff.includes(route));
  if (!records.length) return '';
  const descriptions = {
    'dr-bovas': 'Relatos de descoberta, avaliação e propostas de cooperação acompanhados pelo pesquisador.',
    'resenhinhos': 'Abordagens, perímetros, transportes e recepções realizados pela força padrão, com apoio científico e técnico conforme o caso.',
    'camera-man': 'Imagens e comunicações preservadas durante os contatos, separadas das conclusões obtidas depois.',
    'soldado-argatha': 'Recepção dos aliados com autorização conferida e circulação inicial acompanhada.',
    'mtf-13': 'Os convites de Nex e Ferro-Vivo antecederam a integração dos cinco integrantes no INC-029.'
  };
  return `<section class="chronicle-incident-link"><h2>Registros de primeiro contato</h2><p>${descriptions[route]}</p><details><summary>Consultar os registros relacionados (${records.length})</summary><ul>${records.map(record => `<li><a class="file-link" href="#pc-${record.id}">${record.code} / ${contactEscape(record.name)}</a></li>`).join('')}</ul></details><p><a class="file-link" href="#primeiros-contatos">Ver o índice de descobertas e admissões</a></p></section>`;
}

/* Os registros entram antes dos acontecimentos posteriores dos respectivos fios. */
for (const record of firstContactRecords) {
  const incidentRoutes = record.followups.filter(([route]) => route.startsWith('inc-')).map(([route]) => route);
  let thread = timelineThreads.find(item => item.events.some(event => event.links?.some(([route]) => incidentRoutes.includes(route))));
  const event = {
    when: record.when, title: record.code + ' / ' + record.title,
    text: record.arrival, links: [['pc-' + record.id, 'Primeiro contato e entrada'], ['scp-' + record.id, 'Ficha de ' + record.name]]
  };
  if (thread) {
    thread.events.unshift(event);
  } else {
    const later = incidentReports.find(item => incidentRoutes.includes(item.id.toLowerCase()));
    timelineThreads.push({
      title: ['666', '8080'].includes(record.id) ? 'Nex e Ferro-Vivo / convites e integração do Pacto' : record.name + ' / descoberta e entrada',
      people: ['666', '8080'].includes(record.id) ? ['Nex', 'Ferro-Vivo'] : [record.name],
      groups: ['666', '8080'].includes(record.id) ? ['Pesquisa e recepção', 'MTF-13 / integração posterior'] : ['Resenhinhos (MTF-R)'],
      events: [event, ...(later ? [{ when: later.period || 'Ocorrência posterior', title: later.title, text: later.summary, links: [[later.id.toLowerCase(), 'Relatório ' + later.id]] }] : [])]
    });
  }
}

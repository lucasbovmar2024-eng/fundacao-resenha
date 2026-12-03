/* DEB / Guarda do Vazio. Dossiês e mapas funcionais; sem novos eventos do arquivo. */
const debWings = [
  {
    "id": "01",
    "nome": "Comando",
    "deck": "D1",
    "zone": "proa",
    "desc": "A ponte coordena a navegação, o tráfego e as decisões operacionais. Equipes de turno acompanham instrumentos e relatórios; o tamanho da Sentinela não dispensa a conferência de uma porta fechada.",
    "ambientes": [
      {
        "key": "A",
        "nome": "Ponte principal",
        "funcao": "Postos de navegação e controle da nave, com telas alimentadas pelos sensores externos.",
        "acesso": "Comando autorizado",
        "centro": {
          "x": 48,
          "y": 20
        }
      },
      {
        "key": "B",
        "nome": "Comunicações",
        "funcao": "Contato com as outras Sentinelas, transportes e direção brasileira.",
        "acesso": "Equipe designada",
        "centro": {
          "x": 18,
          "y": 41
        }
      },
      {
        "key": "C",
        "nome": "Sensores e dados",
        "funcao": "Confere leituras, fontes e zonas que não estão sendo observadas.",
        "acesso": "Equipe designada",
        "centro": {
          "x": 79,
          "y": 41
        }
      },
      {
        "key": "D",
        "nome": "Centro tático",
        "funcao": "Coordena missões e acompanha o estado das equipes, sem substituir o comando de campo.",
        "acesso": "Operações autorizadas",
        "centro": {
          "x": 29,
          "y": 70
        }
      },
      {
        "key": "E",
        "nome": "Ponte auxiliar",
        "funcao": "Assume sistemas essenciais a partir de um compartimento isolável.",
        "acesso": "Comando autorizado",
        "centro": {
          "x": 70,
          "y": 70
        }
      },
      {
        "key": "F",
        "nome": "Passagem de turno e arquivo",
        "funcao": "Reúne a equipe e preserva decisões, registros e ordens recebidas.",
        "acesso": "Equipe designada",
        "centro": {
          "x": 50,
          "y": 87
        }
      }
    ],
    "funcionamento": "A ponte principal e a auxiliar ficam em compartimentos separados. Passagens internas pressurizadas ligam os postos; sensores substituem uma vista panorâmica aberta ao espaço.",
    "limites": "Perda de energia, comunicações ou sensores reduz a capacidade de comando. Redundância não torna os sistemas independentes de manutenção nem fornece visão onisciente.",
    "layout": "Ponte em leque na parte superior; comunicações e sensores nas laterais; centro tático e ponte auxiliar separados abaixo; arquivo junto ao acesso traseiro.",
    "notaPlanta": "Recorte representativo do setor. A ala se estende por outros compartimentos e não está inteira nesta planta."
  },
  {
    "id": "02",
    "nome": "Militar",
    "deck": "D3",
    "zone": "miolo anterior",
    "desc": "Ala de prontidão da Guarda do Vazio. Os Sem-Chão recebem missão, conferem o Último Fôlego e seguem aos hangares por uma circulação própria. O traje pode voltar arranhado; a lista de ocupantes precisa voltar completa.",
    "ambientes": [
      {
        "key": "A",
        "nome": "Briefing e despacho",
        "funcao": "Distribui funções e confirma objetivo, rota, retorno e critérios de retirada.",
        "acesso": "Credencial militar",
        "centro": {
          "x": 19,
          "y": 20
        }
      },
      {
        "key": "B",
        "nome": "Armaria",
        "funcao": "Guarda, registra e entrega armamento autorizado; munição segue compartimentada.",
        "acesso": "Armaria autorizada",
        "centro": {
          "x": 79,
          "y": 20
        }
      },
      {
        "key": "C",
        "nome": "Inspeção do Último Fôlego",
        "funcao": "Verifica pressão, selagem, comunicações e reserva de cada traje antes de liberar o operador.",
        "acesso": "Equipe designada",
        "centro": {
          "x": 23,
          "y": 51
        }
      },
      {
        "key": "D",
        "nome": "Simulação e treinamento",
        "funcao": "Treina abordagem, movimentação e resposta a falhas sem gastar uma missão real para ensinar o básico.",
        "acesso": "Credencial militar",
        "centro": {
          "x": 77,
          "y": 56
        }
      },
      {
        "key": "E",
        "nome": "Alojamento de prontidão",
        "funcao": "Repouso e armários de uma equipe de turno, complementando a ala residencial.",
        "acesso": "Equipe escalada",
        "centro": {
          "x": 24,
          "y": 82
        }
      },
      {
        "key": "F",
        "nome": "Depósito e saída controlada",
        "funcao": "Confere carga de missão e registra a passagem para a circulação dos hangares.",
        "acesso": "Equipe designada",
        "centro": {
          "x": 75,
          "y": 85
        }
      }
    ],
    "funcionamento": "Os 900 operadores por nave se dividem entre defesa, missões, prontidão, recuperação e treinamento. As estações da planta se repetem em módulos de apoio da ala.",
    "limites": "900 é o efetivo embarcado, não uma força simultaneamente disponível. As 12 Carcarás levam até 180 militares por leva, além de suas tripulações; novas levas exigem retorno e preparação dos transportes.",
    "layout": "Espinha de circulação central; briefing e armaria na entrada; duas grandes salas independentes para trajes e treino; alojamento e depósito ao fundo.",
    "notaPlanta": "Recorte representativo do setor. A ala se estende por outros compartimentos e não está inteira nesta planta."
  },
  {
    "id": "03",
    "nome": "Hangares",
    "deck": "D4",
    "zone": "miolo lateral",
    "desc": "Dois complexos laterais recebem seis Carcarás cada. Embarque, manutenção e retorno de missão têm circuitos separados. Uma nave fechada continua precisando de alguém que confirme se todo mundo saiu da rampa.",
    "ambientes": [
      {
        "key": "A",
        "nome": "Baia representativa H01",
        "funcao": "Mostra uma vaga do complexo H01, que possui seis posições para Carcarás.",
        "acesso": "Equipe de hangar",
        "centro": {
          "x": 27,
          "y": 38
        }
      },
      {
        "key": "B",
        "nome": "Baia representativa H02",
        "funcao": "Mostra uma vaga do segundo complexo, também com seis posições.",
        "acesso": "Equipe de hangar",
        "centro": {
          "x": 73,
          "y": 38
        }
      },
      {
        "key": "C",
        "nome": "Controle de tráfego",
        "funcao": "Autoriza movimentos, verifica vagas e coordena as portas dos hangares.",
        "acesso": "Tráfego autorizado",
        "centro": {
          "x": 50,
          "y": 15
        }
      },
      {
        "key": "D",
        "nome": "Embarque e câmaras de acesso",
        "funcao": "Liga pessoal ao transporte por antecâmaras que podem ser isoladas do volume de operação.",
        "acesso": "Equipe escalada",
        "centro": {
          "x": 18,
          "y": 80
        }
      },
      {
        "key": "E",
        "nome": "Triagem de retorno",
        "funcao": "Recebe tripulantes e material, separando atendimento clínico de avaliação de amostras.",
        "acesso": "Equipe designada",
        "centro": {
          "x": 50,
          "y": 80
        }
      },
      {
        "key": "F",
        "nome": "Oficina e cargas",
        "funcao": "Inspeciona transportes e prepara suprimentos antes de liberar nova saída.",
        "acesso": "Engenharia e logística",
        "centro": {
          "x": 82,
          "y": 80
        }
      }
    ],
    "funcionamento": "As portas externas são opacas e blindadas. Operações que expõem uma baia ao vácuo exigem evacuação do recinto ou uso de traje; suas antecâmaras permanecem fechadas para o restante da nave. A planta mostra duas vagas, não todas as doze.",
    "limites": "Falha de pressão, tráfego, manutenção ou porta pode interditar um complexo. A disponibilidade de vagas e transportes varia; não há campo de força que substitua a vedação material.",
    "layout": "Duas baias muito grandes lado a lado; controle elevado entre elas; três módulos pequenos no fundo para embarque, triagem e oficina. Deixar folga visual em torno das arraias de 25 m.",
    "notaPlanta": "Recorte representativo do setor. A ala se estende por outros compartimentos e não está inteira nesta planta."
  },
  {
    "id": "04",
    "nome": "Científica",
    "deck": "D2",
    "zone": "miolo anterior",
    "desc": "Pesquisa embarcada para materiais recebidos nas expedições. A ala cruza dados de biologia, geologia e ambiente antes de pedir acesso a uma amostra. Uma etiqueta interessante ainda não é autorização para abrir a caixa.",
    "ambientes": [
      {
        "key": "A",
        "nome": "Recepção de amostras",
        "funcao": "Registra procedência, lacres, condição de chegada e destino autorizado do material.",
        "acesso": "Equipe designada",
        "centro": {
          "x": 15,
          "y": 50
        }
      },
      {
        "key": "B",
        "nome": "Quarentena de amostras",
        "funcao": "Mantém materiais isolados até a avaliação inicial de compatibilidade.",
        "acesso": "Pesquisa autorizada",
        "centro": {
          "x": 36,
          "y": 21
        }
      },
      {
        "key": "C",
        "nome": "Xenobiologia",
        "funcao": "Estuda material biológico em recipientes e sistemas compatíveis com sua avaliação.",
        "acesso": "Pesquisa autorizada",
        "centro": {
          "x": 75,
          "y": 22
        }
      },
      {
        "key": "D",
        "nome": "Câmara limpa",
        "funcao": "Prepara instrumentos e realiza análises que dependem de controle ambiental.",
        "acesso": "Pesquisa autorizada",
        "centro": {
          "x": 77,
          "y": 52
        }
      },
      {
        "key": "E",
        "nome": "Geologia e física",
        "funcao": "Analisa amostras minerais e medições instrumentais em bancadas separadas.",
        "acesso": "Equipe designada",
        "centro": {
          "x": 73,
          "y": 82
        }
      },
      {
        "key": "F",
        "nome": "Dados e comparação",
        "funcao": "Organiza resultados, limitações da análise e pedidos de nova observação.",
        "acesso": "Equipe designada",
        "centro": {
          "x": 36,
          "y": 81
        }
      }
    ],
    "funcionamento": "A recepção encaminha o material ao isolamento antes de qualquer distribuição. Corredores e passagens de material têm portas próprias; custódia temporária segue protocolos específicos.",
    "limites": "Os ambientes não são contenção universal e não confirmam automaticamente origem ou propriedades de uma amostra. Perda de isolamento suspende o trabalho. Nenhum espécime ilustrativo cria um novo SCP no catálogo.",
    "layout": "Recepção lateral; quarentena e dados em duas salas de transição; três laboratórios ao longo do lado oposto, com corredor em U.",
    "notaPlanta": "Recorte representativo do setor. A ala se estende por outros compartimentos e não está inteira nesta planta."
  },
  {
    "id": "05",
    "nome": "Contenção",
    "deck": "D5",
    "zone": "miolo posterior",
    "desc": "Custódia temporária de objetos e organismos compatíveis com o transporte a bordo. Cada recebimento depende de um protocolo e de um módulo preparado. A placa diz contenção; a equipe não presume que isso resolva a entidade.",
    "ambientes": [
      {
        "key": "A",
        "nome": "Recepção controlada",
        "funcao": "Confere a autorização, o recipiente e a rota de transferência para o módulo designado.",
        "acesso": "Custódia autorizada",
        "centro": {
          "x": 17,
          "y": 50
        }
      },
      {
        "key": "B",
        "nome": "Observação remota",
        "funcao": "Acompanha instrumentos, alarmes e registros sem exigir entrada no compartimento de custódia.",
        "acesso": "Custódia autorizada",
        "centro": {
          "x": 43,
          "y": 18
        }
      },
      {
        "key": "C",
        "nome": "Módulo de custódia A",
        "funcao": "Compartimento representativo configurado para o material autorizado.",
        "acesso": "Acesso por protocolo",
        "centro": {
          "x": 74,
          "y": 25
        }
      },
      {
        "key": "D",
        "nome": "Módulo de custódia B",
        "funcao": "Segundo compartimento isolável, com sistema ambiental próprio.",
        "acesso": "Acesso por protocolo",
        "centro": {
          "x": 74,
          "y": 72
        }
      },
      {
        "key": "E",
        "nome": "Objetos e recipientes",
        "funcao": "Guarda artefatos e recipientes lacrados conforme restrições individuais.",
        "acesso": "Custódia autorizada",
        "centro": {
          "x": 43,
          "y": 84
        }
      },
      {
        "key": "F",
        "nome": "Suporte e descontaminação",
        "funcao": "Prepara entrada técnica e manutenção compatível com os protocolos em vigor.",
        "acesso": "Equipe designada",
        "centro": {
          "x": 43,
          "y": 52
        }
      }
    ],
    "funcionamento": "A planta separa observação, suporte e dois módulos de custódia. Portas e circuitos ambientais podem ser isolados. A transferência a outra Sentinela ou instalação exige autorização e meios adequados.",
    "limites": "Nenhum recinto contém todos os fenômenos. Um módulo desacoplável só seria recurso extremo sob autorização e avaliação das consequências; não é descarte automático nem garantia de segurança.",
    "layout": "Recepção estreita à esquerda; observação e objetos separados no miolo; suporte central; dois módulos robustos à direita sem porta direta entre si.",
    "notaPlanta": "Recorte representativo do setor. A ala se estende por outros compartimentos e não está inteira nesta planta."
  },
  {
    "id": "06",
    "nome": "Residencial",
    "deck": "D2–D6",
    "zone": "miolo interno",
    "desc": "Alojamentos, alimentação e convivência ficam em um anel giratório EMBUTIDO no casco fechado. O espaço exterior aparece em telas quando necessário; ninguém toma café numa varanda aberta para o planeta.",
    "ambientes": [
      {
        "key": "A",
        "nome": "Interface de transferência",
        "funcao": "Controla a passagem entre a estrutura fixa da nave e o conjunto residencial giratório.",
        "acesso": "Credencial de bordo",
        "centro": {
          "x": 50,
          "y": 16
        }
      },
      {
        "key": "B",
        "nome": "Alojamentos",
        "funcao": "Cabines e dormitórios representativos de um dos distritos residenciais.",
        "acesso": "Moradores e serviço autorizado",
        "centro": {
          "x": 22,
          "y": 35
        }
      },
      {
        "key": "C",
        "nome": "Refeitório e convivência",
        "funcao": "Distribui refeições e oferece descanso entre os turnos.",
        "acesso": "Credencial de bordo",
        "centro": {
          "x": 78,
          "y": 35
        }
      },
      {
        "key": "D",
        "nome": "Cultivo e abastecimento",
        "funcao": "Mantém cultivo complementar e reservas de uso cotidiano.",
        "acesso": "Equipe designada",
        "centro": {
          "x": 81,
          "y": 72
        }
      },
      {
        "key": "E",
        "nome": "Exercício e recuperação",
        "funcao": "Espaço de atividade física supervisionada e recuperação do cotidiano de bordo.",
        "acesso": "Credencial de bordo",
        "centro": {
          "x": 50,
          "y": 85
        }
      },
      {
        "key": "F",
        "nome": "Apoio habitacional",
        "funcao": "Reúne manutenção local, registro de solicitações e primeiros atendimentos de apoio.",
        "acesso": "Equipe designada",
        "centro": {
          "x": 19,
          "y": 72
        }
      }
    ],
    "funcionamento": "O anel gira dentro de uma envolvente técnica fechada; a rotação fornece gravidade aparente à região habitacional. Os setores fixos continuam principalmente em microgravidade. Interfaces próprias fazem a transferência entre os dois conjuntos. A planta representa um distrito, não toda a população.",
    "limites": "A rotação, os rolamentos e as interfaces exigem manutenção. Falha pode limitar a ocupação e as transferências. Cultivo complementa reservas; não dá autossuficiência infinita. O casco externo não precisa girar junto do anel.",
    "layout": "Recorte de distrito curvo em forma de leque fechado; interface no topo; alojamentos e refeitório nas laterais; apoio, exercício e cultivo acompanhando a curva inferior.",
    "notaPlanta": "Recorte representativo do setor. A ala se estende por outros compartimentos e não está inteira nesta planta."
  },
  {
    "id": "07",
    "nome": "Médica",
    "deck": "D3",
    "zone": "miolo",
    "desc": "Hospital embarcado com caminho direto desde a triagem dos hangares. Atende militares, pesquisadores e pessoal técnico. A equipe prefere receber uma ficha bem preenchida a ouvir que o paciente estava quase bem.",
    "ambientes": [
      {
        "key": "A",
        "nome": "Triagem e estabilização",
        "funcao": "Recebe pacientes, define prioridade e inicia atendimento antes da distribuição interna.",
        "acesso": "Atendimento e equipe médica",
        "centro": {
          "x": 18,
          "y": 50
        }
      },
      {
        "key": "B",
        "nome": "Centro cirúrgico",
        "funcao": "Ambiente controlado para intervenções clínicas autorizadas.",
        "acesso": "Equipe clínica designada",
        "centro": {
          "x": 49,
          "y": 22
        }
      },
      {
        "key": "C",
        "nome": "Terapia intensiva",
        "funcao": "Acompanha pacientes que dependem de cuidados contínuos.",
        "acesso": "Equipe clínica designada",
        "centro": {
          "x": 79,
          "y": 24
        }
      },
      {
        "key": "D",
        "nome": "Isolamento clínico",
        "funcao": "Separa pacientes segundo indicação médica e condições de exposição.",
        "acesso": "Equipe clínica designada",
        "centro": {
          "x": 81,
          "y": 70
        }
      },
      {
        "key": "E",
        "nome": "Enfermaria e reabilitação",
        "funcao": "Reúne leitos de recuperação e apoio funcional com circulação protegida.",
        "acesso": "Pacientes e equipe designada",
        "centro": {
          "x": 48,
          "y": 78
        }
      },
      {
        "key": "F",
        "nome": "Consultas, farmácia e registro",
        "funcao": "Agrupa atendimento ambulatorial, controle de insumos e apoio administrativo.",
        "acesso": "Acesso conforme atendimento",
        "centro": {
          "x": 49,
          "y": 49
        }
      }
    ],
    "funcionamento": "A entrada clínica não atravessa os dormitórios. Triagem, isolamento e cirurgia têm acessos distintos. Condutas e credenciais são clínicas; um militar ferido não ganha acesso aos laboratórios durante a internação.",
    "limites": "Profissionais, leitos, estoques e tempo de recuperação limitam a resposta. Emergências acima da capacidade exigem apoio ou transferência; o equipamento Lázaro não ressuscita nem apaga lesões.",
    "layout": "Triagem à esquerda conduz a um núcleo clínico central; cirurgia e terapia intensiva ficam no alto; isolamento tem circulação própria à direita; enfermaria ampla ocupa a parte inferior.",
    "notaPlanta": "Recorte representativo do setor. A ala se estende por outros compartimentos e não está inteira nesta planta."
  },
  {
    "id": "08",
    "nome": "Engenharia e logística",
    "deck": "D6",
    "zone": "popa anterior",
    "desc": "Oficinas, estoque e reciclagem mantêm a Sentinela funcionando. A equipe atende o casco, os trajes, as Carcarás e os Caranguejos. Produzir a peça a bordo ajuda; descobrir que não há matéria-prima continua atrapalhando.",
    "ambientes": [
      {
        "key": "A",
        "nome": "Recepção de cargas",
        "funcao": "Registra entrada, inspeção e encaminhamento dos suprimentos vindos dos hangares.",
        "acesso": "Logística designada",
        "centro": {
          "x": 18,
          "y": 20
        }
      },
      {
        "key": "B",
        "nome": "Estoque e peças",
        "funcao": "Armazena reservas identificadas e registra o consumo de componentes.",
        "acesso": "Logística designada",
        "centro": {
          "x": 75,
          "y": 21
        }
      },
      {
        "key": "C",
        "nome": "Oficina pesada",
        "funcao": "Atende plataformas e Caranguejos em um espaço de manutenção representativo.",
        "acesso": "Engenharia designada",
        "centro": {
          "x": 27,
          "y": 59
        }
      },
      {
        "key": "D",
        "nome": "Fabricação e bancada",
        "funcao": "Produz peças compatíveis e realiza serviços de precisão com ferramentas autorizadas.",
        "acesso": "Engenharia designada",
        "centro": {
          "x": 76,
          "y": 53
        }
      },
      {
        "key": "E",
        "nome": "Reciclagem e suporte vital",
        "funcao": "Mantém os equipamentos de recuperação de água, tratamento de resíduos e apoio ambiental.",
        "acesso": "Equipe técnica designada",
        "centro": {
          "x": 76,
          "y": 83
        }
      },
      {
        "key": "F",
        "nome": "Inspeção de casco e trajes",
        "funcao": "Prepara verificações, reparos e atividades externas autorizadas.",
        "acesso": "Equipe técnica designada",
        "centro": {
          "x": 28,
          "y": 88
        }
      }
    ],
    "funcionamento": "Rotas de carga e de pessoal são separadas nos trechos de trabalho. Drones auxiliam inspeções externas. O ciclo térmico leva calor aos radiadores; reciclagem e oficinas dependem de materiais e energia.",
    "limites": "Fabricação não cria matéria do nada. Revisões de grande porte, danos estruturais e falta de peças podem exigir apoio externo. O Caranguejo de 2,7 m não circula em qualquer corredor comum.",
    "layout": "Fluxo de carga entra no topo; oficina pesada ocupa o bloco grande à esquerda; estoque, fabricação e reciclagem alinham-se à direita; inspeção fecha a circulação técnica no fundo.",
    "notaPlanta": "Recorte representativo do setor. A ala se estende por outros compartimentos e não está inteira nesta planta."
  },
  {
    "id": "09",
    "nome": "Reatores e propulsão",
    "deck": "D7–D8",
    "zone": "popa",
    "desc": "Ala técnica traseira reúne geração de energia por fusão ficcional, distribuição elétrica, circuito térmico e propulsão. Quatro motores principais ficam na face da popa, em arranjo 2×2, apontados para trás.",
    "ambientes": [
      {
        "key": "A",
        "nome": "Controle técnico remoto",
        "funcao": "Acompanha energia, temperatura e estado da propulsão de um compartimento protegido.",
        "acesso": "Engenharia autorizada",
        "centro": {
          "x": 17,
          "y": 50
        }
      },
      {
        "key": "B",
        "nome": "Reator principal",
        "funcao": "Módulo fechado de geração de energia, com acesso técnico restrito.",
        "acesso": "Intervenção autorizada",
        "centro": {
          "x": 42,
          "y": 24
        }
      },
      {
        "key": "C",
        "nome": "Geração redundante e distribuição",
        "funcao": "Mantém o apoio energético e controla a distribuição conforme a carga disponível.",
        "acesso": "Engenharia autorizada",
        "centro": {
          "x": 42,
          "y": 76
        }
      },
      {
        "key": "D",
        "nome": "Circuito térmico",
        "funcao": "Conduz calor por tubulações até os radiadores externos.",
        "acesso": "Engenharia autorizada",
        "centro": {
          "x": 66,
          "y": 22
        }
      },
      {
        "key": "E",
        "nome": "Controle de propulsão",
        "funcao": "Supervisiona os quatro motores principais e os sistemas de manobra separados.",
        "acesso": "Engenharia autorizada",
        "centro": {
          "x": 69,
          "y": 74
        }
      },
      {
        "key": "F",
        "nome": "Interface dos motores",
        "funcao": "Compartimento técnico entre o corpo da nave e a face da popa; os bocais ficam além da parede traseira.",
        "acesso": "Intervenção autorizada",
        "centro": {
          "x": 87,
          "y": 50
        }
      }
    ],
    "funcionamento": "Os quatro motores principais são montados na face TERMINAL da popa, todos paralelos ao eixo longitudinal. Propulsores menores cuidam de manobra. Radiadores térmicos externos dissipam calor; não são painéis solares nem fontes de energia. Os circuitos térmicos evitam a região dos jatos.",
    "limites": "Redundância permite reduzir carga, não manter desempenho ilimitado após qualquer falha. Perda de radiadores restringe a operação por calor. Intervenção externa exige equipamento e autorização; o setor não tem atmosfera aberta ao espaço.",
    "layout": "Controle remoto à esquerda; geração em dois compartimentos separados no miolo; circuito térmico acima e propulsão abaixo; interface terminal de motores à direita. Indicar EXTERIOR após a parede direita, sem transformar os bocais em salas.",
    "notaPlanta": "Recorte representativo do setor. A ala se estende por outros compartimentos e não está inteira nesta planta."
  }
];
const debGeneralPlan = {
  "titulo": "Sentinela / distribuição funcional por setor e convés",
  "orientacao": "proa à esquerda; popa à direita",
  "comprimentoM": 2000,
  "nota": "Esquema funcional em projeção composta. As caixas indicam posição aproximada e função; não são volumes proporcionais nem uma vista simultânea de um único convés. D1 a D8 são faixas de conveses de referência, não o total de pavimentos da nave.",
  "espinha": "Uma circulação longitudinal INTERNA conecta os setores por estações de transferência, elevadores e rotas de carga compartimentadas.",
  "setores": [
    {
      "id": "01",
      "nome": "Comando",
      "deck": "D1",
      "zone": "proa",
      "centro": {
        "x": 14,
        "y": 27
      },
      "caixa": {
        "x": 6,
        "y": 18,
        "w": 18,
        "h": 18
      }
    },
    {
      "id": "02",
      "nome": "Militar",
      "deck": "D3",
      "zone": "miolo anterior",
      "centro": {
        "x": 29,
        "y": 66
      },
      "caixa": {
        "x": 21,
        "y": 57,
        "w": 16,
        "h": 18
      }
    },
    {
      "id": "03",
      "nome": "Hangares H01/H02",
      "deck": "D4",
      "zone": "miolo lateral",
      "centro": {
        "x": 49,
        "y": 79
      },
      "caixa": {
        "x": 39,
        "y": 70,
        "w": 20,
        "h": 18
      }
    },
    {
      "id": "04",
      "nome": "Científica",
      "deck": "D2",
      "zone": "miolo anterior",
      "centro": {
        "x": 31,
        "y": 30
      },
      "caixa": {
        "x": 24,
        "y": 21,
        "w": 14,
        "h": 18
      }
    },
    {
      "id": "05",
      "nome": "Contenção",
      "deck": "D5",
      "zone": "miolo posterior",
      "centro": {
        "x": 65,
        "y": 68
      },
      "caixa": {
        "x": 58,
        "y": 59,
        "w": 14,
        "h": 18
      }
    },
    {
      "id": "06",
      "nome": "Residencial / anel interno",
      "deck": "D2–D6",
      "zone": "miolo interno",
      "centro": {
        "x": 50,
        "y": 26
      },
      "caixa": {
        "x": 39,
        "y": 15,
        "w": 22,
        "h": 22
      }
    },
    {
      "id": "07",
      "nome": "Médica",
      "deck": "D3",
      "zone": "miolo",
      "centro": {
        "x": 49,
        "y": 53
      },
      "caixa": {
        "x": 42,
        "y": 44,
        "w": 14,
        "h": 18
      }
    },
    {
      "id": "08",
      "nome": "Engenharia e logística",
      "deck": "D6",
      "zone": "popa anterior",
      "centro": {
        "x": 72,
        "y": 33
      },
      "caixa": {
        "x": 64,
        "y": 24,
        "w": 16,
        "h": 18
      }
    },
    {
      "id": "09",
      "nome": "Reatores e propulsão",
      "deck": "D7–D8",
      "zone": "popa",
      "centro": {
        "x": 86,
        "y": 51
      },
      "caixa": {
        "x": 79,
        "y": 42,
        "w": 14,
        "h": 18
      }
    }
  ],
  "exterior": [
    {
      "nome": "Radiadores térmicos",
      "centro": {
        "x": 84,
        "y": 14
      },
      "nota": "Externos, sem salas ou acesso habitual; tubulações retornam à ala 09."
    },
    {
      "nome": "Quatro motores / 2×2",
      "centro": {
        "x": 96,
        "y": 51
      },
      "nota": "Bocais apenas na face terminal da popa; o jato segue para a direita."
    }
  ],
  "legendaFluxos": {
    "pessoal": "Circuito habitável e elevadores",
    "militar": "Rota de prontidão aos hangares",
    "carga": "Recepção, logística e material autorizado",
    "custodia": "Transferência compartimentada com autorização própria"
  }
};

const debSuitParts = [
  ['Capacete Lacre','Casco fechado, viseira âmbar opaca, câmeras e comunicação com a equipe. O colar rígido faz a ligação com o traje pressurizado.','Rosto, olhos, cabelo e pescoço ficam ocultos. Falhas de sensores ou interferência ainda prejudicam a visão; o capacete não neutraliza todo risco audiovisual.'],
  ['Peitoral e placas modulares','Placas substituíveis protegem o tórax e os pontos mais expostos. A camada pressurizada fica por baixo da armadura.','A placa pode distribuir um impacto sem impedir contusão. Dano grave, perfuração ou perda de pressão exigem retirada e atendimento.'],
  ['Articulações e assistência de carga','Juntas protegidas permitem trabalhar com ferramentas, carregar equipamento e ajudar um colega. A assistência reduz o esforço em tarefas compatíveis.','Não concede força ilimitada nem transforma o operador em exotraje pesado. Travamento de uma junta pode encerrar a missão.'],
  ['Mochila Fôlego','Reúne ar, remoção de CO₂, energia e circuito térmico. Um módulo de emergência mantém uma reserva separada para a retirada.','A duração depende do consumo, da atividade e do ambiente. A equipe define o ponto de retorno antes de partir; reserva de emergência não é tempo extra para continuar explorando.'],
  ['Ícaro e cabo de segurança','Pequenos propulsores corrigem orientação em microgravidade. Carretel, presilhas e linha de segurança ligam o operador a um apoio confirmado.','Ícaro não oferece voo livre em qualquer planeta. A linha depende de ancoragem íntegra; combustível e capacidade de manobra são finitos.'],
  ['Botas de fixação e kit de vedação','As botas prendem o operador a superfícies metálicas compatíveis. Remendo-67 e ferramentas de inspeção ficam acessíveis ao parceiro de equipe.','As botas não aderem a todo material. Remendo-67 atende vazamentos pequenos e compatíveis; não reconstrói um traje aberto ou elimina a necessidade de socorro.']
];

const debWeapons = [
  ['AR-67 Eclipse','Fuzil padrão','Armamento de projéteis para proteção da equipe e resposta a contatos compatíveis. A interface do capacete ajuda na leitura da situação.','Munição, recuo e manutenção continuam existindo. Em microgravidade, o operador precisa controlar seu apoio e sua orientação.'],
  ['SM-09 Espectro','Abordagem','Arma compacta para locais confinados e movimentação em torno de acessos. Compartilha a linguagem de controles do restante da família.','Compacidade reduz o que pode oferecer em alcance e contra proteção pesada. Um corredor estreito não torna o disparo seguro para todos ao redor.'],
  ['SG-12 Ruptura','Proteção próxima','Escopeta empregada em confrontos curtos, quando o uso é compatível com a missão e o ambiente.','Tem recuo, munição limitada e risco para equipamentos próximos. A equipe avalia o interior antes de transformar uma porta em linha de fogo.'],
  ['LM-08 Pulsar','Suporte de esquadrão','Arma pesada convencional para manter cobertura e sustentar a retirada de outros operadores.','Exige carga, apoio, munição e controle térmico. Não é uma arma de energia infinita e reduz a mobilidade de quem a leva.'],
  ['PR-04 Horizonte','Precisão','Armamento de precisão usado sobretudo em superfícies planetárias, com observação e confirmação do contato.','Visada, estabilidade e ambiente limitam seu emprego. O visor não revela alvos atrás de paredes nem identifica qualquer SCP sozinho.'],
  ['P-06 Último Recurso','Reserva individual','Arma secundária para uma emergência em que o operador perde acesso ao equipamento principal.','Capacidade e alcance limitados. O nome é um lembrete do que aconteceu com as outras opções.'],
  ['IC-03 Silenciador','Contenção dirigida','Emissor ficcional de ação não letal usado em determinados organismos cuja resposta tenha sido avaliada.','Não é universal, não desliga máquinas ou fenômenos arbitrariamente e não garante imobilização. Seu emprego depende de protocolo para o alvo.']
];

const debTools = [
  ['Ícaro','Correções curtas de posição e orientação em microgravidade.','Carga, combustível e condições de uso limitam as manobras; não substitui um transporte.'],
  ['Drone Fofoqueiro','Reconhece acessos e transmite imagens antes da entrada humana.','Pode perder sinal, ser destruído ou deixar trechos sem observação. Não acompanha tudo ao mesmo tempo.'],
  ['Bastilha','Escudo físico desdobrável para cobertura direcional e apoio ao resgate.','Peso e campo de proteção são limitados; não é barreira anômala nem vedação de qualquer ruptura.'],
  ['Âncora Abissal','Ferramenta de fixação a estruturas compatíveis e de apoio à movimentação de carga.','Depende do material e da integridade do ponto escolhido. Não se prende ao vazio nem oferece tração infinita.'],
  ['Oráculo','Leitura de pressão, temperatura, atmosfera e outras assinaturas instrumentais previstas na missão.','Mede parâmetros, não intenções. Leituras desconhecidas exigem interpretação; não é detector universal de anomalias.'],
  ['Lázaro','Material e instrumentos para estabilização médica e preparação de uma retirada.','Depende de treinamento e insumos. Não ressuscita, regenera órgãos ou substitui o hospital embarcado.'],
  ['Remendo-67','Reparo temporário de vazamentos pequenos e compatíveis no traje.','O reparo é de emergência e precisa ser conferido. Dano estrutural ou exposição grave pode impedir o retorno por meios próprios.'],
  ['Sarcófago','Recipiente isolável para amostras e pequenas entidades compatíveis com sua configuração.','Tamanho, ambiente e protocolo precisam ser adequados ao material; não contém qualquer SCP por estar fechado.'],
  ['Volta pra Casa','Baliza de localização e identificação de operador ou carga de resgate.','Depende de sinal, energia e equipe capaz de alcançar o ponto. Uma posição conhecida ainda pode ser difícil de recuperar.']
];

function debEscape(value) {
  return String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
}

const debAssetDimensions = {
  "deb-op-01-aproximacao.webp": [1672, 941],
  "deb-op-01-retirada.webp": [1672, 941],
  "deb-v2-ala-01.webp": [
    1672,
    941
  ],
  "deb-v2-ala-02.webp": [
    1672,
    941
  ],
  "deb-v2-ala-03.webp": [
    1672,
    941
  ],
  "deb-v2-ala-04.webp": [
    1672,
    941
  ],
  "deb-v2-ala-05.webp": [
    1672,
    941
  ],
  "deb-v2-ala-06.webp": [
    1672,
    941
  ],
  "deb-v2-ala-07.webp": [
    1672,
    941
  ],
  "deb-v2-ala-08.webp": [
    1672,
    941
  ],
  "deb-v2-ala-09.webp": [
    1672,
    941
  ],
  "deb-v2-armas.webp": [
    2172,
    724
  ],
  "deb-v2-caranguejo.webp": [
    1672,
    941
  ],
  "deb-v2-carcara-interior.webp": [
    1672,
    941
  ],
  "deb-v2-carcara.webp": [
    1672,
    941
  ],
  "deb-v2-equipe.webp": [
    1672,
    941
  ],
  "deb-v2-ferramentas.webp": [
    1672,
    941
  ],
  "deb-v2-planta-01.webp": [
    1448,
    1086
  ],
  "deb-v2-planta-02.webp": [
    1448,
    1086
  ],
  "deb-v2-planta-03.webp": [
    1448,
    1086
  ],
  "deb-v2-planta-04.webp": [
    1448,
    1086
  ],
  "deb-v2-planta-05.webp": [
    1448,
    1086
  ],
  "deb-v2-planta-06.webp": [
    1672,
    941
  ],
  "deb-v2-planta-07.webp": [
    1448,
    1086
  ],
  "deb-v2-planta-08.webp": [
    1448,
    1086
  ],
  "deb-v2-planta-09.webp": [
    1448,
    1086
  ],
  "deb-v2-planta-geral.webp": [
    1672,
    941
  ],
  "deb-v2-sentinela-final.webp": [
    1670,
    942
  ],
  "deb-v2-sentinela-lateral.webp": [
    1670,
    942
  ],
  "deb-v2-traje-final.webp": [
    1672,
    941
  ],
  "deb-item-tool-01.webp": [
    1448,
    1086
  ],
  "deb-item-tool-02.webp": [
    1448,
    1086
  ],
  "deb-item-tool-03.webp": [
    1448,
    1086
  ],
  "deb-item-tool-04.webp": [
    1448,
    1086
  ],
  "deb-item-tool-05.webp": [
    1448,
    1086
  ],
  "deb-item-tool-06.webp": [
    1448,
    1086
  ],
  "deb-item-tool-07.webp": [
    1448,
    1086
  ],
  "deb-item-tool-08.webp": [
    1448,
    1086
  ],
  "deb-item-tool-09.webp": [
    1448,
    1086
  ],
  "deb-item-weapon-02-v2.webp": [
    1752,
    897
  ],
  "deb-item-weapon-03-v2.webp": [
    1774,
    887
  ],
  "deb-item-weapon-04-v2.webp": [
    1756,
    896
  ],
  "deb-item-weapon-05.webp": [
    2172,
    724
  ],
  "deb-item-weapon-06.webp": [
    1536,
    1024
  ],
  "deb-item-weapon-07.webp": [
    2172,
    724
  ]
};

function debFigure(src, alt, caption, width = 1672, height = 941) {
  [width,height] = debAssetDimensions[src] || [width,height];
  return `<figure class="visual deb-visual"><img src="${debEscape(src)}" alt="${debEscape(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async"><figcaption>${debEscape(caption)}</figcaption></figure>`;
}

function debTable(headers, rows) {
  return `<div class="deb-table-wrap"><table><thead><tr>${headers.map(text => `<th scope="col">${debEscape(text)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map((text,index) => index === 0 ? `<th scope="row">${debEscape(text)}</th>` : `<td>${debEscape(text)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function debFacts(rows) {
  return `<dl class="deb-facts">${rows.map(([name,value]) => `<div><dt>${debEscape(name)}</dt><dd>${debEscape(value)}</dd></div>`).join('')}</dl>`;
}

function debToc(name, links) {
  return `<nav class="deb-toc" aria-label="${debEscape(name)}">${links.map(([route,label]) => `<a href="#${debEscape(route)}">${debEscape(label)}</a>`).join('')}</nav>`;
}

function debSvgTextLines(text, max = 23) {
  const words = String(text).split(' '), lines = [''];
  for (const word of words) {
    const current = lines.length - 1;
    if (lines[current] && lines[current].length + word.length + 1 > max) lines.push(word);
    else lines[current] += (lines[current] ? ' ' : '') + word;
  }
  return lines;
}

function debWingSVG(wing) {
  const prefix = `deb-map-${wing.id}`;
  const points = wing.ambientes.map(room => ({...room,cx:50 + room.centro.x * 9,cy:65 + room.centro.y * 5}));
  const corridor = points.map(room => `M500 320 L${room.cx} ${room.cy}`).join(' ');
  const rooms = points.map(room => {
    const lines = debSvgTextLines(room.nome,23);
    return `<a href="#deb-ala-${wing.id}-amb-${room.key.toLowerCase()}" aria-label="${debEscape(room.key+' — '+room.nome)}"><rect class="deb-map-room" x="${room.cx-110}" y="${room.cy-50}" width="220" height="100" rx="10"/><text class="deb-map-key" x="${room.cx-91}" y="${room.cy-21}">${room.key}</text><text class="deb-map-label" text-anchor="middle" x="${room.cx}" y="${room.cy+5}">${lines.map((line,i) => `<tspan x="${room.cx}" dy="${i ? 25 : 0}">${debEscape(line)}</tspan>`).join('')}</text></a>`;
  }).join('');
  return `<figure class="deb-functional"><div class="deb-svg-frame"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 650" role="img" aria-labelledby="${prefix}-title ${prefix}-desc"><title id="${prefix}-title">${debEscape('Mapa funcional da ala '+wing.nome)}</title><desc id="${prefix}-desc">Seis ambientes representativos, de A a F, ligados por circulação interna. Os links levam à descrição de cada ambiente. Posições conceituais, sem escala de engenharia.</desc><rect class="deb-map-boundary" x="25" y="55" width="950" height="530" rx="24"/><text class="deb-map-heading" x="40" y="34">${debEscape(wing.nome+' / '+wing.deck+' / '+wing.zone)}</text><path class="deb-map-corridor" d="${corridor}"/>${rooms}<text class="deb-map-foot" x="40" y="620">CIRCULAÇÃO INTERNA · RECORTE REPRESENTATIVO · SEM ESCALA</text></svg></div><figcaption>Mapa funcional de consulta. As letras A–F pertencem a este esquema, não são marcadores de posição sobre a arte 3D. Selecione um ambiente para ler sua função.</figcaption></figure>`;
}

function debGeneralSVG() {
  const sectors = debGeneralPlan.setores.map(sector => {
    const x = 40 + sector.caixa.x * 9.1, y = 45 + sector.caixa.y * 5;
    const width = sector.caixa.w * 9.1, height = sector.caixa.h * 5;
    return `<a href="#deb-ala-${sector.id}" aria-label="${debEscape('Abrir ala '+sector.nome)}"><rect class="deb-map-room" x="${x}" y="${y}" width="${width}" height="${height}" rx="8"/><text class="deb-map-key" x="${x+10}" y="${y+23}">${sector.id}</text><text class="deb-map-label" x="${x+width/2}" y="${y+46}" text-anchor="middle">${debSvgTextLines(sector.nome,19).map((line,index) => `<tspan x="${x+width/2}" dy="${index ? 23 : 0}">${debEscape(line)}</tspan>`).join('')}</text></a>`;
  }).join('');
  return `<figure class="deb-functional"><div class="deb-svg-frame"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 650" role="img" aria-labelledby="deb-general-title deb-general-desc"><title id="deb-general-title">Sentinela: distribuição funcional das nove alas</title><desc id="deb-general-desc">Proa à esquerda e popa à direita. Uma espinha interna liga os setores. O anel residencial está dentro do casco. Radiadores e motores são equipamentos externos na popa. Clique num setor para abrir sua ala.</desc><path class="deb-map-boundary" d="M30 165 L80 110 L725 110 L770 150 L950 150 L950 530 L170 530 L30 440Z"/><text class="deb-map-heading" x="35" y="35">PROA</text><text class="deb-map-heading" x="840" y="35">POPA</text><path class="deb-map-spine" d="M70 300 H925"/><text class="deb-map-foot" x="80" y="294">ESPINHA DE CIRCULAÇÃO INTERNA</text>${sectors}<path class="deb-map-exterior" d="M785 105 V60 H915 V105 M950 220 H977 M950 270 H977 M950 320 H977 M950 370 H977"/><text class="deb-map-foot" x="757" y="53">RADIADORES</text><text class="deb-map-foot" x="753" y="582">MOTORES: 4 / ARRANJO 2×2 / NA POPA</text><path class="deb-map-baseline" d="M35 612 H950 M35 600 V624 M950 600 V624"/><text class="deb-map-label" x="495" y="641" text-anchor="middle">2.000 m — comprimento de referência</text></svg></div><figcaption>Projeção funcional composta, sem escala dos recintos. Os setores aparecem juntos para consulta, embora ocupem conveses diferentes. D1–D8 são faixas de referência, não apenas oito andares em toda a nave.</figcaption></figure>`;
}

function debRoomNotes(wing) {
  return `<div class="deb-room-notes">${wing.ambientes.map(room => `<section id="deb-ala-${wing.id}-amb-${room.key.toLowerCase()}" class="deb-room-note" tabindex="-1"><h4><span>${room.key}</span> ${debEscape(room.nome)}</h4><p>${debEscape(room.funcao)}</p><p class="deb-access"><strong>Acesso:</strong> ${debEscape(room.acesso)}.</p></section>`).join('')}</div>`;
}

function debWing(wing) {
  return `<details class="deb-wing" id="deb-ala-${wing.id}"><summary><span class="deb-wing-name">${wing.id} — ${debEscape(wing.nome)}</span><span class="deb-wing-meta">${debEscape(wing.deck+' / '+wing.zone)} · ambiente, planta e funções</span></summary><div class="deb-wing-body"><p>${debEscape(wing.desc)}</p>${debFigure(`deb-v2-ala-${wing.id}.webp`,`Interior da ala ${wing.nome} da Sentinela, com pessoal de bordo em atividade`,`Cena representativa da ala ${wing.nome}. Pessoal sem identidade nominal; não representa um novo incidente.`)}<h3>Planta humanizada</h3>${debFigure(`deb-v2-planta-${wing.id}.webp`,`Planta 3D de um recorte da ala ${wing.nome}`,wing.notaPlanta+' Arte arquitetônica ilustrativa; o mapa funcional abaixo reúne os acessos de consulta.')}<h3>Mapa funcional e ambientes</h3>${debWingSVG(wing)}${debRoomNotes(wing)}<div class="deb-card-grid"><section class="deb-card"><h3>Como funciona</h3><p>${debEscape(wing.funcionamento)}</p></section><section class="deb-card"><h3>Limites</h3><p>${debEscape(wing.limites)}</p></section></div><p class="deb-back"><a href="#deb-alas">Voltar ao índice das alas</a></p></div></details>`;
}


function debItemCards(items, kind) {
  const weapons = kind === 'weapon';
  return `<div class="deb-item-grid">${items.map((item,index) => {
    const [name,roleOrAction,actionOrLimit,weaponLimit] = item;
    const action = weapons ? actionOrLimit : roleOrAction;
    const limit = weapons ? weaponLimit : actionOrLimit;
    const weaponOverrides = ['deb-v2-armas.webp', 'deb-item-weapon-02-v2.webp', 'deb-item-weapon-03-v2.webp', 'deb-item-weapon-04-v2.webp'];
    const src = weapons && weaponOverrides[index] || `deb-item-${kind}-${String(index+1).padStart(2,'0')}.webp`;
    const [width,height] = debAssetDimensions[src] || [1672,941];
    return `<article class="deb-item-card"><h3>${debEscape(name)}</h3>${weapons ? `<p class="deb-item-role">${debEscape(roleOrAction)}</p>` : ''}<figure class="visual deb-item-visual"><img src="${src}" alt="${debEscape(name)} — imagem individual do equipamento da Guarda do Vazio" width="${width}" height="${height}" loading="lazy" decoding="async"></figure><div class="deb-item-copy"><p><strong>${weapons ? 'Emprego' : 'Função'}:</strong> ${debEscape(action)}</p><p class="deb-limit"><strong>Limites:</strong> ${debEscape(limit)}</p></div></article>`;
  }).join('')}</div>`;
}

function debGuardaPage() {
  return `<div class="breadcrumb">PESSOAL / EXTRAPLANETAR / DEB</div><div class="eyebrow">GUARDA DO VAZIO / INFANTARIA ESPACIAL</div><h1>Guarda do Vazio</h1><p class="intro">Guarda do Vazio é o nome da força. Sem-Chão é o apelido de quem trabalha nela. São os equivalentes espaciais dos Resenhinhos: humanos treinados, tecnologia avançada e nenhum desconto na falta de oxigênio.</p>${debToc('Nesta ficha',[['deb-guarda-do-vazio','A tropa'],['deb-ultimo-folego','Traje'],['deb-arsenal','Armas e ferramentas'],['deb-caranguejo','Caranguejo'],['deb-procedimentos','Emprego e procedimentos']])}${debFigure('deb-v2-equipe.webp','Guarda do Vazio em preparação a bordo da Sentinela, todos com o rosto integralmente oculto','Equipe em preparação. O Último Fôlego aparece com o mesmo casco, cores e módulos da prancha de equipamento.')}<section id="deb-guarda-do-vazio" class="deb-section"><h2>A tropa e sua cadeia de comando</h2>${debFacts([['Vínculo','Divisão Espacial Brasileira / direção brasileira'],['Efetivo','900 militares por Sentinela; 2.700 nas três unidades'],['Atuação','Proteção de bordo, abordagem, exploração, resgate e custódia autorizada'],['Identificação','Código e função; rosto integralmente oculto nas operações'],['Mobilização','Até 12 Carcarás por Sentinela; até 180 militares por leva'],['Natureza','Força convencional avançada; preparo acima da média, sem poderes pessoais']])}<p>A DEB responde à estrutura brasileira. Uma Sentinela pode operar longe da Terra, mas isso não lhe dá autoridade automática sobre instalações estrangeiras. Cooperação, recebimento de custódia e acesso a instalações dependem dos acordos e das ordens aplicáveis.</p><p>Os 900 militares se revezam entre defesa, prontidão, missões, treinamento e recuperação. Quinze militares embarcam em cada Carcará; seus três tripulantes pertencem ao quadro de bordo e não ocupam essas quinze vagas. Levar todos exige mais de uma leva e condições para o transporte retornar.</p><blockquote>“Sem chão. Sem plateia. Com relatório.”<br><span>Inscrição recorrente nos armários da ala militar.</span></blockquote></section><section id="deb-ultimo-folego" class="deb-section"><span id="deb-vacuo" class="deb-anchor" aria-hidden="true"></span><h2>Último Fôlego</h2><p>Traje operacional pressurizado da Guarda do Vazio. Cerâmica clara desgastada, estrutura grafite, marcas vermelhas e viseira âmbar opaca formam a identidade da unidade. O colar rígido, a mochila rente às costas e o rosto sempre fechado aparecem em todas as configurações.</p>${debFigure('deb-v2-traje-final.webp','Traje Último Fôlego de frente e costas, com capacete fechado, módulos e equipamentos','Prancha do Último Fôlego. As funções e limitações dos conjuntos estão descritas abaixo.')}<div class="deb-component-grid">${debSuitParts.map(([name,action,limit]) => `<section class="deb-card"><h3>${debEscape(name)}</h3><p>${debEscape(action)}</p><p class="deb-limit"><strong>Limite:</strong> ${debEscape(limit)}</p></section>`).join('')}</div><p>O sorriso gasto na queixeira e as pequenas frases de manutenção são resenha de tropa. A selagem, as reservas e os acessos continuam sendo conferidos como equipamento de trabalho.</p></section><section id="deb-arsenal" class="deb-section"><h2>Arsenal e equipamentos de missão</h2><p>O esquadrão distribui equipamentos por função. Ninguém carrega o catálogo inteiro só porque coube na prancha. O peso, o ambiente e o objetivo definem a carga autorizada.</p><div class="deb-item-nav">${debToc('Categorias de equipamento',[['deb-armas-individuais','Armamentos'],['deb-ferramentas','Ferramentas e apoio']])}</div><section id="deb-armas-individuais" class="deb-subsection"><h3>Armamentos</h3>${debItemCards(debWeapons,'weapon')}</section><section id="deb-ferramentas" class="deb-subsection"><h3>Ferramentas e apoio</h3>${debItemCards(debTools,'tool')}</section></section><section id="deb-caranguejo" class="deb-section"><h2>EX-01 Caranguejo</h2><p>Plataforma pesada para engenharia, exploração e resgate. Seu corpo baixo usa quatro patas para se locomover. Acima delas ficam dois braços principais e dois manipuladores auxiliares: quatro patas e quatro braços, cada conjunto com sua função.</p>${debFigure('deb-v2-caranguejo.webp','EX-01 Caranguejo com quatro patas de locomoção, dois braços principais, dois auxiliares e cabine para um operador','EX-01 em escala com um operador. Porte nominal de 2,7 m; o alcance dos braços muda conforme a tarefa. Cabine fechada e equipamento industrial convencional.')}${debFacts([['Altura','2,7 m'],['Tripulação','Um operador especializado da Guarda do Vazio'],['Cabine','Pressurizada, blindada e com visor âmbar; operador de rosto coberto'],['Locomoção','Quatro patas articuladas e assistência de equilíbrio'],['Trabalho','Dois braços principais para carga e dois auxiliares para ferramentas'],['Alimentação','Módulos energéticos substituíveis; autonomia varia com a atividade']])}<div class="deb-card-grid"><section class="deb-card"><h3>O que faz</h3><p>Remove destroços compatíveis, sustenta uma peça durante o reparo, transporta equipamento e ajuda a recuperar pessoal isolado. O operador decide; a assistência de controle não toma o comando da missão.</p></section><section class="deb-card"><h3>O que exige</h3><p>Rota larga, piso compatível, energia, manutenção e meios de recuperação. Oito membros não tornam a máquina capaz de entrar em todo corredor. Blindagem não dá imunidade anômala.</p></section></div><p>Seu transporte depende de configuração e amarração autorizadas. A capacidade normal de quinze militares da Carcará não garante levar o Caranguejo junto sem reorganizar carga e ocupantes.</p></section><section id="deb-procedimentos" class="deb-section"><h2>Emprego e procedimentos</h2><p>Os perfis abaixo descrevem tarefas da unidade. Não são relatos de missões executadas ou novos incidentes do arquivo.</p><div class="deb-card-grid"><section class="deb-card"><h3>Abordagem e exploração</h3><p>O reconhecimento acompanha acessos e condições ambientais. A equipe entra por uma rota autorizada, mantém comunicação e define pontos de retorno. Encontrar uma leitura desconhecida pode significar parar e pedir avaliação.</p></section><section class="deb-card"><h3>Resgate e recuperação</h3><p>O primeiro objetivo é alcançar e estabilizar quem ficou isolado. A baliza orienta, o Caranguejo pode ajudar e a Carcará faz a retirada quando houver acesso. O trajeto de volta também precisa existir.</p></section></div>${debTable(['Etapa','Conduta'],[['Preparação','Confirmar objetivo, comando, equipe, carga, condições de entrada, ponto de retorno e critérios de retirada.'],['Antes do embarque','Conferir traje e reserva por dupla, testar comunicação e registrar ocupantes e equipamentos.'],['Durante a entrada','Manter ancoragem e observação adequadas ao ambiente. Reportar lacunas, avarias e perda de contato; não preencher o desconhecido com palpite.'],['Mudança de risco','Interromper o avanço quando falhas, consumo ou exposição ultrapassarem o previsto. Defesa e retirada são prioridades compatíveis com a missão.'],['Retorno','Recepção separa avaliação clínica, inspeção do traje e custódia de material. Um lacre não substitui a conferência de procedência.'],['Encerramento','Registrar perdas, atendimento, consumo e manutenção. A recuperação da equipe vem antes de uma nova escala.']])}<p>A força depende de ar, energia, sinais, munição e pessoas capazes de continuar trabalhando. As Sentinelas oferecem apoio extenso; a distância e a situação de cada nave ainda podem atrasar o socorro.</p><p class="deb-links"><a href="#deb-sentinela">Conhecer a Sentinela e suas alas</a><a href="#deb-carcara">Conhecer a Carcará</a><a href="#resenhinhos">Resenhinhos / resposta terrestre</a></p></section>`;
}

function debSentinelaPage() {
  return `<div class="breadcrumb">PESSOAL / EXTRAPLANETAR / DEB / FROTA</div><div class="eyebrow">NAVE-MÃE EXPEDICIONÁRIA</div><h1>Classe Sentinela</h1><p class="intro">Dois quilômetros de instalação embarcada. Casco fechado, alas compartimentadas e meios para levar a Fundação a lugares onde o apoio não fica logo depois da esquina.</p>${debToc('Nesta nave',[['deb-sentinela','A nave'],['deb-planta-geral','Distribuição geral'],['deb-alas','Nove alas'],['deb-sistemas','Sistemas e limites']])}${debFigure('deb-v2-sentinela-final.webp','Sentinela de 2 km vista pela popa, com quatro motores principais e radiadores térmicos','Quatro motores principais na face da popa, em arranjo 2×2, apontados para trás. As placas externas com tubulações são radiadores térmicos.')}<section id="deb-sentinela" class="deb-section"><h2>Frota e capacidade</h2>${debFacts([['Unidades','Sentinela-01, Sentinela-02 e Sentinela-03'],['Comprimento','2.000 m / dois quilômetros'],['População operacional','4.800 pessoas por unidade; lotação máxima de 7.200'],['Força militar','900 integrantes da Guarda do Vazio por unidade'],['Transportes','Até 12 Carcarás por nave; 36 na frota'],['Autonomia','Até 24 meses em condições normais, conforme consumo e manutenção'],['Energia','Reatores de fusão / tecnologia ficcional'],['Gravidade','Anel residencial giratório interno; setores fixos principalmente em microgravidade']])}<p>As três Sentinelas são plataformas móveis de comando, pesquisa, custódia e apoio da DEB brasileira. Não existe uma base espacial central adicional neste arquivo. As naves não pousam em planetas e dependem de transportes menores, manutenção e reabastecimento.</p><p>A lotação máxima é uma condição de capacidade, não a ocupação normal sem custo. Mais pessoas aumentam a demanda de ar, água, alimentação, atendimento e espaço de recuperação. Autonomia e capacidade operacional precisam ser reavaliadas conforme a missão.</p>${debFigure('deb-v2-sentinela-lateral.webp','Vista lateral da mesma Sentinela, com proa à esquerda e motores na popa à direita','Vista lateral. Os quatro motores permanecem na popa; nesta projeção os dois do lado oposto ficam sobrepostos. Comprimento total de referência: 2.000 m.')}</section><section id="deb-planta-geral" class="deb-section"><h2>Distribuição geral</h2><p>O casco central é contínuo. Módulos laterais e volumes do dorso abrigam as alas, ligados por circulação interna. H01 e H02 são complexos de hangar; A01–A09 e as demais marcas visuais identificam setores e serviços, não portas abertas ao vácuo.</p>${debFigure('deb-v2-planta-geral.webp','Visão arquitetônica geral da Sentinela com suas alas e ligações internas','Distribuição arquitetônica ilustrativa da nave. Os mapas de consulta abaixo mostram os setores e seus acessos, sem afirmar precisão de engenharia.')}${debGeneralSVG()}<div class="deb-flow-legend"><p><strong>Pessoal:</strong> circulação habitável e elevadores.</p><p><strong>Militar:</strong> caminho de prontidão para os hangares.</p><p><strong>Carga:</strong> recepção, logística e movimentação autorizada.</p><p><strong>Custódia:</strong> transferência compartimentada sob protocolo próprio.</p></div><p>O anel residencial gira dentro de uma envolvente técnica fechada. Suas interfaces fazem a passagem para a estrutura fixa. O casco externo não precisa girar junto; nenhuma praça ou corredor habitável fica exposto ao espaço.</p></section><section id="deb-alas" class="deb-section"><h2>As nove alas</h2><p>Selecione uma ala para abrir ambiente, planta 3D, mapa funcional e legenda. Cada planta é um recorte representativo; seis salas desenhadas não equivalem a toda uma ala que atende milhares de pessoas.</p>${debToc('Índice das alas',debWings.map(wing => [`deb-ala-${wing.id}`,wing.nome]))}${debWings.map(debWing).join('')}</section><section id="deb-sistemas" class="deb-section"><h2>Sistemas e limites da nave</h2><div class="deb-card-grid"><section class="deb-card"><h3>Pressão e suporte vital</h3><p>Compartimentos habitáveis têm fechamento material, controle de ar e possibilidade de isolamento. Reservas distribuídas e sistemas redundantes dão tempo de resposta; vazamento e contaminação ainda podem interditar setores.</p></section><section class="deb-card"><h3>Energia e calor</h3><p>A energia vem dos reatores de fusão ficcionais. Circuitos conduzem calor aos radiadores externos. Esses painéis não são placas solares: rejeitam calor e não alimentam a nave. Danos térmicos podem obrigar a reduzir carga.</p></section><section class="deb-card"><h3>Propulsão e manobra</h3><p>Os quatro motores principais ficam apenas na face terminal da popa, paralelos ao eixo da nave. Propulsores menores fazem correções de atitude; portas e módulos laterais não são motores principais.</p></section><section class="deb-card"><h3>Vida a bordo</h3><p>Reciclagem de água, produção de oxigênio e cultivo complementar reduzem o consumo de reservas. Equipamentos, insumos e pessoas precisam de reposição e descanso. Uma oficina embarcada não produz matéria do nada.</p></section></div><p>O setor residencial recebe gravidade aparente pela rotação do anel interno. Os ambientes fixos operam principalmente em microgravidade; suas artes mostram pessoas usando apoios e postos de trabalho adequados. Sensores podem fornecer vistas externas em telas, sem exigir janelões ou varandas.</p><p class="deb-links"><a href="#deb-guarda-do-vazio">Guarda do Vazio</a><a href="#deb-carcara">Transporte Carcará</a></p></section>`;
}

function debCarcaraSVG() {
  return `<figure class="deb-functional"><div class="deb-svg-frame"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 650" role="img" aria-labelledby="deb-carcara-map-title deb-carcara-map-desc"><title id="deb-carcara-map-title">Carcará: ocupação e circulação conceituais</title><desc id="deb-carcara-map-desc">Cabine dianteira para três tripulantes, sala central com quinze lugares militares e passagem até câmara e rampa ventrais. A cauda integra o comprimento total de 25 metros. Sem escala de engenharia.</desc><path class="deb-map-boundary" d="M500 50 Q600 65 650 200 L935 360 L750 420 L610 390 L555 560 L525 610 L500 570 L475 610 L445 560 L390 390 L250 420 L65 360 L350 200 Q400 65 500 50Z"/><rect class="deb-map-room" x="395" y="90" width="210" height="95" rx="20"/><text class="deb-map-label" x="500" y="123" text-anchor="middle">CABINE / 3 TRIPULANTES</text><circle class="deb-map-seat" cx="455" cy="154" r="13"/><circle class="deb-map-seat" cx="500" cy="154" r="13"/><circle class="deb-map-seat" cx="545" cy="154" r="13"/><rect class="deb-map-room" x="340" y="210" width="320" height="220" rx="15"/>${Array.from({length:15},(_,index) => `<rect class="deb-map-seat" x="${370+(index%3)*90}" y="${233+Math.floor(index/3)*35}" width="38" height="21" rx="5"/>`).join('')}<text class="deb-map-label" x="500" y="457" text-anchor="middle">15 LUGARES / COMPARTIMENTO CENTRAL</text><text class="deb-map-label" x="215" y="355" text-anchor="middle">SISTEMAS</text><text class="deb-map-label" x="785" y="355" text-anchor="middle">SISTEMAS</text><rect class="deb-map-room" x="430" y="480" width="140" height="62" rx="8"/><text class="deb-map-label" x="500" y="508" text-anchor="middle">CÂMARA</text><text class="deb-map-foot" x="500" y="532" text-anchor="middle">RAMPA VENTRAL</text><text class="deb-map-foot" x="35" y="625">25 m INCLUINDO A CAUDA · OCUPAÇÃO CONCEITUAL · SEM ESCALA</text></svg></div><figcaption>Esquema de ocupação. Os quinze lugares militares são separados dos três postos de tripulação. O desenho não define medidas internas de engenharia.</figcaption></figure>`;
}

function debCarcaraPage() {
  return `<div class="breadcrumb">PESSOAL / EXTRAPLANETAR / DEB / TRANSPORTE</div><div class="eyebrow">TR-07 / INSERÇÃO E EXTRAÇÃO</div><h1>Carcará</h1><p class="intro">Uma arraia mecânica com gente para buscar e um horário para voltar. O corpo central abriga o pessoal; as superfícies laterais e a cauda integram a estrutura e os sistemas do transporte.</p>${debToc('Neste transporte',[['deb-carcara','A nave'],['deb-carcara-interior','Interior e ocupação'],['deb-carcara-operacao','Operação e limites']])}${debFigure('deb-v2-carcara.webp','TR-07 Carcará com corpo achatado em forma de arraia, laterais contínuas, cauda e rampa ventral','Carcará / silhueta de arraia mecânica. Comprimento total de 25 m, incluindo a cauda; dimensões internas seguem configuração de transporte.')}<section id="deb-carcara" class="deb-section"><h2>Ficha de transporte</h2>${debFacts([['Categoria','Transporte tático de infantaria e apoio'],['Comprimento total','25 m, incluindo a cauda'],['Militares transportados','15 integrantes da Guarda do Vazio'],['Tripulação','3 pessoas, além dos 15 militares'],['Desenho','Corpo central espesso, laterais contínuas e cauda segmentada'],['Emprego','Inserção, extração, resgate e pequenas cargas'],['Apoio','Depende da Sentinela para campanhas prolongadas']])}<p>A forma de arraia pertence ao casco inteiro. As laterais não são braços soltos em torno de uma nave convencional e não batem como asas. A Carcará usa propulsão avançada ficcional, com sistemas de manobra, energia e controle térmico próprios.</p></section><section id="deb-carcara-interior" class="deb-section"><h2>Interior, acesso e ocupação</h2>${debFigure('deb-v2-carcara-interior.webp','Interior da Carcará mostrando cabine de tripulação, sala de tropas e acesso ventral','Vista interna ilustrativa do transporte. Cabine dianteira e compartimento militar permanecem separados; a cauda integra os 25 m totais.')}${debCarcaraSVG()}<div class="deb-card-grid"><section class="deb-card"><h3>Tripulação e sala militar</h3><p>Três postos de tripulação ficam na cabine dianteira. O compartimento central recebe quinze militares com equipamento de missão. Assentos, travas e pontos de apoio seguem a configuração autorizada para o deslocamento.</p></section><section class="deb-card"><h3>Câmara e rampa ventral</h3><p>O acesso ventral permite embarque, extração e movimentação de carga. Câmara e compartimentos podem ser isolados durante o procedimento. Abrir a rampa ao vácuo não deixa o restante da cabine exposto por mágica.</p></section></div><p>Resgate em maca, carga volumosa ou uma plataforma de engenharia podem exigir reorganizar os lugares e reduzir a lotação transportada. O limite de quinze militares descreve a configuração normal, não a soma de todas as cargas possíveis.</p></section><section id="deb-carcara-operacao" class="deb-section"><h2>Operação e limites</h2>${debTable(['Fase','Procedimento'],[['Despacho','Confirmar objetivo, carga, ocupantes, condições de recepção e retorno à Sentinela.'],['Embarque','Registrar equipe e material, verificar travas e conferir selagem e comunicação antes de liberar o deslocamento.'],['Inserção ou resgate','Usar rota e acesso compatíveis com o ambiente. Se a situação mudar, o comando reavalia pouso, aproximação ou retirada.'],['Retorno','Tráfego reserva a vaga, a equipe informa avarias e a recepção separa atendimento de pessoas e custódia de material.']])}<p>Alcance, carga, energia, combustível, integridade do casco e capacidade da tripulação limitam o emprego. A nave não funciona como quartel independente nem oferece defesa universal contra SCPs. Sua recuperação pode depender de outros transportes e do estado do hangar de destino.</p><p class="deb-links"><a href="#deb-guarda-do-vazio">Guarda do Vazio</a><a href="#deb-sentinela">Nave-mãe Sentinela</a><a href="#deb-ala-03">Hangares da Sentinela</a></p></section>`;
}

const debPages = {
  'deb-astrosenhinhos': debGuardaPage(),
  'deb-sentinela': debSentinelaPage(),
  'deb-carcara': debCarcaraPage()
};

const debAliases = {
  'deb':'deb-astrosenhinhos',
  'deb-guarda-do-vazio':'deb-astrosenhinhos',
  'deb-ultimo-folego':'deb-astrosenhinhos',
  'deb-vacuo':'deb-astrosenhinhos',
  'deb-arsenal':'deb-astrosenhinhos',
  'deb-armas-individuais':'deb-astrosenhinhos',
  'deb-ferramentas':'deb-astrosenhinhos',
  'deb-caranguejo':'deb-astrosenhinhos',
  'deb-procedimentos':'deb-astrosenhinhos',
  'deb-planta-geral':'deb-sentinela',
  'deb-alas':'deb-sentinela',
  'deb-sistemas':'deb-sentinela',
  'deb-carcara-interior':'deb-carcara',
  'deb-carcara-operacao':'deb-carcara',
  ...Object.fromEntries(debWings.map(wing => [`deb-ala-${wing.id}`,'deb-sentinela'])),
  ...Object.fromEntries(debWings.flatMap(wing => wing.ambientes.map(room => [`deb-ala-${wing.id}-amb-${room.key.toLowerCase()}`,'deb-sentinela'])))
};
const debRoutes = [...Object.keys(debPages),...Object.keys(debAliases)];
const debNavItems = [['deb-guarda-do-vazio','Guarda do Vazio','deb-astrosenhinhos'],['deb-sentinela','Sentinela','deb-sentinela'],['deb-carcara','Carcará','deb-carcara']];

function debRender(page) {
  const dest = debAliases[page] || page;
  const navigation = debNavItems.map(([route,label,key]) => `<a href="#${route}"${dest === key ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<article class="deb-page"><p class="deb-return"><a href="#extraplanetar">Voltar ao pessoal / Extraplanetar</a></p><nav class="deb-nav" aria-label="Dossiês da Divisão Espacial Brasileira">${navigation}</nav>${debPages[dest] || debPages['deb-astrosenhinhos']}<div class="end">FIM DO ARQUIVO · DEB / BR · UNIVERSO FICCIONAL DA FUNDAÇÃO RESENHA</div></article>`;
}

function debAfterRender(page) {
  if (Object.prototype.hasOwnProperty.call(debPages,page) || page === 'deb-guarda-do-vazio' || page === 'deb') {
    window.scrollTo(0,0);
    return;
  }
  const targetId = page === 'deb-vacuo' ? 'deb-ultimo-folego' : page;
  const element = document.getElementById(targetId);
  if (element) {
    const container = element.closest('details');
    if (container) container.open = true;
    if (element.tagName === 'DETAILS') element.open = true;
    element.scrollIntoView({block:'start'});
  } else window.scrollTo(0,0);
}

function debPersonnelSection() {
  return `<section id="extraplanetar"><div class="section-head"><h2>Extraplanetar</h2><span>OPERAÇÕES ESPACIAIS / DEB</span></div><p class="intro">A Guarda do Vazio atua a partir das três naves-mãe Sentinela. Seus integrantes, os Sem-Chão, fazem proteção, exploração e resgate com tecnologia convencional avançada.</p><a class="file-card" href="#deb-guarda-do-vazio" data-no-lightbox aria-label="Abrir dossiê da Guarda do Vazio"><div class="file-photo"><img src="deb-v2-equipe.webp" width="1672" height="941" loading="lazy" alt="Guarda do Vazio com trajes Último Fôlego em preparação operacional"></div><div class="card-body"><div class="card-id">DEB / GUARDA DO VAZIO</div><h2>Guarda do Vazio / Sem-Chão</h2><span class="tag red">INFANTARIA ESPACIAL CONVENCIONAL</span><p>Rosto fechado, traje pressurizado e uma nave para voltar. Conheça a tropa, o equipamento, os transportes e as alas das Sentinelas de dois quilômetros.</p><span class="file-link">Consultar os dossiês da divisão</span></div></a></section>`;
}

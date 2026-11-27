const loadingGateIncident = {
  id: 'INC-055',
  title: 'Ninguém sai pelo portão de carga',
  scope: 'interno',
  location: 'BR-67 / anexo de recebimento e custódia provisória',
  period: '34 minutos de confronto, seguidos de atendimento e inspeção',
  status: 'ENCERRADO / ANEXO RETOMADO / PERDAS CONFIRMADAS',
  people: [
    ['Frente da Ruptura / célula de incursão', 'goi-002'],
    ['Resenhinhos / primeira resposta', 'resenhinhos'],
    ['Décimo Batalhão / reforço e custódia', 'mtf-10'],
    ['Dr. Bovas / coordenação científica', 'dr-bovas'],
    ['Dra. Joana / equipe de pesquisa', 'dr-joana'],
    ['Camera Man / acompanhamento de imagens', 'camera-man']
  ],
  summary: 'Uma célula militar da Frente da Ruptura atacou o anexo de recebimento da BR-67. Os invasores afirmavam que havia uma entidade presa nas caixas do setor. O lote continha equipamentos de campo e material de pesquisa. O ataque atingiu a troca de turno e bloqueou a saída de quatro funcionários.',
  conflict: 'A primeira guarnição precisava retirar os funcionários, manter o acesso ao prédio principal e recuperar o controle da doca. A célula pretendia levar o lote e sustentou a investida mesmo após receber a informação de que nenhuma entidade estava naquele anexo.',
  failure: 'O primeiro alerta de aproximação foi tratado como entrega atrasada. Um drone permaneceu sobre o pátio antes da abertura do acesso. Quando o plantão percebeu a divergência entre a lista de entrega e os veículos na entrada, a equipe de pesquisa já estava saindo pelo corredor do anexo. A origem dos dados usados pelos invasores permanece em investigação.',
  sequence: 'Os Resenhinhos interromperam a abertura e reagiram ao ataque. Camera Man perdeu uma câmera da doca e passou a acompanhar os corredores internos. Bovas e Joana conferiram o conteúdo do lote enquanto a guarnição buscava os funcionários retidos. O Décimo chegou durante a resistência no corredor e ajudou a abrir a retirada. A célula perdeu o acesso ao lote e parte dos integrantes recuou. Seis adversários foram detidos.',
  combat: {
    title: 'O portão, a doca e o corredor de retorno',
    intro: 'Reconstrução a partir das imagens disponíveis, rádio e relatos de sobreviventes. A câmera da doca deixou de transmitir durante o ataque.',
    equipment: [
      ['Resenhinhos', 'Traje Plantão Eterno, armas convencionais, rádios, escudos e material de socorro. A proteção sofreu danos durante a retirada.'],
      ['Décimo', 'Armaduras de convergência com escudos curtos para proteger o deslocamento. Um operador encerrou a janela de proteção após saturação.'],
      ['Célula da Frente', 'Armamento militar, proteção convencional e um drone de observação registrados em campo. Os modelos permanecem em exame.'],
      ['Equipe de pesquisa e monitoramento', 'Rádio, inventário do lote e câmeras internas. A conferência do material orientou a resposta e o isolamento dos corredores.']
    ],
    phases: [
      {
        time: 'H+00:00 a H+08:00',
        title: 'A abertura interrompida',
        paragraphs: [
          'O controle suspendeu o portão ao conferir os veículos. A célula abriu fogo e avançou para a doca. Os primeiros operadores recuaram com um funcionário que ainda estava no pátio. Um Resenhinho foi atingido durante a cobertura e morreu antes que o atendimento conseguisse estabilizá-lo.',
          'A câmera externa perdeu o enquadramento quando o suporte foi atingido. Camera Man acompanhou a guarnição pela porta interna, com a lista dos quatro funcionários retidos aberta ao lado do monitor. A circulação entre o anexo e as áreas comuns foi interrompida.'
        ]
      },
      {
        time: 'H+08:00 a H+18:00',
        title: 'Os quatro atrás da bancada',
        paragraphs: [
          'A equipe de pesquisa se abrigou atrás da bancada de conferência, sem acesso livre à saída. Joana manteve contato por rádio com os quatro e pediu confirmação de nomes. Um deles estava ferido por um fragmento de vidro, mas conseguia se deslocar.',
          'Os invasores anunciaram que buscavam um prisioneiro. Bovas confirmou os identificadores do lote e informou que as caixas continham material de pesquisa e equipamentos. A célula prosseguiu para a sala de custódia. Os Resenhinhos mantiveram o corredor de retorno enquanto a primeira tentativa de retirada foi interrompida pelo fogo vindo da doca.'
        ]
      },
      {
        time: 'H+18:00 a H+27:00',
        title: 'Uma janela de retirada',
        paragraphs: [
          'O Décimo entrou pelo lado da Fundação e assumiu a proteção da passagem. Um operador projetou o escudo curto para acompanhar os funcionários até o corredor livre. A proteção acumulou saturação antes que o último par cruzasse, e outro integrante cobriu o fim do deslocamento.',
          'Um Resenhinho voltou à porta para apoiar o funcionário ferido. Uma pancada de detritos danificou o rádio e o visor de seu traje. Ele terminou a travessia guiado pelo braço do companheiro. O último funcionário chegou à área de atendimento junto da guarnição.'
        ]
      },
      {
        time: 'H+27:00 a H+34:00',
        title: 'O lote ficou',
        paragraphs: [
          'A célula tentou alcançar as caixas pela doca, mas encontrou o acesso sob controle do Décimo. A troca de tiros continuou até que parte dos invasores recuou do pátio. Dois morreram durante o confronto. Seis, entre eles quatro feridos, foram detidos. Quatro conseguiram fugir da área.',
          'A Fundação conferiu a sala de custódia antes de declarar o fim do confronto. As caixas permaneceram no anexo, com embalagens danificadas e identificadores legíveis. O atendimento prosseguiu, e o setor ficou isolado para inspeção.'
        ]
      }
    ],
    assessmentTitle: 'Resultado operacional',
    assessment: 'O ataque foi repelido, o lote permaneceu sob custódia e os quatro funcionários foram retirados. A demora na identificação da aproximação expôs a troca de turno. Os Resenhinhos sustentaram a primeira resposta e a evacuação, e o Décimo forneceu proteção durante a retirada. A investigação continua sobre a origem da informação falsa que motivou a incursão.'
  },
  impacts: [
    'Fundação: um Resenhinho morto e cinco feridos — três Resenhinhos, um funcionário de pesquisa e um operador do Décimo.',
    'Célula atacante: dois mortos e quatro feridos. Seis detidos no total, incluindo os quatro feridos. Quatro integrantes escaparam.',
    'Quatro funcionários de pesquisa retirados do anexo, incluindo o ferido contado acima.',
    'Uma câmera externa inutilizada, um rádio e um visor danificados, porta de serviço e embalagens atingidas. O anexo permaneceu interditado até a inspeção.'
  ],
  demonstration: 'A célula mostrou capacidade de realizar uma incursão armada contra um anexo da Fundação. A resistência e o resgate dependeram da resposta convencional dos Resenhinhos, do acompanhamento de registros e da janela limitada de proteção fornecida pelo Décimo.',
  dialogue: [
    ['Célula da Frente', 'Tirem as mãos das caixas. A gente veio buscar quem vocês prenderam.'],
    ['Bovas', 'O lote tem equipamento e amostras. A conferência está no inventário.'],
    ['Joana', 'Tem quatro funcionários atrás da bancada. Precisamos tirar os quatro.'],
    ['Camera Man', 'A doca caiu. Ainda tenho a porta interna.'],
    ['Resenhinhos', 'Recebido. Mantenham a contagem.'],
    ['Décimo', 'A janela está aberta. Conduzam o último par.']
  ],
  outcome: 'O anexo foi retomado com os quatro funcionários retirados e todo o lote presente. A morte e os ferimentos da Fundação foram registrados antes da liberação do setor. Os seis detidos receberam atendimento e passaram à custódia. Identificação de célula e material recolhido sustentam a atribuição à ala de incursão da Frente. A autoria da informação sobre o suposto prisioneiro permanece em apuração. O vínculo dos dirigentes investigados e a participação da Rede de Acolhimento continuam sem confirmação.'
};

incidentReports.push(loadingGateIncident);

const loadingGateChronicle = {
  id: '055',
  title: 'O último nome na lista',
  subtitle: 'O portão trava na troca de turno. Do outro lado do rádio, Joana ainda tem quatro nomes para conferir.',
  kind: 'reconstrucao', topic: 'operacoes', incident: 'INC-055',
  group: 'interno', category: 'Operações',
  relatedLinks: [['goi-002', 'Frente da Ruptura'], ['resenhinhos', 'Resenhinhos'], ['mtf-10', 'Décimo Batalhão']],
  cover: 'resenhinhos-plantao-eterno.png',
  coverAlt: 'Traje Plantão Eterno dos Resenhinhos',
  coverCaption: 'Imagem de referência do traje dos Resenhinhos.',
  reading: '7 min de leitura',
  summary: 'Uma incursão da Frente da Ruptura prende a pesquisa no anexo. Entre um monitor apagado e um escudo perto da saturação, a Fundação tenta fechar a contagem de retorno.',
  notice: 'Reconstrução literária do INC-055. O confronto durou 34 minutos. As perdas constam no relatório associado.',
  chapters: [
    {
      title: 'I — Entrega atrasada',
      paras: [
        'A pasta da troca de turno tinha um papel grampeado na capa. Era um pedido de conserto para a porta do anexo, que precisava ser puxada duas vezes para fechar. O operador que entregava o posto mostrou o defeito ao substituto. Disse que o chamado estava aberto. O substituto perguntou desde quando. Nenhum dos dois foi procurar a data.',
        'Na bancada de conferência, quatro funcionários terminavam a identificação das caixas. Faltava uma assinatura. O rádio anunciou uma entrega atrasada, e alguém levantou os olhos para a porta. A marca do drone na imagem do pátio já estava lá quando o controle pediu a lista dos veículos.',
        'O portão parou antes de completar a abertura. O primeiro disparo atingiu a chapa e deixou um som comprido no alto-falante da central. Camera Man voltou a gravação por reflexo, parou o dedo antes de clicar e abriu a câmera interna. Precisava acompanhar o que ainda estava acontecendo.'
      ]
    },
    {
      title: 'II — A câmera da doca',
      paras: [
        'Dois Resenhinhos trouxeram um funcionário do pátio. Um terceiro ficou na porta, esperando a passagem dos companheiros. A câmera externa pegou a primeira pessoa atravessando, depois girou para cima. Camera Man viu o céu, uma borda de telhado e o aviso de perda de sinal.',
        'Pelo rádio veio um pedido de atendimento. Camera Man perguntou a posição e ouviu a resposta em duas partes. O operador ferido estava junto à entrada. Quando a guarnição conseguiu retirá-lo, o funcionário que eles tinham trazido do pátio ainda segurava a própria folha de entrega.',
        'O socorro tentou estabilizar o Resenhinho na área protegida. Na central, ninguém comentou a pausa que se abriu no canal. Camera Man mantinha a imagem da porta interna. O monitor da doca continuava preto. Na lista ao lado do teclado, quatro nomes da pesquisa permaneciam sem marca.'
      ]
    },
    {
      title: 'III — Quatro',
      paras: [
        'Joana pediu que cada pessoa atrás da bancada respondesse pelo nome. A primeira respondeu rápido demais. A segunda precisou repetir. A terceira disse que a quarta estava ali, segurando um pano no braço. Joana pediu a voz da quarta mesmo assim e esperou até ouvi-la.',
        'Bovas tinha o inventário aberto numa tela que insistia em voltar para o início da página. Encontrou os identificadores das caixas e os repetiu para a central. Do lado de fora, um alto-falante exigia a libertação de quem estava no lote. Ele explicou o conteúdo e ouviu a resposta de que a Fundação sempre dizia aquilo.',
        'Joana pediu que voltassem ao canal da pesquisa. Os quatro precisavam sair. A primeira tentativa parou quando a guarnição recebeu fogo da doca. Uma das funcionárias já estava de pé e precisou baixar de novo. Ela perguntou se o grupo ainda conseguia ouvir. Joana manteve o rádio perto da boca e respondeu com o nome dela.'
      ]
    },
    {
      title: 'IV — A janela',
      paras: [
        'O Décimo chegou pela passagem interna. O primeiro operador parou junto ao batente, ouviu a posição dos funcionários e conferiu o visor. O escudo apareceu como uma distorção curta na luz do corredor. Atrás dele, os Resenhinhos fizeram sinal para o primeiro par.',
        'As duas primeiras pessoas passaram de cabeça baixa. Uma delas perdeu o sapato e fez menção de voltar. O Resenhinho junto à porta apontou para a saída, segurou a folha de entrega que ela ainda carregava e acompanhou as duas. No rádio, Joana confirmou dois nomes e pediu os outros.',
        'O aviso de saturação veio enquanto o funcionário ferido se levantava. O operador do Décimo cedeu espaço ao companheiro. Um Resenhinho entrou até a bancada e ofereceu o ombro. Quando alcançaram a porta, detritos atingiram seu visor. Ele parou por um instante, com o rádio falhando, até sentir a mão de outro operador no braço.',
        'Camera Man viu os dois desaparecerem pelo corredor de saída e procurou o último funcionário no quadro. A pessoa estava um passo atrás, seguindo a parede com a mão. Ele indicou a posição pelo rádio. Joana só fez a quarta marca depois que o atendimento confirmou a chegada.'
      ]
    },
    {
      title: 'V — As caixas',
      paras: [
        'Na doca, a célula tentou avançar mais uma vez. O Décimo manteve o acesso à custódia. O barulho continuou mesmo depois que a pesquisa chegou ao atendimento. Da central, Camera Man acompanhava as pessoas que saíam do enquadramento e voltavam por outra porta. Uma confirmação de detenção precisou ser repetida porque alguém pediu socorro no mesmo canal.',
        'Ao fim dos trinta e quatro minutos, a sala das caixas estava sob controle. Dois atacantes tinham morrido. Seis estavam detidos, quatro deles feridos. Outros quatro haviam escapado do pátio. A vistoria encontraria marcas de impacto nas embalagens e uma etiqueta arrancada no chão. O lote continuava ali.',
        'Joana chegou ao atendimento e reconheceu as quatro pessoas pelo nome. Um operador do Décimo esperava a avaliação com o braço apoiado no próprio colete. Três Resenhinhos também precisavam de atendimento. O lugar reservado ao companheiro retirado da entrada tinha ficado vazio.'
      ]
    },
    {
      title: 'VI — Porta em manutenção',
      paras: [
        'A inspeção abriu a primeira caixa sob gravação. Dentro estavam os equipamentos descritos no inventário. Bovas assinou a conferência e pediu que anexassem as imagens ao relatório. Ainda faltava descobrir de onde os invasores tinham tirado a história do prisioneiro.',
        'Camera Man entregou o cartão da câmera interna junto do registro de perda da doca. No formulário, escreveu a hora exata em que a imagem tinha virado para o telhado. A gravação terminava antes do que ele precisava ver. O resto vinha do rádio e das pessoas que tinham voltado.',
        'Perto da saída, o operador sobrevivente encontrou o chamado de manutenção preso à pasta de turno. Acrescentou o dano novo à porta e deixou o papel na bancada. Quem viesse depois ainda precisaria saber como fechá-la. Antes de sair, conferiu se o nome do companheiro estava escrito por inteiro no relatório de perdas.'
      ]
    }
  ]
};
chronicleRecords.push(loadingGateChronicle);
chronicleByIncident['INC-055'] = loadingGateChronicle;

function loadingGateLinks(route) {
  if (!loadingGateIncident.people.some(([, id]) => id === route)) return '';
  return `<section class="entity-conduct"><h2>INC-055 / Ataque ao anexo de recebimento</h2>
    <p>O primeiro ataque documentado de uma célula da Frente da Ruptura à BR-67 terminou com a retirada dos quatro funcionários, a preservação do lote e perdas nos dois lados.</p>
    <p><a class="file-link" href="#inc-055">RELATÓRIO E BALANÇO ↗</a> · <a class="file-link" href="#cron-055">O ÚLTIMO NOME NA LISTA ↗</a></p>
  </section>`;
}

timelineThreads.push({
  title: 'Ataque ao anexo da BR-67',
  people: ['Dr. Bovas', 'Dra. Joana', 'Camera Man'],
  groups: ['Frente da Ruptura', 'Resenhinhos (MTF-R)', 'Décimo Batalhão (MTF-10)'],
  events: [
    { when: 'INC-055 / 34 minutos de confronto', title: 'A incursão no portão de carga', text: loadingGateIncident.summary, links: [['inc-055', 'Relatório INC-055']] },
    { when: 'Após a retomada do anexo', title: 'Custódia, atendimento e apuração', text: 'Quatro funcionários retirados, um Resenhinho morto e cinco feridos na Fundação. Seis adversários detidos. A origem da informação falsa segue em investigação.', links: [['cron-055', 'O último nome na lista'], ['goi-002', 'Dossiê da Frente']] }
  ]
});

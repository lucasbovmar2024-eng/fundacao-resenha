const larperReturnInterview = [
  ['Joana', 'Qual era sua função no terminal?'],
  ['Larper', 'Coordenador de contingência. Eles precisavam de alguém.'],
  ['Joana', 'Quem pediu sua presença?'],
  ['Larper', 'O pessoal viu que eu entendia do assunto.'],
  ['Bovas', 'Você saiu da transferência dizendo que ia inspecionar o carro.'],
  ['Larper', 'E o carro tava com problema.'],
  ['Joana', 'Qual problema?'],
  ['Larper', 'Era inadequado ao contexto operacional.'],
  ['Joana', 'Descreva o defeito que teria encontrado.'],
  ['Registro', 'Larper pede água. Após receber o copo, pergunta quem vai assinar a ata.'],
  ['Bovas', 'Você mandou manter os funcionários atrás da porta. Por quê?'],
  ['Larper', 'Proteção de testemunhas.'],
  ['Joana', 'Eles pediram para sair. Um segurança abriu a porta e você mandou fechar.'],
  ['Larper', 'A situação mudou muito rápido.'],
  ['Joana', 'A ordem partiu de você?'],
  ['Larper', 'Eu estava coordenando, sim.'],
  ['Bovas', 'Então vamos registrar essa resposta.'],
  ['Larper', 'Registra também que ninguém respeitou o comando.'],
  ['Joana', 'O que você sabia fazer para resolver o problema que inventou?'],
  ['Larper', 'Isso exige uma explicação mais técnica.'],
  ['Registro', 'A pergunta é repetida de forma concreta. Larper passa a contestar o horário escrito na folha.'],
  ['Joana', 'A sessão termina aqui. Suas correções de horário serão comparadas às gravações.']
];

const terminalIncident = {
  id: 'INC-056',
  title: 'O chefe da contingência',
  scope: 'externo',
  location: 'Terminal logístico fictício de Santa Vigília / interior de São Paulo',
  period: 'Fuga durante transferência; confronto e retirada de 41 minutos no terminal',
  status: 'ENCERRADO / SCP-1999 RECAPTURADO',
  people: [
    ['Larper / SCP-1999', 'scp-1999'], ['Décimo Batalhão / recaptura', 'mtf-10'],
    ['Resenhinhos / isolamento e retirada', 'resenhinhos'], ['Dra. Joana / entrevista posterior', 'dr-joana'],
    ['Dr. Bovas / revisão da transferência', 'dr-bovas'], ['Camera Man / cruzamento de imagens', 'camera-man']
  ],
  summary: 'Durante uma troca de veículo de transferência, Larper se apresentou como responsável pela inspeção e conseguiu sair da área acompanhada. Localizado num terminal desativado parcialmente, havia convencido parte da segurança patrimonial de que coordenava uma emergência. Onze funcionários estavam retidos numa sala de conferência.',
  failure: 'Uma checagem de rotina foi aceita como autorização de deslocamento. Larper ouviu a conversa da equipe, repetiu os termos e se incluiu na tarefa. A divergência entre a lista de custódia e a saída do veículo só foi percebida depois de sua ausência. A investigação trata a falha como perda de conferência de identidade e destino.',
  conflict: 'A Fundação precisava retirar os funcionários, interromper as ordens falsas e recuperar Larper. Os seguranças haviam recebido versões diferentes sobre quem se aproximava do terminal. Alguns impediram o acesso e abriram fogo, enquanto outros tentavam verificar as ordens.',
  sequence: 'Os Resenhinhos isolaram o pátio e confirmaram contato com os funcionários. O Décimo assumiu a recaptura, acompanhado pelo monitoramento de Camera Man com as imagens disponíveis. Quando a versão de Larper começou a cair, ele tentou prolongar o confronto dando ordens contraditórias e bloqueando a sala de conferência. A retirada foi concluída antes de o Décimo alcançá-lo na passagem de carga.',
  combat: {
    title: 'Quarenta e um minutos até a passagem de carga',
    intro: 'Reconstrução de imagens do terminal, rádio e depoimentos. A contagem começa com a chegada da primeira equipe ao perímetro.',
    equipment: [
      ['Resenhinhos', 'Traje Plantão Eterno, rádios, escudos e equipamento convencional. A prioridade foi retirar os funcionários pela passagem de serviço.'],
      ['Décimo', 'Proteção de convergência e escudo curto para acompanhar a retirada. A captura final foi realizada por dois operadores, com proteção física e algemas.'],
      ['Segurança patrimonial', 'Armas e proteção convencionais do posto. A informação falsa alterou a identificação de quem se aproximava.'],
      ['Larper', 'Rádio tomado do balcão, chave de serviço e objetos do corredor usados para obstruir a passagem. A persuasão manteve a falsa autoridade por intervalos.']
    ],
    phases: [
      { time: 'H+00:00 a H+12:00', title: 'Duas versões do mesmo portão', paragraphs: [
        'Um segurança recebeu os Resenhinhos dizendo que aguardava a equipe de emergência. Outro apontou a arma e mandou que recuassem. Os primeiros disparos atingiram o pátio e a lateral de uma barreira. A guarnição buscou cobertura e manteve contato com a sala dos funcionários.',
        'Larper falava no rádio como se estivesse fora dali. Alternava avisos sobre invasores com pedidos de identificação. Camera Man encontrou uma câmera da recepção que o mostrava segurando o rádio e reagindo às respostas.'
      ] },
      { time: 'H+12:00 a H+25:00', title: 'A porta lateral', paragraphs: [
        'O Décimo chegou e acompanhou a abertura de uma rota de retirada. O primeiro grupo de funcionários avançou atrás de um escudo curto, enquanto os Resenhinhos os recebiam na área livre. Um operador convencional foi atingido no braço e outro sofreu contusão durante o recuo.',
        'Dois seguranças foram feridos na troca de tiros e receberam socorro depois que seus postos foram alcançados. Os demais começaram a pedir confirmação ao ouvir ordens incompatíveis. Um deles entregou a chave da passagem de serviço à equipe.'
      ] },
      { time: 'H+25:00 a H+35:00', title: 'O rádio de mesa', paragraphs: [
        'Com nove funcionários fora do prédio, Larper mandou fechar a saída dos dois restantes. Alegou risco de contaminação e pediu que esperassem sua liberação. A gravação da recepção mostrava o SCP diante de uma mesa vazia, procurando uma justificativa entre as folhas do balcão.',
        'O segurança junto à sala abriu a porta após falar diretamente com os Resenhinhos. Larper tentou dar nova ordem, mas o funcionário que guardava a chave já havia saído com a equipe. Os onze foram conferidos na área de atendimento.'
      ] },
      { time: 'H+35:00 a H+41:00', title: 'Fim da inspeção', paragraphs: [
        'Larper recuou para o corredor de carga e empurrou um carrinho vazio contra a passagem. Um operador do Décimo o deteve com o escudo enquanto o companheiro avançava pelo trecho livre. O SCP ergueu a mão e se apresentou como fiscal da própria operação.',
        'A fala causou hesitação por um instante. Ao ouvir a conferência de identidade pelo rádio, os operadores retomaram a aproximação. Larper puxou o carrinho de volta, tentou alcançar a porta lateral e perdeu o equilíbrio ao ser interceptado. Foi imobilizado e algemado. Apresentava uma escoriação leve no ombro, atendida antes do transporte.'
      ] }
    ],
    assessmentTitle: 'Como terminou a falsa autoridade',
    assessment: 'O contato direto com os funcionários e o cruzamento de imagens desfizeram partes da versão de Larper. A captura exigiu aproximação e contenção física. O SCP permaneceu na forma habitual durante toda a ocorrência observada.'
  },
  impacts: [
    'Onze funcionários retirados, sem ferimentos registrados.',
    'Dois Resenhinhos feridos: um no braço e um com contusão. Dois seguranças feridos. Larper com escoriação leve no ombro, contado separadamente.',
    'Nenhuma morte confirmada.',
    'Quatro seguranças foram detidos para apuração, incluindo os dois feridos. Os outros dois prestaram depoimento como testemunhas após o atendimento inicial.'
  ],
  demonstration: 'Larper copiou termos que ouviu, distribuiu versões incompatíveis e usou a falsa autoridade para manter pessoas no local. Não demonstrou conhecimento técnico que sustentasse a emergência alegada.',
  dialogue: [
    ['Larper pelo rádio', 'A equipe de fora ainda não foi homologada.'],
    ['Funcionária retida', 'Ele mandou a gente esperar desde que chegou.'],
    ['Camera Man', 'Tenho a recepção. O rádio está com ele.'],
    ['Resenhinhos', 'O último grupo saiu. Conferindo onze.'],
    ['Larper', 'Eu sou o fiscal dessa operação.'],
    ['Décimo', 'Identidade conferida. SCP-1999 sob custódia.']
  ],
  outcome: 'Larper voltou à unidade de contenção após avaliação. Os onze funcionários foram liberados para atendimento e depoimento. Quatro seguranças permaneceram detidos para apuração individual de conduta; os feridos receberam tratamento. A entrevista de retorno registrou a admissão de Larper de que havia ordenado o fechamento da sala. A manifestação 1999-S permaneceu inativa nos registros.'
};
incidentReports.push(terminalIncident);

const terminalStories = [
  {
    id: '056', title: 'A voz vinha do balcão',
    subtitle: 'Larper comanda uma emergência pelo rádio. A câmera da recepção mostra de onde ele tirou o cargo.',
    kind: 'reconstrucao', topic: 'operacoes', incident: 'INC-056', group: 'externo', category: 'Operações',
    cover: 'larper.png', coverAlt: 'Retrato de Larper', coverCaption: 'Retrato de referência de SCP-1999.',
    reading: '5 min de leitura',
    summary: 'Onze funcionários aguardam uma liberação que Larper inventou. No pátio, as equipes da Fundação precisam descobrir quem ainda segue suas ordens.',
    notice: 'Reconstrução literária do INC-056, com 41 minutos de confronto no terminal.',
    chapters: [
      { title: 'I — Homologação', paras: [
        'O primeiro segurança abriu o portão até a metade e perguntou se a equipe tinha vindo resolver o alarme. Antes de receber a resposta, ouviu outra voz pelo rádio. Mandava conferir a homologação de quem chegava. O Resenhinho perguntou quem assinava a liberação. O segurança levou o aparelho à boca. Do outro lado, alguém disse que era o coordenador.',
        'Na sala de conferência, onze pessoas esperavam. A água da jarra tinha acabado. Uma funcionária tentara usar o banheiro e voltara ao banco depois de ouvir que ainda faltava autorização. Pela janela alta, via o pátio e um homem passando depressa com o rádio na mão.'
      ] },
      { title: 'II — A recepção', paras: [
        'Camera Man conseguiu abrir uma das câmeras do terminal quando o primeiro disparo já tinha interrompido o diálogo no portão. A imagem mostrava o balcão com três canetas presas por correntes. Larper estava de pé atrás dele. Sempre que ouvia um pedido, olhava para a porta antes de responder.',
        'Ele pegou uma folha, virou de lado, pousou de novo. No rádio, pediu que ninguém deixasse a sala de conferência. Camera Man marcou o horário e chamou a equipe. A pessoa que dava as ordens estava a poucos metros dos funcionários. A suposta central de emergência era uma mesa de recepção.'
      ] },
      { title: 'III — Nove e dois', paras: [
        'O primeiro grupo saiu junto da proteção do Décimo. Um funcionário carregava o casaco de outro e perguntou se devia voltar para buscar a mochila. O Resenhinho que o recebeu apontou o caminho para o atendimento. O resto foi contado quando todos chegaram ao pátio livre.',
        'Nove nomes tinham sido conferidos. Faltavam dois. Um deles apareceu na porta com a mão no bolso, procurando a chave da própria casa. O segurança atrás dele ainda segurava a chave da sala. Larper pediu que fechasse a passagem por risco de contaminação. A funcionária perguntou o que estava contaminado. Houve tempo para ouvir o chiado do rádio antes de uma resposta vaga.',
        'O segurança falou com a equipe do lado de fora, olhou para os dois funcionários e abriu a porta. Quando Larper repetiu a ordem, as duas pessoas já estavam atravessando.'
      ] },
      { title: 'IV — A inspeção acabou', paras: [
        'O carrinho bateu no escudo com um estrondo de rodas pequenas. Larper recuou, apontou a mão e disse que a abordagem precisava de um responsável técnico. O operador que vinha pelo trecho livre demorou um instante. Pelo rádio, ouviu o companheiro repetir a identidade do alvo.',
        'Larper puxou o carrinho para perto, procurando espaço para passar. A roda prendeu no batente e virou. Os dois operadores chegaram juntos. Um segurou a passagem; o outro conteve o braço com que Larper tentava alcançar a porta. O rádio caiu e continuou ligado no chão.',
        'Já sentado para avaliação, o SCP perguntou quem tinha autorizado a operação. O atendente pediu que mostrasse o ombro. Ele começou a explicar que era só uma lesão de serviço. Na folha de atendimento, o campo de ocupação ficou aguardando a matrícula da custódia.'
      ] }
    ]
  },
  {
    id: 'cot-002', title: 'Quem assina a ata',
    subtitle: 'De volta à contenção, Larper tem água, uma cadeira e perguntas que cabem numa linha.',
    kind: 'cotidiano', topic: 'cotidiano', relatedIncident: 'INC-056', group: 'interno', category: 'Cotidiano da instalação',
    relatedLinks: [['scp-1999', 'Dossiê de Larper'], ['dr-joana', 'Ficha de Joana'], ['dr-bovas', 'Ficha de Bovas']],
    cover: 'larper.png', coverAlt: 'Larper no retrato do dossiê', coverCaption: 'Retrato de cadastro de SCP-1999.',
    reading: '4 min de leitura',
    summary: 'Joana e Bovas conduzem a entrevista de retorno. Larper tenta transformar cada pergunta numa discussão sobre o formulário.',
    notice: 'Conto posterior à recaptura no INC-056. A transcrição da sessão ENT-1999-R está no relatório e na ficha.',
    chapters: [
      { title: 'I — O copo', paras: [
        'O copo chegou à mesa antes do gravador ser ligado. Larper perguntou se podia assinar a retirada da água. Joana respondeu que a custódia já tinha registrado a entrega. Ele bebeu um gole e examinou a folha que Bovas trazia na pasta.',
        'O ombro tinha recebido atendimento e o horário constava no prontuário. A entrevista começava depois da conferência de retorno. A unidade de contenção voltara à rotina, mas a sala de observação mantinha uma cópia dos horários do terminal.'
      ] },
      { title: 'II — Uma pergunta de cada vez', paras: [
        'Joana perguntou qual era a função dele no terminal. Larper escolheu coordenador de contingência. Quando ela pediu o nome de quem o tinha chamado, ele passou a explicar por que a equipe precisava de liderança. Bovas esperou o fim e voltou à transferência. Qual defeito Larper teria encontrado no veículo?',
        'Ele disse que o carro era inadequado. Joana pediu o defeito concreto. Larper pediu água, embora o copo ainda estivesse pela metade. Depois perguntou quem assinaria a ata.',
        'A pergunta seguinte era sobre a porta da sala de conferência. Ele chamou a ordem de proteção de testemunhas. Joana leu o trecho em que os funcionários pediam para sair. Larper admitiu que mandara fechar. Bovas fez uma marca ao lado do horário. Pela primeira vez na sessão, ninguém precisou repetir a pergunta.'
      ] },
      { title: 'III — Horário de encerramento', paras: [
        'Larper quis corrigir o relógio do relatório. Afirmou que as câmeras estavam atrasadas. Joana anotou a contestação para comparar com os registros. Ele perguntou se isso suspendia a validade da entrevista. Ela disse que a entrevista tinha chegado ao fim.',
        'Quando o gravador foi desligado, Bovas olhou a lista dos feridos. Os nomes estavam em outra folha. Larper pediu que acrescentassem à ata que ninguém tinha respeitado o comando. O doutor guardou a lista antes de responder que aquela frase também estava gravada.',
        'Na devolução da pasta, o funcionário da custódia encontrou uma assinatura no rodapé de uma folha em branco. Larper tinha escrito coordenador. O papel foi anexado à sessão com a indicação de quem o havia produzido.'
      ] }
    ]
  }
];
chronicleRecords.push(...terminalStories);
chronicleByIncident['INC-056'] = terminalStories[0];

function terminalInterview() {
  return `<section class="entity-conduct"><div class="eyebrow">ENT-1999-R / APÓS RECAPTURA E AVALIAÇÃO</div>
    <h2>Entrevista de retorno / O chefe da contingência</h2>
    <p>Joana e Bovas conduziram a sessão com Larper novamente sob contenção. Camera Man preservou os registros usados para conferir os horários. A manifestação 1999-S permaneceu inativa durante a entrevista.</p>
    <blockquote>${larperReturnInterview.map(([name,line])=>`<p><b>${name}</b> — ${line}</p>`).join('')}</blockquote>
    <p>A admissão da ordem de fechar a sala foi anexada ao relatório. As justificativas de Larper continuam sujeitas à comparação com imagens e depoimentos.</p>
    <p><a class="file-link" href="#inc-056">RELATÓRIO DA RECAPTURA ↗</a> · <a class="file-link" href="#cron-cot-002">LER QUEM ASSINA A ATA ↗</a></p>
  </section>`;
}

function terminalCaseLinks(route) {
  if (!terminalIncident.people.some(([,id])=>id===route)) return '';
  return `<section class="entity-conduct"><h2>INC-056 / Fuga e recaptura de Larper</h2><p>${terminalIncident.summary}</p>
    <p><a class="file-link" href="#inc-056">RELATÓRIO E ENTREVISTA ↗</a> · <a class="file-link" href="#cron-056">A VOZ VINHA DO BALCÃO ↗</a> · <a class="file-link" href="#cron-cot-002">QUEM ASSINA A ATA ↗</a></p>
  </section>`;
}

timelineThreads.push({
  title:'Larper no Terminal Santa Vigília',
  people:['SCP-1999 / Senhor Larper','Dra. Joana','Dr. Bovas','Camera Man'],
  groups:['Resenhinhos (MTF-R)','Décimo Batalhão (MTF-10)'],
  events:[
    {when:'INC-056 / nova fuga',title:'O chefe da contingência',text:terminalIncident.summary,links:[['inc-056','Relatório INC-056'],['cron-056','Crônica da operação']]},
    {when:'Após atendimento e retorno à contenção',title:'ENT-1999-R',text:'Joana e Bovas confrontam o relato de Larper com os registros. A ordem de bloquear a saída dos funcionários é admitida na sessão.',links:[['scp-1999','Ficha e entrevista'],['cron-cot-002','Quem assina a ata']]}
  ]
});

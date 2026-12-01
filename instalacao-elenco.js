/* Ampliação do guia: pessoal e equipes já existentes no universo. */
installationWings.push(
  {
    id:'investigacao',name:'Investigação e Reconstituição',short:'Investigação',image:'br67-ala-investigacao.webp',accent:'#8fb265',
    role:'Grilo, vestígios sonoros e perguntas que precisam caber em 67 segundos.',
    people:[['investigador-grilo','Investigador Grilo'],['dr-joana','Joana / contato científico'],['camera-man','Camera Man / registros de apoio']],
    caption:'Grilo compara registros com apoio de arquivo. Seu brilho verde permanece visível; a cena não representa uma nova conversa com um morto.',
    purpose:'Esta área organiza a preparação e a revisão das investigações. Grilo reúne o que ouviu, anota as dúvidas e compara pistas com documentos, objetos e gravações. O espaço oferece condições de trabalho; não transporta para a bancada os sons de qualquer lugar do mundo.',
    spaces:[
      ['Mesa de reconstituição','Plantas, transcrições e horários ficam lado a lado. As anotações distinguem a escuta do passado, o depoimento de uma testemunha e a interpretação do investigador.'],
      ['Preparação de entrevistas','Uma pergunta principal, registro de apoio e cronômetro externo ajudam a aproveitar a janela do Six Seven. A morte de alguém não torna sua resposta automaticamente verdadeira.'],
      ['Arquivo de vestígios','O material recebe origem e responsável. Uma peça retirada de campo continua seguindo seu protocolo de manipulação.']
    ],
    routine:[
      ['Reunir as fontes','Confere quais registros existem e onde a ocorrência foi observada.'],
      ['Preparar o deslocamento','Define a pergunta de campo e os meios de registrar o relato. A escuta depende do lugar em que Grilo está.'],
      ['Acompanhar a sessão','A equipe registra o relato ditado por ele e os intervalos de comunicação; quando há Six Seven, mantém a contagem externa de 67 segundos.'],
      ['Confrontar versões','Compara o que foi ouvido com as demais fontes, preservando trechos incompletos e contradições.']
    ],
    access:'Investigação, equipe científica designada e apoio de arquivo. Consulta a um caso não libera acesso às outras áreas de pesquisa.',
    boundary:'Grilo é funcionário da Fundação com capacidades anômalas. Não se tornou SCP, comandante militar ou instrumento infalível. O brilho verde dificulta discrição, inclusive na sala em que tenta escutar.',
    response:'Uma fonte não identificada ou uma fala interrompida permanece inconclusiva. A equipe encaminha riscos concretos pelo protocolo do caso, sem completar a resposta por conta própria.',
    aside:'A cortina reduz o reflexo na tela. Grilo continua sendo a fonte de luz mais fácil de localizar.',
    links:[['investigador-grilo','Ficha e limites do Grilo'],['inc-046','O quinto recibo'],['cron-mis-003','Senha para o lado de lá'],['dr-joana','Contato científico']],
    mapLabel:'Grilo e apoio de investigação'
  },
  {
    id:'argatha',name:'Posto Individual de Contenção',short:'Posto de Argatha',image:'br67-ala-argatha.webp',accent:'#b59a60',
    role:'O posto de Argatha, conferência de escoltas e apoio às portas que precisam continuar fechadas.',
    people:[['soldado-argatha','Soldado de Argatha'],['resenhinhos','Guarnição / apoio quando designado'],['fundacao','Contenção e Engenharia']],
    caption:'Argatha no equipamento de referência atual, em seu posto individual. A imagem não o incorpora ao Décimo, ao Pacto ou à Tropa X.',
    purpose:'O posto organiza o trabalho individual de Argatha em contenção, escolta e perímetro. Recebe a passagem de serviço e mantém contato com segurança e engenharia. Um chamado é conferido pelo risco e pela designação; o soldado não assume uma pesquisa por estar perto da porta.',
    spaces:[
      ['Mesa de serviço','Registro de chamadas, rádio e conferência da designação. As informações chegam pela cadeia responsável pela ocorrência.'],
      ['Apoio de equipamento','Escudo, proteção e recursos operacionais são conferidos antes e depois do serviço. A dotação especial não substitui o procedimento do SCP.'],
      ['Recepção de escolta','Ponto de passagem e espera de pessoal autorizado. A transferência só termina depois da conferência de destino e responsável.']
    ],
    routine:[
      ['Receber o chamado','Confere a área, o risco e quem solicitou o apoio.'],
      ['Preparar o serviço','Verifica o equipamento e as restrições da ocorrência.'],
      ['Coordenar a passagem','Mantém contato com a equipe que entrega ou recebe a escolta.'],
      ['Registrar o retorno','Encaminha avarias e relatos, distinguindo ação observada de hipótese sobre o fenômeno.']
    ],
    access:'Segurança, Contenção e Engenharia e pessoal designado para a tarefa. A presença no posto não concede acesso geral às unidades de SCP.',
    boundary:'Argatha conserva sua origem e identificação provisória já registradas. É um soldado individual cooperante. A cadeia de comando da ocorrência continua valendo, e o posto não equivale a uma nova força-tarefa.',
    response:'Uma informação de transferência incompatível exige confirmação independente. A contenção segue os recursos e limites conhecidos do caso, com apoio solicitado quando necessário.',
    aside:'O aviso “porta automática” foi mantido. É útil saber o que ela deveria estar fazendo.',
    links:[['soldado-argatha','Ficha de Argatha'],['inc-031','Captura de Larper'],['contencao','Unidades e protocolos'],['fundacao','Comando e responsabilidades']],
    mapLabel:'Argatha / função individual'
  },
  {
    id:'expedicoes',name:'Base de Preparação dos GOYS',short:'Expedições / GOYS',image:'br67-ala-expedicoes-sem-capacete.webp',accent:'#aa8b56',
    role:'Lampião, Corrente, Rebobina e Calço preparando uma saída que também precisa permitir a volta.',
    people:[['mtf-04','MTF-04 / GOYS'],['dr-joana','Apoio científico quando designado'],['fundacao','Logística e engenharia']],
    caption:'Os quatro GOYS em preparação, sem capacetes e com os rostos da arte original, mantendo os uniformes de campo e os quatro cajados distintos. A cena não abre uma passagem anômala nem registra uma nova expedição.',
    purpose:'A base reúne mapas, instrumentos e material de retorno da equipe expedicionária. Lampião, Corrente, Rebobina e Calço comparam o que os recursos de cada um podem oferecer antes de depender deles dentro de um espaço instável.',
    spaces:[
      ['Mesa de rotas','Plantas e registros de acessos são comparados. A equipe mantém anotado o que foi encontrado e o que continua sem confirmação.'],
      ['Suportes dos cajados','Última Luz, Tem Gente Aí, Volta a Fita e Segura Aí têm conferência própria. Não são quatro cópias de uma arma universal.'],
      ['Material de retirada','Sinalização, transporte de feridos e registro acompanham o planejamento. Uma rota de entrada não garante o retorno.']
    ],
    routine:[
      ['Comparar os mapas','Reúne as fontes disponíveis e marca as divergências.'],
      ['Conferir os quatro recursos','Cada operador verifica o cajado e o papel que deverá cumprir.'],
      ['Planejar a volta','A equipe define como acompanhará o retorno e o que fará se a janela se fechar.'],
      ['Revisar o que regressou','Pessoal, artefatos e registros recebem conferência separada antes de encerrar a missão.']
    ],
    access:'GOYS, comando e equipes de apoio designadas. Os artefatos permanecem sob responsabilidade dos operadores e dos setores competentes.',
    boundary:'Os quatro continuam humanos, com capacidades nos equipamentos e limites de carga, compatibilidade e duração. O guia não lhes concede resgate garantido nem domínio sobre qualquer espaço anômalo.',
    response:'Uma passagem não confirmada ou um recurso esgotado altera o plano. A equipe registra a limitação e solicita apoio; não trata toda porta desenhada no mapa como uma saída utilizável.',
    aside:'Rebobina guarda uma cópia em papel. Corrente pergunta se o papel já tentou fugir.',
    links:[['mtf-04','Equipe e cajados dos GOYS'],['inc-046','O quinto recibo'],['inc-047','A segunda chamada da saideira'],['scp-0672','Arquivo de Só Mais Uma']],
    mapLabel:'Lampião / Corrente / equipe'
  },
  {
    id:'decimo',name:'Apoio e Transporte do Décimo',short:'Décimo / logística',image:'br67-ala-decimo.webp',accent:'#bf759a',
    role:'Comando, proteção, ruptura, comunicação, interface e suporte para campanhas de elite.',
    people:[['mtf-10','10º Batalhão da Resenha'],['fundacao','Logística, engenharia e comando de apoio']],
    caption:'O Décimo em preparação, com armaduras rosas e os rostos do registro original. Os postos ilustram funções de campo, sem representar o efetivo total do batalhão.',
    purpose:'Esta base atende à preparação de operações externas perigosas e prolongadas. O Décimo depende de comando, reservas, transporte e equipes de apoio para manter o esforço. O espaço mostra essa sustentação, além das armas e das armaduras rosas.',
    spaces:[
      ['Planejamento e comunicação','Comando, verificação de ordens e leitura do estado das equipes. Uma informação conflitante precisa de confirmação.'],
      ['Inspeção especial','Rosacore e recursos compatíveis com a missão recebem conferência de condição e reservas. Saturação continua limitando seu uso.'],
      ['Carga e transporte','Recursos de recuperação são preparados para o SCP e a operação designados. Um módulo vazio não demonstra capacidade de transportar qualquer entidade.']
    ],
    routine:[
      ['Receber o objetivo','Comando e análise conferem a designação e as condições da operação.'],
      ['Organizar as funções','Rosa-01 a Rosa-06 identificam funções de comando, proteção, ruptura, comunicação, interface e suporte. Não esgotam o batalhão.'],
      ['Preparar as reservas','Apoio confere material, transporte e recursos de retorno adequados à missão.'],
      ['Revisar a campanha','Perdas, avarias e resultados entram no registro, inclusive quando o objetivo não foi obtido.']
    ],
    access:'Efetivo e apoio designados pelo comando, com autorização própria para equipamentos e transporte de contenção.',
    boundary:'O Décimo continua uma das unidades mais fortes e importantes, com escala e sustentação distintas do Pacto. Não é guarnição cotidiana, não corta conceitos e não dispensa análise de compatibilidade.',
    response:'Carga, proteção ou transporte insuficientes exigem revisão da tarefa. O histórico da ilha demonstra que neutralizar contatos não equivale a encerrar uma fonte desconhecida.',
    aside:'A espada tem suporte próprio. O formulário de transporte continua perguntando se cabe numa caixa.',
    links:[['mtf-10','Dossiê e funções do Décimo'],['op-0707-01','Operação Segunda Extinção'],['inc-070','Perdas e resultados'],['fundacao','Doutrina das forças']],
    mapLabel:'Rosa-01 a Rosa-06 / funções'
  },
  {
    id:'pacto',name:'Base de Preparação do Pacto',short:'Pacto / os cinco',image:'br67-ala-pacto.webp',accent:'#8e86bb',
    role:'Véspera, Sino, Mortalha, Nex e Ferro-Vivo antes de uma intervenção autorizada.',
    people:[['pacto-vespera','Véspera'],['pacto-sino','Sino'],['pacto-mortalha','Mortalha'],['scp-666','Nex'],['scp-8080','Ferro-Vivo']],
    caption:'Cena ilustrativa e sem data de preparação dos cinco membros. Não declara recuperação de ferimentos ou avarias de um incidente específico.',
    purpose:'A base permite reunir o esquadrão, conferir seus recursos e revisar uma designação. A presença de dois SCPs aliados não elimina o trabalho de comunicação, análise e manutenção. Cada ausência, ferimento ou reserva esgotada altera o que o grupo consegue fazer.',
    spaces:[
      ['Mesa de Véspera','Ordens, informações de alvo e condições da missão são conferidas antes da intervenção. Marcação depende de assinatura observada.'],
      ['Bancada de artefatos','Sino e Mortalha conferem seus equipamentos; Nex verifica arco e comunicação. A atividade de preparação não exige usar poderes sobre colegas.'],
      ['Plataforma de Ferro-Vivo','Espaço compatível com porte e massa para inspeção e manutenção. A condição do atuador e a reserva de carga recebem avaliação própria.']
    ],
    routine:[
      ['Conferir a equipe','Verifica disponibilidade e aptidão de cada um dos cinco. A arte não define uma escala após qualquer incidente.'],
      ['Revisar o objetivo','Véspera organiza a ação de campo com os dados disponíveis.'],
      ['Conferir os recursos','Carga, selos, comunicação e condições físicas entram no planejamento.'],
      ['Encerrar a intervenção','A equipe passa por atendimento e manutenção conforme as necessidades e registra o que seus recursos realmente fizeram.']
    ],
    access:'Integrantes do Pacto e apoio designado. Os alojamentos de Nex e Ferro-Vivo mantêm sua privacidade e seus acessos próprios fora desta base de serviço.',
    boundary:'O Pacto permanece exatamente cinco, elite geral contra SCPs e organizações poderosas. Os três humanos têm rostos fechados. Nex e Ferro-Vivo preservam a condição de aliados e suas capacidades limitadas.',
    response:'A indisponibilidade de um integrante exige adaptação ou revisão da tarefa. O espaço não autoriza uso irrestrito de Deboche, acesso tecnológico a qualquer rede ou repetição ilimitada dos artefatos.',
    aside:'Sino prefere reunião curta. O resto da equipe pede que ele não use o martelo para estabelecer o tempo.',
    links:[['mtf-13','Dossiê completo do Pacto'],['scp-666','Nex'],['scp-8080','Ferro-Vivo'],['ent-0707-02','Debrief da ilha'],['contencao','Alojamentos dos aliados']],
    mapLabel:'Cinco / recursos próprios'
  }
);

const installationOrder=['pesquisa','avaliacao','monitoramento','investigacao','argatha','operacoes','expedicoes','decimo','pacto','convivencia','x'];
installationWings.sort((a,b)=>installationOrder.indexOf(a.id)-installationOrder.indexOf(b.id));
installationWings.forEach((wing,i)=>{
  const col=i===10?2:i%3;
  wing.map=[55+310*col,70+200*Math.floor(i/3),275,110];
});

const installationDecimoRoles=[
  ['Rosa-01','Comando / confirmação de ordens'],['Rosa-02','Bastião / proteção de retirada'],
  ['Rosa-03','Ruptura / espada e ressonância'],['Rosa-04','Comunicação / integridade da rede'],
  ['Rosa-05','Interface / observação remota'],['Rosa-06','Suporte / evidências e transporte']
];
const installationRosterGroups=[
  {name:'Pesquisa, investigação e suporte',note:'Funcionários com ficha e um pesquisador citado nos registros.',entries:[
    {name:'Dr. Bovas',role:'Diretor científico / autoridade equivalente à Diretoria BR-67',route:'dr-bovas',wing:'pesquisa',image:'dr-bovas-resenha-hd.webp'},
    {name:'Dra. Joana',role:'Pesquisadora sênior / avaliação e entrevistas',route:'dr-joana',wing:'avaliacao',image:'dr-joana-portrait.webp'},
    {name:'Investigador Grilo',role:'Investigação / escuta do passado e Six Seven',route:'investigador-grilo',wing:'investigacao',image:'investigador-grilo.webp'},
    {name:'Camera Man',role:'Funcionário de suporte / monitoramento e registros',route:'camera-man',wing:'monitoramento',image:'camera-man.png'},
    {name:'Dr. Mauro Valença',role:'Pesquisador citado no INC-043 / lotação específica não informada',route:'inc-043',image:null}
  ]},
  {name:'Contenção individual e força padrão',note:'O posto de Argatha e os Resenhinhos conservam organizações diferentes.',entries:[
    {name:'Soldado de Argatha',role:'Contenção, escolta e perímetro / posto individual',route:'soldado-argatha',wing:'argatha',image:'argatha.png'},
    {name:'Resenhinhos',role:'MTF-R / guarnição e resposta regular',route:'resenhinhos',wing:'operacoes',image:'resenhinhos-plantao-eterno.png'}
  ]},
  {name:'GOYS / os quatro operadores',note:'Indicativos operacionais; equipamentos e funções constam no dossiê da unidade.',entries:goysOperators.map(op=>({
    name:op.name,role:op.role+' / '+op.staff,route:'mtf-04',wing:'expedicoes',image:'mtf-goys.webp'
  }))},
  {name:'Décimo / funções de campo',note:'Os seis indicativos abaixo não representam todo o efetivo do batalhão nem identificam pessoas reais do retrato.',entries:installationDecimoRoles.map(([name,role])=>({
    name,role,route:'mtf-10',wing:'decimo',image:'mtf-10.png'
  }))},
  {name:'Pacto / exatamente cinco',note:'Três operadores humanos e dois SCPs aliados, com condições próprias de serviço.',entries:[
    ...pactoHumans.map(op=>({name:op.name,role:op.role+' / humano com equipamento anômalo',route:'pacto-'+op.id,wing:'pacto',image:'pacto-operadores.png'})),
    {name:'Nex',role:'SCP-666 / aliado operacional',route:'scp-666',wing:'pacto',image:'scp-666-nex.png'},
    {name:'Ferro-Vivo',role:'SCP-8080 / aliado operacional',route:'scp-8080',wing:'pacto',image:'scp-8080-ferro-vivo.png'}
  ]},
  {name:'Ala X / cadeia própria',note:'Autoridade supranacional da Fundação, com interface de infraestrutura na BR-67.',entries:[
    {name:'Dr. Sem Nome',role:'Autoridade residente da custódia especial',route:'dr-sem-nome',wing:'x',image:'dr-sem-nome.webp'},
    {name:'Tropa X',role:'Destacamento supranacional / efetivo não especificado',route:'tropa-x',wing:'x',image:'tropa-x.webp'}
  ]},
  {name:'Serviços e presença recorrente',note:'Equipes de apoio não recebem nomes ou retratos individuais inventados. Visitante mantém sua condição própria.',entries:[
    {name:'Pesquisa e técnicos de laboratório',role:'Equipes científicas designadas por projeto',route:'fundacao',wing:'pesquisa'},
    {name:'Medicina e Biologia',role:'Atendimento, biossegurança e análise conforme atribuição',route:'fundacao'},
    {name:'Contenção, Engenharia e Logística',role:'Manutenção, unidades, transporte e estoque',route:'fundacao',wing:'operacoes'},
    {name:'Administração e serviços de turno',role:'Alimentação, limpeza, orçamento e apoio',route:'fundacao',wing:'convivencia'},
    {name:'Padre Daycaros',role:'SCP-7777 / presença cordial, sem cargo funcional ou sala atribuída',route:'scp-7777'}
  ]}
];
function installationRoster(){
  return '<section class="installation-roster"><h2>Quem trabalha e circula por aqui</h2><p>O índice separa funcionários, indicativos de tropa, aliados operacionais e presença recorrente. Cada entrada liga o nome à ficha ou ao registro que já existe.</p><label class="installation-search-label" for="installation-staff-search">Encontrar pessoa, equipe ou função</label><input id="installation-staff-search" class="search" type="search" placeholder="Grilo, Argatha, Véspera, Lampião, Rosa-04…"><p id="installation-staff-empty" role="status" hidden>Nenhum nome corresponde à busca.</p><div class="installation-roster-groups">'+installationRosterGroups.map(group=>'<section data-installation-staff-group><h3>'+group.name+'</h3><p class="installation-roster-note">'+group.note+'</p>'+group.entries.map(entry=>'<div class="installation-staff-entry" data-installation-staff>'+(entry.image?'<img src="'+entry.image+'" width="72" height="72" loading="lazy" alt="Referência visual: '+installationEscape(entry.name)+'">':'<span class="installation-staff-symbol" aria-hidden="true">BR</span>')+'<div><a class="installation-staff-name" href="#'+entry.route+'">'+entry.name+'</a><p>'+entry.role+'</p>'+(entry.wing?'<a class="file-link" href="#ala-'+entry.wing+'">Ver área de trabalho e planta</a>':'')+'</div></div>').join('')+'</section>').join('')+'</div><p><a class="file-link" href="#pessoal">Consultar o diretório completo</a> · <a class="file-link" href="#lendas">Lendas e possíveis fundadores no arquivo histórico</a></p></section>';
}
function bindInstallationDirectory(){
  const input=document.getElementById('installation-staff-search');
  if(!input)return;
  const entries=[...document.querySelectorAll('[data-installation-staff]')];
  const groups=[...document.querySelectorAll('[data-installation-staff-group]')];
  const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  input.addEventListener('input',()=>{
    const query=normalize(input.value);
    entries.forEach(entry=>entry.hidden=!normalize(entry.textContent).includes(query));
    groups.forEach(group=>group.hidden=![...group.querySelectorAll('[data-installation-staff]')].some(entry=>!entry.hidden));
    document.getElementById('installation-staff-empty').hidden=entries.some(entry=>!entry.hidden);
  });
}

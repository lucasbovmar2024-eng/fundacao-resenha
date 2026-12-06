/* Alas de rotina da BR-67. Cenas institucionais, sem novos incidentes ou SCPs. */
const installationWings=[
  {
    id:'pesquisa',name:'Pesquisa Anômala',short:'Pesquisa',image:'br67-ala-pesquisa.webp',accent:'#7978b8',
    role:'Bancadas, hipóteses e material que precisa de etiqueta antes de ganhar apelido.',
    people:[['dr-bovas','Dr. Bovas / direção científica'],['pessoal','Pesquisadores e técnicos de laboratório']],
    caption:'Bovas e a equipe científica em uma bancada de análise. Os desenhos gnósticos são anotações do pesquisador; a cena não comprova a existência do Demiurgo.',
    purpose:'É onde registros de campo viram perguntas de pesquisa e onde amostras liberadas para estudo recebem análise. As equipes comparam resultados, preparam instrumentos e documentam o que conseguiram observar. Um resultado promissor ainda precisa sobreviver à repetição.',
    spaces:[
      ['Bancadas de análise','Instrumentos de observação, recipientes identificados e espaço de trabalho separado por projeto. O material chega com origem, responsável e condição de manipulação.'],
      ['Sala de discussão','Relatórios de campo, imagens autorizadas e quadros para comparar hipóteses. Há uma diferença registrada entre o que um instrumento mediu e a explicação proposta pelo pesquisador.'],
      ['Arquivo de projeto','Protocolos, resultados, pareceres e decisões. Uma revisão acrescenta informação sem apagar o procedimento que a tornou necessária.']
    ],
    routine:[
      ['Receber o registro','A equipe confere origem, projeto e responsável antes de aceitar uma amostra ou abrir um conjunto de dados.'],
      ['Preparar a análise','Define o instrumento, a pergunta e a autorização aplicável. Material com suspeita de atividade segue a quarentena de seu protocolo.'],
      ['Comparar o resultado','Reúne observações e divergências. Bovas pode orientar projetos sob sua competência e submeter necessidades à estrutura diretiva.'],
      ['Encerrar o turno','Guarda materiais, preserva os registros e passa ao próximo responsável o que ficou pendente. Café não conta como transferência de custódia.']
    ],
    access:'Equipe designada e visitantes autorizados para o projeto. A credencial de Bovas é elevada, mas cada trabalho mantém seu protocolo e sua cadeia de responsabilidade.',
    boundary:'Bovas tem autoridade institucional equivalente à Diretoria da BR-67. A Central Brasileira permanece acima da estrutura local. Em campo, o comando tático pertence ao comandante designado.',
    response:'Uma mudança inesperada no material interrompe a tarefa e aciona o responsável pelo protocolo. Contenção e Engenharia avaliam o isolamento necessário. A bancada comum não substitui uma unidade de contenção.',
    aside:'A plaquinha “não encosta” fica ao lado do instrumento mais caro. Sua função é científica e financeira.',
    links:[['dr-bovas','Ficha do Bovas'],['pesquisa','Experimentos e protocolos'],['operacoes-bovas','Operações Brainrot'],['demiurgo','Arquivo DM-01'],['ilha-0707-recursos','Materiais da ilha em estudo']],
    map:[55,80,275,120]
  },
  {
    id:'avaliacao',name:'Avaliação e Entrevistas',short:'Avaliação',image:'br67-ala-avaliacao.webp',accent:'#b281b4',
    role:'Joana, registros de comportamento e conversas que precisam de contexto.',
    people:[['dr-joana','Dra. Joana / pesquisadora sênior'],['pessoal','Equipes científicas conforme o caso']],
    caption:'Joana revisa um dossiê com funcionários científicos. A sala de entrevista ao fundo está vazia; a imagem apresenta o setor em rotina.',
    purpose:'O setor reúne avaliações de comportamento, entrevistas autorizadas e revisão de resultados. Uma resposta estranha pode ser uma pista, uma limitação de linguagem ou simplesmente uma resposta ruim. O trabalho é distinguir essas possibilidades antes de fechar o relatório.',
    spaces:[
      ['Sala de entrevistas','Assentos, áudio e registro ajustados ao participante. Acesso e acompanhamento seguem o caso; o mesmo ambiente não é adequado a toda anomalia.'],
      ['Mesa de revisão','Transcrições, observações e versões de pareceres. Joana compara o relato com os registros disponíveis e aponta o que permanece sem resposta.'],
      ['Observação de apoio','Equipe e instrumentos acompanham a sessão autorizada. Privacidade, exposição audiovisual e presença de segurança são definidas pelo protocolo aplicável.']
    ],
    routine:[
      ['Definir a pergunta','A equipe registra o objetivo da conversa e o que já sabe sobre a comunicação do participante.'],
      ['Preparar o encontro','Confere o meio de contato, as autorizações e as condições da sessão. Quando o risco exige contato remoto, ninguém transforma a entrevista em visita presencial.'],
      ['Ouvir e conferir','Mantém perguntas e respostas no contexto. O silêncio de um SCP não recebe uma tradução inventada para completar a ficha.'],
      ['Registrar a avaliação','Separa fala, observação e interpretação. Recomendações seguem aos responsáveis pela decisão correspondente.']
    ],
    access:'Pesquisadores designados, equipe de apoio e participantes cuja sessão foi autorizada. A presença em uma entrevista não concede circulação por outros laboratórios.',
    boundary:'Joana é uma pesquisadora sênior influente. Ela pode contestar procedimentos cruéis ou sem finalidade científica e apresentar pareceres; não integra a Diretoria nem encerra projetos por autoridade equivalente à de Bovas.',
    response:'Exposição imprevista, perda de comunicação ou alteração do participante levam à interrupção e à resposta prevista para aquele SCP. O resultado incompleto permanece no arquivo.',
    aside:'A cadeira é confortável. A pergunta “quem autorizou isso?” costuma deixar a sala menos confortável.',
    links:[['dr-joana','Ficha da Joana'],['jjj-encontros','Entrevistas e encontros dos J.J.J.'],['ent-0707-01','Debrief da Segunda Extinção'],['classificacoes','Classe, postura e vínculo']],
    map:[365,80,275,120]
  },
  {
    id:'monitoramento',name:'Monitoramento e Arquivo',short:'Monitoramento',image:'br67-ala-monitoramento.webp',accent:'#6499b0',
    role:'Camera Man, câmeras de serviço e os trechos que realmente foram gravados.',
    people:[['camera-man','Camera Man / suporte técnico'],['suporte','Técnicos de monitoramento e manutenção']],
    caption:'O Camera Man original trabalha com outro técnico. As telas mostram imagens comuns de serviço, sem uma manifestação de Error ou do clone corrompido.',
    purpose:'A central acompanha fontes autorizadas, recebe alertas e preserva os registros. Também lida com câmera desalinhada, cabo ruim e equipamento que resolveu falhar no pior horário. A ausência de imagem é anotada como ausência de imagem.',
    spaces:[
      ['Consoles de serviço','Visualização dos circuitos liberados e atendimento a alertas. Cada fonte tem identificação e condição de uso.'],
      ['Arquivo audiovisual','Cópias de trabalho, registros originais disponíveis e controle de procedência. Lacunas e interrupções acompanham o arquivo.'],
      ['Bancada técnica','Peças de reposição, conferência de cabos e manutenção de equipamentos comuns. Terminais anômalos não são ligados aqui para “ver se funciona”.']
    ],
    routine:[
      ['Receber o plantão','Confere alertas ativos, equipamentos fora de serviço e fontes que exigem acesso especial.'],
      ['Verificar o sinal','Compara o funcionamento com o esperado e chama manutenção quando necessário. Uma tela estável ainda pode mostrar uma imagem incompleta.'],
      ['Preservar o registro','Guarda os trechos com sua procedência. Um depoimento posterior permanece identificado como depoimento.'],
      ['Passar a ocorrência','Encaminha alertas à equipe responsável e registra o que foi conferido. O trabalho técnico não substitui a conclusão científica.']
    ],
    access:'Funcionários de suporte e pessoas autorizadas para a tarefa. Quartos e banheiros dos residentes aliados não recebem vigilância de rotina por esta central.',
    boundary:'Camera Man é funcionário técnico, sem onisciência ou visão através de paredes. O original concluiu a recuperação do INC-034 e retomou o plantão; ele não é o clone hostil.',
    response:'Uma fonte suspeita é tratada conforme seu protocolo, com encaminhamento à equipe competente. Q-404 e E-005 mantêm seus isolamentos próprios e não integram um mural comum de vídeo.',
    aside:'“Tá gravado” só entra na conversa depois da conferência. Às vezes a resposta correta é “essa câmera estava em manutenção”.',
    links:[['camera-man','Ficha do Camera Man'],['scp-0404','Quarentena do clone'],['scp-005','Isolamento experimental de Error'],['inc-034','Primeira exposição'],['cron-034','O homem que perdeu a resolução']],
    map:[675,80,270,120]
  },
  {
    id:'operacoes',name:'Prontidão e Apoio Operacional',short:'Prontidão',image:'br67-ala-operacoes.webp',accent:'#8a9977',
    role:'Conferência de equipamento, passagem de ordens e a parte da missão que começa na bancada.',
    people:[['resenhinhos','Resenhinhos / força padrão'],['ftms','Comandos das forças-tarefa'],['fundacao','Logística e Contenção e Engenharia']],
    caption:'Quatro Resenhinhos no traje Plantão Eterno conferem equipamento com apoio técnico. Rostos militares continuam totalmente cobertos.',
    purpose:'A ala organiza preparação, recepção e apoio às equipes. O material é conferido por função, as ordens são passadas pelo comando designado e o que volta danificado recebe inspeção. O espaço atende à rotina operacional; não mantém todas as forças de elite de prontidão permanente para qualquer problema.',
    spaces:[
      ['Baias de conferência','Casos de campo, rádios, proteção, iluminação e recursos de atendimento. O checklist acompanha quem recebeu cada item.'],
      ['Sala de passagem','Objetivo, equipe, responsável e condições de retorno. Requisitos científicos e comando tático são registrados como responsabilidades diferentes.'],
      ['Manutenção e recepção','Equipamento comum segue à oficina; material suspeito recebe encaminhamento próprio. Um retorno de campo não libera automaticamente pessoas ou amostras para a circulação comum.']
    ],
    routine:[
      ['Receber a designação','A equipe confere qual força foi mobilizada e qual é o objetivo autorizado.'],
      ['Conferir a dotação','Cada operador verifica o equipamento de sua função e os recursos de comunicação e retorno.'],
      ['Executar pela cadeia de comando','A ala oferece apoio. As manobras em campo pertencem ao comandante da missão.'],
      ['Fechar o retorno','Contabiliza pessoas e material, encaminha atendimento e manutenção e preserva os relatos para revisão.']
    ],
    access:'Equipes em serviço, comando, logística e técnicos designados. O arsenal e os equipamentos especiais mantêm autorizações próprias.',
    boundary:'Os Resenhinhos usam poderio convencional um pouco acima da média. O Décimo sustenta campanhas de elite; o Pacto reúne exatamente cinco integrantes e concentra impacto breve. Os GOYS têm emprego expedicionário. Argatha continua um posto individual de contenção.',
    response:'Falha de equipamento, pessoa ausente ou material de risco é encaminhado ao responsável sem encerrar a conferência por pressa. A oficina não declara uma amostra anômala segura por conseguir abrir a maleta.',
    aside:'O campo “voltou inteiro?” foi desdobrado em pessoa, armadura e rádio. O copo não teve a mesma sorte.',
    links:[['resenhinhos','Plantão Eterno'],['mtf-10','Décimo'],['mtf-13','Pacto'],['mtf-04','GOYS'],['soldado-argatha','Argatha'],['inc-070','Revisão da campanha na ilha']],
    map:[55,380,275,120]
  },
  {
    id:'convivencia',name:'Convivência e Serviços',short:'Convivência',image:'br67-ala-convivencia.webp',accent:'#b09667',
    role:'Refeitório, pausas de turno e funcionários tentando terminar uma conversa.',
    people:[['pessoal','Funcionários e equipes de serviço'],['dr-bovas','Dr. Bovas'],['dr-joana','Dra. Joana'],['scp-666','Nex / residente aliado'],['scp-8080','Ferro-Vivo / residente aliado']],
    caption:'Bovas e Joana conversam no refeitório enquanto funcionários usam os serviços do turno. É uma cena ilustrativa de convivência, sem novo incidente associado.',
    purpose:'A instalação também precisa alimentar equipes, receber turnos e oferecer áreas comuns para quem mora ou trabalha ali. É o espaço em que o relatório pode continuar na mesa do café, embora o colega já tenha tentado mudar de assunto duas vezes.',
    spaces:[
      ['Refeitório e copa','Refeições de serviço, mesas de pausa e armazenamento identificado. A SCP-1717 ocupa um nicho reservado do refeitório, sob acesso restrito; marmitas pessoais ficam na geladeira comum. O material anômalo segue para análise, sem entrar na cozinha.'],
      ['Sala de convivência','Avisos, descanso entre tarefas e encontros autorizados. Moradores aliados usam as áreas comuns compatíveis com suas credenciais.'],
      ['Serviços do turno','Apoio de alimentação, limpeza, estoque e circulação. As rotas precisam funcionar para pessoas com porte e necessidades diferentes.']
    ],
    routine:[
      ['Passar o turno','A equipe guarda o material de trabalho e mantém sob responsabilidade o que ainda exige acompanhamento.'],
      ['Usar os serviços','Funcionários e residentes autorizados frequentam as áreas comuns liberadas.'],
      ['Respeitar a designação','Um encontro casual não libera consulta a um dossiê, entrada em laboratório ou uso de poder sobre o colega.'],
      ['Voltar ao serviço','As pendências retornam aos responsáveis. A conversa no café não vale como despacho oficial.']
    ],
    access:'Funcionários, visitantes acompanhados quando exigido e residentes aliados nas rotas autorizadas. Nex e Ferro-Vivo não precisam de escolta permanente na convivência liberada.',
    boundary:'Os alojamentos dos aliados são moradias com privacidade e contingências próprias. Os J.J.J. continuam no recinto R-199 com saídas autorizadas; ser Safe não concede circulação irrestrita. O Programa de Desresenha mantém custódia separada.',
    response:'Um problema concreto leva ao atendimento e à resposta aplicável. Piada, discordância ou conversa atravessada não são automaticamente tratados como rebelião de um residente.',
    aside:'O nome no pote ajuda a encontrar o dono. Não altera a classificação de contenção do conteúdo.',
    links:[['cronicas','Cotidianos da Fundação'],['scp-666','Nex e acessos de residente'],['scp-8080','Ferro-Vivo e rotas compatíveis'],['contencao','Alojamentos e unidades'],['scp-199','Recinto dos J.J.J.']],
    map:[365,380,275,120]
  },
  {
    id:'x',name:'Interface da Ala X',short:'Ala X',image:'br67-ala-x.webp',accent:'#c4aa6b',
    role:'Custódia especial, portas fechadas e uma autoridade que não veio de outro país.',
    people:[['dr-sem-nome','Dr. Sem Nome'],['tropa-x','Tropa X'],['fundacao','Apoio de infraestrutura da BR-67']],
    caption:'Dr. Sem Nome e dois integrantes da Tropa X na interface do setor. A imagem mostra circulação e controle de acesso, sem expor a unidade ou sua operação interna.',
    purpose:'Esta é a interface entre a infraestrutura brasileira e a custódia especial estabelecida pela Ala X. Serviços de manutenção, entrega e circulação seguem a compartimentação definida para o setor. O contraste visual é imediato: branco, dourado e arquitetura solene no meio de uma instalação industrial.',
    spaces:[
      ['Recepção técnica','Ponto de entrega e encaminhamento de solicitações de infraestrutura. Um chamado aceito não abre o restante do setor.'],
      ['Corredor compartimentado','Partições e postos da Tropa X separam a interface das áreas de custódia. O acesso depende de autorização específica.'],
      ['Ligação com X-4824','A unidade tem seus próprios registros e procedimentos. A visão de um corredor não permite acompanhar o que acontece do outro lado das portas.']
    ],
    routine:[
      ['Registrar a solicitação','O apoio brasileiro informa o serviço e o responsável pela execução.'],
      ['Conferir a autorização','A custódia especial determina a circulação permitida dentro do setor.'],
      ['Executar o serviço designado','A equipe atua no escopo autorizado, com encaminhamento para o responsável da Ala X.'],
      ['Fechar o atendimento','A entrega ou a manutenção é registrada. Informação interna permanece compartimentada.']
    ],
    access:'Autorização específica da Ala X para suas áreas. A credencial brasileira e o prestígio pessoal de um pesquisador não equivalem a acesso geral.',
    boundary:'A Ala X pertence à Fundação e tem autoridade supranacional; não representa outro país nem se subordina à Central Brasileira. Bovas conserva seu cargo local e Joana sua posição científica. Dr. Sem Nome e a Tropa X mantêm suas atribuições já estabelecidas.',
    response:'Ocorrências na unidade seguem os procedimentos da custódia especial. A BR-67 presta o apoio de infraestrutura previsto, sem assumir automaticamente o comando do setor.',
    aside:'A porta tem acabamento dourado. O chamado de manutenção continua precisando de autorização.',
    links:[['arco-x','A Custódia da Graça'],['scp-4824','Unidade X-4824'],['dr-sem-nome','Dr. Sem Nome'],['tropa-x','Tropa X']],
    map:[675,380,270,120]
  }
];

function installationEscape(value){return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function installationLinks(items){return items.map(([route,label])=>'<a class="file-link" href="#'+route+'">'+installationEscape(label)+'</a>').join(' · ');}
function installationFigure(wing){
  return '<figure class="installation-figure"><img src="'+wing.image+'" width="1536" height="1024" loading="lazy" alt="'+installationEscape(wing.caption)+'"><figcaption>'+wing.caption+'</figcaption></figure>';
}
function installationMap(){
  const rows=[0,1,2,3];
  return '<figure class="installation-map"><div class="installation-map-scroll" tabindex="0" role="region" aria-label="Mapa das onze áreas; em telas pequenas, deslize na horizontal"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 900" role="group" aria-labelledby="br67-map-title br67-map-desc"><title id="br67-map-title">Mapa de consulta das áreas da BR-67</title><desc id="br67-map-desc">Onze alas e bases de preparação. Selecione uma área para abrir sua imagem, planta própria, pessoal e rotina. Esquema de consulta sem escala ou posição física exata.</desc><rect x="1" y="1" width="998" height="898" rx="8" fill="#111f29" stroke="#5e7c8a"/><path d="M28 205V805" fill="none" stroke="#5c7781" stroke-width="9"/>'+rows.map(row=>'<path d="M28 '+(205+200*row)+'H945" stroke="#3b5966" stroke-width="22"/><text x="500" y="'+(211+200*row)+'" text-anchor="middle" fill="#d0dee2" font-size="16" font-family="Arial,sans-serif">CIRCULAÇÃO POR CREDENCIAL</text>').join('')+installationWings.map(wing=>{
    const [x,y,w,h]=wing.map;
    const label=wing.mapLabel||({pesquisa:'Bovas e equipe científica',avaliacao:'Joana e equipe científica',monitoramento:'Camera Man e suporte',operacoes:'Equipes e apoio técnico',convivencia:'Pessoal e residentes',x:'Custódia especial'})[wing.id];
    return '<path d="M'+(x+w/2)+' '+(y+h)+'V'+(y+135)+'" fill="none" stroke="'+wing.accent+'" stroke-width="3" stroke-dasharray="'+(wing.id==='x'?'7 6':'0')+'"/><a href="#ala-'+wing.id+'" aria-label="Abrir área '+installationEscape(wing.name)+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="7" fill="#1b303a" stroke="'+wing.accent+'" stroke-width="2"/><text x="'+(x+18)+'" y="'+(y+43)+'" fill="#eef2ec" font-size="21" font-weight="bold" font-family="Arial,sans-serif">'+wing.short+'</text><text x="'+(x+18)+'" y="'+(y+78)+'" fill="#c0d0d5" font-size="16" font-family="Arial,sans-serif">'+label+'</text></a>';
  }).join('')+'<text x="50" y="865" fill="#b8cbd3" font-size="16" font-family="Arial,sans-serif">CONSULTA SEM ESCALA · CADA ÁREA TEM SUA PLANTA PRÓPRIA NA PÁGINA.</text></svg></div><figcaption>O mapa organiza as alas e bases de preparação. As plantas individuais mostram seus ambientes e a circulação de referência.</figcaption></figure>';
}
function installationCard(wing){
  return '<a class="installation-card" data-no-lightbox href="#ala-'+wing.id+'"><img src="'+wing.image+'" width="1536" height="1024" loading="lazy" alt="'+installationEscape(wing.caption)+'"><div><span class="eyebrow">INSTALAÇÃO BR-67</span><h2>'+wing.name+'</h2><p>'+wing.role+'</p><span class="file-link">Conhecer a ala</span></div></a>';
}
function installationDirectory(){
  return crumb('INSTITUCIONAL / A INSTALAÇÃO')+'<article class="installation-directory"><div class="eyebrow">INSTALAÇÃO BR-67 / PESSOAS E LUGARES</div><h1>Por dentro da BR-67.</h1><p class="intro">Entre uma operação e um relatório, tem gente mantendo as câmeras ligadas, preparando a bancada e tentando achar o próprio pote na geladeira.</p>'+installationFigure(installationWings.find(w=>w.id==='convivencia'))+
    '<h2>Conheça os setores</h2><p>As alas e bases de preparação mostram a rotina do pessoal, os espaços e as equipes. Cada página tem imagem, planta própria, equipamentos e regras de circulação.</p>'+installationMap()+installationRoster()+'<h2>Imagens e plantas de cada área</h2><div class="installation-grid">'+installationWings.map(installationCard).join('')+'</div>'+
    '<section class="installation-access"><h2>A mesma instalação, acessos diferentes</h2><div class="installation-notes"><div><h3>Trabalho e credencial</h3><p>O cargo define a responsabilidade. O acesso depende da função, da tarefa e da área autorizada. Um pesquisador pode precisar de apoio técnico; um soldado pode precisar de autorização para consultar o arquivo.</p></div><div><h3>Moradia e custódia</h3><p>Nex e Ferro-Vivo vivem em alojamentos de aliados e usam áreas comuns autorizadas. Outros SCPs seguem os regimes de suas unidades. O Programa de Desresenha mantém custódia própria.</p></div><div><h3>Serviços de apoio</h3><p>Medicina, engenharia, logística, administração e segurança sustentam a rotina. O guia apresenta alas e bases de trabalho dentro dessa estrutura, sem transformar cada sala em um novo departamento.</p></div><div><h3>Custódia especial</h3><p>A Ala X tem autoridade e acesso próprios. Sua interface fica na instalação; isso não a transforma numa divisão subordinada à direção brasileira.</p></div></div><p>'+installationLinks([['fundacao','Estrutura de autoridade'],['pessoal','Pessoal da Fundação'],['contencao','Unidades e alojamentos'],['classe-d','Programa de Desresenha']])+'</p></section>'+
    '<h2>Fora da instalação principal</h2><p>A Fundação também acompanha estruturas que não cabem nos corredores da BR-67. Elas conservam suas próprias áreas, condições e procedimentos.</p><div class="installation-external"><a href="#scp-0808"><h3>Projeto Horizonte</h3><p>Oceano artificial H-808 e sua instalação externa.</p></a><a href="#scp-0707"><h3>Ilha da Carcaça Viva</h3><p>Cerco territorial parcial Z-707; interior ainda ativo.</p></a><a href="#scp-0303"><h3>A Obra que Entrega Amanhã</h3><p>Terreno isolado P-303, com exploração por máquinas.</p></a></div>'+
    '<p class="installation-source-note">As imagens são cenas ilustrativas da rotina ficcional. Não registram novos incidentes, transferências de SCPs ou mudanças nos protocolos existentes.</p><div class="document-end">FIM DO GUIA / BR-67 · <a href="#fundacao">ESTRUTURA DA FUNDAÇÃO</a></div></article>';
}
function installationWing(route){
  const wing=installationWings.find(item=>'ala-'+item.id===route);
  if(!wing)return installationDirectory();
  return crumb('INSTALAÇÃO BR-67 / '+wing.name.toUpperCase())+'<article class="installation-dossier"><div class="eyebrow">GUIA DE SETOR / INSTALAÇÃO BR-67</div><h1>'+wing.name+'</h1><p class="intro">'+wing.role+'</p><p>'+installationLinks(wing.people)+'</p><p><button type="button" class="button" data-installation-plan="planta-'+wing.id+'">Ver planta desta área</button></p>'+installationFigure(wing)+installationPlan(wing.id)+
    '<h2>O que acontece aqui</h2><p>'+wing.purpose+'</p><h2>Espaços e equipamentos</h2><div class="installation-notes">'+wing.spaces.map(([title,text])=>'<section><h3>'+title+'</h3><p>'+text+'</p></section>').join('')+'</div>'+
    '<h2>Um turno na ala</h2><ol class="installation-routine">'+wing.routine.map(([title,text])=>'<li><h3>'+title+'</h3><p>'+text+'</p></li>').join('')+'</ol>'+
    '<section class="installation-access"><h2>Quem pode circular</h2><p>'+wing.access+'</p><h3>Responsabilidades</h3><p>'+wing.boundary+'</p><h3>Quando algo sai da rotina</h3><p>'+wing.response+'</p></section><div class="installation-aside" role="note"><p>'+wing.aside+'</p></div>'+
    '<h2>Arquivos relacionados</h2><p>'+installationLinks(wing.links)+'</p><p class="installation-return"><a class="button" href="#instalacao">Ver todas as alas</a></p><div class="document-end">FIM DO GUIA DE SETOR / BR-67</div></article>';
}
function installationRelated(route){
  const ids={
    'dr-bovas':['pesquisa','convivencia'],
    'dr-joana':['avaliacao','convivencia'],
    'camera-man':['monitoramento'],
    'resenhinhos':['operacoes'],
    'investigador-grilo':['investigacao'],
    'soldado-argatha':['argatha'],
    'mtf-04':['expedicoes'],
    'mtf-10':['decimo'],
    'mtf-13':['pacto'],
    'scp-666':['pacto','convivencia'],
    'scp-8080':['pacto','convivencia'],
    'dr-sem-nome':['x'],
    'tropa-x':['x']
  };
  if(!ids[route])return '';
  return '<section class="entity-conduct"><h2>O trabalho dentro da instalação</h2><p>Conheça os espaços e a rotina do setor no guia da BR-67.</p><p>'+installationLinks(ids[route].map(id=>{const wing=installationWings.find(w=>w.id===id);return ['ala-'+id,wing.name];}))+'</p></section>';
}
function installationFeature(){
  return '<section class="installation-feature"><h2>Conheça a instalação</h2><p>Pesquisa, monitoramento, apoio às tropas e a pausa do café. Um índice do pessoal, imagens e plantas de onze áreas mostram quem mantém a BR-67 funcionando.</p><a class="button" href="#instalacao">Explorar as alas da BR-67</a></section>';
}

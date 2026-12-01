/* SCP-0707: um local com necrofauna. C-0 permanece não identificado. */
const islandRoutes=['scp-0707','ilha-0707-bestiario','ilha-0707-nucleo','ilha-0707-recursos','ilha-0707-parecer','op-0707-01'];
const islandLosses={
  dead:6,wounded:20,missing:2,
  rows:[
    ['MTF-10 / Décimo','5 mortos, 14 feridos e 2 desaparecidos. Os dois desaparecidos não foram somados aos mortos.'],
    ['Resenhinhos / apoio','1 morto e 4 feridos no ataque ao apoio de desembarque.'],
    ['MTF-13 / Pacto','Sino com fratura no antebraço e Mortalha com luxação no ombro: dois feridos novos. Véspera e Nex sem lesão registrada; Nex terminou exausto.'],
    ['Ferro-Vivo','Superaquecimento e avaria no atuador esquerdo. Dano mecânico acompanhado separadamente dos vinte feridos.'],
    ['Material','Duas armaduras Rosacore inutilizadas e equipamento de desembarque perdido. Parte do material voltou para inspeção.'],
    ['Necrofauna','219 registros de neutralização nos setores acompanhados, com possível repetição de corpos. Não representam 219 indivíduos únicos nem extinção de morfotipos.']
  ]
};
function islandLossesHTML(){
  return '<section class="island-losses"><h2>Balanço único da campanha</h2><p><b>6 mortos confirmados · 20 feridos · 2 desaparecidos.</b> Ferro-Vivo teve avaria mecânica adicional. As perdas abaixo pertencem ao mesmo INC-070.</p><div class="cell-notes">'+islandLosses.rows.map(([title,text])=>'<div><h3>'+title+'</h3><p>'+text+'</p></div>').join('')+'</div></section>';
}
const islandPhases=[
  ['H+00 a H+04 / abertura','O Décimo estabeleceu uma área de desembarque e avançou pelos setores acompanhados. Os Resenhinhos organizaram apoio e recepção. O objetivo autorizado era eliminar a necrofauna conhecida e tornar possível ocupar a ilha; captura de amostras era uma tarefa secundária.'],
  ['H+04 a H+09 / terreno conquistado','O batalhão interrompeu contatos pequenos e abriu uma passagem no Vale Branco. A análise anterior permitiu uso limitado de Aurora Rosa e Rosa Corte em placas mineralizadas compatíveis de F02/F05. Carga, saturação e reposição limitaram os ciclos. A assinatura estudada não abrangia C-0.'],
  ['H+09 / a área limpa se move','Novos Cortadores apareceram numa trilha já percorrida. Imagens de dois pontos mostraram fibras reunindo material num local antes imóvel. Nem toda aparição foi filmada desde o início; a equipe separou reconstituição observada de entrada por área sem cobertura.'],
  ['H+09 a H+18 / custo da permanência','Uma Torre deslocou terreno e o colapso local matou três integrantes do Décimo. Dois outros morreram durante a pressão de F08 num flanco. Um Veleiro atingiu o apoio de desembarque, matando um Resenhinho e ferindo quatro. As ocorrências integram as seis mortes, sem vítimas adicionais implícitas.'],
  ['H+18 a H+18:14 / janela do Pacto','A MTF-13 entrou por catorze minutos para romper o bloqueio, recuperar a equipe avançada e permitir a retirada. Véspera marcou a assinatura observada de F08; Ferro-Vivo abriu uma placa mineral compatível com gasto alto; Sino ampliou a abertura e fraturou o antebraço pelo retorno do impacto. Mortalha sustentou seis segundos de fixação local e sofreu luxação no ombro durante a retirada.'],
  ['H+18:14 / retirada do Pacto','A provocação de Nex não fixou foco confiável na necrofauna. Ele manteve comunicação e ajudou a retirar os feridos; não houve controle mental ou marca estável de Deboche. Ferro-Vivo saiu superaquecido, com atuador avariado. O Décimo sustentou o corredor quando o Pacto perdeu sua janela de atuação.'],
  ['H+23 / o centro continua','Registros remotos mostraram a formação parcial C-0, uma sombra muito maior sob a bacia e novos pulsos. Reaparecimentos continuaram nos setores observados. Não foi localizada a extensão completa da formação e nenhuma equipe chegou a identificar ou destruir sua fonte.'],
  ['H+27 / encerramento da campanha','O comando encerrou a tentativa de extermínio e retirou o efetivo localizado, os mortos recebidos e os materiais disponíveis. Dois integrantes do Décimo permaneceram desaparecidos. O balanço registrou seis mortos, vinte feridos, avarias e fracasso de erradicação, com obtenção de amostras.']
];

entityConductProfiles['0707']={
  name:'Ilha da Carcaça Viva',classification:'Keter',
  stance:'Necrofauna hostil / origem da atividade em investigação',
  relationship:'Zona sob cerco e contenção territorial parcial',
  state:'Z-707 ativa; superfície não ocupada, formação C-0 não identificada',
  agency:'As formas atacam aproximações e reaparecem depois de neutralizações locais. A existência de uma consciência que coordene toda a ilha permanece hipótese. Hostilidade da fauna não identifica a natureza ou a intenção de C-0.',
  reason:'Manter a separação exige observação marítima, vigilância dos canais, controle de aproximação e quarentena de materiais. A campanha não encerrou a atividade, e a fonte e os limites de recomposição são desconhecidos. Keter descreve a dificuldade de contenção, não um placar de combate.'
};
containmentUnits['0707']={
  name:'Ilha da Carcaça Viva',title:'Z-707 / Cerco e observação da ilha',
  risk:'Necrofauna móvel, reconstituição local e material de origem desconhecida',
  intro:'O isolamento ocorre na ilha fictícia, em setor brasileiro do Atlântico Sul com coordenadas compartimentadas. A BR-67 administra o arquivo científico; o apoio externo mantém controle de aproximação e uma área de recepção. O cerco é parcial e operacional: não existe uma cela envolvendo o terreno, nem ocupação permanente segura da superfície.',
  points:[
    ['01 / Apoio fora da superfície','Controle, arquivo, atendimento e recepção ficam no apoio externo. A população civil é afastada por cobertura administrativa de interdição marítima. Entradas de missão têm autorização própria.'],
    ['02 / Praia A e desembarque','A área de recepção é conferida antes de cada aproximação. Uma praia usada na missão anterior não é tratada como segura por histórico. F06 já atingiu o apoio.'],
    ['03 / Vales e Trama','A equipe registra passagens, criaturas e redes de fibras mineralizadas chamadas Trama. Setor sem movimento não é declarado esterilizado; cobertura incompleta permanece anotada.'],
    ['04 / Bacia central C-0','Observação remota acompanha apenas o segmento emerso, sinais e sombra. O desenho marca a bacia, não o tamanho ou a anatomia de um organismo. Aproximação depende de missão específica.'],
    ['05 / Costa e retorno','Canais, deriva e embarcações são acompanhados. Material e equipamento recebidos ficam separados até a conferência. Não há população de necrofauna estabelecida fora da zona conhecida nos registros disponíveis.']
  ],
  limit:'O cerco reduz exposição e trânsito. Não interrompe a atividade da ilha, não garante que todos os caminhos costeiros sejam conhecidos e não comprova que C-0 seja a causa. A hipótese de destruição nuclear não é um plano automático de contenção.',
  plans:[
    {code:'A',name:'Cerco de rotina',trigger:'Atividade limitada à zona observada, sem aproximação indevida.',
      lead:'Comando externo da Z-707, observação e apoio dos Resenhinhos.',
      steps:[['Conferir acessos','Acompanhar aproximações, canais e pontos de observação. Relatos civis são separados de contatos verificados.'],['Comparar registros','Confrontar sinais remotos com imagens e lacunas. Um desaparecimento de assinatura não comprova morte.'],['Passar o plantão','Registrar missões em curso, material recebido e alterações da costa ou dos pulsos.']],
      done:'Aproximações sob controle e situação de observação atualizada.',failure:'Contato fora do padrão exige ampliar observação e resposta conforme o risco, sem declarar uma fuga mundial não demonstrada.'},
    {code:'B',name:'Missão autorizada',trigger:'Entrada científica ou operacional com objetivo definido.',
      lead:'Comando da unidade empregada; Pesquisa define requisitos de observação.',
      steps:[['Definir objetivo','Separar coleta, reconhecimento, busca e combate. Uma amostra não autoriza renovar a campanha inteira.'],['Conferir recepção','Preparar apoio e registrar equipamento e pessoas antes da partida. O mapa é um recorte observado.'],['Reavaliar permanência','Saturação, repetição de contatos ou perda de rota exigem decisão de retorno. O Pacto não substitui a sustentação do Décimo.']],
      done:'Equipe e material conferidos no apoio ou ausência registrada por nome operacional reservado.',failure:'Risco crescente aciona C; não prolongar uma incursão de choque como se tivesse reserva de um batalhão.'},
    {code:'C',name:'Retirada e pessoal ausente',trigger:'Perdas, cerco local, esgotamento ou ordem de encerramento.',
      lead:'Comando de campo com apoio de recepção e resgate.',
      steps:[['Priorizar a passagem','Manter a retirada compatível com as condições presentes. Barreiras e fixações têm tempo e carga limitados.'],['Conferir os retornos','Separar ilesos, feridos, mortos confirmados e desaparecidos. A ausência de dois no INC-070 não foi convertida em óbito.'],['Preservar a busca','Conservar últimas posições e avaliar nova missão. Nenhuma busca concluída é presumida pelo fim da campanha.']],
      done:'Recepção encerrada com o balanço real e pendências mantidas.',failure:'Ausência ou rota perdida permanece aberta para investigação. Não atribuir transformação em necrofauna sem evidência.'},
    {code:'D',name:'Material recebido',trigger:'Retorno de amostras, restos, armaduras ou equipamentos.',
      lead:'Contenção e Engenharia, Pesquisa e arquivo de custódia.',
      steps:[['Separar o recebimento','Manter itens em unidades preparadas para inspeção, sem redistribuição para outros SCPs ou arsenais.'],['Registrar o estado','Conferir origem, sinais e alterações. Inatividade de uma pequena amostra não demonstra esterilidade de todo o material.'],['Limitar o estudo','Ensaios de materiais não homologam cura, arma, armadura ou fonte infinita de energia.']],
      done:'Itens identificados e mantidos sob estudo ou descarte autorizado.',failure:'Reação inesperada suspende a manipulação e exige resposta própria. Não existe novo surto externo confirmado nesta atualização.'},
    {code:'E',name:'Mudança em C-0',trigger:'Alteração de sinais, segmento emerso ou sombra central.',
      lead:'Observação externa e direção científica; decisão estratégica pela autoridade competente.',
      steps:[['Confirmar a mudança','Usar fontes e momentos distintos. Perspectiva, névoa e água podem alterar a leitura do tamanho.'],['Afastar a aproximação','Reavaliar missões e manter equipe fora da zona de incerteza. Não transformar uma hipótese de núcleo em alvo identificado.'],['Rever o parecer','Atualizar contenção e proposta estratégica com os dados disponíveis. O parecer N-0707 continua sem emprego nuclear.']],
      done:'Mudança descrita ou suspeita mantida com limites claros.',failure:'Dados insuficientes não autorizam declarar C-0 destruído, acordado por completo ou responsável por todo efeito.'}
  ]
};

const islandIncident={
  id:'INC-070',title:'A segunda extinção falhou',scope:'externo',severity:'desastroso',
  location:'Ilha fictícia da Carcaça Viva / Z-707 / setor brasileiro do Atlântico Sul',
  period:'Após o INC-069 e preparação do cerco / campanha de 27 horas',
  status:'ENCERRADO / ERRADICAÇÃO NÃO OBTIDA, CERCO MANTIDO',
  people:[['MTF-10 / Décimo','mtf-10'],['MTF-13 / Pacto','mtf-13'],['Resenhinhos / apoio','resenhinhos'],['Nex','scp-666'],['Ferro-Vivo','scp-8080'],['Bovas / análise externa','dr-bovas'],['Joana / avaliação externa','dr-joana'],['Camera Man / arquivo','camera-man'],['SCP-0707','scp-0707']],
  summary:'A Operação Segunda Extinção empregou o Décimo e uma incursão curta do Pacto, com apoio dos Resenhinhos, para eliminar a necrofauna e estabelecer ocupação. Houve neutralizações e avanço inicial, mas criaturas continuaram aparecendo e foi observada reconstituição local. Após 27 horas, a campanha terminou sem erradicação.',
  conflict:'A força podia destruir contatos e abrir corredores; não conseguia impedir que a ilha voltasse a apresentar atividade. Manter terreno limpo consumia pessoas, carga e tempo. O centro permanecia sem identificação suficiente para ser tratado como fonte neutralizável.',
  sequence:islandPhases.map(([title,text])=>title+': '+text).join('\n\n'),
  impacts:[
    '6 mortos confirmados, 20 feridos e 2 desaparecidos. As ausências não integram o número de mortos.',
    'Décimo: 5 mortos, 14 feridos e 2 desaparecidos. Resenhinhos: 1 morto e 4 feridos.',
    'Pacto: Sino e Mortalha feridos; Ferro-Vivo com avaria mecânica e superaquecimento. Nex exausto sem lesão registrada; Véspera sem lesão registrada.',
    'Duas Rosacore inutilizadas e equipamento de desembarque perdido. Três famílias de materiais recuperadas para estudo.',
    '219 registros de neutralização nos setores acompanhados, com possibilidade de repetição de corpos; não é contagem de indivíduos únicos.'
  ],
  demonstration:'Equipamentos e poderes limitados interromperam contatos locais e permitiram retirada. Não foi obtida esterilização da ilha. Pulsos e reaparecimentos sustentam a investigação de C-0, sem demonstrar causalidade ou identidade.',
  dialogue:[['Rosa-01','O setor estava limpo. Confirma o horário da primeira passagem.'],['Arquivo externo','Horário confirmado. A cobertura entre os dois pontos tem lacuna.'],['Nex','Tentei a cantada. Esse bonitão não acusou nem o recebimento.'],['Véspera','Sem marca confiável. Ajuda na retirada.'],['Mortalha','Seis segundos. Esse é o espaço que temos.'],['Comando','Encerrar a tentativa de erradicação. Conferir o retorno e manter o cerco.']],
  outcome:'A Fundação retirou o efetivo localizado e manteve a Z-707. Seis mortes e vinte ferimentos foram confirmados; dois integrantes do Décimo permaneceram desaparecidos. O Pacto saiu após sua janela curta, com os limites e danos registrados. A necrofauna continuou ativa, e C-0 permaneceu não identificado. O parecer posterior considerou uma proposta nuclear inviável nas condições conhecidas; nenhum emprego ocorreu.'
};
incidentReports.push(islandIncident);

const islandContact={
  id:'0707',code:'PC-0707',name:'Ilha da Carcaça Viva',title:'O movimento sob a copa',
  isLocation:true,admissionTitle:'Reconhecimento e estabelecimento do cerco',admissionLabel:'Contenção territorial parcial',
  mode:'Descoberta de local e cerco',when:'Após o INC-069 / antes da Operação Segunda Extinção',
  place:'Ilha fictícia em setor brasileiro do Atlântico Sul / coordenadas compartimentadas',
  image:'scp-0707-ilha.webp',
  people:[['Resenhinhos / apoio externo','resenhinhos'],['Décimo / avaliação operacional','mtf-10'],['Bovas','dr-bovas'],['Camera Man','camera-man'],['Contenção e Engenharia','fundacao']],
  summary:'Relatos de grandes formas em uma ilha isolada levaram a reconhecimento remoto. A observação confirmou necrofauna e redes de material mineralizado. Uma primeira peça inerte permitiu estudo limitado antes da campanha.',
  arrival:'A Fundação estabeleceu apoio externo e controle de aproximação. A ilha não foi transferida à BR-67; sua superfície permaneceu sem ocupação permanente segura.',
  result:'Cerco parcial preparado, sem morte ou ferimento humano nesta etapa. As perdas da campanha posterior pertencem ao INC-070.',
  discovery:[
    'Registros distantes mostravam movimento incompatível com a fauna comum esperada no cenário fictício. O reconhecimento aéreo localizou formas dinossaurianas alteradas e caminhos claros sob a vegetação.',
    'A observação da costa e da bacia central trouxe um segmento emerso de formação desconhecida. A extensão na sombra permaneceu incerta. Não se identificou um corpo completo ou uma causa comprovada para as criaturas.'
  ],
  contact:[
    'A aproximação inicial usou observação remota e equipamento de coleta na margem. Não houve entrevista com a ilha ou fala atribuída às criaturas. Uma peça mineralizada sem atividade visível foi separada para análise.',
    'O estudo dessa peça delimitou respostas compatíveis de algumas placas. Isso ajudou a escolher aplicações de equipamentos na campanha, sem fornecer domínio da fauna inteira ou uma assinatura de C-0.'
  ],
  stages:[['Restringir a aproximação','Manter civis e navegação não autorizada afastados enquanto o reconhecimento conferia costa, sinais e grandes formas.'],['Preparar apoio externo','Organizar observação, recepção e retorno sem declarar uma praia permanentemente segura.'],['Catalogar por observação','Separar silhuetas e comportamentos. O bestiário foi ampliado com os registros da campanha, não concluído integralmente antes dela.'],['Submeter a campanha','A direção estratégica autorizou a tentativa operacional. O comando do Décimo conduziu o esforço prolongado, e Véspera manteve o comando de campo do Pacto na incursão curta.']],
  dialogue:[['Observação','Há uma forma acima das copas.'],['Bovas','Conservem a escala e o ângulo. Não chamem de corpo inteiro.'],['Comando','O apoio permanece fora da superfície até a liberação da missão.']],
  aftermath:['O cerco preparou a entrada, mas não estabilizou a atividade interna. A campanha posterior fracassou em erradicar a fauna e deixou as perdas registradas no INC-070.','As três famílias de recursos recuperadas durante a operação continuam em estudo. A hipótese principal liga a atividade à formação central, com identidade e mecanismo ainda desconhecidos.'],
  lessons:['Um catálogo de formas não é uma população contada.','O isolamento externo não impede reconstituição interna.','Compatibilidade de uma placa não identifica o centro da ilha.'],
  followups:[['inc-070','Campanha e perdas'],['op-0707-01','Operação Segunda Extinção'],['ilha-0707-bestiario','Catálogo'],['ilha-0707-nucleo','Formação central']],
  staff:['dr-bovas','resenhinhos','camera-man']
};
firstContactRecords.push(islandContact);firstContactById['0707']=islandContact;

const islandResources=[
  ['R-01 / Osso laminado','Placas minerais em camadas, encontradas na carapaça e em depósitos ligados à Trama.','Interesse em materiais que distribuam impacto e revelem como as placas são recompostas.','Peças pequenas foram recebidas sem recomposição espontânea observada. Nenhuma armadura ou arma nova foi homologada.'],
  ['R-02 / Resina de junta','Massa translúcida junto de conexões entre placas e fibras.','Interesse em vedação e ligação de superfícies danificadas.','O comportamento observado é de material do sistema local. Não é cura, regeneração humana ou tratamento autorizado.'],
  ['R-03 / Nódulo de pulso','Pequenos nódulos associados a trechos da Trama com sinais periódicos.','Possível utilidade na leitura da atividade da ilha e comparação com C-0.','A resposta diminuiu fora do ambiente de origem. Isso não comprova uma fonte infinita de energia nem causalidade de C-0.']
];

function islandCard(){
  return '<a class="file-card" href="#scp-0707"><div class="file-photo"><img src="scp-0707-ilha.webp" alt="Ilha da Carcaça Viva, com mata, canais e bacia central sob névoa" loading="lazy"></div><div class="card-body"><div class="card-id">SCP-0707 / LOCAL E NECROFAUNA</div><h2>Ilha da Carcaça Viva</h2><span class="tag red">KETER</span> <span class="tag">CERCO PARCIAL</span><p>Oito formas catalogadas. Uma campanha encerrada. A ilha continuou se movendo.</p><span class="file-link">ABRIR DOSSIÊ COMPLETO</span></div></a>';
}
function islandContainment(showPhoto=true){
  const u=containmentUnits['0707'];
  return '<section class="containment-unit" id="cela-0707"><div class="eyebrow">Z-707 / ÁREA EXTERNA / CONTENÇÃO PARCIAL</div><h2>'+u.title+'</h2><p>'+u.intro+'</p>'+
    (showPhoto?islandFigure('scp-0707-ilha.webp','Vista aérea ilustrativa da ilha cercada por observação externa','ÁREA DE CONTENÇÃO / O cerco controla aproximação; não representa ocupação ou neutralização do interior.'):'')+
    '<figure class="cell-plate"><img src="cela-0707.svg" width="1200" height="800" loading="lazy" alt="Mapa conceitual da Z-707 com apoio externo, Praia A, Vale Branco, canais e bacia central C-0"><figcaption>MAPA CONCEITUAL / Sem escala ou coordenadas operacionais. A área de C-0 não mostra a anatomia da formação.</figcaption></figure><div class="cell-notes">'+u.points.map(([title,text])=>'<div><h3>'+title+'</h3><p>'+text+'</p></div>').join('')+'</div><div class="warning"><b>LIMITE:</b> '+u.limit+'</div>'+containmentPlans('0707')+'<p>'+islandLinks([['scp-0707','Dossiê'],['ilha-0707-parecer','Parecer sobre destruição integral'],['contencao','Áreas de contenção']])+'</p></section>';
}
function islandCenterPage(){
  return crumb('SCP-0707 / C-0')+'<article class="island-dossier"><div class="eyebrow">FORMAÇÃO CENTRAL / IDENTIDADE NÃO ESTABELECIDA</div><h1>O que faz sombra no centro</h1><p class="intro">Um segmento aparece acima da água. A sombra sugere algo muito maior, cuja extensão não foi medida.</p>'+
    islandFigure('scp-0707-centro.webp','Segmento curvo não identificado emerge da bacia, sobre uma sombra gigantesca parcialmente oculta na água','RECONSTITUIÇÃO / A imagem preserva a observação parcial. Não revela um corpo completo, rosto ou espécie.')+
    '<h2>O que foi registrado</h2>'+islandParagraphs(['A formação C-0 fica na bacia central. Só um arco de material em placas e partes adjacentes foram observados com clareza. Água, névoa, perspectiva e ausência de cobertura impedem delimitar o todo.','A sombra muda entre registros. Há sinais periódicos e vibração no mesmo intervalo de atividade da Trama. A campanha não identificou a origem de cada sinal nem chegou ao centro para confirmar uma anatomia.','C-0 não recebeu classificação de espécie e não é F07 Torre ou F08 Rei-Vazio. Nenhuma forma catalogada explica, por si, a extensão sugerida na bacia.'])+
    '<h2>Hipótese principal</h2><section class="entity-conduct"><h3>C-0 sustenta a atividade da ilha</h3><p>A interpretação mais aceita na pesquisa é que C-0 mantém ou coordena o sistema que recompõe a Trama e a necrofauna. Nesse modelo, eliminar corpos locais remove manifestações, enquanto a fonte permanece ativa.</p><p><b>Base:</b> associação temporal entre pulsos, atividade das fibras e reaparecimentos; continuidade visual de alguns depósitos em direção à bacia; permanência da atividade após neutralizações.</p><p><b>Limite:</b> correlação não demonstrou a causa. Os dados não confirmam um cérebro, uma espécie, uma origem extraterrestre ou uma consciência única.</p></section>'+
    '<h2>Outras leituras ainda abertas</h2><p>C-0 pode ser apenas uma parte de um sistema maior sob o terreno. Também se considera que receba sinais em vez de produzi-los. Nenhuma equipe retirou uma amostra que represente o conjunto inteiro.</p><h2>O que a campanha não resolveu</h2><p>Não há identificação do corpo, medida total, morte, despertar completo ou controle do centro. O objetivo de erradicar a superfície fracassou antes de essas perguntas serem respondidas.</p><p>'+islandLinks([['ilha-0707-parecer','Por que a proposta nuclear não avançou'],['ilha-0707-recursos','Materiais recuperados'],['inc-070','Campanha'],['scp-0707','Dossiê principal']])+'</p><div class="document-end">FIM DA NOTA / C-0</div></article>';
}
function islandResourcesPage(){
  return crumb('SCP-0707 / RECURSOS')+'<article class="island-dossier"><div class="eyebrow">PESQUISA DE MATERIAIS / APLICAÇÕES NÃO HOMOLOGADAS</div><h1>O que voltou da ilha</h1><p class="intro">Três famílias de amostras, interesse estratégico e um risco que ainda acompanha o material.</p>'+
    islandFigure('scp-0707-recursos.webp','Três conjuntos selados: osso laminado, resina de junta e nódulos de pulso','PRANCHA DE AMOSTRAS / Reconstituição ilustrativa de materiais sob estudo, sem aplicação em pessoas ou equipamento já aprovado.')+
    '<div class="island-materials">'+islandResources.map(([name,what,interest,limit])=>'<section class="entity-conduct"><h2>'+name+'</h2><p><b>Descrição:</b> '+what+'</p><p><b>Interesse:</b> '+interest+'</p><p><b>Estado do estudo:</b> '+limit+'</p></section>').join('')+'</div><h2>Por que a direção quer preservar o acesso</h2><p>A recomposição de placas, as ligações entre tecidos e os sinais locais podem fornecer materiais e instrumentos úteis. Esse interesse contribuiu para manter o cerco e estudar a ilha depois do fracasso militar. Não apagou as perdas nem produziu tecnologia pronta.</p><p>Os materiais não foram fornecidos a outros SCPs, não substituíram as armaduras atuais e não foram associados ao fluido de SCP-4824 ou ao Demiurgo. O arquivo não registra ensaio em Classes D nesta atualização.</p><p>'+islandLinks([['ilha-0707-parecer','Parecer estratégico'],['ilha-0707-nucleo','Hipótese sobre C-0'],['scp-0707','Dossiê']])+'</p><div class="document-end">FIM DO INVENTÁRIO / SCP-0707</div></article>';
}
function islandNuclearPage(){
  return crumb('SCP-0707 / N-0707')+'<article class="island-dossier"><div class="eyebrow">PARECER ESTRATÉGICO / PROPOSTA NÃO EXECUTADA</div><h1>Destruir a ilha?</h1><span class="tag red">INVIÁVEL NAS CONDIÇÕES CONHECIDAS</span><p class="intro">Depois da campanha, uma proposta de destruição nuclear foi levada à avaliação. Ela não se tornou uma ordem de emprego.</p><h2>O problema que a proposta pretendia resolver</h2><p>A necrofauna continuava aparecendo apesar das neutralizações e do custo humano. A proposta buscava encerrar o ambiente inteiro, em vez de repetir uma campanha de superfície.</p><h2>Razões do indeferimento</h2><div class="cell-notes"><div><h3>Fonte sem extensão conhecida</h3><p>Destruir a superfície não demonstraria eliminar C-0 ou as estruturas abaixo da ilha. A formação não está identificada como um alvo integral.</p></div><div><h3>Risco de dispersão</h3><p>A ruptura do terreno poderia espalhar material de comportamento desconhecido para o mar. É uma hipótese de risco considerada na decisão, não um desastre já observado.</p></div><div><h3>Recursos ainda em estudo</h3><p>Osso laminado, resina e nódulos têm interesse estratégico. A direção não quis encerrar a investigação sem compreender o sistema. Esse interesse não foi apresentado como garantia de segurança.</p></div><div><h3>Ausência de resultado verificável</h3><p>Os dados não permitem assegurar que a ação acabaria com a atividade, em vez de perder o território que hoje ajuda a delimitar o problema.</p></div></div><h2>Posições registradas</h2><blockquote><p><b>Comando de campo:</b> Repetir a campanha inteira nas mesmas condições repete o custo, não demonstra erradicação.</p><p><b>Bovas:</b> Temos amostras e sinais. Ainda não temos a extensão da fonte.</p><p><b>Joana:</b> Mais destruição não substitui a identificação do que está sendo atingido.</p><p><b>Despacho estratégico:</b> Manter cerco e observação. Proposta de emprego não autorizada.</p></blockquote><p>Não houve detonação, preparação operacional de arma ou entrega de capacidade nuclear à BR-67 neste registro. O documento trata de uma hipótese estratégica da ficção, mantida sob avaliação da autoridade competente.</p><p>'+islandLinks([['ilha-0707-nucleo','A incerteza em C-0'],['ilha-0707-recursos','Interesse nos materiais'],['inc-070','Perdas da campanha'],['scp-0707','Dossiê']])+'</p><div class="document-end">FIM DO PARECER / N-0707</div></article>';
}

function islandOperationPage(){
  return crumb('OPERAÇÕES / OP-0707-01')+'<article class="island-dossier"><div class="eyebrow">OP-0707-01 / INC-070 / CAMPANHA DE 27 HORAS</div><h1>Operação Segunda Extinção</h1><span class="tag red">ERRADICAÇÃO NÃO OBTIDA</span><p class="intro">O Décimo abriu terreno. O Pacto recuperou uma janela. A ilha continuou apresentando atividade.</p>'+
    islandFigure('scp-0707-combate.webp','O Décimo em armaduras rosas e os cinco membros do Pacto durante a retirada diante da necrofauna','RECONSTITUIÇÃO DE COMBATE / As duas elites têm papéis diferentes. A imagem não representa uma vitória sobre C-0.')+
    '<h2>Objetivo e cadeia de comando</h2><p>A tentativa autorizada buscava eliminar a necrofauna observada e estabelecer ocupação. O comando do Décimo dirigiu a campanha prolongada; Véspera conduziu a ação curta dos cinco membros do Pacto. Os Resenhinhos sustentaram desembarque, recepção e apoio. Bovas e Joana trabalharam na avaliação externa; Camera Man preservou os registros disponíveis.</p><p>Foram empregadas as principais forças de elite brasileiras disponíveis para a operação. A missão não transferiu à BR-67 comando sobre a Ala X, nem mobilizou esse destacamento supranacional.</p>'+
    '<h2>O que cada força fez</h2><div class="cell-notes"><div><h3>Décimo / sustentação</h3><p>Proteção, avanço, análise de alvos compatíveis, Rosacore e transporte. Aurora Rosa e Rosa Corte abriram estruturas analisadas; a rede e as reservas sustentaram retirada. Saturação e perda de duas armaduras reduziram a capacidade disponível.</p></div><div><h3>Pacto / impacto curto</h3><p>Véspera marcou a assinatura presente, Ferro-Vivo e Sino abriram o obstáculo e Mortalha fixou um contato por seis segundos. Nex não obteve marca confiável e atuou na comunicação e retirada. A equipe permaneceu em ação por catorze minutos.</p></div><div><h3>Resenhinhos / apoio</h3><p>Conferência de retorno, recepção e apoio convencional. O ataque de F06 ao desembarque matou um integrante e feriu quatro. A dotação comum não virou equipamento sobrenatural por participar da campanha.</p></div><div><h3>Pesquisa / leitura</h3><p>A avaliação delimitou aplicações dos equipamentos e recolheu três famílias de material. Não identificou uma fraqueza universal, um núcleo exposto ou o corpo completo de C-0.</p></div></div>'+
    '<h2>Sequência da campanha</h2><div class="combat-sequence">'+islandPhases.map(([title,text])=>'<section class="combat-beat"><h3>'+title+'</h3><p>'+text+'</p></section>').join('')+'</div>'+islandLossesHTML()+
    '<h2>Por que o extermínio fracassou</h2>'+islandParagraphs(['A campanha tratou contatos presentes na superfície. Novos corpos apareceram por áreas sem cobertura e houve reconstituição observada em trechos acompanhados. Eliminar um grupo não encerrou o sistema local.','A reserva de equipamento diminuía enquanto o terreno precisava ser conferido outra vez. Quando a ação do Pacto abriu espaço, seu objetivo prático já era retirar a equipe avançada, não resolver a fonte da ilha.','C-0 permaneceu fora de identificação suficiente. Associar seus sinais ao reaparecimento é a principal hipótese de pesquisa; a campanha não demonstrou como interromper essa relação.'])+
    '<p>'+islandLinks([['inc-070','Relatório oficial'],['cron-0707-001','Crônica da campanha'],['ent-0707-01','Debrief do comando'],['ilha-0707-parecer','Parecer posterior'],['scp-0707','Dossiê']])+'</p><div class="document-end">FIM DA OPERAÇÃO / OP-0707-01</div></article>';
}
function islandDossier(){
  return crumb('ANOMALIAS / SCP-0707 / LOCAL')+'<article class="island-dossier"><div class="eyebrow">SCP-0707 / LOCAL E NECROFAUNA SAURIANA</div><h1>Ilha da Carcaça Viva</h1><span class="tag red">KETER</span> <span class="tag">CERCO PARCIAL / INTERIOR ATIVO</span><p class="intro">A Fundação enviou suas elites para encerrar a ilha. Ao fim de vinte e sete horas, a ilha ainda tinha movimento.</p><div class="detail-list"><b>Local:</b> cenário fictício no Atlântico Sul brasileiro; coordenadas compartimentadas.<br><b>Estado:</b> contenção territorial parcial na Z-707.<br><b>Catálogo:</b> onze morfotipos de campo; população total desconhecida.<br><b>Centro:</b> formação C-0 não identificada.<br><b>Campanha de erradicação:</b> fracassada no INC-070.<br><b>Incursão posterior:</b> GOYS resgatados no INC-071; gruta ativa.</div>'+
    islandFigure('scp-0707-ilha.webp','Ilha de mata e rocha escura com canais e bacia central cobertos de névoa','VISTA GERAL / Reconstituição ilustrativa. Não há cidade civil ou território real identificado por esta imagem.')+
    conductNote('0707')+
    '<nav class="island-nav" aria-label="Documentos da ilha">'+islandLinks([['ilha-0707-bestiario','Bestiário'],['ilha-0707-caverna','Contramaré / INC-071'],['op-0707-01','Campanha'],['ilha-0707-nucleo','C-0'],['ilha-0707-recursos','Recursos'],['ilha-0707-parecer','Proposta nuclear'],['cron-0707-001','Crônica']])+'</nav>'+
    '<h2>01 / Descrição</h2>'+islandParagraphs(['SCP-0707 designa uma ilha fictícia, sua rede de fibras mineralizadas e a necrofauna que ocupa o terreno. As criaturas lembram dinossauros mortos e recompostos: placas, ossos alterados e fibras escuras mantêm corpos cuja configuração não corresponde a um animal saudável.','A mata, os afloramentos e as carcaças contêm trechos de uma rede chamada Trama pela equipe. Parte do material continua em atividade depois de danos locais. A forma como essa rede se relaciona com cada criatura está em estudo.','A ilha não desapareceu ou mudou de posição. O problema de contenção é manter a separação de fauna e material móveis enquanto a atividade interna continua. O cerco não equivale a controle completo da superfície.'])+
    '<h2>02 / O que volta depois do combate</h2>'+islandParagraphs(['Foram observadas fibras reunindo material e retomada de movimento num trecho antes imóvel. Outras aparições ocorreram entre pontos sem cobertura contínua. O arquivo mantém essa diferença: reconstituição registrada, trânsito não visto e novos corpos não são automaticamente a mesma coisa.','Não foi medida uma população infinita. O resultado operacional é claro: os contatos neutralizados não cessaram os reaparecimentos durante a campanha. A contagem de 219 neutralizações contém possível repetição e não demonstra indivíduos únicos.','A hipótese mais aceita relaciona os pulsos de C-0 à sustentação da Trama e da necrofauna. A fonte, o mecanismo e a existência de uma consciência dirigente continuam desconhecidos.'])+
    '<h2>03 / Catálogo da necrofauna</h2><p>Os onze nomes abaixo organizam diferenças observadas de corpo e comportamento. Os oito primeiros vieram da campanha; F09 a F11 foram catalogados na incursão posterior à Gruta da Contramaré. São morfotipos de campo, não uma classificação paleontológica concluída. Cada registro tem imagem, descrição, capacidade, limite e referência operacional.</p>'+islandFaunaCards()+
    '<h2>04 / Primeiro contato e cerco</h2>'+firstContactInline('0707')+
    '<h2>05 / Campanha de erradicação</h2><p>O Décimo conduziu a campanha prolongada. O Pacto entrou numa janela curta para romper o bloqueio e permitir retirada, enquanto os Resenhinhos sustentavam o apoio. O fracasso de erradicação não significa que as unidades tenham sido incapazes de destruir contatos; significa que essas vitórias locais não encerraram o sistema.</p>'+
    islandFigure('scp-0707-combate.webp','Forças de elite da Fundação em combate e retirada na ilha','RECONSTITUIÇÃO / Os cinco membros do Pacto e tropas do Décimo aparecem com suas identidades visuais. As capacidades permanecem limitadas.')+
    islandLossesHTML()+'<p>'+islandLinks([['inc-070','Incidente oficial e transcrição'],['op-0707-01','Sequência e funções das tropas'],['ent-0707-01','Debrief do comando'],['ent-0707-02','Retorno de Nex e Ferro-Vivo']])+'</p>'+
    caveDossierSection()+caveReturnSection()+'<h2>06 / A formação central</h2>'+islandFigure('scp-0707-centro.webp','Um segmento emerso de C-0 diante da sombra de uma formação muito maior sob a bacia','C-0 / Visão parcial. A sombra sugere extensão colossal, sem medida total ou anatomia estabelecida.')+
    '<p>Há um segmento emerso e uma sombra muito maior sob a bacia. A pesquisa considera C-0 o provável sustentador da atividade, com base nos pulsos e na relação espacial com a Trama. Isso continua hipótese principal, não identificação do corpo ou confirmação de causalidade.</p><p><a class="file-link" href="#ilha-0707-nucleo">Consultar evidências e hipóteses de C-0</a></p>'+
    '<h2>07 / Materiais de interesse</h2>'+islandFigure('scp-0707-recursos.webp','Amostras seladas de osso laminado, resina de junta e nódulos de pulso','RECURSOS EM ESTUDO / Nenhuma aplicação em pessoas ou armaduras foi homologada.')+
    '<div class="cell-notes">'+islandResources.map(([name,what,interest,limit])=>'<div><h3>'+name+'</h3><p>'+what+'</p><p>'+interest+'</p><p><b>Estado:</b> '+limit+'</p></div>').join('')+'</div><p><a class="file-link" href="#ilha-0707-recursos">Ler inventário e limites do estudo</a></p>'+
    '<h2>08 / Proposta de destruição integral</h2><p>A direção avaliou uma proposta nuclear depois das perdas. Ela foi considerada inviável nas condições conhecidas: a extensão da fonte é incerta, a dispersão de material poderia ampliar o problema e os recursos ainda têm interesse estratégico. Não houve emprego nuclear.</p><p><a class="file-link" href="#ilha-0707-parecer">Ler o parecer N-0707 e as posições registradas</a></p>'+
    '<h2>09 / Cerco, retornos e contingências</h2>'+islandContainment(false)+
    '<h2>10 / Crônica — A ilha pediu reposição</h2><p>O avanço, as perdas, os catorze minutos do Pacto e a ordem de encerrar a campanha aparecem em oito capítulos. Os fatos e o balanço permanecem os do INC-070.</p><p>'+islandLinks([['cron-0707-001','Ler a crônica'],['linha-do-tempo','Acompanhar a sequência'],['ilha-0707-bestiario','Voltar ao bestiário']])+'</p><div class="document-end">FIM DO DOSSIÊ / SCP-0707 · <a href="#arquivo">VOLTAR AO CATÁLOGO</a></div></article>';
}
function islandRelated(route){
  const notes={
    'dr-bovas':'Bovas delimitou aplicações de equipamentos e acompanhou a leitura dos materiais no apoio externo. Não comandou a tática das tropas nem usou brainrots ou Ofício para encerrar a ilha. A relação com C-0 permanece hipótese.',
    'dr-joana':'Joana acompanhou a avaliação externa e os debriefs. Questionou a repetição de destruição sem identificação da fonte. Não entrou na formação central, assumiu o comando do Décimo ou ganhou autoridade equivalente à direção.',
    'camera-man':'Camera Man preservou registros remotos e de equipamento recuperado, incluindo as lacunas. A contagem de neutralizações não foi tratada como censo nem os pulsos como prova isolada de causalidade.',
    'resenhinhos':'No apoio da Operação Segunda Extinção, um ataque de Veleiro ao desembarque matou um Resenhinho e feriu quatro. A força padrão sustentou recepção e conferência com recursos convencionais; as perdas integram o balanço único do INC-070.',
    'mtf-10':'O Décimo conduziu vinte e sete horas de campanha e sustentou retirada depois da janela do Pacto. Teve cinco mortos, catorze feridos e dois desaparecidos; duas Rosacore foram inutilizadas. As neutralizações não encerraram os reaparecimentos.',
    'mtf-13':'Os cinco integrantes do Pacto atuaram por catorze minutos. Sino fraturou o antebraço e Mortalha sofreu luxação no ombro; Ferro-Vivo saiu superaquecido e avariado. Nex terminou exausto sem lesão e Véspera sem lesão. O grupo abriu retirada, sem erradicar a ilha.',
    'scp-666':'A Cantada de Guerra não fixou foco confiável na necrofauna sem compreensão social demonstrada. Nex manteve comunicação e ajudou a retirar os feridos; não controlou os animais e não recebeu nova capacidade por participar. Terminou exausto, sem lesão registrada.',
    'scp-8080':'Ferro-Vivo aplicou força e descarga numa placa compatível já observada, consumindo carga. Terminou com superaquecimento e avaria no atuador esquerdo. Não hackeou tecido vivo, C-0 ou a ilha.'
  };
  return (notes[route]?'<section class="entity-conduct"><h2>SCP-0707 / Operação Segunda Extinção</h2><p>'+notes[route]+'</p><p>'+islandLinks([['scp-0707','Dossiê da ilha'],['inc-070','Relatório e balanço'],['op-0707-01','Operação'],['cron-0707-001','Crônica'],['ent-0707-01','Debrief']])+'</p></section>':'')+caveRelated(route);
}
function islandIncidentLinks(id){
  if(id==='INC-071')return '<section class="entity-conduct"><h2>Imagens e documentos da Contramaré</h2>'+caveGallery()+'<p>'+islandLinks([['ilha-0707-caverna','Caverna e criaturas'],['op-0707-02','Efetivo e sequência'],['ilha-0707-captura-f11','Avaliação de captura'],['scp-0707','Dossiê principal']])+'</p>'+caveReturnSection()+'</section>';
  return id==='INC-070'?'<section class="entity-conduct"><h2>Documentos da campanha</h2><p>'+islandLinks([['op-0707-01','Operação detalhada'],['cron-0707-001','A ilha pediu reposição'],['ent-0707-01','Debrief do comando'],['ilha-0707-nucleo','C-0'],['ilha-0707-parecer','Parecer estratégico'],['scp-0707','Dossiê']])+'</p></section>':'';
}
function islandRender(route){
  if(route==='ilha-0707-retorno')return caveReturnPage();
  if(route==='ilha-0707-zona-poupada')return caveCluePage();
  if(route==='ilha-0707-caverna')return cavePage();
  if(route==='op-0707-02')return caveOperationPage();
  if(route==='ilha-0707-captura-f11')return caveCapturePage();
  if(route==='scp-0707')return islandDossier();
  if(route==='ilha-0707-bestiario')return islandBestiary();
  if(route.startsWith('ilha-0707-f'))return islandSpeciesPage(route);
  if(route==='ilha-0707-nucleo')return islandCenterPage();
  if(route==='ilha-0707-recursos')return islandResourcesPage();
  if(route==='ilha-0707-parecer')return islandNuclearPage();
  if(route==='op-0707-01')return islandOperationPage();
  if(route.startsWith('ent-0707-'))return islandInterviewPage(route);
  return islandDossier();
}

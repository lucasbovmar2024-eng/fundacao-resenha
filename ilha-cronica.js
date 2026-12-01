/* Leituras da campanha; todas pertencem ao mesmo balanço do INC-070. */
const islandInterviews=[
  {
    id:'ent-0707-01',code:'ENT-0707-01',title:'O terreno não ficou conquistado',
    when:'Depois da extração / debrief da Operação Segunda Extinção',
    people:[['Rosa-01 / comando do Décimo','mtf-10'],['Bovas / análise','dr-bovas'],['Joana / avaliação','dr-joana'],['Camera Man / arquivo','camera-man']],
    setup:'Sessão de revisão no apoio externo. A equipe compara depoimentos, registros recuperados e lacunas de observação. As imagens não cobrem as 27 horas inteiras.',
    lines:[
      ['Joana','Em que momento o objetivo deixou de ser ocupar a ilha?'],
      ['Rosa-01','Quando passamos a gastar mais para confirmar uma área do que tínhamos gasto para abri-la. A gente voltava e precisava lutar de novo.'],
      ['Bovas','Você está dizendo que eram os mesmos corpos?'],
      ['Rosa-01','Estou dizendo que havia corpos outra vez. Em alguns trechos vocês têm a recomposição filmada. Nos outros, não vou inventar o que aconteceu atrás da mata.'],
      ['Camera Man','Dois pontos têm sequência suficiente para mostrar as fibras reunindo material. O restante está marcado como reaparecimento sem origem acompanhada.'],
      ['Joana','As armas do Décimo funcionaram?'],
      ['Rosa-01','Funcionaram contra o que havíamos analisado. Abrimos placas, derrubamos contatos e carregamos gente por passagens que não existiam antes. Depois precisávamos resfriar, repor e voltar. A ilha não esperava nossa manutenção.'],
      ['Bovas','O número final é 219 registros de neutralização. Isso pode contar o mesmo material mais de uma vez.'],
      ['Rosa-01','Pode escrever isso. Só não chama de população eliminada.'],
      ['Joana','E o Pacto?'],
      ['Rosa-01','Comprou catorze minutos. Usamos esses minutos para tirar a equipe avançada. Quando eles saíram, nosso batalhão segurou o corredor até o retorno. Não substituíram as horas anteriores nem resolveram a fonte.'],
      ['Joana','O que sabemos dos dois desaparecidos?'],
      ['Rosa-01','Últimos registros incompletos, sem encontro posterior. Continuam desaparecidos. Não tenho confirmação de morte, muito menos de que viraram alguma coisa.'],
      ['Bovas','Há pessoal pedindo uma segunda campanha igual.'],
      ['Rosa-01','Então peça que expliquem o que a segunda faria diferente. Meu batalhão pode voltar a destruir os mesmos tipos de alvo. Isso não torna o chão conquistado.'],
      ['Camera Man','Registro encerrado. As lacunas continuam no arquivo.']
    ],
    outcome:'Mantidos 6 mortos, 20 feridos e 2 desaparecidos. A campanha obteve neutralizações locais e materiais, sem erradicação. O debrief subsidiou o parecer estratégico e os novos planos de cerco.',
    links:[['inc-070','Balanço oficial'],['op-0707-01','Sequência da campanha'],['ilha-0707-parecer','Parecer posterior'],['pc-0707','Descoberta e cerco']]
  },
  {
    id:'ent-0707-02',code:'ENT-0707-02',title:'O dinossauro não entendeu a cantada',
    when:'Retorno do Pacto / após atendimento e isolamento do material',
    people:[['Nex','scp-666'],['Ferro-Vivo','scp-8080'],['Joana','dr-joana']],
    setup:'Conversa de revisão com dois integrantes do Pacto. Ferro-Vivo está em manutenção pelo atuador esquerdo avariado; Nex terminou a ação exausto, sem lesão registrada. Sino e Mortalha permanecem no atendimento pelos ferimentos novos desta missão.',
    lines:[
      ['Joana','Você conseguiu fixar a marca?'],
      ['Nex','Consegui a atenção de um bicho com os braços maiores que a minha autoestima. Não consegui a parte útil.'],
      ['Joana','Ele reagiu à provocação?'],
      ['Nex','Reagiu à gente. Não dava para saber se ouviu a frase ou se só queria atravessar meu peito. Nenhum foco firme.'],
      ['Joana','Então o Deboche não oferece proteção confiável nesse caso.'],
      ['Nex','Sem marca estável, sem espetáculo. Baixei o arco e fui ajudar quem ainda precisava sair. Depois eu reclamo da falta de cultura do Cretáceo.'],
      ['Ferro-Vivo','A comunicação dele manteve a conferência da equipe durante a passagem. Foi útil.'],
      ['Nex','Anota. Testemunha de metal.'],
      ['Joana','O que o Pulso fez?'],
      ['Ferro-Vivo','Rompeu parte da placa observada no Rei-Vazio. Assinatura compatível, aplicação local. A carga caiu e o calor subiu. O restante do animal continuou empurrando.'],
      ['Joana','Havia um sistema que você pudesse acessar?'],
      ['Ferro-Vivo','Havia material reagindo e sinais. Isso não me deu uma interface. Eu não me conectei à ilha.'],
      ['Nex','Ele perguntou a senha. O fóssil respondeu com um ombro de três toneladas.'],
      ['Ferro-Vivo','Eu não perguntei a senha.'],
      ['Joana','E a fixação?'],
      ['Ferro-Vivo','Mortalha sustentou o contato por seis segundos. Sino já estava ferido. Passamos com ele, com a equipe avançada e com o que conseguíamos carregar. Depois o Décimo continuou sustentando a saída.'],
      ['Nex','Seis segundos parecem pouco até você precisar de sete.'],
      ['Joana','Última pergunta. Vocês viram o centro?'],
      ['Nex','Vi a névoa. O resto eu vi depois, na imagem. Não vou aumentar uma sombra só para dizer que encarei.'],
      ['Ferro-Vivo','Não tenho identificação de C-0. O atuador avariado veio do combate local.'],
      ['Joana','Ficam registrados os limites. Atendimento e manutenção antes de qualquer nova escala.']
    ],
    outcome:'Nenhuma capacidade nova foi demonstrada. Nex não estabeleceu foco confiável na necrofauna; Ferro-Vivo agiu sobre material compatível e saiu avariado. Sino e Mortalha são os dois feridos do Pacto incluídos no total de vinte.',
    links:[['mtf-13','Ficha do Pacto'],['ilha-0707-f08','F08 / Rei-Vazio'],['inc-070','Relatório'],['cron-0707-001','Crônica']]
  }
];
function islandInterviewPage(route){
  const r=islandInterviews.find(item=>item.id===route);
  if(!r)return islandDossier();
  return crumb('SCP-0707 / '+r.code)+'<article class="island-dossier"><div class="eyebrow">'+r.code+' / REVISÃO PÓS-OPERAÇÃO</div><h1>'+r.title+'</h1><p class="intro">'+r.when+'</p><p>'+islandLinks(r.people.map(([label,route])=>[route,label]))+'</p><h2>Contexto</h2><p>'+r.setup+'</p><h2>Transcrição</h2><div class="island-transcript">'+r.lines.map(([speaker,line])=>'<p><b>'+islandEscape(speaker)+':</b> '+islandEscape(line)+'</p>').join('')+'</div><h2>Conclusão do registro</h2><p>'+r.outcome+'</p><p>'+islandLinks(r.links)+'</p><div class="document-end">FIM DA ENTREVISTA / <a href="#scp-0707">VOLTAR À ILHA</a></div></article>';
}

const islandStory={
  id:'0707-001',title:'A ilha pediu reposição',
  subtitle:'Vinte e sete horas para descobrir que matar não era encerrar',
  incident:'INC-070',kind:'operacao',topic:'operacoes',group:'externo',category:'Operação externa / Décimo e Pacto',
  cover:'scp-0707-combate.webp',
  coverAlt:'Os cinco integrantes do Pacto e o Décimo rosa enfrentam necrofauna durante a retirada na ilha',
  coverCaption:'Reconstituição ilustrativa da campanha. A crônica reúne relatos e registros parciais; não pressupõe filmagem contínua.',
  summary:'O Décimo abre uma estrada entre carcaças que voltam a se mover. Quando o Pacto chega, a missão já precisa de outra definição de sucesso.',
  notice:'Crônica do INC-070. Mantém 6 mortos, 20 feridos e 2 desaparecidos; a origem da necrofauna e a identidade da formação central permanecem desconhecidas.',
  relatedLinks:[['scp-0707','Dossiê da ilha'],['inc-070','Relatório'],['op-0707-01','Operação'],['ent-0707-01','Debrief'],['ilha-0707-nucleo','C-0']],
  chapters:[
    {title:'I — A praia que precisava ser conferida',paras:[
      'O primeiro operador do Décimo a pisar na Praia A afundou a bota em areia clara. Adiante, as árvores balançavam pouco. O ruído vinha de baixo: um estalo comprido, repetido, como alguém dobrando uma caixa grande demais para caber no lixo.',
      'Rosa-01 conferiu a linha de desembarque. Capacetes rosas, viseiras fechadas, armas prontas e pessoal de apoio ainda separando o que entrava do que precisava ficar nos barcos. Tinham passado pela preparação, pelo reconhecimento e pela análise das primeiras peças. A ordem autorizada era ocupar terreno e eliminar a necrofauna observada.',
      'Um Resenhinho apontou para a mata. Entre dois troncos, uma coisa magra ergueu os braços em foice. A mandíbula parecia montada com peças que não combinavam.',
      '— Finalmente uma missão sem reunião — disse alguém na rede.',
      'O primeiro Cortador correu. Outros surgiram na trilha lateral e a formação se fechou para recebê-los. O combate começou antes que o apoio terminasse de descarregar. Do posto externo, Camera Man abriu o arquivo e marcou o início. Ainda havia espaço suficiente no armazenamento.'
    ]},
    {title:'II — Horas de coisas que funcionavam',paras:[
      'Nas primeiras horas, a operação parecia cumprir o plano. O Décimo interrompia os contatos menores e avançava em grupos que se cobriam. O Bastião ocupou uma passagem com a gola de placas à frente. Os pulsos de Aurora Rosa encontraram o material compatível estudado antes da missão. Uma abertura apareceu na proteção.',
      'A Rosa Corte entrou por essa abertura e soltou uma parte da barreira. O peso caiu sobre as raízes. Os operadores atravessaram, conferiram as reservas e marcaram o trecho no mapa. Aquilo exigira análise, carga e coordenação. Nenhum desses recursos era inesgotável.',
      'Mais adiante, o Coro emitiu uma nota que atravessou as paredes do vale. Corpos se moveram na vegetação depois dela. A equipe anotou a relação e continuou olhando para os flancos. Não havia tradução disponível para o som.',
      'Bovas recebia trechos no apoio externo. Joana comparava os sinais com os horários das equipes. Quando alguém perguntou se aquela crista era uma antena, Bovas pediu o registro antes da conclusão.',
      '— Se der nome antes de entender, o almoxarifado compra.',
      'Por volta da nona hora, o mapa mostrava uma faixa de avanço. O Vale Branco tinha recebido esse nome pela quantidade de material claro espalhado entre as árvores. A equipe começou a voltar para conferir a passagem.'
    ]},
    {title:'III — A linha voltou a ter dentes',paras:[
      'Havia Cortadores no trecho percorrido. Um deles carregava uma placa torta que lembrava uma filmada antes; isso não bastava para identificá-lo. O operador apontou a câmera e pediu comparação. Ninguém respondeu que a praia estava segura só porque já tinham passado por ela.',
      'Em dois pontos acompanhados, as fibras se contraíram junto do material imóvel. Puxaram fragmentos para perto, tensionaram uma articulação e fizeram um membro apoiar no chão. A equipe disparou outra vez. A contagem subiu.',
      'Em outros pontos, a imagem começou tarde demais. Restava o resultado: havia movimento onde o mapa guardava uma anotação de neutralização. Camera Man manteve as diferenças no arquivo. Não podia preencher a mata fora do quadro.',
      '— Solicito corrigir o estado da área — disse Rosa-04.',
      '— Qual estado?',
      '— O anterior envelheceu.',
      'A frase passou pela rede e morreu rápido. Duas equipes precisavam fazer o serviço de uma hora antes, enquanto outras continuavam à frente. A reserva gastava carga em terrenos que não permaneciam limpos.'
    ]},
    {title:'IV — O chão sob a Torre',paras:[
      'A Torre apareceu primeiro acima das copas. O pescoço avançava entre a névoa, carregando placas e cordões que desapareciam atrás das árvores. Quando o corpo se deslocou, o terreno cedeu perto da equipe do Décimo.',
      'Três operadores morreram no colapso. O socorro chegou ao trecho enquanto os outros tentavam manter passagem para ele. Rosa-01 recebeu a confirmação e retirou os três indicativos da escala de respostas. Os nomes continuariam no registro. Não podia esperar uma voz que já tinham confirmado que não voltaria.',
      'Em outro flanco, a pressão do Rei-Vazio matou mais dois integrantes do batalhão. O contorno do crânio aparecia por cima das proteções, recuava e voltava sobre as placas já atingidas. O Décimo ainda conseguia danificá-lo; precisava fazer isso enquanto atendia os feridos.',
      'A chamada da Praia A veio sobre outra solicitação. Um Veleiro emergira do canal junto do apoio de desembarque. Um Resenhinho estava morto, quatro feridos. O material organizado para o retorno já não estava inteiro.',
      'Rosa-01 pediu o Pacto. O objetivo imediato seria retirar a equipe avançada. O registro ainda chamava a missão de Segunda Extinção. Pela rede, as ordens já tratavam de quem precisava atravessar o corredor.'
    ]},
    {title:'V — Catorze minutos',paras:[
      'Véspera entrou com os cinco juntos. Sino carregava o Ponto Final, Mortalha mantinha a lanterna baixa, Ferro-Vivo conferia a carga e Nex procurava uma resposta no animal diante deles. A Cantada de Guerra saiu com a convicção de quem estava acostumado a ser inconveniente com resultado.',
      'O Rei-Vazio continuou empurrando a passagem. Não houve foco firme que justificasse sustentar a marca. Nex baixou o arco.',
      '— Tá. O fóssil é comprometido com a falta de educação.',
      'Véspera marcou a assinatura presente na placa exposta. Ferro-Vivo avançou e aplicou o Pulso Órfão no material compatível. A superfície abriu, mas o restante da massa manteve pressão. O chassi acumulou calor. Uma indicação no lado esquerdo deixou de acompanhar o movimento.',
      'Sino ergueu o martelo sobre a abertura e atingiu o obstáculo. O retorno atravessou a proteção e fraturou seu antebraço. Ele recolheu o peso contra o corpo, sem conseguir repetir o movimento.',
      'Mortalha colocou a Agulha de Vigília sobre o contato identificado. A fixação ofereceu seis segundos. Véspera chamou a passagem, Nex ajudou os feridos e Ferro-Vivo se deslocou com o atuador avariado. Durante a retirada, Mortalha sofreu a luxação no ombro. Quando a janela acabou, o Décimo já precisava sustentar o corredor.',
      'Catorze minutos depois da entrada, o Pacto estava fora da ação. Tinha aberto uma retirada. A névoa continuava cheia de coisas se mexendo.'
    ]},
    {title:'VI — O pedaço fora da água',paras:[
      'Na vigésima terceira hora, um registro remoto encontrou a bacia central menos coberta. A imagem mostrou um arco claro saindo da água. Atrás dele, as ondas interrompiam o reflexo da névoa. Havia uma sombra muito maior sob a superfície.',
      'Camera Man guardou o quadro original. Aproximou para conferir detalhes, depois voltou ao enquadramento inteiro. A parte mais perturbadora não aparecia melhor com o aumento: era a quantidade de água ocupada por algo que não conseguiam delimitar.',
      'No apoio externo, Bovas pediu os horários dos sinais. Joana colocou ao lado os intervalos de atividade da Trama. Havia correspondências que mereciam investigação. Nenhuma delas entregava o corpo completo.',
      '— Isso é o pescoço? — perguntou um operador.',
      '— Não sabemos se tem um — respondeu Joana.',
      'O segmento recebeu a referência C-0. O nome permitia apontar para a mesma formação sem fingir que já conheciam a criatura. Na tela seguinte, um setor percorrido pela tropa voltou a apresentar movimento. Alguém deixou de procurar uma cabeça na bacia e começou a procurar o fim da sombra.'
    ]},
    {title:'VII — Conferir quem voltou',paras:[
      'A ordem de encerramento chegou antes da vigésima sétima hora. A ocupação não seria mantida. O efetivo localizado precisava sair, e os últimos contatos disponíveis com as duas equipes desaparecidas seriam preservados.',
      'Na recepção, um Resenhinho repetia indicativos até receber resposta ou confirmação do atendimento. Fazia uma marca, passava ao próximo e voltava aos ausentes. Não havia uma categoria confortável para preencher por cansaço.',
      'O balanço fechou com seis mortos, vinte feridos e dois desaparecidos. Cinco mortos e catorze feridos pertenciam ao Décimo, assim como os dois desaparecidos. O apoio dos Resenhinhos tinha perdido um integrante e recebido quatro feridos. Sino e Mortalha completavam os vinte.',
      'Ferro-Vivo foi encaminhado à manutenção com o dano mecânico registrado à parte. Nex sentou perto da recepção, exausto, ouvindo as conferências. Não tentou transformar a lista em piada.',
      'Duas Rosacore ficaram inutilizadas. Entre o equipamento que voltou, os recipientes de três famílias de amostras receberam lacres novos. Osso laminado, resina de junta e nódulos de pulso. Cabiam numa bancada. As vinte e sete horas não.'
    ]},
    {title:'VIII — A ilha continuou no mapa',paras:[
      'A proposta nuclear chegou à avaliação depois da campanha. Havia quem quisesse encerrar o assunto com uma ação maior que a superfície conhecida. O parecer perguntou qual parte estaria sendo encerrada e como verificariam o resultado.',
      'Não conheciam a extensão abaixo da formação central. Desfazer o terreno poderia levar material para o mar. Os materiais recolhidos também tinham interesse estratégico, e a direção queria conservar o acesso para pesquisa. Nada disso produzia uma solução rápida. A proposta foi considerada inviável nas condições conhecidas e não autorizada.',
      'Rosa-01 ouviu a hipótese de outra campanha nas mesmas condições e pediu uma diferença verificável no objetivo. Bovas permaneceu olhando os registros dos pulsos. Joana anotou a pergunta do comandante no parecer.',
      'Na manutenção, Nex chamou o atuador de Ferro-Vivo de peça paleontológica. Ferro-Vivo respondeu que pelo menos a peça tinha reagido à missão. A provocação terminou ali, quando chamaram mais um ferido.',
      'No arquivo, os 219 registros de neutralização receberam uma nota sobre possíveis repetições. A ilha continuava sob cerco parcial. Não havia ocupação permanente, identificação de C-0 ou explicação definitiva para os corpos que voltavam.',
      'Camera Man abriu o primeiro quadro depois do encerramento. Entre a mata e o Vale Branco, alguma coisa atravessou o lugar onde o mapa guardava a faixa conquistada. Criou mais um marcador de movimento. O sistema perguntou se desejava encerrar a ocorrência.',
      'Ele manteve a observação aberta.'
    ]}
  ]
};
islandStory.reading=Math.ceil(islandStory.chapters.flatMap(c=>c.paras).join(' ').split(/\s+/).length/180)+' min de leitura';
chronicleRecords.push(islandStory);
chronicleByIncident['INC-070']=islandStory;
timelineThreads.push({
  title:'SCP-0707 / Segunda Extinção e o cerco que ficou',
  people:['Dr. Bovas','Dra. Joana','Camera Man','Nex','Ferro-Vivo','Véspera','Sino','Mortalha'],
  groups:['Décimo (MTF-10)','Pacto da Resenha (MTF-13)','Resenhinhos (MTF-R)','Contenção e Engenharia'],
  events:[
    {when:'Após o INC-069 / reconhecimento',title:'Descoberta e preparação da Z-707',text:islandContact.summary,links:[['pc-0707','Primeiro contato'],['cela-0707','Cerco territorial']]},
    {when:'INC-070 / H+00 a H+18',title:'O avanço volta a ter contato',text:'O Décimo avança, registra reconstituição e enfrenta reaparecimentos. Perdas no interior e no desembarque alteram o objetivo imediato.',links:[['inc-070','Relatório'],['ilha-0707-bestiario','Formas observadas']]},
    {when:'H+18 a H+18:14',title:'Catorze minutos do Pacto',text:'Os cinco abrem uma retirada. Sino e Mortalha são feridos; Ferro-Vivo sai avariado. O Décimo continua sustentando o corredor.',links:[['op-0707-01','Operação'],['cron-0707-001','Crônica']]},
    {when:'H+23 a H+27',title:'C-0 permanece desconhecido',text:'A observação parcial da bacia não identifica uma fonte neutralizável. A campanha termina sem erradicação: 6 mortos, 20 feridos e 2 desaparecidos.',links:[['ilha-0707-nucleo','Formação central'],['ent-0707-01','Debrief do comando']]},
    {when:'Depois da extração / estado atual',title:'Proposta indeferida e pesquisa',text:'A proposta nuclear não é autorizada. Mantêm-se cerco parcial, quarentena de amostras e investigação dos sinais.',links:[['ilha-0707-parecer','N-0707'],['ilha-0707-recursos','Materiais'],['scp-0707','Dossiê']]}
  ]
});

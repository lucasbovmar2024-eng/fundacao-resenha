/* Um evento: INC-077 e crônica CS-001. Balanço compartilhado, sem retcon. */
const corteSecoMission={
 id:'INC-077',story:'cs-001',name:'O elevador estava funcionando',
 entryImage:'corte-seco-op-01-entrada.webp',retreatImage:'corte-seco-op-01-retirada.webp',
 military:{total:13,resenhinhos:12,corteSeco:1,dead:0,wounded:2,uninjured:11},
 staff:{total:6,rescued:6,wounded:1,uninjured:5},
 opponents:{observed:9,detained:4,woundedAmongDetained:1,escaped:5},
 cargo:{cases:3,recovered:2,stolen:1},durationMinutes:52,
 phases:[
  ['H+00 a H+05 / resposta','O comando brasileiro autoriza a retirada de seis funcionários no Entreposto Linha Alta, um prédio de fachada fictício de oito pavimentos na região industrial de São Paulo. Doze Resenhinhos formam duas equipes de seis: uma controla o perímetro e outra abre o acesso interno. Corte Seco atua como apoio individual, sob o mesmo comando. Há três maletas de instrumentação em trânsito; nenhum SCP ou Classe-D está no local.'],
  ['H+05 a H+10 / fachada','Corte Seco usa uma sequência de salto e segundo impulso aéreo para alcançar um apoio inferior conferido. Já apoiado, atravessa um trecho de parede íntegra com botas e manopla aderentes. Lança a Linha de Retorno até um suporte metálico de serviço e é puxado até o acesso do sétimo pavimento. A lâmina corta o primeiro fechamento leve. A equipe interna dos Resenhinhos progride a partir do térreo.'],
  ['H+10 a H+14 / contato','Um operador adversário citado no rádio como Contratempo enfrenta o soldado com escudo metálico e arma convencional. Movimentos incompletos e mudanças de ritmo fazem o sistema prever uma continuação que não ocorre. Corte Seco aceita uma recomendação cedo demais. O adversário atinge a trajetória escolhida e obriga o soldado a mudar de apoio. Não há leitura de telemetria, invasão digital ou poder sobrenatural demonstrados.'],
  ['H+14 a H+16 / falha e ferimento','Durante a mudança de posição, o cabo passa pelo vão de uma porta que se fecha sobre a linha. O recolhedor sofre carga lateral e o alojamento esquerdo é avariado. O soldado libera a linha, mas um disparo adversário atinge o caixilho próximo; um fragmento alcança a junção do flanco esquerdo, causando laceração e contusão. Ele desativa a recomendação automática de trajetórias e mantém os dados de sensores. Aquecimento e avaria levam o conjunto ao modo reduzido.'],
  ['H+16 a H+22 / ligação com a equipe','Corte Seco recua por um acesso de serviço após cortar um segundo fechamento leve. Os Resenhinhos alcançam a ligação entre o sexto e o sétimo pavimentos. O comando mantém prioridade nas pessoas e encerra a perseguição ao operador em fuga. Um terceiro fechamento técnico é cortado para alcançar os seis funcionários no sexto. Um deles havia torcido o tornozelo durante a ocupação.'],
  ['H+22 a H+34 / retirada','Os seis funcionários descem pela escada protegida pelos Resenhinhos. Um militar sofre ferimento superficial por fragmento no antebraço durante a cobertura. Corte Seco permanece a pé, com assistência reduzida, e deixa o edifício com a última dupla da equipe. Até H+34 os seis funcionários estão fora. O soldado não transporta passageiros pelo cabo nem usa novos saltos no trecho de retirada.'],
  ['H+34 a H+52 / conferência','Quatro adversários são detidos, um com ferimento por disparo na perna, e recebem custódia e atendimento. Cinco outros, incluindo o operador chamado Contratempo, saem por um acesso de serviço fora do trecho já controlado. Imagens de saída e inventário confirmam uma maleta roubada; duas são preservadas. O atendimento e a conferência dos dezenove integrantes e funcionários da Fundação terminam em H+52.']
 ]
};

const corteSecoIncident={
 id:'INC-077',title:corteSecoMission.name,scope:'externo',
 location:'Entreposto Linha Alta / edifício de fachada fictício de oito pavimentos, região industrial de São Paulo',
 period:'Posterior ao cadastro e à galeria de Corte Seco / 52 minutos da autorização à conferência final',
 status:'SEIS FUNCIONÁRIOS RETIRADOS / PARTE DA CARGA ROUBADA',
 people:[['Soldado Corte Seco / apoio de intervenção','soldado-corte-seco'],['Resenhinhos / doze militares','resenhinhos'],['Frente da Ruptura / célula militar','goi-002'],['Seis funcionários do entreposto','fundacao'],['Camera Man / preservação posterior de registros','camera-man'],['Dr. Bovas / revisão posterior do equipamento','dr-bovas']],
 summary:'Uma célula militar da Frente da Ruptura ocupa o Entreposto Linha Alta para tomar instrumentação e mantém seis funcionários isolados. Doze Resenhinhos e Corte Seco respondem. O soldado entra pela fachada, mas um adversário explora a margem de erro de sua previsão de movimentos. O cabo fica preso, ele é ferido e a retirada depende da equipe. Os seis funcionários são recuperados vivos; uma das três maletas é roubada.',
 conflict:'A Fundação precisa alcançar as pessoas sem entregar a resposta inteira ao caminho controlado pelos invasores. Corte Seco oferece uma entrada pela fachada, mas o sistema que antecipa movimentos também pode fazê-lo reagir cedo demais. A célula adversária usa esse intervalo para atrasar o resgate e retirar parte da carga.',
 failure:'O soldado tratou uma sugestão de trajetória como continuação provável demais e se comprometeu antes de confirmar o movimento. O cabo cruzou um vão sujeito a fechamento, sofreu carga lateral e perdeu sua função. A proteção do flanco foi atingida na junção. A análise assistida, o recolhedor e as placas não garantiram superioridade contínua.',
 sequence:corteSecoMission.phases.map(([title,text])=>title+': '+text).join('\n\n'),
 impacts:[
  'Fundação em campo: 13 militares, sendo Corte Seco e 12 Resenhinhos. Zero mortos; dois feridos — Corte Seco com laceração e contusão no flanco esquerdo, um Resenhinho com lesão superficial por fragmento no antebraço. Onze militares sem lesão registrada. Nenhum militar desaparecido.',
  'Funcionários do entreposto: seis recuperados vivos. Um com entorse de tornozelo ocorrida durante a ocupação, cinco sem lesão registrada. Não houve funcionário deixado no prédio. Os seis não são somados ao efetivo militar.',
  'Total da Fundação: dezenove pessoas recebidas vivas, incluindo os três feridos acima; dezesseis sem lesão registrada. Medicina determina acompanhamento e afastamentos, sem liberação imediata de Corte Seco para outra missão.',
  'Adversários: nove confirmados entre detenções e registros de saída. Quatro detidos, incluindo um ferido na perna; cinco escapam, incluindo Contratempo. Zero mortes confirmadas nesta ocorrência. O estado dos fugitivos não foi determinado. A conta local não estima o tamanho total da Frente.',
  'Carga: três maletas, duas preservadas e uma roubada. LHA-03 contém dois analisadores de campo e cópias de calibração. Não há SCP, armamento anômalo ou credencial universal dentro dela. Uso posterior e destino do material seguem em investigação.',
  'Equipamento e estrutura: linha de tração abandonada, alojamento do recolhedor esquerdo avariado, placa do flanco trincada, fio da espada marcado e alto consumo de energia. Três fechamentos técnicos leves cortados. Sem colapso estrutural; o edifício fica interditado para perícia e reparo.'
 ],
 demonstration:'A aderência, o segundo impulso aéreo, o cabo e o corte físico permitiram uma aproximação difícil. A previsão computacional foi induzida ao erro por fintas e informação incompleta. Depois da falha, o soldado precisou de dados brutos, treinamento e apoio dos Resenhinhos. O resultado demonstra resgate e capacidade de adaptação, não anulação de poderes ou invulnerabilidade.',
 dialogue:[
  ['Comando','Prioridade nas seis pessoas. Material só com a rota segura.'],
  ['Corte Seco / fachada','Apoio conferido. Vou pelo serviço.'],
  ['Voz adversária / indicativo Contratempo','Você já está indo. Eu nem terminei de decidir.'],
  ['Corte Seco / depois do travamento','Linha perdida. Ferido no flanco. Continuo a pé.'],
  ['Corte Seco / ajuste da interface','Tira a sugestão. Mantém os dados.'],
  ['Comando','Não perseguir. Abre passagem para os funcionários.'],
  ['Resenhinhos / escada','Seis conosco. Um com dificuldade no tornozelo. Temos apoio.'],
  ['Recepção','Dezenove recebidos vivos. Três para avaliação. Falta uma maleta, não uma pessoa.']
 ],
 outcome:'Os seis funcionários são retirados até H+34. A conferência e a triagem terminam em H+52 com dezenove pessoas da Fundação vivas: treze militares e seis funcionários. Três estão feridas, sem mortes ou desaparecidos da Fundação. Corte Seco e o militar lesionado seguem para avaliação e afastamento conforme Medicina.\n\nQuatro integrantes da célula são detidos; um deles é atendido por ferimento na perna. Cinco escapam. Contratempo é um indicativo ouvido no rádio e associado ao operador do corredor; identidade civil, posição na organização e carreira anterior não foram confirmadas. Não há prova de que conhecesse previamente a telemetria da armadura.\n\nDuas maletas são preservadas e LHA-03 é roubada. A investigação acompanha os analisadores e as cópias de calibração, sem confirmar que já tenham sido utilizados ou reproduzidos. O resgate é concluído; a recuperação integral da carga fracassa. Nenhum SCP foi libertado ou capturado.\n\nO elevador permaneceu mecanicamente funcional. Seu acesso não estava seguro durante a entrada; a opção pela fachada não decorreu de pane. O edifício é interditado e a Mortalha-CS segue para manutenção. A revisão inclui confirmação de apoio, manejo do cabo em vãos e a obrigação de tratar previsões como estimativas. A célula não representa derrota nacional da Frente nem envolve automaticamente sua ala civil ou seus dirigentes sob investigação.'
};
incidentReports.push(corteSecoIncident);

const corteSecoStory={
 id:'cs-001',title:corteSecoMission.name,subtitle:'Corte Seco e os Resenhinhos / resgate no Entreposto Linha Alta',
 incident:'INC-077',group:'externo',topic:'operacoes',category:'Resgate terrestre • Corte Seco e Resenhinhos',
 cover:corteSecoMission.entryImage,coverAlt:'Corte Seco atravessa a fachada molhada do Entreposto Linha Alta com apoio das botas e do cabo',
 coverCaption:'Reconstituição ilustrativa da entrada no INC-077, antes do ferimento. O suporte de serviço recebe o cabo; a armadura oferece aderência e assistência mecânica.',
 summary:'A parede oferece um caminho que o térreo perdeu. Corte Seco sobe, o visor começa a acertar e um homem de escudo descobre como fazê-lo acreditar na próxima indicação. Atrás da luta, seis funcionários ainda esperam a escada abrir.',
 notice:'Conto ficcional do INC-077, com combate e ferimentos. As cenas ampliam o relatório, mantendo os mesmos participantes, tempos, perdas e resultado. O prédio e a célula adversária são fictícios.',
 relatedLinks:[['inc-077','Relatório e balanço'],['soldado-corte-seco','Armadura, recursos e limites'],['resenhinhos','Força padrão'],['goi-002','Frente da Ruptura']],
 chapters:[
  {title:'I — Seis nomes no andar de cima',paras:[
   'A primeira chamada trouxe seis matrículas. A segunda trouxe a imagem de uma porta fechada. Na terceira, o funcionário que ainda tinha rádio disse que os homens do corredor estavam levando as maletas para o acesso de serviço.',
   'O Entreposto Linha Alta parecia um prédio comercial de oito pavimentos. A fachada de concreto, as janelas repetidas e a placa sem importância faziam parte do trabalho. Por dentro, recebia instrumentos em trânsito para a Fundação. Naquele fim de tarde, três maletas esperavam transporte e seis funcionários esperavam que a porta abrisse pelo lado certo.',
   'A equipe chegou sob chuva. Doze Resenhinhos fizeram a conferência de armas, escudos e comunicação. Seis ficaram no perímetro; os outros seis receberam a tarefa de abrir a escada a partir do térreo. Corte Seco ouviu a ordem junto deles, com a lâmina presa nas costas e o visor transparente recebendo gotas.',
   '— Primeiro as seis pessoas — disse o comandante. — A carga vem depois. Se precisar escolher, eu já escolhi.',
   'O soldado levantou o rosto para o apoio metálico de serviço próximo ao sétimo pavimento. O trajeto não era uma linha limpa. Tinha concreto exposto, trechos de acabamento e uma distância que o salto sozinho não cobria.',
   'A Mortalha-CS marcou apoios possíveis. Ele conferiu os que conseguia ver e recusou um painel cuja borda estava se soltando. O sistema retirou o ponto da rota.',
   '— Tem elevador — comentou um Resenhinho, olhando a fachada.',
   '— Tem gente recebendo lá embaixo — respondeu Corte Seco.',
   'A conversa terminou na autorização. A equipe interna foi para o acesso térreo. O soldado ficou com a parede.'
  ]},
  {title:'II — A rua ficou pequena',paras:[
   'As pernas assistidas deram o primeiro impulso. O segundo veio já no ar, curto, suficiente para corrigir a altura até o apoio inferior. A mão encontrou a borda e a bota encostou numa faixa de concreto íntegro. O peso passou para a estrutura que ele havia escolhido.',
   'Esperou a confirmação de contato antes de avançar. Não havia outro salto disponível por insistir no comando. Havia uma superfície, os módulos recuperando capacidade e a necessidade de manter o próximo apoio dentro do alcance.',
   'Subiu pela fachada com o corpo inclinado para fora. A chuva escorria pela viseira. A rua ficou estreita abaixo dele, duas figuras de poncho mantendo distância do acesso enquanto os colegas desapareciam pela entrada.',
   'A Linha de Retorno alcançou o suporte de serviço. O indicador de fixação acendeu. Corte Seco observou a base, deu carga à linha e deixou o recolhedor puxá-lo até a plataforma. A parede continuou perto o bastante para receber uma bota se o movimento precisasse parar.',
   'O fechamento metálico bloqueava a passagem para dentro. A espada saiu da bainha, larga demais para parecer uma ferramenta de escritório. Ele escolheu uma faixa sem apoio estrutural e trabalhou o corte. O metal cedeu; a parte solta ficou apoiada na própria borda.',
   '— Sétimo. Entrei pelo serviço.',
   'O comandante confirmou. A equipe interna ainda tinha passagem para abrir. Corte Seco entrou num corredor com luzes acesas, carrinhos vazios e o som de alguém trabalhando apressado fora de vista.',
   'No visor, um ombro apareceu antes do resto do corpo. Depois veio o escudo.'
  ]},
  {title:'III — A seta chegou primeiro',paras:[
   'O homem de camuflagem segurava um escudo metálico marcado e mantinha o rosto coberto. A arma convencional ficou junto da borda, sem oferecer ao soldado uma linha confortável de aproximação. Do rádio preso ao colete saiu um chamado: “Contratempo, o serviço abriu”.',
   'Corte Seco avançou quando o outro deslocou o peso. O visor sugeriu um recuo pela direita do corredor. A lâmina bateu de lado no escudo, arrancou uma borda e abriu uma ranhura. O homem girou o corpo em vez de tentar segurar o impacto inteiro.',
   'A indicação seguinte acompanhou o ombro da arma. Corte Seco saiu da linha antes de o disparo atingir a parede. A assistência tinha funcionado. O homem olhou para o deslocamento e esperou um instante a mais antes de mover o braço de novo.',
   'O mesmo ombro começou a subir. O visor completou uma trajetória provável. O soldado já estava mudando o apoio quando o adversário interrompeu o gesto e lançou o escudo para o espaço que ele havia escolhido.',
   'O choque pegou a lateral da espada. Corte Seco manteve a empunhadura, mas perdeu o alinhamento do próximo passo. A lâmina raspou numa quina, longe do ponto que queria atingir.',
   '— Você já está indo — disse o homem. — Eu nem terminei de decidir.',
   'Não havia mensagem falsa no visor. Nenhum invasor tinha entrado nos sensores. O sistema acompanhara um início de movimento e estimara a continuação. O problema estava no intervalo entre acreditar na seta e conferir o corpo à frente.',
   'Corte Seco ainda tinha espaço para recuar. Escolheu um apoio lateral e lançou o cabo.'
  ]},
  {title:'IV — O cabo ficou do lado errado',paras:[
   'A ancoragem prendeu. O corredor, porém, tinha uma porta entre a linha e o soldado. Quando a folha de serviço fechou, apertou o cabo contra o batente. O recolhedor continuou por uma fração de movimento antes de registrar a carga lateral.',
   'O braço esquerdo recebeu o puxão fora de eixo. A carcaça do lançador bateu no caixilho e uma indicação de falha ocupou o visor. Corte Seco acionou a liberação. A linha perdeu tensão e caiu perto da parede. O mecanismo não voltou a ficar disponível só porque ele estava precisando.',
   'O adversário disparou da outra extremidade. O projétil atingiu o caixilho, e um fragmento entrou na junção entre duas proteções do flanco. A dor veio junto da contusão. O soldado encostou no fechamento mais próximo, apertando os dentes até conseguir completar a chamada.',
   '— Linha perdida. Ferido no flanco. Continuo a pé.',
   'O comandante pediu a posição e mandou que ligasse sua retirada à equipe interna. No visor, outra sugestão apontou para a frente. Ele a recusou.',
   '— Tira a sugestão. Mantém os dados.',
   'A interface conservou distância, movimento e alertas. A recomendação de trajeto saiu do centro. O calor e a avaria deixaram a armadura em modo reduzido; os movimentos passaram a exigir mais do corpo. Ele não teria a mesma arrancada para corrigir uma escolha ruim.',
   'Contratempo avançou por trás do escudo danificado. Desta vez Corte Seco esperou a passada terminar. Desviou a borda com a lâmina e atingiu apenas o espaço necessário para fazê-lo recolher o braço. Não tentou ganhar o corredor inteiro. Aproveitou a separação para recuar até a passagem técnica.',
   'A espada cortou o segundo fechamento leve. A abertura tinha a largura do corpo e uma borda que ele precisou afastar com a manopla. Do outro lado, o rádio dos Resenhinhos soou perto o bastante para não depender do visor.'
  ]},
  {title:'V — A passagem tinha gente',image:'corte-seco-op-01-retirada.webp',alt:'Corte Seco protege uma passagem com a espada enquanto Resenhinhos conduzem parte dos funcionários para a escada',caption:'Reconstituição da retirada. A imagem mostra três dos seis funcionários e parte da equipe; não representa o efetivo completo. O soldado está a pé, com assistência reduzida.',paras:[
   'Os Resenhinhos tinham aberto a ligação da escada entre o sexto e o sétimo. Um deles viu a placa trincada, perguntou se o soldado conseguia continuar e recebeu uma resposta curta. O outro levou a posição ao comando.',
   'Contratempo recuava em direção ao serviço. Corte Seco ainda podia vê-lo por um trecho. Antes de dar o primeiro passo atrás dele, ouviu a ordem.',
   '— Não perseguir. Abre passagem para os funcionários.',
   'Ele virou para o sexto. A porta da sala estava bloqueada por um fechamento técnico adicionado à passagem. Do lado de dentro, alguém bateu duas vezes e disse que eram seis. O soldado pediu que se afastassem e fez o terceiro corte em material leve, longe dos apoios do prédio.',
   'A primeira pessoa saiu olhando para a espada. Depois vieram as outras cinco. Uma mulher ajudava o colega que havia torcido o tornozelo durante a ocupação. Outro funcionário levou a mão ao bolso para buscar o crachá, até ouvir que a conferência viria na área segura.',
   'Os Resenhinhos organizaram a descida. Ninguém foi preso ao cabo avariado, e nenhum salto virou solução para transportar um adulto por vários pavimentos. Havia uma escada, mãos disponíveis e uma rota que a equipe tinha acabado de conquistar.',
   'Corte Seco ficou na passagem enquanto a fila começou a se mover. O peso da espada já era diferente. A armadura ainda ajudava, mas não escondia a dor a cada giro do tronco.'
  ]},
  {title:'VI — Seis descendo',paras:[
   'O som da retirada era de botas na escada, instruções curtas e um ritmo que precisava acompanhar o funcionário com dificuldade para apoiar o pé. A pessoa que vinha atrás ofereceu o ombro. Um Resenhinho ficou do outro lado para evitar que os três caíssem juntos na curva.',
   'Num patamar, um impacto arrancou material da borda. Um fragmento atingiu o antebraço de um militar. Ele comunicou a lesão, recebeu apoio e mudou a empunhadura. O colega assumiu a cobertura daquele lado. A fila não precisou voltar para procurar outra saída.',
   'Corte Seco recuou até a última dupla. Não voltou à parede nem pediu um segundo cabo que não estava instalado. A sugestão automática continuava desativada. Observava as passagens, seguia as chamadas dos colegas e mantinha distância suficiente para não atravessar ninguém com a própria lâmina.',
   '— O visor ainda funciona? — perguntou o militar ao lado.',
   '— Funciona. Agora ele dá informação.',
   'Uma chamada de outro trecho informou detenções. O comando respondeu com posição de custódia e manteve a prioridade da retirada. Nem toda pessoa da força estava na escada; a equipe do perímetro ainda tinha acessos para acompanhar.',
   'Até H+34, os seis funcionários estavam fora. O soldado deixou o prédio com a última dupla da equipe. Só então a lâmina voltou à bainha. A manopla demorou a soltar a empunhadura.'
  ]},
  {title:'VII — Faltava uma caixa',paras:[
   'A conferência separou as listas. Treze militares, seis funcionários. Corte Seco e um Resenhinho precisavam de avaliação por ferimentos; um funcionário precisava de atendimento no tornozelo. Dezenove pessoas da Fundação vivas. Ninguém precisou corrigir o número para caber no título da missão.',
   'Quatro adversários ficaram sob custódia. Um tinha sido atingido na perna e recebeu atendimento. As imagens de saída confirmaram cinco outros deixando um acesso de serviço antes de ele estar controlado. Entre eles estava o operador de escudo chamado Contratempo.',
   'O indicativo não trouxe um nome civil junto. O rosto continuava coberto nos trechos úteis, e as gravações não diziam onde ele trabalhara antes. A análise separou sua habilidade de observar movimentos de qualquer alegação sobre acesso aos sistemas da armadura.',
   'Duas maletas foram conferidas. A terceira, LHA-03, não estava com os detidos nem nas salas preservadas. Uma imagem de saída mostrou o volume seguindo com os fugitivos. O inventário confirmou dois analisadores e cópias de calibração dentro dela.',
   'Não eram chaves para todas as portas da Fundação. Eram aparelhos e informação suficientes para abrir uma investigação que não terminaria naquele pátio. O destino e o uso posterior continuavam desconhecidos.',
   'Camera Man recebeu os registros de rádio e as imagens disponíveis, marcando as lacunas entre eles. Nenhuma câmera tinha acompanhado o prédio inteiro ao mesmo tempo. O relatório se apoiou nas conferências e nos trechos recuperados, sem completar o resto como se alguém tivesse filmado de cima.',
   'Em H+52, a triagem e a conferência estavam encerradas. O resgate podia ser dado como concluído. A recuperação da carga inteira, não.'
  ]},
  {title:'VIII — Agora tem quatro',paras:[
   'A placa do flanco foi retirada para avaliação. Corte Seco ficou com o curativo, a dor ao girar e uma ordem de afastamento até nova liberação. O recolhedor esquerdo foi para a oficina, separado da linha que ficara no prédio. A espada chegou com marcas que o polimento rápido não resolveria.',
   'Bovas examinou depois as recomendações gravadas e os movimentos que as tinham provocado. A sequência mostrava o ombro começando, a previsão se formando e o soldado aceitando o caminho antes de o adversário completar a ação.',
   '— O cálculo tinha informação insuficiente — disse o pesquisador.',
   '— Eu completei a parte que faltava — respondeu Corte Seco.',
   'A revisão não ganhou um botão chamado prever melhor. Ganhou critérios de confirmação, treino com fintas e uma verificação mais rígida da linha ao atravessar vãos. O comandante manteve no parecer o papel dos Resenhinhos: a saída dependeu da escada que eles abriram e protegeram.',
   'O laudo do prédio registrou que o elevador permanecera mecanicamente funcional. O acesso a ele estivera sob controle dos invasores durante a entrada. Corte Seco não se surpreendeu com o resultado; o responsável pelos reparos preferiu outra parte do documento.',
   '— Você atravessou três paredes.',
   '— Três fechamentos leves. A rota estava bloqueada.',
   '— Tinha uma porta.',
   '— Agora tem quatro.',
   'O técnico olhou para o curativo, depois para o orçamento. Não entregou a espada de volta. O soldado continuou sem escala de campo, a investigação seguiu atrás da maleta e seis funcionários tiveram de preencher o relato de como tinham saído do andar de cima.',
   'Na última linha da manutenção, alguém acrescentou: “O elevador estava funcionando.”'
  ]}
 ]
};
corteSecoStory.reading=Math.ceil(corteSecoStory.chapters.flatMap(c=>c.paras).join(' ').split(/\s+/).length/180)+' min de leitura';
chronicleRecords.push(corteSecoStory);
chronicleByIncident['INC-077']=corteSecoStory;

function corteSecoMissionLinks(){return '<p><a class="file-link" href="#inc-077">INC-077 / relatório e balanço</a> · <a class="file-link" href="#cron-cs-001">Ler O elevador estava funcionando</a> · <a class="file-link" href="#soldado-corte-seco">Soldado Corte Seco</a></p>';}
function corteSecoMissionFeature(role){
 const notes={
  'soldado-corte-seco':'Sua primeira missão detalhada no arquivo terminou com os seis funcionários retirados, ferimento no flanco e a Mortalha-CS em modo reduzido. O cabo e a previsão falharam; a equipe abriu a escada. Naquele acompanhamento, permaneceu fora da escala até liberação e reparo. A situação posterior está no adendo do INC-078.',
  'resenhinhos':'Doze militares da força padrão controlam o perímetro, abrem a ligação da escada, retiram os seis funcionários e recebem quatro adversários detidos. Um Resenhinho é ferido no antebraço. Corte Seco integra a resposta como apoio individual; não assume o comando da equipe.',
  'dr-bovas':'Bovas revisa depois da missão os registros de previsão da Mortalha-CS. Identifica uma recomendação aceita com informação insuficiente e propõe conferência e treino. Não esteve no prédio, não invocou brainrots e não mobilizou as elites.',
  'camera-man':'Camera Man preserva posteriormente o rádio e as imagens disponíveis do entreposto, incluindo as lacunas. Seu trabalho não constitui comando da resposta nem observação simultânea de todo o edifício.',
  'goi-002':'Uma célula militar da Frente toma parte da instrumentação do entreposto. Quatro adversários ficam detidos e cinco escapam, incluindo o operador citado como Contratempo. A missão não demonstra uma ordem específica dos dirigentes conhecidos da Frente ou participação da ala civil.'
 };
 return `<section class="entity-conduct"><div class="eyebrow">HISTÓRICO OPERACIONAL / INC-077</div><h2>O elevador estava funcionando</h2><p>${notes[role]||notes['soldado-corte-seco']}</p><p>Seis funcionários retirados vivos; zero mortes, dois militares e um funcionário feridos. Duas maletas preservadas e uma roubada. Contratempo continua sem identidade civil confirmada.</p>${corteSecoMissionLinks()}</section>`;
}
function corteSecoMissionVisuals(){return `<section><h2>Registros visuais / aproximação e retirada</h2>${islandFigure(corteSecoMission.entryImage,corteSecoStory.coverAlt,'RECONSTITUIÇÃO / Entrada pela fachada antes do ferimento; cabo em suporte físico e recurso de aderência.')}${islandFigure(corteSecoMission.retreatImage,'Corte Seco protege uma passagem enquanto Resenhinhos conduzem parte dos funcionários à escada','RECONSTITUIÇÃO / Parte dos seis funcionários, assistência reduzida e retirada pela equipe. Não é uma fotografia de câmera.')}${corteSecoMissionLinks()}</section>`;}
const csMissionIncidentBase=incidentPage;
incidentPage=function(route){const html=csMissionIncidentBase(route);return route==='inc-077'?html.replace('<div class="document-end">',corteSecoMissionVisuals()+'<div class="document-end">'):html;};
const csMissionResenhinhosBase=resenhinhos;
resenhinhos=function(){return csMissionResenhinhosBase().replace('<div class="document-end">',corteSecoMissionFeature('resenhinhos')+'<div class="document-end">');};
const csMissionBovasBase=bovasSupplement;
bovasSupplement=function(){return csMissionBovasBase()+corteSecoMissionFeature('dr-bovas');};
const csMissionCameraBase=cameraman;
cameraman=function(){return csMissionCameraBase().replace('<div class="document-end">',corteSecoMissionFeature('camera-man')+'<div class="document-end">');};
const csMissionGoiBase=goiDossier;
goiDossier=function(route){const html=csMissionGoiBase(route);return route==='goi-002'?html.replace('<div class="document-end">',corteSecoMissionFeature('goi-002')+'<div class="document-end">'):html;};

timelineThreads.push({title:'Corte Seco / a primeira intervenção e a maleta ausente',people:['Soldado Corte Seco','Resenhinhos','Dr. Bovas','Camera Man'],groups:['Segurança e Operações','Resenhinhos','Frente da Ruptura'],events:[
 {when:'Após o cadastro / INC-077',title:'Resposta ao Entreposto Linha Alta',text:'Doze Resenhinhos e Corte Seco respondem à ocupação de um prédio de fachada fictício com seis funcionários isolados e três maletas em trânsito. Nenhum SCP está no local.',links:[['inc-077','Relatório'],['soldado-corte-seco','Soldado e equipamento']]},
 {when:'H+05 a H+16',title:'Entrada rápida, previsão falha',text:'A fachada oferece acesso, mas o operador Contratempo induz uma reação prematura. Cabo preso e ferimento no flanco levam o conjunto ao modo reduzido.',links:[['cron-cs-001','Ler o confronto']]},
 {when:'Até H+34 / conferência em H+52',title:'Seis funcionários fora, uma maleta roubada',text:'Dezenove pessoas da Fundação recebidas vivas, incluindo três feridos. Quatro adversários detidos, cinco escapam. Duas maletas preservadas, LHA-03 roubada.',links:[['inc-077','Balanço final'],['resenhinhos','Histórico da equipe']]},
 {when:'Acompanhamento',title:'Reparo e investigação em aberto',text:'Corte Seco aguarda liberação; armadura e lâmina seguem para manutenção. Contratempo, destino e uso posterior da carga não esclarecidos. Bovas revisa previsões e Camera Man preserva registros.',links:[['goi-002','Célula da Frente'],['soldado-corte-seco','Estado atual']]}
]});

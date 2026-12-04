/* INC-078: revelação religiosa e confronto posterior à recuperação do INC-077. */
const csDaycarosCase={
 id:'INC-078',story:'cs-002',title:'O herege não tinha alvará',
 images:['corte-seco-daycaros-duelo.webp','corte-seco-daycaros-queda.webp','corte-seco-daycaros-sermao.webp'],
 current:'Fora de serviço após amputação traumática do braço direito; estável sob cuidados médicos. Armadura e lâmina retidas para perícia. Apuração disciplinar e de segurança aberta.',
 chronology:'Semanas depois do INC-077 e de seus acompanhamentos: ferimento antigo cicatrizado, reparos concluídos e liberação médica restrita a um ensaio supervisionado. Essa liberação antecede o duelo e é encerrada pelo novo ferimento.',
 balance:{foundationPresent:7,guards:4,medical:2,corteSeco:1,wounded:1,dead:0,missing:0,daycarosWounded:false}
};

const csDaycarosIncident={
 id:'INC-078',title:csDaycarosCase.title,scope:'interno',
 location:'Pátio externo de ensaios da BR-67 e manifestação local sobre a mesma área',
 period:csDaycarosCase.chronology+' Duelo de aproximadamente seis minutos; acesso restabelecido e atendimento iniciado no minuto oito.',
 status:'DAYCAROS VENCE / UM FERIDO GRAVE / ATAQUE NÃO AUTORIZADO',
 people:[['Soldado Corte Seco / autor da agressão','soldado-corte-seco'],['SCP-7777 / Padre Daycaros','scp-7777'],['Quatro Resenhinhos / perímetro','resenhinhos'],['Dois profissionais de saúde / atendimento','instalacao'],['Dr. Bovas / revisão e escuta posterior','dr-bovas'],['Camera Man / preservação dos registros','camera-man'],['Culto do Deus Recobo / filiação revelada','goi-003']],
 summary:'Durante um ensaio supervisionado, Corte Seco reconhece Daycaros no pátio, declara-se membro do Culto do Deus Recobo e o acusa de usurpar a divindade venerada. Desobedece à ordem de recolher a espada e inicia um duelo. Daycaros responde defensivamente, manifesta uma área de aparência monumental e derrota o soldado. Corte Seco perde o braço direito e recebe atendimento. A filiação revelada não prova uma ordem coletiva do culto.',
 conflict:'Uma convicção particular vira agressão com equipamento da Fundação. Corte Seco considera a cordialidade e a fama do padre uma apropriação de sua fé. Daycaros nega ter solicitado adoração, pede o encerramento da luta e só emprega força depois dos ataques. A equipe precisa afastar terceiros e recuperar o ferido sem transformar a disputa numa ofensiva contra o visitante.',
 failure:'A filiação não declarada e a intenção de confrontar Daycaros não haviam sido identificadas. Corte Seco recebeu equipamento para um ensaio limitado, não autorização para combater. A guarnição ordenou a interrupção; o início da manifestação impediu aproximação segura. A previsão computacional falhou diante de barreiras e mudanças locais sem movimento preparatório mensurável.',
 sequence:[
  'Antes do contato: semanas de recuperação e reparo encerram o afastamento anterior apenas para um ensaio supervisionado. Quatro Resenhinhos acompanham o perímetro. Daycaros aparece no pátio sem convocação; não é alvo do ensaio.',
  'Minutos 0–1: o soldado revela a devoção, chama o padre de herege e falso deus e avança apesar da ordem de recolher a lâmina. Daycaros recua, nega ser o deus do culto e manifesta uma lâmina luminosa para aparar o primeiro ataque.',
  'Minutos 1–4: terreno e horizonte aparentes ganham campo florido, estruturas de obra e torres douradas. A guarnição permanece no limite e impede entrada de terceiros. Corte Seco usa aderência, um salto com segundo impulso e um cabo preso a suporte visível. Corta um elemento leve da manifestação; não corta seus efeitos nem elimina poderes.',
  'Minutos 4–6: após pousar, o soldado insiste. Daycaros bloqueia uma investida e usa um contragolpe luminoso que causa amputação do braço direito. Encerra imediatamente a ofensiva, deixa a espada do soldado fora de alcance e aplica um efeito dourado que reduz a hemorragia até o atendimento. Não há regeneração demonstrada.',
  'Minutos 6–8: o visitante acomoda o ferido sobre tijolos surgidos no campo e pede passagem para a equipe de saúde. As estruturas aparentes recuam, permitindo aproximação. Quatro guardas e dois profissionais de saúde entram na área restabelecida; o soldado é retirado vivo. Daycaros não oferece resistência.',
  'Depois: cirurgia, estabilização e afastamento integral do soldado. Não houve reimplante, prótese instalada ou retorno ao combate neste registro. Armadura, espada, rádio e material devocional voluntariamente apresentado são preservados. Direção e Segurança abrem apuração, sem atribuir a ação a todo o culto.'
 ].join('\n\n'),
 impacts:[
  'Sete pessoas da Fundação presentes na resposta local: Corte Seco, quatro Resenhinhos e dois profissionais de saúde. Um ferido grave — Corte Seco —, seis sem lesão, zero mortos e zero desaparecidos. Bovas e Camera Man atuam posteriormente e não entram nesse efetivo de sete.',
  'Corte Seco: amputação traumática do braço direito, choque e atendimento cirúrgico. Estabilizado, continua internado e fora de serviço; o ferimento não é uma peça de armadura perdida. O ferimento anterior do flanco havia cicatrizado antes deste evento.',
  'Daycaros: vencedor, sem lesão identificada nos registros disponíveis e sem exame clínico completo. Permanece Ticonderoga e não contido. A cooperação com o atendimento não equivale a captura.',
  'Danos materiais: espada recolhida, placas e atuadores avariados, cabo abandonado dentro da área e piso superficial marcado. Não houve destruição de uma catedral real ou de edifícios vizinhos. Construções douradas são parte da manifestação observada, com natureza e extensão inconclusivas.',
  'Segurança: acesso armado de Corte Seco suspenso e credencial sob revisão. A apuração distingue sua filiação declarada de espionagem ou comando externo, ainda não demonstrados. Nenhum outro devoto foi preso neste episódio.'
 ],
 demonstration:'Daycaros manifestou barreiras e uma arma luminosa, resistiu aos ataques registrados, venceu o duelo e produziu um efeito local compatível com mudança do ambiente percebido. Reduziu a hemorragia, mas não recompôs o membro. Isso amplia o repertório observado sem provar invulnerabilidade, poder ilimitado ou identidade divina. O brilho violeta junto à lâmina CS-01 surge durante o contato com o campo: não é um novo poder pessoal do soldado nem um modo de armamento liberado.',
 dialogue:[['Corte Seco','Sou da primeira demão. Você não fala em nome do Deus Reboco.'],['Daycaros','Ainda bem. Hoje eu vim falar com a manutenção.'],['Guarnição','Recolhe a espada. Isso não é o ensaio.'],['Corte Seco','Você usa a fé dos outros como fantasia.'],['Daycaros','E você está usando patrimônio público como argumento.'],['Daycaros / após o ferimento','Acabou. A equipe de saúde entra sem espada.'],['Bovas / escuta após estabilização','Quem mandou?'],['Corte Seco','Eu decidi.'],['Bovas','Então essa parte do relatório fica bem curta.']],
 outcome:'Daycaros vence e permite a retirada. Corte Seco permanece vivo, internado e afastado, sem braço direito, reimplante ou prótese funcional neste registro. A Fundação não aprova a agressão e não transforma sua derrota numa operação de contenção.\n\nA filiação ao culto é revelada pelo próprio soldado e acompanhada da entrega de material devocional de uso pessoal. Não há prova de missão religiosa ordenada, rede de infiltração, participação de outros funcionários ou responsabilidade por eventos anteriores. Sua interpretação de Daycaros como usurpador pertence a ele.\n\nA existência e a natureza do Deus Recobo continuam abertas. Vencer uma luta não estabelece quem fundou o culto, quem deve ser venerado ou se a manifestação tem origem divina. As entrevistas e o desenho de INV-REC-01 conservam suas lacunas. O visitante segue cordial fora do episódio defensivo e não contido. Os resultados do INC-077 e a investigação de LHA-03 permanecem inalterados.'
};
incidentReports.push(csDaycarosIncident);

const csDaycarosStory={
 id:'cs-002',title:csDaycarosCase.title,subtitle:'Corte Seco foi cobrar uma heresia. A manutenção recebeu o orçamento.',
 incident:'INC-078',kind:'reconstrucao',topic:'operacoes',group:'interno',category:'Conflito na instalação • Corte Seco e Daycaros',
 cover:csDaycarosCase.images[0],coverAlt:'Corte Seco de armadura negra cruza sua lâmina com Daycaros de vestes brancas e douradas num campo manifestado',
 coverCaption:'Arte fornecida pelo autor / confronto no ambiente manifestado. O brilho violeta acompanha a interferência local; Corte Seco continua humano e tecnológico.',
 summary:'Uma visita do padre revela a devoção que Corte Seco mantinha fora do cadastro. O soldado o chama de falso deus, ignora o comando e inicia uma luta que não tem autorização, equilíbrio ou desconto para o vencedor.',
 notice:'Confronto fictício com ferimento grave e amputação nas imagens. Ocorre semanas após a recuperação do INC-077. Daycaros vence; a filiação do soldado é revelada agora, sem atribuir seus atos a todo o culto ou confirmar a identidade do Deus Recobo.',
 relatedLinks:[['inc-078','Balanço e consequências'],['soldado-corte-seco','Situação atual do soldado'],['scp-7777','Daycaros e capacidades observadas'],['goi-003','Culto e investigação'],['cron-mis-001','Por baixo da última demão'],['cron-cot-cs-001','O afastamento anterior']],
 chapters:[
 {title:'I — Liberação para andar, não para canonizar',paras:[
  'Corte Seco voltou ao pátio semanas depois do Entreposto Linha Alta. O flanco tinha cicatrizado. O recolhedor fora substituído, as placas tinham passado pela oficina e a Medicina autorizara um ensaio curto. A ordem escrita cabia em duas linhas. A lista do que ele não podia fazer ocupava a página seguinte.',
  'O técnico bateu na placa do ombro e pediu uma corrida entre duas marcas. Nada de combate, acrobacia improvisada ou demonstração para visita. Quatro Resenhinhos acompanhavam a faixa externa. Um deles conferiu a ordem e perguntou se “não inventar” precisava ser acrescentado à lista.',
  '— Já está implícito — respondeu Corte Seco.',
  '— Você costuma cortar o que está implícito.',
  'O técnico saiu do pátio antes do início, levando a prancheta. O soldado abriu a mão, fechou, girou a espada sem acionar a assistência de corte e se preparou para guardá-la. Foi quando viu Daycaros do outro lado da faixa.',
  'O padre examinava uma quina recém-reparada. Trazia um volume de capa escura debaixo do braço e a expressão satisfeita de quem encontrara comida antes de encontrar o anfitrião.',
  '— Melhorou o acabamento — comentou. — Antes tinha um amargo de infiltração.',
  'Corte Seco não guardou a espada.'
 ]},
 {title:'II — A primeira demão não aceita currículo',paras:[
  'Ele atravessou metade do pátio e chamou o visitante pelo nome. Daycaros ergueu a cabeça, limpou dois dedos na própria manga e cumprimentou o rapaz da espada. Perguntou se a recuperação ia bem. Recebeu uma pergunta sobre a origem do universo.',
  '— Quem te deu o direito de andar por aqui como se fosse ele?',
  '— Ele quem?',
  '— O Deus Reboco.',
  'Daycaros olhou para a quina. Depois para a espada. Não pareceu satisfeito com a qualidade da conversa que estava começando.',
  '— Se ele vier, pergunta para ele. Eu estou esperando abrirem a copa.',
  'O soldado puxou do interior do colar um pequeno símbolo feito de argamassa. Disse que pertencia ao Culto do Deus Recobo, que escutava as histórias da primeira demão e que não aceitava um visitante fantasiado recebendo o respeito reservado àquilo que venerava. Aquela informação não constava no cadastro de segurança.',
  'Um Resenhinho aproximou a mão do rádio. Outro mandou recolher a lâmina. Corte Seco ouviu as duas coisas. Sua resposta foi apontar a espada para o padre.',
  '— Você é um herege. Um falso deus.',
  '— Rapaz, eu nem tenho sala aqui.',
  '— Não faz piada com a minha fé.',
  'O padre fechou o volume devagar.',
  '— Então não usa ela para abrir uma pessoa no meio.',
  'A ordem no rádio veio inteira, com indicativo e verbo: Corte Seco, interromper. Ele avançou mesmo assim.'
 ]},
 {title:'III — O pátio perdeu a prefeitura',image:csDaycarosCase.images[0],alt:'Primeiro confronto de espadas entre o soldado de armadura negra e o padre com lâmina dourada',caption:'INÍCIO DO DUELO / arte do autor. A ofensiva parte de Corte Seco; Daycaros apara e pede o encerramento.',paras:[
  'A primeira investida foi rápida. Corte Seco baixou o centro de gravidade, acelerou pelas pernas assistidas e trouxe a lâmina de baixo para cima. Mirava o espaço que Daycaros precisaria ocupar para recuar. O visor já desenhava a continuação.',
  'O padre recuou menos do que o cálculo esperava. Uma linha de luz surgiu em sua mão livre. Encontrou a espada negra antes que ela chegasse ao corpo. O choque fez vibrar o punho do soldado e acendeu um reflexo violeta ao longo do metal.',
  'A assistência marcou contato. Não conseguiu informar com o quê.',
  '— Guarda — disse Daycaros.',
  'Corte Seco girou a lâmina e atacou outra vez. O padre aparou para o lado vazio. O golpe deixou um risco no piso. Na terceira tentativa, o piso já não parecia ser o mesmo.',
  'Flores pequenas apareceram entre as botas. O horizonte se afastou além do muro e ganhou torres claras, arcos inacabados e guindastes dourados. Havia andaimes com altura de prédio e nenhum trabalhador à vista. O pátio continuava acessível na borda, mas a distância entre os dois homens parecia grande demais para caber ali.',
  'A guarnição interrompeu a aproximação. Fechou o acesso aos corredores, chamou atendimento e manteve o rádio aberto. Um militar pediu posição. Corte Seco respondeu que estava diante de uma catedral.',
  '— O pátio tem vinte e poucos metros — veio a resposta.',
  '— Reclama com o padre.',
  'Daycaros abriu o volume. As páginas tinham brilho de parede iluminada pelo sol.',
  '— Isso tudo para você me ouvir pedir uma segunda vez?'
 ]},
 {title:'IV — Engenharia aplicada à teimosia',paras:[
  'Corte Seco evitou insistir no mesmo ataque. Contornou o padre pela esquerda, usou uma mureta clara como apoio e correu dois passos na vertical. As botas prenderam. O acabamento cedeu sob a terceira passada e saiu inteiro junto de uma sola.',
  'O soldado soltou o pé, caiu de lado e rolou. O visor registrou perda de suporte. Daycaros olhou para a marca da bota com uma tristeza que não demonstrara diante da espada.',
  '— Essa estava fresca.',
  '— Faz uma melhor.',
  '— Estava fazendo. Você interrompeu.',
  'O soldado cortou uma travessa fina de andaime, abriu passagem e saltou. No ar, acionou o único segundo impulso disponível. Passou acima de uma placa dourada que surgira diante do padre e lançou o cabo num suporte metálico visível atrás dele.',
  'A ancoragem confirmou. O recolhedor puxou Corte Seco para uma trajetória lateral. Era uma manobra que funcionava contra quem precisava girar o corpo para defender as costas. Daycaros não girou. Virou uma página.',
  'Outra placa surgiu junto da passagem. O cabo passou a contorná-la; a carga lateral subiu no aviso. Corte Seco liberou a linha antes que a peça sofresse a mesma falha do entreposto. Caiu num apoio baixo, dobrou os joelhos e ficou de pé. Tinha aprendido aquilo. Não tinha aprendido a encerrar a briga.',
  'No rádio, a guarnição repetiu a ordem de retirada. Ele desligou a sugestão de trajetórias, mantendo os sensores, e respondeu que a situação era religiosa.',
  '— A espada é da Fundação — respondeu o militar. — A situação é nossa também.',
  'Daycaros se aproximou sem atacar. O halo atrás da cabeça riscava círculos que não acompanhavam o vento. O livro ficou mais espesso, como se alguém estivesse assentando páginas umas sobre as outras.',
  '— Você quer defender sua crença ou quer que eu apanhe para ela parecer certa?',
  'Corte Seco apertou a empunhadura. A pergunta o irritou mais que as defesas.'
 ]},
 {title:'V — Não houve segundo round',image:csDaycarosCase.images[1],alt:'Corte Seco gravemente ferido no chão, sem o braço direito, e Daycaros reclinado ao lado segurando um volume dourado',caption:'APÓS A DERROTA / imagem com amputação. Corte Seco está vivo; Daycaros permanece ao lado enquanto mantém o efeito que reduz a hemorragia. O padre não foi derrotado nem morto.',paras:[
  'O soldado esperou o peso do livro baixar. Deu um passo curto, simulou um corte alto e mudou para a abertura entre o braço de Daycaros e o volume. Não houve recomendação automática. A decisão foi dele.',
  'Daycaros fechou o livro. A lâmina luminosa desviou a espada para fora e voltou num único contragolpe. A placa do ombro não deteve o movimento. Corte Seco caiu antes de compreender por que a mão já não respondia.',
  'A interface registrou a perda do braço direito. O aviso ocupou quase todo o visor. O rapaz tentou se levantar com o apoio que não tinha mais e voltou ao chão.',
  'Daycaros apagou a arma imediatamente. Afastou a espada caída, ajoelhou e levou a mão aberta até o ferimento. Uma luz dourada ficou ali. A hemorragia diminuiu; o braço não voltou. Ele chamou a equipe de saúde pelo rádio que continuava preso ao soldado.',
  '— Ele está vivo. Preparem a retirada.',
  'A resposta pediu acesso. O padre olhou para a borda distante e assentiu. O campo pareceu se contrair aos poucos. Ficou sentado junto de Corte Seco, depois se reclinou na relva para manter a mão perto dele sem forçar sua posição. O volume agora parecia um grande bloco de páginas assentadas.',
  'Corte Seco conseguiu virar o rosto. Perguntou se aquilo era um milagre.',
  '— É para você chegar no atendimento — disse Daycaros. — Não atrapalha.',
  'O soldado não respondeu. Pela primeira vez desde que vira o padre, parou de tentar ganhar a conversa.'
 ]},
 {title:'VI — O sermão tinha apoio lombar',image:csDaycarosCase.images[2],alt:'Daycaros em pé fala com Corte Seco vivo e ferido, acomodado em tijolos dourados, com a espada fora de sua mão',caption:'ENCERRAMENTO / o assento de tijolos é apoio temporário no ambiente manifestado. A frase pertence à fala de Daycaros, não comprova a doutrina nem concede cura ao soldado.',paras:[
  'Os tijolos se acomodaram atrás das costas do ferido sem serem carregados por ninguém. Daycaros o ajudou a permanecer numa posição que permitisse respirar melhor e conservou a luz sobre o ferimento. O soldado estava pálido. Ainda ouvia. Não tinha condição de lutar.',
  'O padre ficou de pé quando a borda do pátio começou a reaparecer. O halo continuava aceso; a espada já não existia. Na mão esquerda, segurava o volume com o cuidado de quem transporta algo que acabou de sair do forno.',
  '— Há mais construções a serem feitas e raspas de parede a serem degustadas. Você precisará encontrar sua paz e viver em prol das obras.',
  'Corte Seco demorou a responder. Quando conseguiu, não pediu perdão nem uma revelação.',
  '— Você ensaiou isso?',
  'Daycaros baixou a mão.',
  '— Desde a segunda espadada. Você me deu tempo.',
  'O soldado fechou os olhos por um instante. O padre chamou por ele, conferindo se continuava consciente. Recebeu um movimento curto da cabeça e esperou a equipe chegar.',
  '— Eu não sou o seu deus — acrescentou. — E você não precisa morrer para provar que acredita nele.',
  'Foi a resposta mais direta que dera naquele dia. Não disse o que era, de onde vinha o livro ou por que uma obra inteira cabia no pátio. O assunto terminou porque os profissionais de saúde finalmente conseguiram se aproximar.'
 ]},
 {title:'VII — Sem cargo de santo no formulário',paras:[
  'Quatro Resenhinhos recuperaram a espada e abriram espaço para os dois profissionais de saúde. Ninguém atirou no padre. Ele acompanhou as instruções, manteve o efeito até a equipe assumir o controle da hemorragia e se afastou quando pediram. As torres já não apareciam por trás dele.',
  'Sobrou o pátio, um risco no piso e uma marca de bota no acabamento. Não havia uma catedral derrubada do lado de fora. Também não havia explicação suficiente para transformar o que tinham visto numa ilusão inofensiva. O braço perdido seguia perdido.',
  'Corte Seco foi levado à cirurgia. Sobreviveu. A confirmação de estabilidade chegou antes de qualquer discussão sobre equipamento novo. Não houve promessa de reimplante, prótese pronta ou volta rápida à escala.',
  'Camera Man preservou os trechos disponíveis e separou as lacunas. As três imagens que mais tarde acompanhariam a reconstrução mostravam o início, a queda e o sermão. Não substituíam um exame nem ofereciam uma planta confiável do lugar manifestado.',
  'Daycaros encontrou um dos guardas recolhendo a linha abandonada junto da borda.',
  '— Vão me pedir para ficar numa sala?',
  '— Vão pedir seu depoimento.',
  '— É menos constrangedor para a sala.',
  'Aceitou conversar. Ninguém registrou aquilo como contenção. Quando a manutenção chegou, o padre ainda estava ali e se ofereceu para opinar sobre o reparo. O responsável respondeu que, por enquanto, preferia orçamento de alguém que não fosse uma das partes.'
 ]},
 {title:'VIII — Material de uso pessoal',paras:[
  'Bovas falou com Corte Seco depois da estabilização, numa escuta breve autorizada pela equipe de saúde. Perguntou quem ordenara o ataque. O soldado disse que ninguém. Perguntou se havia outros funcionários envolvidos. Ele disse que não tinha levado ninguém para aquilo.',
  'Entregou o símbolo de argamassa e algumas páginas devocionais que mantinha entre os objetos pessoais. Declarou que frequentara rodas do culto antes de entrar na Fundação. Aquilo confirmava uma ligação que precisava ser apurada. Não confirmava um plano coletivo, um superior escondido no laboratório ou a autoria das histórias que apareciam nas páginas.',
  '— Você o chamou de falso deus — disse Bovas. — Ele já tinha dito que era o verdadeiro?',
  'Corte Seco olhou para o lençol. A manga vazia estava presa fora do curativo.',
  '— Não com essas palavras.',
  '— Com quais?',
  'A pausa durou mais que a pergunta. O soldado não apresentou uma frase. Disse que as pessoas o tratavam como se fosse. Bovas fechou a pasta de depoimento e abriu a de segurança.',
  '— Então você atacou um visitante por uma declaração que os outros fizeram por ele.',
  'Corte Seco não tentou transformar a derrota em ordem de missão. O afastamento continuou, a credencial entrou em revisão e as armas ficaram retidas. Antes de sair, Bovas deixou claro que atendimento não encerrava a apuração.',
  'O relatório da manutenção chegou mais tarde. Tinha três itens: piso, acabamento e uma travessa que ninguém sabia se existira antes da ocorrência. No campo “responsável”, a primeira versão dizia conflito teológico. Devolveram o formulário.',
  'A segunda versão trazia o indicativo do soldado. No rodapé, alguém perguntou se o livro dourado podia ser considerado patrimônio. A resposta veio do próprio padre, já a caminho da copa:',
  '— Só se a Fundação assumir a obra.',
  'O setor de patrimônio desistiu antes de Corte Seco. Foi a melhor decisão administrativa daquele dia.'
 ]}
 ]
};
csDaycarosStory.reading=Math.ceil(csDaycarosStory.chapters.flatMap(c=>c.paras).join(' ').split(/\s+/).length/180)+' min de leitura';
chronicleRecords.push(csDaycarosStory);
chronicleByIncident['INC-078']=csDaycarosStory;

function csDaycarosLinks(){return '<p><a class="file-link" href="#inc-078">INC-078 / relatório e consequências</a> · <a class="file-link" href="#cron-cs-002">Ler O herege não tinha alvará</a> · <a class="file-link" href="#soldado-corte-seco">Corte Seco</a> · <a class="file-link" href="#scp-7777">Daycaros</a> · <a class="file-link" href="#goi-003">Culto do Deus Recobo</a></p>';}
function csDaycarosFeature(role){
 const text={soldado:'Corte Seco revela sua filiação ao Culto do Deus Recobo e, por decisão própria, ataca Daycaros como suposto usurpador. Ignora o comando e perde o duelo. A crença não lhe concede poderes pessoais: sua mobilidade continua tecnológica. A apuração não demonstrou ordem externa ou participação de colegas.',padre:'Atacado por Corte Seco, Daycaros manifesta lâmina e barreiras luminosas, um campo com estruturas douradas e um efeito que reduz a hemorragia do soldado derrotado. O confronto termina com amputação, não cura ou regeneração. O padre coopera com o resgate e permanece não contido. A vitória não prova que seja o Deus Recobo.',culto:'Corte Seco é o primeiro devoto individual identificado com segurança no arquivo: revela a filiação e entrega material pessoal após o ataque a Daycaros. Sua leitura considera o padre um herege e falso deus; não representa uma doutrina unânime, uma ordem comprovada do culto ou prova de divindade. Chefia, dimensão da rede e relação real com Daycaros continuam abertas.',bovas:'Bovas participa da revisão e da escuta após estabilização. Não esteve no duelo nem confirmou origem divina para o campo. A decisão de atendimento é separada da apuração da agressão; armamento e acesso do soldado permanecem suspensos.',camera:'Camera Man preserva os registros parciais do duelo e suas lacunas. Não estava dentro do campo e não consegue extrair uma planta completa das distorções. As imagens ilustrativas da crônica não substituem telemetria ou prova sobre a origem do Deus Recobo.',resenhinhos:'Quatro militares mantêm o perímetro, ordenam a interrupção, afastam terceiros e permitem a entrada dos dois profissionais de saúde quando o acesso se restabelece. Não recebem poder novo nem vencem Daycaros. Nenhum dos quatro se fere.'};
 return `<section class="entity-conduct"><div class="eyebrow">ADENDO POSTERIOR / INC-078</div><h2>O herege não tinha alvará</h2><p>${text[role]||text.soldado}</p><p><b>Consequência atual de Corte Seco:</b> ${csDaycarosCase.current}</p>${csDaycarosLinks()}</section>`;
}

const csDaycarosSoldierBase=corteSecoDossier;
corteSecoDossier=function(){return csDaycarosSoldierBase().replace('<p class="intro">','<div class="warning"><b>SITUAÇÃO ATUAL / APÓS INC-078:</b> '+csDaycarosCase.current+' <a href="#inc-078">Consultar ocorrência</a></div><p class="intro">').replace('<div class="document-end">',csDaycarosFeature('soldado')+'<div class="document-end">');};
const csDaycarosPadreBase=daycaros;
function daycarosCataloguedPowers(){return `<section id="daycaros-capacidades" aria-labelledby="daycaros-capacidades-titulo"><div class="eyebrow">CATÁLOGO DE CAPACIDADES / ATUALIZADO APÓS INC-078</div><h2 id="daycaros-capacidades-titulo">03 / Poderes e capacidades catalogadas</h2><p>O arquivo reúne o que Daycaros já demonstrou. Os efeitos foram observados; sua origem e seus limites ainda estão em estudo. A Fundação não dispõe de um teste seguro para medir até onde ele pode ir.</p><div class="cell-notes">
 <div><h3>Acesso e saída sem percurso explicado</h3><p>É encontrado dentro da instalação sem uma entrada reconstruída e deixa de ser localizado sem uma saída esclarecida. Trancas e acompanhamento não garantem sua permanência.</p><p><b>Base:</b> visitas anteriores, incluindo <a href="#inc-008">INC-008</a> e <a href="#inc-017">INC-017</a>. <b>Em aberto:</b> não foi possível distinguir teletransporte, passagem através de matéria, deslocamento temporal ou outro mecanismo. Uma lacuna de câmera não resolve essa dúvida.</p></div>
 <div><h3>Lâmina luminosa</h3><p>Manifesta uma espada dourada, apara a lâmina CS-01 e executa o contragolpe que atravessa a proteção do ombro de Corte Seco. Encerra a manifestação da arma depois de vencer.</p><p><b>Base:</b> <a href="#inc-078">INC-078</a>. <b>Em aberto:</b> composição, duração máxima e capacidade contra outros materiais. O corte registrado não comprova que atravesse qualquer coisa.</p></div>
 <div><h3>Barreiras douradas</h3><p>Faz surgir placas defensivas em posições diferentes, inclusive para interceptar uma aproximação pelas costas. Não precisa girar o corpo para acompanhar cada bloqueio. Uma dessas placas altera o caminho do cabo lançado pelo soldado.</p><p><b>Base:</b> INC-078. <b>Em aberto:</b> resistência máxima, quantidade simultânea e distância de manifestação. Não foram demonstradas barreiras indestrutíveis.</p></div>
 <div><h3>Manifestação de ambiente</h3><p>O pátio assume a aparência de um campo aberto com grama, flores, torres, andaimes e construções douradas. O horizonte e as distâncias aparentes deixam de corresponder ao espaço conhecido. O acesso se restabelece no encerramento.</p><p><b>Base:</b> INC-078. <b>Em aberto:</b> se há alteração do espaço, transporte para outro lugar ou outro fenômeno. Não foi mapeada uma dimensão infinita, nem demonstrada conexão com o SCP-0303.</p></div>
 <div><h3>Livro e estruturas manifestadas</h3><p>O volume que carrega muda de aparência e espessura durante o duelo. Tijolos se acomodam atrás do ferido sem serem carregados, oferecendo apoio. Placas e elementos de obra também aparecem no campo.</p><p><b>Base:</b> INC-078. <b>Em aberto:</b> se o livro produz os efeitos ou apenas os acompanha; de onde vem o material e se permanece fora da manifestação. Não há demonstração de criação ilimitada de matéria.</p></div>
 <div><h3>Redução de hemorragia</h3><p>Aplica um efeito dourado sobre o ferimento de Corte Seco, reduzindo a perda de sangue até a equipe de saúde assumir o atendimento. O soldado chega vivo à cirurgia.</p><p><b>Base:</b> INC-078. <b>Limite observado:</b> não recompôs o braço nem dispensou atendimento médico. Regeneração, reimplante, ressurreição e cura completa não foram demonstrados.</p></div>
 </div><h3>O que o duelo diz sobre sua capacidade de combate</h3><p>Daycaros venceu Corte Seco com a Mortalha-CS e não apresentou lesão identificável nos registros disponíveis. Não passou por exame completo. Esse resultado demonstra superioridade naquele confronto; não mede sua força máxima, não prova invulnerabilidade e não determina como reagiria a outras ameaças.</p><h3>Hábitos e características que não equivalem a poderes confirmados</h3><ul><li><b>Auréola e brilho:</b> características visuais da manifestação, sem efeito independente estabelecido.</li><li><b>Gastronomia de acabamento:</b> consome reboco na ficção e avalia uma quina como “boa entrada, final de massa corrida”. Não há comprovação de que extraia memórias da parede ou obtenha poder ao comê-la.</li><li><b>Resenha transversal:</b> conversa com funcionários e SCPs; a cordialidade das visitas anteriores não comprova controle mental ou pacificação sobrenatural. No INC-078, reage defensivamente à agressão.</li><li><b>Paladar constitucional:</b> defende a rebococracia e pede licença ao acabamento antes de prová-lo. É comportamento registrado, sem prova de autoridade divina.</li></ul><p>Natureza, origem e identidade religiosa continuam em aberto. A vitória não confirma que seja o Deus Recobo. Sua classificação permanece <b>Ticonderoga</b> e seu estado permanece <b>não contido</b>.</p><p><a class="file-link" href="#inc-078">Consultar observações e balanço do INC-078</a> · <a class="file-link" href="#cron-cs-002">Ler O herege não tinha alvará</a></p></section>`;}
daycaros=function(){return csDaycarosPadreBase().replace('Até agora, ninguém se feriu; a pintura discorda.','O histórico inicial foi cordial e sem feridos. No posterior INC-078, Daycaros venceu uma agressão iniciada por Corte Seco, que sofreu ferimento grave.').replace('cordial, sem vítimas registradas.','cordial nas visitas; reação defensiva com ferimento grave registrada no INC-078.').replace('<b>Capacidade ofensiva:</b> não mensurada.','<b>Capacidade ofensiva:</b> observada parcialmente no INC-078; limite superior não mensurado.').replace(/<h2>03 \/ Hábitos e capacidades observadas<\/h2>[\s\S]*?(?=<h2>04 \/)/,daycarosCataloguedPowers()).replace('<h2>01 / Quem é esse homem?</h2>',csDaycarosFeature('padre')+'<h2>01 / Quem é esse homem?</h2>');};
const csDaycarosGoiBase=goiDossier;
goiDossier=function(route){return route==='goi-003'?csDaycarosGoiBase(route).replace('<div class="document-end">',csDaycarosFeature('culto')+'<div class="document-end">'):csDaycarosGoiBase(route);};
const csDaycarosBovasBase=bovasSupplement;
bovasSupplement=function(){return csDaycarosBovasBase()+csDaycarosFeature('bovas');};
const csDaycarosCameraBase=cameraman;
cameraman=function(){return csDaycarosCameraBase().replace('<div class="document-end">',csDaycarosFeature('camera')+'<div class="document-end">');};
const csDaycarosResenhinhosBase=resenhinhos;
resenhinhos=function(){return csDaycarosResenhinhosBase().replace('<div class="document-end">',csDaycarosFeature('resenhinhos')+'<div class="document-end">');};
const csDaycarosIncidentBase=incidentPage;
incidentPage=function(route){const html=csDaycarosIncidentBase(route);if(route!=='inc-078')return html;const gallery='<section><h2>Três momentos do confronto</h2><p class="mono">Artes fornecidas pelo autor. Imagens com amputação; reconstrução narrativa, não fotografias periciais.</p>'+csDaycarosStory.chapters.filter(c=>c.image).map(c=>islandFigure(c.image,c.alt,c.caption)).join('')+csDaycarosLinks()+'</section>';return html.replace('<div class="document-end">',gallery+'<div class="document-end">');};

const csDaycarosCult=goiRecords.find(g=>g.id==='003');
csDaycarosCult.stance='DEVOTO IDENTIFICADO / ESTRUTURA EM INVESTIGAÇÃO';
csDaycarosCult.records.push('INC-078: Corte Seco revela filiação ao culto e ataca Daycaros por considerá-lo um falso deus. O padre vence; o soldado sofre amputação do braço direito. Não há ordem coletiva demonstrada.');
csDaycarosCult.links.push(['inc-078','INC-078 / filiação e agressão individual'],['cron-cs-002','O herege não tinha alvará']);
csDaycarosCult.organization+=' Após o INC-078, Corte Seco é identificado como devoto por sua declaração e material pessoal. Isso não esclarece a direção do culto ou demonstra uma ordem para o ataque.';
csDaycarosCult.figures.push(['Soldado Corte Seco','Devoto identificado / filiação revelada no INC-078','Declara ligação com rodas do culto anteriores ao ingresso na Fundação e apresenta material pessoal. Ataca Daycaros por interpretação própria; ordem de uma liderança religiosa não demonstrada. Permanece internado, sem braço direito e fora de serviço.','agente-corte-seco.webp']);
csDaycarosCult.figureCaption='Corte Seco: retrato de cadastro ANTERIOR ao INC-078, não aparência atual após a amputação. Oficiante e Devota continuam perfis genéricos; Recobo é divindade alegada, sem existência comprovada.';
csDaycarosCult.open[3]='Se há violência organizada ou instalações próprias do culto. O ataque individual de Corte Seco no INC-078 é confirmado; uma ordem coletiva não foi demonstrada.';
csDaycarosCult.capabilities[1][1]='No INC-078, um devoto usa indevidamente a armadura e a espada da Fundação. Não é confirmação de arsenal próprio ou força militar do culto.';
csDaycarosCult.capabilities[3][1]='Corte Seco identificado após o INC-078; direção, número de adeptos e estrutura da organização ainda sob investigação.';
goiPresentation['003'].current='INV-REC-01 permanece aberto. No posterior INC-078, Corte Seco revela ser devoto e ataca Daycaros por conta própria. É o primeiro integrante individual identificado com segurança; o padre vence e o soldado permanece internado.';
goiPresentation['003'].links.push(['inc-078','Agressão individual / INC-078']);
timelineThreads.push({title:'Corte Seco e Daycaros / a fé virou agressão',people:['Soldado Corte Seco','Padre Daycaros','Dr. Bovas','Camera Man'],groups:['Segurança e Operações','Resenhinhos','Culto do Deus Recobo'],events:[
 {when:'Semanas após o INC-077 / antes do INC-078',title:'Recuperação anterior e ensaio restrito',text:'Flanco cicatrizado, reparos concluídos e liberação limitada para ensaio. Não apaga o afastamento dos relatos anteriores nem autoriza confronto.',links:[['cron-cot-cs-001','Recuperação anterior']]},
 {when:'INC-078 / minutos 0–6',title:'Filiação revelada e duelo não autorizado',text:'Corte Seco se declara devoto, acusa Daycaros de usurpar sua fé e ataca. O padre manifesta defesas, vence e interrompe a luta após amputação do braço direito do soldado.',links:[['cron-cs-002','Ler a crônica'],['inc-078','Relatório']]},
 {when:'Minuto oito e acompanhamento posterior',title:'Retirada, cirurgia e apuração',text:'Sete pessoas da Fundação presentes, um ferido grave, zero mortos ou desaparecidos. Corte Seco estável, internado e afastado, sem regeneração ou prótese funcional. Daycaros não contido; identidade divina e comando do culto não esclarecidos.',links:[['soldado-corte-seco','Situação atual'],['goi-003','O que muda na investigação']]}
]});

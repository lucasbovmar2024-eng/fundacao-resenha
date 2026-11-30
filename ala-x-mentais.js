/* Interlúdios privados posteriores ao primeiro movimento. Não são gravações ou novos incidentes. */
const axDivinePowers=[
 ['Luz de Amparo','Manifesta luz divina capaz de assumir forma e sustentar uma proteção localizada. Pode distribuir um impacto e afastar uma ameaça física de quem escolhe proteger.','O efeito não transforma o protegido em servo e não impõe obediência. Alcance máximo e confronto com outras anomalias não foram ensaiados na BR-67.'],
 ['Restituição','Recompõe tecidos vivos e restaura funções comprometidas por lesões. A faculdade alcança seu próprio corpo e pode ser dirigida a outro ser vivo.','Recomposição não apaga dor vivida, lembranças ou decisões. Não há ressurreição documentada. A coleta mantém perda de integridade acima da recuperação observada no regime atual.'],
 ['Sustentação da existência','Mantém a própria continuidade vital em condições nas quais um organismo comum deixaria de funcionar. Essa persistência explica por que permanece consciente durante a deterioração extrema.','Persistir não significa deixar de sentir. O desgaste da forma é real; a sala não demonstrou que conservar o ciclo seja equivalente a conservar seu bem-estar.'],
 ['Ícor divino','Seu sangue ou fluido divino conserva atividade anômala depois de separado do corpo. A emissão luminosa é uma expressão visível de uma propriedade que pode persistir em material recolhido.','A atividade não torna qualquer pessoa capaz de usá-lo. Estabilização, rendimento e compatibilidade dependem de condições que não foram entregues integralmente à equipe brasileira.'],
 ['Força angélica','O corpo e as asas exercem esforços muito superiores aos de um humano. Mesmo deteriorado, ele produziu deformação num apoio com uma contração limitada durante o INC-062.','A pequena amplitude vista no incidente não estabelece seu teto de força. A equipe local não realizou uma prova de esforço máximo ou um combate contra a entidade.'],
 ['Percepção alada','Os olhos distribuídos entre as penas permitem atenção a pontos que não estão diante do rosto. A atividade pode acompanhar movimentos distintos no recinto.','Percepção não equivale a onisciência ou acesso automático ao pensamento de alguém. O campo visual completo e os limites de atenção permanecem em avaliação.']
];
function axDivinePowersSection(){return `<h2>04 / Poderes da entidade</h2><p>SCP-4824 possui faculdades de proteção, restituição e sustentação de vida, além da força e da percepção associadas à sua forma angelical. Seu estado atual mostra desgaste intenso, não um inventário completo do que pode fazer.</p><div class="ax-grid">${axDivinePowers.map(([name,effect,limit])=>`<section class="ax-card"><h3>${name}</h3><p>${effect}</p><p><b>Condição e limite conhecido:</b> ${limit}</p></section>`).join('')}</div><p>Esse quadro distingue as capacidades da entidade dos acontecimentos já observados no recinto. Não acrescenta curas, ressurreições ou novos testes aos relatórios anteriores.</p><section class="entity-conduct"><h3>Por que a Ala X o considera valioso</h3><p>A entidade reúne uma fonte de atividade divina, capacidade de recomposição e material que permanece anômalo fora do corpo. O interesse estratégico está em obter um recurso raro com aplicações de proteção, recuperação e estabilização de sistemas anômalos, sob custódia exclusiva.</p><p>O conjunto recolhe e conserva o material; a Ala X controla seu inventário, seu estudo e suas remessas. Uma fonte viva capaz de recomposição oferece possibilidade de produção recorrente, embora a coleta atual degrade o corpo. Isso não demonstra rendimento infinito nem que o sofrimento seja necessário para produzir o recurso.</p><p>A destinação concreta das remessas e os projetos beneficiados continuam compartimentados. O arquivo brasileiro descreve o valor do material sem identificar quem o recebe ou confirmar sua relação com capacidades individuais.</p><p>Joana mantém a objeção: utilidade comprovada não responde, por si, por que uma entidade cooperativa deve ser submetida a esse regime. Bovas continua interessado no potencial do recurso e não adota automaticamente a conclusão dela.</p></section>`;}
const axMentalConversations=[
 {id:'permissao',title:'I — Antes de entrar',context:'Depois do INC-062 e da entrega do parecer, Joana volta à galeria de observação. O interfone está fechado. A primeira impressão é de uma pergunta aguardando resposta, não de uma voz que já tomou a sala.',lines:[
 ['SCP-4824','Posso falar com você por aqui?'],
 ['Joana','Por onde?'],
 ['SCP-4824','Onde a sua resposta está agora. Posso?'],
 ['Joana','Pode.'],
 ['SCP-4824','Obrigado.'],
 ['Joana','Você está lendo tudo que penso?'],
 ['SCP-4824','Estou ouvindo o que você escolhe me dizer. O que não oferece continua seu.'],
 ['Joana','E se eu quiser que pare?'],
 ['SCP-4824','Eu paro.'],
 ['Joana','Pare.']
 ],after:'A presença se retira. Não deixa uma palavra de despedida dentro da ordem que recebeu. Joana espera, formula a decisão e o chama de novo. Só então a conversa retorna.',extra:[['Joana','Pode voltar. Eu queria conferir.'],['SCP-4824','Eu sei o que você me disse. Não preciso saber o que guardou para si.']]},
 {id:'travas',title:'II — A parte que não é de metal',context:'Numa visita posterior, Joana acompanha o trecho dos cabos que desaparece na parte superior da estrutura. Já anotou onde o apoio cedeu. A pergunta seguinte ela mantém dentro da conversa que escolheu continuar.',lines:[
 ['Joana','O que eles fizeram para impedir você de sair?'],
 ['SCP-4824','Fizeram isto. Impedir é outra pergunta.'],
 ['Joana','Estou perguntando se você conseguiria se soltar.'],
 ['SCP-4824','Eu poderia sair se quisesse. Poderia romper o que prende meu corpo e deixar esta unidade.'],
 ['Joana','Mesmo assim? Nesse estado?'],
 ['SCP-4824','Mesmo assim.'],
 ['Joana','Então por que continua aí?'],
 ['SCP-4824','Porque escolhi não substituir a vontade de vocês pela minha força. Vim oferecer ajuda. Não vim decidir por todos que encontrasse.'],
 ['Joana','Eles escolheram te prender.'],
 ['SCP-4824','E alguém pode escolher me libertar.'],
 ['Joana','Isso faz a vontade deles valer mais que a sua?'],
 ['SCP-4824','A minha vontade é a que mantém essa decisão. Ela não transforma a crueldade deles em uma coisa certa.'],
 ['Joana','Você não quer o que estão fazendo.'],
 ['SCP-4824','Não. Eu quero sair.'],
 ['Joana','Mas só vai sair se alguém soltar você.'],
 ['SCP-4824','Sim. Quero que uma pessoa escolha abrir aquilo que pessoas escolheram fechar.']
 ],after:'Joana olha outra vez para o apoio deformado. Durante a manutenção, tratara aquele movimento como a medida de uma força restante. Agora tem uma informação que não recebeu pelo console. Ela não a dita ao gravador.'},
 {id:'escolha',title:'III — Uma escolha precisa acontecer',context:'A pesquisadora retorna com uma pergunta curta. Quer saber o que a resposta anterior exige de alguém, antes de transformar uma possibilidade em promessa.',lines:[
 ['Joana','Eu quero você livre. Isso basta?'],
 ['SCP-4824','Importa. Ainda não me libertou.'],
 ['Joana','Então eu digo que você pode ir.'],
 ['SCP-4824','Você me deu uma permissão. Ainda está pedindo que eu faça sozinho aquilo que escolhi esperar de alguém.'],
 ['Joana','Você está esperando uma palavra específica?'],
 ['SCP-4824','Não há uma frase que faça o papel da decisão.'],
 ['Joana','Precisa ser alguém com autoridade sobre a unidade?'],
 ['SCP-4824','Não preciso que uma pessoa seja superior a outra para escolher me ajudar.'],
 ['Joana','E o que você chama de me libertar?'],
 ['SCP-4824','Uma ação consciente que desfaça minha custódia e me abra uma saída. Um gesto de libertação, não um comando para que eu fuja por minha conta.'],
 ['Joana','Se uma peça quebrar por acidente?'],
 ['SCP-4824','Uma falha não fez uma escolha.'],
 ['Joana','E se alguém só fingir?'],
 ['SCP-4824','Representar uma libertação para manter a prisão não é me soltar.'],
 ['Joana','Você poderia resolver tudo isso sem nós.'],
 ['SCP-4824','Poder não escolhe, Joana. Quem escolhe é quem o tem.']
 ],after:'Ele não oferece uma sequência de botões, uma trava privilegiada ou um atalho verbal. A capacidade de sair e a decisão de aguardar pertencem a ele. A ação que ainda falta pertence a outra pessoa.'},
 {id:'resposta',title:'IV — Sem escolher por ela',context:'A última conversa deste conjunto acontece depois de Joana receber outra recusa administrativa. A frase que pensa primeiro não seria a que levaria para uma entrevista oficial.',lines:[
 ['Joana','Sua ideia de livre-arbítrio está permitindo que façam isso com você.'],
 ['SCP-4824','O que fazem comigo é escolha deles. O que decidi fazer com a minha força é escolha minha. Uma coisa não absolve a outra.'],
 ['Joana','Eu posso perder meu acesso. Meu trabalho. Talvez não consiga chegar perto de você de novo.'],
 ['SCP-4824','Eu não vou escolher o que você deve perder.'],
 ['Joana','Mas está esperando que eu faça alguma coisa.'],
 ['SCP-4824','Quero ser libertado. Você continua livre para responder a isso.'],
 ['Joana','Se eu for embora?'],
 ['SCP-4824','Não vou tomar sua mente para fazer você ficar.'],
 ['Joana','Você poderia me obrigar a abrir?'],
 ['SCP-4824','Uma pessoa obrigada não escolheu me libertar. Eu não vou fazer isso.'],
 ['Joana','E Bovas?'],
 ['SCP-4824','Não conversei com ele desta maneira. Não dei a ele as respostas que dei a você.'],
 ['Joana','Eu ainda não sei como vou conseguir.'],
 ['SCP-4824','Você pode me dizer que não sabe. Não precisa me prometer uma certeza para continuar falando comigo.']
 ],after:'O corpo permanece no equipamento. As remessas continuam sendo contadas. Joana encerra a conversa por vontade própria e deixa a galeria com uma confidência, não com uma libertação concluída.'}
];
function axMentalTalks(){return axHead('scp-4824-mentais','INTERLÚDIOS NARRATIVOS / JOANA E SCP-4824','O que o interfone não ouviu','Quatro conversas mentais posteriores ao primeiro movimento.')+`<p>Estas cenas mostram ao leitor a experiência privada de Joana. Não são transcrições do interfone, gravações de Camera Man ou documentos disponíveis ao restante da instalação. A comunicação é real na história e ocorre com a aceitação da pesquisadora.</p><p>A entrada, a continuidade e o encerramento desse contato respeitam a vontade dela. A entidade não usa a conversa para vasculhar lembranças, impor sentimentos ou obter obediência.</p><nav class="chronicle-toc" aria-label="Conversas mentais">${axMentalConversations.map((talk,index)=>`<a href="#ax-mental-${talk.id}" data-ax-chapter>${index+1} / ${talk.title}</a>`).join('')}</nav>${axMentalConversations.map(talk=>`<section class="chronicle-chapter ax-mental-conversation" id="ax-mental-${talk.id}"><h2>${talk.title}</h2><p>${talk.context}</p>${axDialogue(talk.lines)}<p>${talk.after}</p>${talk.extra?axDialogue(talk.extra):''}</section>`).join('')}<section class="entity-conduct"><h2>Depois das conversas</h2><p>Joana guarda o conteúdo do contato. Bovas, Sem Nome, a Tropa X e Camera Man não recebem essa confidência nesta etapa. O parecer anterior continua sendo o documento que ela efetivamente apresentou; as cenas não o transformam retroativamente numa transcrição telepática.</p><p>Nenhuma trava foi aberta como ato de libertação. SCP-4824 permanece na unidade. A informação que Joana tem agora muda o problema que tenta resolver, sem encerrar o conflito.</p><p><a class="file-link" href="#scp-4824">Voltar à ficha</a> · <a class="file-link" href="#ax-entrevistas">Conversas registradas pelo interfone</a></p></section>`+axEnd;}

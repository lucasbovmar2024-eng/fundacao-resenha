/* Soldado terrestre tecnológico; cadastro novo, sem participação retroativa em incidentes. */
function corteSecoCard(){
 return `<a class="file-card" href="#soldado-corte-seco"><div class="file-photo"><img src="agente-corte-seco.webp" alt="Corte Seco com armadura robótica negra e espada curva" loading="lazy"></div><div class="card-body"><div class="card-id">PESSOAL DA FUNDAÇÃO / SOLDADO TERRESTRE</div><h2>Soldado Corte Seco</h2><span class="tag">COMBATE E MOBILIDADE ASSISTIDOS</span><p>Armadura robótica, previsão de movimentos, corrida em paredes, salto duplo e cabo de tração. A espada tem capacidade extrema de corte físico.</p><span class="file-link">Consultar ficha do soldado</span></div></a>`;
}

function corteSecoDossier(){
 return `${crumb('PESSOAL / SOLDADOS / CORTE SECO')}<article class="corte-seco-dossier">
 <div class="dossier-top"><div><div class="eyebrow">FICHA OPERACIONAL / CS-01 / BR-67</div><h1>Soldado Corte Seco</h1><span class="tag red">INTERVENÇÃO TERRESTRE</span> <span class="tag">TECNOLOGIA AVANÇADA</span><p class="intro">A armadura calcula o próximo movimento. Ele escolhe como responder. A espada resolve boa parte dos obstáculos; os outros continuam no relatório.</p><div class="detail-list"><b>Indicativo:</b> Corte Seco.<br><b>Apelido de corredor:</b> o rapaz da faca cara.<br><b>Nome civil:</b> reservado no cadastro.<br><b>Lotação:</b> Segurança e Operações / intervenções terrestres da BR-67.<br><b>Credencial:</b> nível 3; arquivos de missão liberados por designação.<br><b>Condição:</b> soldado humano; capacidades de combate ampliadas pelo equipamento.<br><b>Conjunto:</b> armadura robótica Mortalha-CS e lâmina CS-01.<br><b>Comando:</b> responde ao responsável operacional da missão; sem filiação automática a uma MTF.</div></div><figure class="portrait"><img src="agente-corte-seco.webp" width="1122" height="1402" alt="Referência do soldado: cabelo escuro, piercings, armadura robótica preta de placas e uma grande espada curva"><figcaption>REFERÊNCIA VISUAL / Personagem fictício a partir da imagem fornecida pelo autor. Configuração com o rosto descoberto.</figcaption></figure></div>

 <p><a class="button" href="#corte-seco-cotidiano">Ver cenas na instalação</a></p>

 <h2>01 / O soldado que usa a parede como caminho</h2>
 <p>Corte Seco atua em intervenção, aproximação rápida e combate em espaços difíceis. Consegue alcançar um ponto alto, atravessar uma fachada e chegar por um ângulo que uma equipe a pé levaria mais tempo para ocupar. Em campo, trabalha com cobertura, reconhecimento e uma rota de retirada.</p>
 <p>É humano. A velocidade, a força assistida e os recursos de mobilidade vêm da Mortalha-CS. Sem o conjunto, conserva treinamento, experiência e habilidade com a espada, mas perde os impulsos, a aderência e a assistência de reação.</p>
 <p>Tem confiança de sobra, fala baixo e gosta de terminar uma manobra difícil como se estivesse apenas atravessando a rua. Fica menos tranquilo quando alguém pergunta quanto custou. O humor aparece nas respostas curtas e nas discussões com a manutenção.</p>
 <blockquote><b>Resenhinho:</b> A escada fica do outro lado.<br><b>Corte Seco:</b> Eu vi.<br><b>Resenhinho:</b> Então por que você está na parede?<br><b>Corte Seco:</b> Pra não passar na frente da sua mira.</blockquote>

 <h2>02 / Mortalha-CS — o que a armadura faz</h2>
 <p>A estrutura robótica acompanha braços, pernas, coluna e quadril. Atuadores assistem a aceleração, sustentam o equipamento e ajudam a controlar a espada durante a mudança de direção. Placas pretas protegem as regiões vitais; juntas articuladas preservam a mobilidade.</p>
 <p>O conjunto aumenta sua velocidade de deslocamento e a rapidez de resposta. Também distribui parte do esforço de um salto ou golpe. O corpo continua recebendo aceleração, calor e impacto: uma aterrissagem ruim ou uma mudança brusca pode feri-lo mesmo com o sistema funcionando.</p>
 <div class="cell-notes">
  <div><h3>Estrutura e proteção</h3><p>O tórax e os ombros recebem placas resistentes a impactos compatíveis. Juntas, visor e regiões flexíveis continuam vulneráveis. Placa danificada precisa de reparo; não há regeneração automática.</p></div>
  <div><h3>Assistência muscular</h3><p>Coluna, quadril e membros trabalham juntos para correr, frear e manejar a lâmina. Se um atuador falha, o sistema reduz a assistência para evitar forçar o corpo. O peso restante pode obrigá-lo a abandonar a aproximação.</p></div>
  <div><h3>Equilíbrio e postura</h3><p>Sensores acompanham posição, inclinação e apoio dos pés. Correções ajudam nas transições entre piso e parede. Terreno cedendo, colisões ou perda de apoio podem exceder essa correção.</p></div>
  <div><h3>Energia e refrigeração</h3><p>Movimentos explosivos, aderência e impulsos disputam a mesma reserva. Quanto mais ele usa tudo junto, mais rápido aquece. A leitura de carga faz parte do planejamento da saída.</p></div>
 </div>
 <p>O nome de inventário <b>Mortalha-CS</b> identifica este equipamento. Mortalha, integrante do <a href="#mtf-13">Pacto da Resenha</a>, é outro operador, com recursos e função próprios.</p>

 <h2>03 / Atenção ampliada e previsão de movimentos</h2>
 <p>Óptica, sensores de distância e processamento local acompanham postura, deslocamento, direção de uma arma e mudanças no terreno. A interface destaca movimentos importantes, alerta sobre aproximações e apresenta trajetórias prováveis. O soldado recebe menos informação irrelevante e consegue escolher uma resposta mais cedo.</p>
 <p>O sistema pode antecipar, por exemplo, uma passada antes do golpe, uma mudança de peso que precede uma investida ou o giro de uma arma em sua direção. A assistência mecânica ajuda o corpo a executar a reação escolhida.</p>
 <p><strong>É previsão por cálculo, com margem de erro.</strong> O sistema não conhece o futuro nem lê pensamentos. Uma finta pode enganá-lo. Um alvo oculto, um ataque inesperado ou uma anatomia desconhecida pode deixar a previsão incompleta. Ele ainda precisa reconhecer o erro e reagir.</p>
 <div class="cell-notes">
  <div><h3>O que melhora</h3><p>Acompanhamento de alvos visíveis, atenção ao entorno, escolha de apoio e tempo de reação. O soldado pode perceber a preparação de um ataque antes de sua execução.</p></div>
  <div><h3>O que continua perigoso</h3><p>Vários alvos, fumaça, sensores danificados, movimentos imprevisíveis e fenômenos sem trajetória física observável. Detectar uma ameaça não garante velocidade ou espaço para escapar.</p></div>
 </div>
 <p>O visor pode recomendar uma esquiva que esbarra num colega ou numa área não examinada. O soldado conserva a decisão de movimento e pode recusar a sugestão. Os alertas e as respostas ficam registrados para revisão.</p>

 <h2>04 / Andar e correr em paredes</h2>
 <p>Botas e manoplas possuem superfícies de aderência ativa. O conjunto combina fixação magnética em material compatível com contato aderente para outras superfícies adequadas. A armadura distribui o peso e coordena a troca de apoio, permitindo caminhar, correr por trechos verticais e parar numa parede.</p>
 <p>Ele também pode sustentar uma posição invertida por um período limitado, com pontos de apoio suficientes. Essa posição exige mais cuidado com o peso da espada, os movimentos e a energia disponível.</p>
 <p>A parede precisa suportar a carga. Reboco solto, pintura destacando, vidro frágil, lama ou material que se desfaz podem sair junto da bota. Aderir ao acabamento não prende o acabamento ao prédio. Antes de uma travessia, ele verifica o material e preserva uma opção de retorno.</p>
 <blockquote><b>Manutenção:</b> Você arrancou a pintura inteira.<br><b>Corte Seco:</b> A bota não soltou.<br><b>Manutenção:</b> A parede soltou.<br><b>Corte Seco:</b> Então registra que o equipamento funcionou.</blockquote>
 <p class="mono">Diálogo ilustrativo de rotina; não corresponde a um incidente numerado.</p>

 <h2>05 / Salto duplo</h2>
 <p>O primeiro salto usa o impulso das pernas assistidas. Já no ar, o soldado pode acionar <strong>um segundo impulso</strong> por módulos de manobra integrados ao conjunto. Isso permite corrigir a trajetória, ganhar altura adicional ou alcançar uma borda que ficaria fora do primeiro salto.</p>
 <p>O segundo impulso tem carga e capacidade térmica limitadas. Depois dele, precisa encontrar apoio seguro e permitir a recuperação do sistema antes de repetir a sequência. Não pode reiniciar saltos indefinidamente enquanto permanece no ar.</p>
 <p>O impulso não é voo sustentado. A armadura calcula o ponto de chegada e ajuda a amortecer o pouso dentro de sua capacidade, mas altura excessiva, equipamento avariado ou falta de espaço continuam podendo causar lesão.</p>

 <h2>06 / Linha de Retorno — o cabo de tração</h2>
 <p>Um lançador integrado projeta a ponta de fixação até um ponto escolhido. Quando a ancoragem é confirmada, o recolhedor traciona o cabo e puxa o soldado para lá. Ele pode alcançar uma varanda, mudar de posição ou usar a tensão da linha para contornar um obstáculo.</p>
 <p>A combinação com salto e aderência permite transições rápidas: sair do piso, corrigir a trajetória no ar, alcançar a parede pelo cabo e fixar as botas. Cada etapa depende de haver superfície e espaço adequados; a armadura não transforma uma ancoragem ruim em apoio confiável.</p>
 <div class="cell-notes">
  <div><h3>Antes de puxar</h3><p>Confirmar fixação, resistência do ponto e caminho de chegada. O visor estima a trajetória; elementos ocultos podem invalidar a estimativa.</p></div>
  <div><h3>Durante o deslocamento</h3><p>O recolhedor regula a tração e a desaceleração. Uma linha cruzada, um obstáculo ou um alvo em movimento pode alterar o caminho e causar colisão.</p></div>
  <div><h3>Se a ancoragem falhar</h3><p>O apoio pode se soltar ou trazer parte da estrutura. O soldado precisa corrigir a queda com os recursos ainda disponíveis; não recebe um impulso extra por perder o cabo.</p></div>
  <div><h3>Limite de carga</h3><p>O sistema foi dimensionado para o conjunto do usuário e seu equipamento previsto. Passageiro, entulho ou objeto muito pesado altera a manobra e pode exceder a capacidade.</p></div>
 </div>
 <p>Há liberação de emergência da linha quando mantê-la presa se torna mais perigoso. Cabo, ancoragem e recolhedor precisam de inspeção após esforços altos. Não é possível puxar-se até um ponto no vazio sem uma fixação real.</p>

 <h2>07 / Lâmina CS-01 — corte extremo</h2>
 <p>A espada curva utiliza materiais avançados e um fio de alta precisão, auxiliado por um sistema de vibração de corte. A assistência dos braços e a estabilização da empunhadura permitem aplicar o golpe com velocidade e alinhamento difíceis para um usuário comum.</p>
 <p><strong>Consegue cortar quase tudo que encontra entre materiais comuns de campo</strong>: chapas, cabos, estruturas leves e proteções convencionais podem ser vencidos conforme espessura, acesso e condição do fio. Em peças muito grossas ou resistentes, precisa trabalhar o corte ou buscar uma região mais vulnerável.</p>
 <p>Blindagens especiais, materiais anômalos e certos corpos podem resistir, prender ou danificar a lâmina. O resultado depende do alvo; um brilho na arte ou uma indicação no visor não garante penetração.</p>
 <p>O corte é físico. A espada não remove poderes, não rompe conceitos e não fecha portais por atingir sua imagem. Cortar um cabo ou um aparelho pode interromper o que dependia daquele componente, com as consequências normais do dano.</p>
 <p>Fio danificado, vibração indisponível ou postura ruim reduzem o desempenho. A lâmina continua perigosa sem a assistência, mas perde parte da eficiência. Engenharia inspeciona o conjunto depois do emprego, em vez de assumir que a espada voltou inteira porque o soldado voltou.</p>

 <h2>08 / Como ele luta</h2>
 <p>Corte Seco usa deslocamento, leitura do adversário e mudanças rápidas de ângulo. Em vez de receber todos os golpes nas placas, procura sair da trajetória, alcançar uma posição favorável e atacar uma abertura física. A espada ganha espaço quando ele consegue escolher a aproximação.</p>
 <p>Num exemplo de exercício, recebe a indicação de uma investida, sai pela lateral com assistência das pernas e alcança um painel vertical. O adversário gira para acompanhá-lo; o cabo o leva a outro apoio e o segundo impulso corrige sua chegada. A sequência só funciona se os sensores lerem a movimentação, a fixação resistir e a rota continuar livre.</p>
 <p>Uma vez perto, a armadura estabiliza braços e tronco para o golpe. Se o alvo absorve o corte, ele precisa recuar ou mudar de estratégia. Continuar na mesma posição, esperando que a tecnologia resolva, é uma maneira rápida de perder a espada e a iniciativa.</p>
 <p class="mono">Exemplo de doutrina e treino. Não registra confronto realizado contra um SCP do catálogo.</p>

 <h2>09 / Limites que entram no plano</h2>
 <ul>
  <li><b>Energia compartilhada.</b> Correr, aderir, saltar e recolher o cabo consome recursos. O conjunto pode entrar em modo reduzido antes do fim da missão.</li>
  <li><b>Calor e desgaste.</b> Manobras seguidas aquecem atuadores e módulos. Insistir pode causar falha ou ferir o usuário.</li>
  <li><b>O corpo continua humano.</b> A armadura amplia a reação e protege, mas não remove exaustão, concussão ou lesões.</li>
  <li><b>Previsão falível.</b> Fintas, informação incompleta e fenômenos desconhecidos podem produzir uma recomendação errada.</li>
  <li><b>Terreno e ancoragem.</b> Uma parede fraca ou um ponto que cede pode interromper toda a sequência de mobilidade.</li>
  <li><b>Proteção específica.</b> Não há imunidade geral a efeitos mentais, audiovisuais, biológicos ou outras anomalias. Cada missão exige avaliação própria.</li>
 </ul>
 <p>Se a assistência principal falha, prioriza apoio firme, afastamento do confronto e retirada pela equipe. O equipamento possui recursos de liberação e manutenção, mas não há um modo de emergência que devolva energia ilimitada.</p>

 <h2>10 / Protocolo CS-01 — mobilidade com retorno</h2>
 <p><b>Gatilho:</b> missão terrestre autorizada que exija aproximação rápida, travessia difícil ou combate com apoio tecnológico. <b>Responsáveis:</b> comando operacional, soldado e técnicos designados.</p>
 <ol>
  <li><b>Conferir o conjunto.</b> Inspecionar bateria, refrigeração, atuadores, aderência, cabo e lâmina. Confirmar o que está disponível naquela configuração.</li>
  <li><b>Ler o ambiente.</b> Identificar apoios, resistência aparente, pessoas próximas, espaços de manobra e alternativas de retirada.</li>
  <li><b>Separar leitura de certeza.</b> Tratar a trajetória prevista como estimativa. O soldado confirma com a observação antes de se comprometer.</li>
  <li><b>Executar por etapas.</b> Preservar energia para frear, pousar e voltar. Não gastar o segundo impulso supondo que o cabo encontrará qualquer apoio.</li>
  <li><b>Interromper quando necessário.</b> Perda de sensores, aquecimento excessivo ou ancoragem falhando exige abandonar a sequência e buscar posição segura.</li>
  <li><b>Conferir o retorno.</b> Avaliar o soldado, registrar danos e comparar os alertas com o que aconteceu. Falha repetida deixa o componente fora de serviço até inspeção.</li>
 </ol>
 <p><b>Conclusão:</b> objetivo conferido, equipe retirada ou posição estabilizada, usuário avaliado e equipamento recebido. Uma manobra bem-sucedida não dispensa a revisão das peças.</p>

 <h2>11 / Lugar na Fundação</h2>
 <p>Corte Seco é um soldado individual de intervenção da estrutura terrestre. Pode apoiar os <a href="#resenhinhos">Resenhinhos</a> em uma missão designada, preservando o comando da equipe. Seus recursos não são equipamento padrão de toda patrulha.</p>
 <p>O <a href="#soldado-argatha">Soldado de Argatha</a> conserva seu posto e arsenal próprios. O <a href="#mtf-10">Décimo</a> mantém sua escala, logística e resposta estratégica. O <a href="#mtf-13">Pacto</a> continua com exatamente cinco integrantes. O cadastro de Corte Seco não cria outra MTF nem o coloca acima desses comandos.</p>
 <p><a href="#investigador-grilo">Grilo</a> pode fornecer pistas de uma investigação; os sensores do soldado examinam o presente. <a href="#camera-man">Camera Man</a> preserva os registros disponíveis. Engenharia cuida dos componentes; Medicina avalia as consequências para o usuário. A credencial de Corte Seco é limitada à missão e não abre automaticamente a Ala X ou os anexos reservados da Matriz-01.</p>

 <h2>12 / ENT-CS-01 — Dá para prever a manutenção?</h2>
 <p>Entrevista de cadastro com Bovas e registro de Camera Man, posterior aos documentos já publicados. Não houve exposição a um SCP nessa conversa.</p>
 <blockquote><b>Bovas:</b> Você vê o que vai acontecer?<br><b>Corte Seco:</b> A armadura calcula o que parece mais provável.<br><b>Bovas:</b> Então pode errar.<br><b>Corte Seco:</b> Pode. Eu também. Quando os dois concordam errado, a parede chega muito rápido.<br><b>Camera Man:</b> O segundo salto funciona sem chão?<br><b>Corte Seco:</b> Um impulso no ar. Depois eu preciso pousar.<br><b>Bovas:</b> E a espada corta tudo?<br><b>Corte Seco:</b> Quase tudo que vocês deixam na oficina. O que não cortar vai ganhar uma linha no relatório.<br><b>Camera Man:</b> E se a bateria acabar na parede?<br><b>Corte Seco:</b> Eu prefiro receber essa pergunta antes de subir.<br><b>Bovas:</b> Seu principal inimigo?<br><b>Corte Seco:</b> Atraso na reposição de peça.</blockquote>

 ${corteSecoRoutineGallery()}

 ${corteSecoMissionFeature('soldado-corte-seco')}

 <h2>13 / Situação atual</h2>
 <p>Soldado cadastrado para intervenções terrestres com equipamento avançado. Treino, manutenção e disponibilidade do conjunto determinam sua escala. A origem dos componentes e a carreira anterior permanecem reservadas nesta ficha.</p>
 <p>O INC-077 registra sua primeira intervenção detalhada no arquivo. Após o retorno, ficou em acompanhamento pelo ferimento no flanco e fora da escala, com armadura e espada em manutenção. Semanas depois, a cicatrização e os reparos permitiram um ensaio restrito. Durante esse ensaio ocorreu o posterior INC-078: a agressão não autorizada a Daycaros terminou com perda do braço direito e novo afastamento integral. Os incidentes anteriores conservam seus participantes e resultados.</p>
 <p><a class="file-link" href="#soldados">Soldados da Fundação</a> · <a class="file-link" href="#ala-operacoes">Apoio operacional e planta</a> · <a class="file-link" href="#fundacao">Autoridade e departamentos</a></p><div class="document-end">FIM DA FICHA / CS-01 · UNIVERSO FICTÍCIO FUNDAÇÃO RESENHA</div></article>`;
}

function corteSecoRelated(){return `<section class="entity-conduct"><h2>Intervenção terrestre / Soldado Corte Seco</h2><p>O cadastro descreve armadura robótica, leitura preditiva de movimentos e mobilidade assistida. Após o INC-078, Corte Seco permanece internado e fora de serviço, sem braço direito; armadura e lâmina estão retidas para perícia. As capacidades do equipamento não indicam disponibilidade atual para uma missão. Não participou dos registros anteriores desta ficha.</p><p><a class="file-link" href="#soldado-corte-seco">Equipamento, função e protocolo CS-01</a></p></section>`;}
const corteSecoGriloBase=griloDossier;
griloDossier=function(){return corteSecoGriloBase().replace('<div class="document-end">',corteSecoRelated()+'<div class="document-end">');};
const corteSecoArgathaBase=argatha;
argatha=function(){return corteSecoArgathaBase().replace('<div class="document-end">',corteSecoRelated()+'<div class="document-end">');};
installationRosterGroups[1].entries.push({name:'Soldado Corte Seco',role:'Intervenção terrestre / fora de serviço após o INC-078; retrato anterior à amputação',route:'soldado-corte-seco',wing:'operacoes',image:'agente-corte-seco.webp'});
const corteSecoOperationsWing=installationWings.find(wing=>wing.id==='operacoes');
corteSecoOperationsWing.people.push(['soldado-corte-seco','Corte Seco / intervenção tecnológica']);
corteSecoOperationsWing.links.push(['soldado-corte-seco','Corte Seco / equipamento e protocolo CS-01']);

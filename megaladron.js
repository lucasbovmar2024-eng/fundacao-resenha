const megaladronPlans = [
  {
    name: 'A / Observação de rotina',
    trigger: 'Presença confirmada no T-1313, com nível e comportamento habituais.',
    owner: 'Equipe aquática e plantão de monitoramento.',
    steps: ['Conferir visualização, duas leituras independentes de nível e registro de abastecimento.', 'Manter a galeria seca e recolher amostras pelo circuito dedicado.', 'Conduzir alimentação e entrevistas pelos pontos próprios. Registrar qualquer diferença de volume ou origem aparente da água.'],
    end: 'Passagem do turno com presença e leituras conferidas.',
    failure: 'Diferença persistente de nível ou reação territorial aciona o Plano B.'
  },
  {
    name: 'B / Subida de nível ou sucção',
    trigger: 'Água acima da faixa observada, transbordamento ou abertura de boca com corrente em direção à entidade.',
    owner: 'Supervisor aquático, manutenção e Resenhinhos.',
    steps: ['Retirar pessoas da borda e interditar a galeria molhada.', 'Usar o volume de reserva e os canais de recolhimento, acompanhando a resposta pelos instrumentos remotos.', 'Registrar a sequência antes de alterar o circuito. Intervenções junto à água aguardam a estabilização.'],
    end: 'Galeria seca, corrente cessada e nível acompanhado durante a observação.',
    failure: 'Se o nível continuar subindo, evacuar o setor e ampliar o isolamento.'
  },
  {
    name: 'C / Ausência no tanque',
    trigger: 'Manifestação deixa de ser localizada ou é avistada em outro corpo d’água.',
    owner: 'Central, pesquisa e equipe de recuperação externa designada.',
    steps: ['Comparar imagem e sonar sem tratar um único sensor como prova de ausência.', 'Isolar acessos às águas do setor e verificar relatos externos.', 'Designar os Resenhinhos com apoio técnico aquático para conferir o local e preparar uma recepção monitorada. Reavaliar os reforços conforme a resistência e o risco encontrados.'],
    end: 'Entidade novamente acompanhada e percurso documentado até onde os registros permitem.',
    failure: 'Manter estado de contenção comprometida e investigação de avistamentos.'
  },
  {
    name: 'D / Água de procedência desconhecida',
    trigger: 'Amostra incompatível com o circuito ou aumento de volume sem entrada registrada.',
    owner: 'Pesquisa e equipe de amostragem.',
    steps: ['Separar a amostra por local e horário de coleta.', 'Comparar composição, resíduos e registros de piscinas ou reservatórios relatados à inteligência.', 'Interrogar a entidade sobre o trecho. Arquivar a fala junto dos resultados de laboratório.'],
    end: 'Lote de amostras identificado e parecer de procedência emitido, mesmo quando inconclusivo.',
    failure: 'Preservar o material em reserva isolada e manter a origem em investigação.'
  },
  {
    name: 'E / Pressão Abissal',
    trigger: 'Pico localizado de pressão, deformação de equipamento submerso ou ataque contra uma estrutura da unidade.',
    owner: 'Supervisor aquático, Contenção e Engenharia e Resenhinhos.',
    steps: ['Suspender atividades na água e afastar a equipe da borda e dos painéis de observação.', 'Acompanhar os sensores de pressão por leitura remota. Não enviar mergulhadores ou tentar bloquear uma passagem para forçar a cooperação.', 'Isolar o trecho afetado e verificar a estrutura depois que o pico cessar. A decisão de reabrir o setor depende das leituras e da inspeção técnica.'],
    end: 'Pressão acompanhada sem novos picos, equipamento avariado isolado e estrutura liberada pelos responsáveis.',
    failure: 'Evacuar o setor se houver deformação estrutural, vazamento ou repetição dos picos. Manter o acompanhamento remoto.'
  }
];

function megaladronCard() {
  return `<a class="file-card" href="#scp-1313"><div class="file-photo"><img src="megaladron.webp" alt="Megaladron, criatura de corpo de tubarão e cabeça humanoide barbada" loading="lazy"></div>
    <div class="card-body"><div class="card-id">OBJETO Nº SCP-1313</div><h2>Megaladron</h2><span class="tag red">KETER</span> <span class="tag">TERRITORIAL / OPORTUNISTA</span>
    <p>A água some de um lugar e aparece em outro. Ele diz que o problema é o encanamento.</p><span class="file-link">ABRIR DOSSIÊ COMPLETO ↗</span></div></a>`;
}

function megaladronContainment() {
  return `<section class="containment-unit" id="cela-1313"><div class="eyebrow">UNIDADE AQUÁTICA T-1313</div>
    <h2>Tanque de circuito fechado e galeria seca</h2>
    <p>O tanque tem circuito dedicado, volume de reserva e faixa de observação elevada. A equipe mede a água recebida e recolhida em linhas separadas. O circuito fechado permite detectar diferenças de volume, mas a transferência anômala continua sob investigação.</p>
    <figure class="cell-interior"><a href="tanque-1313-ocupado.webp" aria-label="Ampliar o Megaladron no tanque"><img src="tanque-1313-ocupado.webp" width="1536" height="1024" alt="Megaladron visível dentro do tanque azul, visto da galeria seca da unidade T-1313" loading="lazy"></a><figcaption>VISTA INTERNA / Reconstituição ilustrativa da unidade com SCP-1313 em observação.</figcaption></figure>
    <figure class="cell-plate"><a href="cela-1313.svg?v=2" aria-label="Ampliar a planta do tanque"><img src="cela-1313.svg?v=2" width="1200" height="800" alt="Planta com tanque, galeria seca, reserva, amostragem e controle" loading="lazy"></a><figcaption>PLANTA / Esquema conceitual dos cinco setores, sem escala.</figcaption></figure>
    <div class="cell-notes">
      <div><h3>01 / Tanque principal</h3><p>Oferece uma área estável para observação. Imagem e sonar acompanham o corpo; sensores separados registram nível e pressão. A equipe compara essas leituras para distinguir água deslocada de um ataque de pressão.</p></div>
      <div><h3>02 / Galeria seca</h3><p>Separa as pessoas da borda de água. Entrevistas acontecem por interfone, com saída do setor mantida livre.</p></div>
      <div><h3>03 / Volume de reserva</h3><p>Recebe excedentes registrados. O material recolhido segue para análise de procedência antes de qualquer destinação.</p></div>
      <div><h3>04 / Amostragem</h3><p>Permite comparar salinidade, resíduos e características da água entre os turnos. As amostras mantêm rótulo de origem e horário.</p></div>
      <div><h3>05 / Controle</h3><p>Reúne as leituras do tanque e a comunicação. Câmera, sonar, medidores de nível e sensores de pressão mantêm registros independentes. A equipe acompanha os picos sem permanecer diante do vidro.</p></div>
    </div>
    <div class="warning">O tanque sustenta o acompanhamento atual. Água trazida de fora já apareceu sem entrada pelo circuito. A capacidade de acessar outros reservatórios permanece um limite da contenção.</div>
    <section class="containment-plans"><h2>Planos de resposta</h2>
    ${megaladronPlans.map((plan, index) => `<details class="containment-plan"${index === 0 ? ' open' : ''}><summary>Plano ${plan.name}</summary><div class="plan-body">
      <p><b>Gatilho</b> — ${plan.trigger}</p><p><b>Responsáveis</b> — ${plan.owner}</p>
      <ol>${plan.steps.map(step => `<li>${step}</li>`).join('')}</ol>
      <p><b>Encerramento</b> — ${plan.end}</p><p><b>Se falhar</b> — ${plan.failure}</p>
    </div></details>`).join('')}</section>
    <p><a class="file-link" href="#scp-1313">DOSSIÊ DO MEGALADRON ↗</a> · <a class="file-link" href="#contencao">DIRETÓRIO DE CONTENÇÃO ↗</a></p>
  </section>`;
}

function megaladronDossier() {
  return `${crumb('ANOMALIAS / SCP-1313')}<article>
    <div class="dossier-top"><div><div class="eyebrow">DOSSIÊ AQUÁTICO / SCP-1313</div>
      <h1>Megaladron</h1><span class="tag red">KETER</span> <span class="tag">TERRITORIAL / OPORTUNISTA</span>
      <div class="detail-list"><b>Estado</b> — Em acompanhamento no T-1313; contenção com limites documentados<br><b>Manifestação</b> — Corpo de tubarão, cabeça humanoide barbada e fala compreensível<br><b>Riscos principais</b> — Transferência de água, Pressão Abissal e corrente de sucção<br><b>Primeiro contato</b> — INC-053 / clube aquático fictício</div>
    </div><figure class="portrait"><img src="megaladron.webp" alt="Registro de referência do personagem Megaladron"><figcaption>REGISTRO VISUAL / Imagem do personagem fornecida para o arquivo.</figcaption></figure></div>
    <h2>01 / Descrição e comportamento</h2>
    <p>SCP-1313 se manifesta como um tubarão de grande porte com rosto humanoide, barba grisalha e boca de dentes alongados. Consegue falar mesmo submerso; as respostas são captadas pelos equipamentos de comunicação da unidade. Passa longos períodos circulando sob a superfície e costuma interromper as voltas quando a conversa menciona volume ou procedência da água.</p>
    <p>A entidade transfere água entre locais. Durante a ocorrência inicial, a piscina de um clube esvaziou e a manifestação deixou o enquadramento pelo ralo. Mais tarde, o nível do T-1313 subiu sem entrada registrada. A relação entre o tanque e o destino de toda a água retirada continua em estudo.</p>
    <h2>02 / Capacidades e limites observados</h2>
    <div class="cell-notes">
      <div><h3>Água deslocada</h3><p>O volume desaparece de um corpo d’água e pode reaparecer em outro. O alcance máximo dessa transferência continua desconhecido. A equipe ainda procura o reservatório intermediário, caso exista.</p></div>
      <div><h3>Pressão Abissal</h3><p>Megaladron concentra pressão numa região submersa do mesmo corpo d’água em que está. O efeito pode amassar equipamento, romper proteções rígidas e esmagar um alvo, mesmo numa piscina rasa. No plantão, ganhou o apelido de “taxa de profundidade”.</p><p>Ele concentra o ataque num ponto por vez. O efeito exige água contínua entre a entidade e a região atingida. No primeiro registro, alcançou um módulo a seis metros e manteve o pico por quatro segundos. Essas medidas descrevem a observação, não seu alcance ou duração máximos.</p></div>
      <div><h3>Profundidade incompatível</h3><p>A barbatana atravessa água rasa enquanto o sonar retorna um corpo abaixo do fundo medido. Essa divergência torna incerta a posição física de toda a entidade.</p></div>
      <div><h3>Passagem aquática</h3><p>O acesso pelo ralo foi visto no INC-053. O ponto de chegada só foi confirmado durante a recuperação. O alcance entre corpos d’água segue em investigação.</p></div>
      <div><h3>Sucção territorial</h3><p>Ao perder acesso a uma passagem, abre a boca e provoca corrente em sua direção. Objetos flutuantes são arrastados primeiro. A equipe trata a aproximação da borda como exposição de risco.</p></div>
    </div>
    <h2>03 / Por que Keter?</h2>
    <p>A transferência de água permite efeitos fora da unidade enquanto a manifestação ainda é vista no tanque. O volume pode variar sem uso da tubulação, e barreiras locais já provocaram reação territorial. A Pressão Abissal também ameaça equipamento e estruturas submersas. O trabalho de contenção exige acompanhar o reservatório e investigar alterações externas ao mesmo tempo.</p>
    <p>A entidade costuma ignorar pessoas afastadas da água. A postura muda quando tentam fechar um acesso ou se aproximam da boca durante a corrente. A capacidade de falar facilita as entrevistas, embora as respostas sobre procedência permaneçam evasivas.</p>
    <h2>04 / Descoberta e recuperação</h2>
    <p>O clube comunicou uma piscina vazia após uma noite sem uso. Camera Man revisou seis horas de barbatana circulando. No último minuto, Megaladron ergueu a cabeça, olhou para a câmera e disse “tava vazando”.</p>
    <p>Os Resenhinhos isolaram o clube e confirmaram seu reaparecimento no reservatório de serviço. Técnicos de Contenção e Engenharia prepararam o circuito de recepção. A entidade aceitou segui-lo até o T-1313, onde a chegada foi conferida. A recuperação foi cooperativa, sem feridos ou mobilização do Décimo.</p>
    <p><a class="file-link" href="#inc-053">LER INC-053 / A PISCINA FOI EMBORA ↗</a></p>
    <h2>05 / Entrevista 1313-A — A medição</h2>
    <blockquote><b>Bovas</b> — De onde veio essa água?<br><b>Megaladron</b> — Já tava aqui.<br><b>Bovas</b> — Ontem tinha três metros a menos.<br><b>Megaladron</b> — Então vocês tão medindo melhor.<br><b>Joana</b> — O tanque tava com entrada fechada.<br><b>Megaladron</b> — E vocês vieram pela porta. Cada um tem seu jeito.<br><b>Bovas</b> — Tem outro lugar ligado a esse tanque?<br><b>Megaladron</b> — Tem o lado de lá.</blockquote>
    <h2>06 / Registros de observação</h2>
    <ul>
      <li><b>REG-1313-01 / Piscina rasa.</b> A distância entre a barbatana e o fundo aparente divergiu do sonar. A equipe preservou as duas leituras.</li>
      <li><b>REG-1313-02 / Abastecimento fechado.</b> O nível subiu durante a madrugada. O circuito de entrada permaneceu fechado, e o excedente foi recolhido no volume de reserva.</li>
      <li><b>REG-1313-03 / Amostras.</b> Um turno recolheu água com cheiro de cloro e folhas; outro, uma amostra salina. Os resultados orientam busca de procedência. A identificação de um local exige correspondência documental.</li>
    </ul>
    <h2>07 / Unidade aquática e planos</h2>${megaladronContainment()}
    <h2>08 / INC-054 — A conta não fecha</h2>
    <p>Uma subida rápida de nível inundou parte da galeria de serviço. A equipe retirou os funcionários, recolheu o excedente e encontrou uma pulseira de visitante entre as folhas. A pulseira tinha o nome do clube do primeiro contato. A data estava ilegível.</p>
    <p><a class="file-link" href="#inc-054">LER OCORRÊNCIA E CONSEQUÊNCIAS ↗</a></p>
    <h2>09 / Entrevista 1313-B — Achados e perdidos</h2>
    <blockquote><b>Joana</b> — Essa pulseira veio com a água?<br><b>Megaladron</b> — Veio boiando.<br><b>Joana</b> — O que mais ficou do outro lado?<br><b>Megaladron</b> — Vocês fizeram inventário da piscina?<br><b>Joana</b> — Estamos fazendo.<br><b>Megaladron</b> — Então me avisa se achar uma espreguiçadeira azul. Ela tá na minha frente desde terça.</blockquote>
    <h2>10 / Pendências de pesquisa</h2>
    <p>O destino intermediário da água, o alcance dos acessos e a diferença de profundidade entre imagem e sonar permanecem abertos. A pulseira ajuda a investigar uma ligação com o clube. As falas da entidade sobre objetos no trajeto ainda dependem de localização e confirmação.</p>
    <h2>11 / REG-T1313-06 — Taxa de profundidade</h2>
    <p>Em uma sessão posterior à EXP-1313-001, Bovas acompanhou por instrumentos um módulo de teste vazio, instalado a seis metros da cabeça da entidade. Megaladron concentrou o efeito no módulo sem tocá-lo. Dois sensores registraram um pico localizado de pressão; o recipiente metálico se deformou. A leitura de nível permaneceu estável, distinguindo o ataque da transferência de água.</p>
    <p>O pico durou quatro segundos. Ao encerrar a sessão, a equipe separou o módulo para análise e retirou os instrumentos avariados. Ninguém entrou na água; não houve feridos. O registro levou à revisão do monitoramento e ao Plano E da unidade.</p>
    <blockquote><b>Bovas</b> — O módulo estava no raso.<br><b>Megaladron</b> — Estava.<br><b>Bovas</b> — Por que amassou desse jeito?<br><b>Megaladron</b> — Vocês pediram uma demonstração.<br><b>Bovas</b> — Da pressão.<br><b>Megaladron</b> — Agora cabe pelo ralo.</blockquote>
    ${megaladronStoryLinks()}
    ${researchRelated("scp-1313")}<div class="document-end">FIM DO DOSSIÊ / <a href="#arquivo">VOLTAR AO ARQUIVO ↑</a></div>
  </article>`;
}

const megaladronIncidents = [
  {
    id:'INC-053', title:'A piscina foi embora', scope:'externo',
    location:'Clube fictício Recanto da Boia / interior de São Paulo', period:'Primeiro contato e recuperação de SCP-1313',
    status:'ENCERRADO / ENTIDADE RECEBIDA NO T-1313',
    people:[['Megaladron / SCP-1313','scp-1313'],['Camera Man / revisão de imagens','camera-man'],['Resenhinhos / isolamento e recuperação','resenhinhos'],['Contenção e Engenharia / apoio aquático','fundacao']],
    summary:'A piscina do clube amanheceu vazia. As imagens mostraram a barbatana de uma criatura circulando durante seis horas. Ao final, ela olhou para a câmera, disse “tava vazando” e desapareceu pelo ralo.',
    sequence:'Os Resenhinhos suspenderam o acesso às piscinas e aos reservatórios do clube. Camera Man organizou os horários das imagens. A força padrão confirmou o reaparecimento no reservatório de serviço, enquanto técnicos de Contenção e Engenharia prepararam o circuito temporário para o tanque de recepção. Depois de conversar com a equipe, a entidade aceitou seguir a água até o T-1313. Os observadores confirmaram sua chegada. A cooperação permitiu a recuperação sem combate ou mobilização do Décimo.',
    dialogue:[['Manutenção do clube','O motor da bomba tava desligado.'],['Camera Man','A gravação mostra a água descendo antes de alguém entrar na casa de máquinas.'],['Megaladron','Tava vazando.'],['Operador dos Resenhinhos','Você vem pelo circuito?'],['Megaladron','Depende. Tem água do outro lado?']],
    outcome:'O clube foi isolado para vistoria e o Megaladron passou a ser observado no T-1313. Nenhuma pessoa foi ferida. A quantidade retirada e a origem das rotas aquáticas ficaram em apuração.'
  },
  {
    id:'INC-054', title:'A conta não fecha', scope:'interno',
    location:'BR-67 / unidade aquática T-1313', period:'Madrugada posterior à entrevista 1313-A',
    status:'ENCERRADO / SETOR REABERTO COM RESTRIÇÕES',
    people:[['Megaladron / SCP-1313','scp-1313'],['Dra. Joana / análise','dr-joana'],['Dr. Bovas / supervisão científica','dr-bovas'],['Resenhinhos / retirada do setor','resenhinhos']],
    summary:'O nível do tanque aumentou com a entrada de abastecimento fechada. O excedente alcançou uma galeria de serviço e provocou a retirada de três funcionários.',
    sequence:'O plantão acionou os Resenhinhos e afastou a equipe da borda. O volume de reserva recolheu parte do excedente enquanto pesquisa comparava as leituras. A subida cessou durante a observação. Uma funcionária sofreu contusão leve ao escorregar e foi atendida na enfermaria. Joana identificou a pulseira do clube entre os resíduos e separou o material.',
    dialogue:[['Plantão','A entrada continua fechada.'],['Bovas','Confere o registro do tanque e o da reserva.'],['Megaladron','Se tá enchendo, não tá vazando.'],['Joana','Agora precisamos descobrir de quem é essa água.']],
    impacts:['Três funcionários retirados da galeria. Uma contusão leve, sem mortes.','Galeria interditada para limpeza e dois sensores enviados para inspeção.'],
    demonstration:'A transferência de água ocorreu sem entrada pelo circuito. A presença da entidade no tanque foi mantida nos registros durante a subida.',
    outcome:'A galeria foi limpa e os instrumentos conferidos. O plantão passou a acompanhar duas leituras de nível e o volume de reserva. A pulseira permanece arquivada para comparar a procedência da água.'
  }
];
incidentReports.push(...megaladronIncidents);

function megaladronRelated(route) {
  const reports = megaladronIncidents.filter(report => report.people.some(([, id]) => id === route));
  if (!reports.length) return '';
  return `<section class="entity-conduct"><h2>Registros aquáticos / Megaladron</h2>
    ${reports.map(report => `<p><a class="file-link" href="#${report.id.toLowerCase()}">${report.id} / ${report.title} ↗</a></p>`).join('')}
    <p><a class="file-link" href="#scp-1313">DOSSIÊ SCP-1313 ↗</a></p></section>`;
}

timelineThreads.push({
  title:'Megaladron e a água desaparecida',
  people:['SCP-1313 / Megaladron','Camera Man','Dr. Bovas','Dra. Joana'],
  groups:['Resenhinhos (MTF-R)','Contenção e Engenharia / apoio aquático'],
  events:megaladronIncidents.map(report => ({when:report.period,title:report.title,text:report.summary,links:[[report.id.toLowerCase(),'Relatório '+report.id],['scp-1313','Ficha do Megaladron']]}))
});

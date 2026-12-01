/* Plantas funcionais de cada área; desenhos ilustrativos sem escala. */
const installationPlans={
  "pesquisa": {
    "title": "Pesquisa Anômala",
    "file": "br67-planta-pesquisa.svg",
    "note": "Amostras de comportamento incerto seguem o protocolo próprio; este laboratório não substitui uma cela.",
    "rooms": [
      {
        "name": "Recepção de material",
        "use": "Conferência de procedência, responsável e condição do material.",
        "access": "Designado"
      },
      {
        "name": "Bancadas de análise",
        "use": "Instrumentos e amostras liberadas para o projeto.",
        "access": "Restrito"
      },
      {
        "name": "Preparo e limpeza",
        "use": "Preparo técnico e passagem de serviço.",
        "access": "Designado"
      },
      {
        "name": "Sala científica de Bovas",
        "use": "Discussão de projeto e decisões científicas sob sua competência.",
        "access": "Restrito"
      },
      {
        "name": "Instrumentos e comparação",
        "use": "Conferência das medições e comparação de resultados.",
        "access": "Restrito"
      },
      {
        "name": "Arquivo de projeto",
        "use": "Protocolos, revisões e resultados com procedência.",
        "access": "Restrito"
      }
    ]
  },
  "avaliacao": {
    "title": "Avaliação e Entrevistas",
    "file": "br67-planta-avaliacao.svg",
    "note": "A sala vazia não é uma nova cela. Algumas entrevistas continuam remotas por exigência do caso.",
    "rooms": [
      {
        "name": "Recepção e preparação",
        "use": "Objetivo, meios de contato e condições da sessão.",
        "access": "Designado"
      },
      {
        "name": "Sala de entrevista",
        "use": "Ambiente ajustado ao participante e ao protocolo autorizado.",
        "access": "Restrito"
      },
      {
        "name": "Registro de sessão",
        "use": "Áudio, notas e indicação de interrupções.",
        "access": "Designado"
      },
      {
        "name": "Mesa de Joana",
        "use": "Revisão científica e pareceres; sem atribuir cargo de Diretoria.",
        "access": "Designado"
      },
      {
        "name": "Observação de apoio",
        "use": "Acompanhamento e instrumentos conforme o risco.",
        "access": "Restrito"
      },
      {
        "name": "Transcrições e arquivo",
        "use": "Separação entre fala, observação e interpretação.",
        "access": "Restrito"
      }
    ]
  },
  "monitoramento": {
    "title": "Monitoramento e Arquivo",
    "file": "br67-planta-monitoramento.svg",
    "note": "Q-404 e E-005 mantêm seus isolamentos separados; não aparecem como terminais desta central.",
    "rooms": [
      {
        "name": "Consoles / Camera Man",
        "use": "Acompanhamento de fontes comuns autorizadas e atendimento a alertas.",
        "access": "Designado"
      },
      {
        "name": "Bancada técnica",
        "use": "Cabos, peças e manutenção de equipamento comum.",
        "access": "Designado"
      },
      {
        "name": "Arquivo audiovisual",
        "use": "Originais disponíveis, cópias de trabalho e lacunas identificadas.",
        "access": "Restrito"
      },
      {
        "name": "Infraestrutura de serviço",
        "use": "Equipamentos de suporte dos circuitos autorizados.",
        "access": "Restrito"
      },
      {
        "name": "Passagem do plantão",
        "use": "Registro de fontes e tarefas ainda pendentes.",
        "access": "Credencial"
      }
    ]
  },
  "investigacao": {
    "title": "Investigação e Reconstituição",
    "file": "br67-planta-investigacao.svg",
    "note": "A planta não amplia o alcance de Grilo. A escuta continua vinculada ao lugar em que ele está.",
    "rooms": [
      {
        "name": "Mesa de reconstituição",
        "use": "Grilo compara relatos, plantas, horários e fontes independentes.",
        "access": "Designado"
      },
      {
        "name": "Arquivo de vestígios",
        "use": "Peças e documentos com origem e responsabilidade registradas.",
        "access": "Restrito"
      },
      {
        "name": "Preparação da escuta",
        "use": "Pergunta principal, bloco e meios de registrar o relato.",
        "access": "Designado"
      },
      {
        "name": "Apoio e cronômetro",
        "use": "Contagem externa de 67 segundos quando há Six Seven.",
        "access": "Designado"
      }
    ]
  },
  "argatha": {
    "title": "Posto Individual de Contenção",
    "file": "br67-planta-argatha.svg",
    "note": "Posto individual de Argatha. Não é quartel de uma nova MTF nem uma unidade adicional de SCP.",
    "rooms": [
      {
        "name": "Apoio de rádio",
        "use": "Comunicação e conferência do chamado.",
        "access": "Designado"
      },
      {
        "name": "Posto de Argatha",
        "use": "Mesa de serviço e acompanhamento da designação individual.",
        "access": "Restrito"
      },
      {
        "name": "Porta de serviço",
        "use": "Passagem controlada de acordo com a ocorrência.",
        "access": "Restrito"
      },
      {
        "name": "Equipamento individual",
        "use": "Conferência de proteção, escudo e recursos de serviço.",
        "access": "Restrito"
      },
      {
        "name": "Espera de escolta",
        "use": "Recepção temporária de pessoal autorizado para a transferência.",
        "access": "Designado"
      },
      {
        "name": "Apoio técnico",
        "use": "Engenharia e manutenção conforme o chamado.",
        "access": "Designado"
      }
    ]
  },
  "operacoes": {
    "title": "Prontidão e Apoio Operacional",
    "file": "br67-planta-operacoes.svg",
    "note": "Material suspeito segue ao isolamento aplicável; a oficina não o libera por conseguir abrir a maleta.",
    "rooms": [
      {
        "name": "Passagem de ordens",
        "use": "Objetivo, equipe e comando designados.",
        "access": "Designado"
      },
      {
        "name": "Conferência de dotação",
        "use": "Proteção, rádio, iluminação e recursos de retorno.",
        "access": "Designado"
      },
      {
        "name": "Guarda de equipamento",
        "use": "Entrega autorizada e registro de responsabilidade.",
        "access": "Restrito"
      },
      {
        "name": "Recepção e retorno",
        "use": "Conferência de pessoal e material ao fim do serviço.",
        "access": "Designado"
      },
      {
        "name": "Manutenção comum",
        "use": "Inspeção e encaminhamento de avarias.",
        "access": "Designado"
      }
    ]
  },
  "expedicoes": {
    "title": "Base de Preparação dos GOYS",
    "file": "br67-planta-expedicoes.svg",
    "note": "Os cajados permanecem com funções próprias. A planta não demonstra abertura de uma nova passagem.",
    "rooms": [
      {
        "name": "Mapas e rotas",
        "use": "Lampião e Rebobina comparam plantas e registros de acessos.",
        "access": "Designado"
      },
      {
        "name": "Os quatro cajados",
        "use": "Suportes distintos para Fogo, Vento, Raio e Gelo.",
        "access": "Restrito"
      },
      {
        "name": "Escuta e registros",
        "use": "Corrente organiza pistas e confronta as fontes.",
        "access": "Designado"
      },
      {
        "name": "Material de retirada",
        "use": "Calço confere sinalização, transporte e recursos de retorno.",
        "access": "Designado"
      }
    ]
  },
  "decimo": {
    "title": "Apoio e Transporte do Décimo",
    "file": "br67-planta-decimo.svg",
    "note": "A cena do Décimo usa os rostos do registro original. Os indicativos continuam funções, não nomes pessoais.",
    "rooms": [
      {
        "name": "Carga e recuperação",
        "use": "Preparação de material e módulos vazios adequados à missão.",
        "access": "Restrito"
      },
      {
        "name": "Comando e proteção",
        "use": "Funções Rosa-01 e Rosa-02, sem representar todo o efetivo.",
        "access": "Restrito"
      },
      {
        "name": "Comunicação e interface",
        "use": "Funções Rosa-04 e Rosa-05 e conferência das fontes.",
        "access": "Restrito"
      },
      {
        "name": "Inspeção e suporte",
        "use": "Ruptura e suporte: conferência de Rosacore e recursos especiais.",
        "access": "Restrito"
      }
    ]
  },
  "pacto": {
    "title": "Base de Preparação do Pacto",
    "file": "br67-planta-pacto.svg",
    "note": "Alojamentos de Nex e Ferro-Vivo são moradias separadas. Esta planta não os transforma em baias de arsenal.",
    "rooms": [
      {
        "name": "Briefing / Véspera",
        "use": "Revisão de objetivo, dados de alvo e condições da ação.",
        "access": "Designado"
      },
      {
        "name": "Inspeção de artefatos",
        "use": "Conferência dos recursos de Sino e Mortalha.",
        "access": "Restrito"
      },
      {
        "name": "Plataforma / Ferro-Vivo",
        "use": "Espaço compatível para inspeção e manutenção do chassi.",
        "access": "Designado"
      },
      {
        "name": "Arco e comunicação",
        "use": "Conferência do recurso de Nex, sem ativar Deboche em colegas.",
        "access": "Restrito"
      },
      {
        "name": "Recepção da equipe",
        "use": "Conferência de disponibilidade e encaminhamento de apoio.",
        "access": "Designado"
      }
    ]
  },
  "convivencia": {
    "title": "Convivência e Serviços",
    "file": "br67-planta-convivencia.svg",
    "note": "Credencial de convivência não libera laboratórios, outras celas ou a custódia de Desresenha.",
    "rooms": [
      {
        "name": "Refeitório e pausa",
        "use": "Mesas de refeição e conversa de funcionários e residentes autorizados.",
        "access": "Credencial"
      },
      {
        "name": "Copa e balcão",
        "use": "Serviço de alimentação e armazenamento identificado.",
        "access": "Designado"
      },
      {
        "name": "Avisos e armários",
        "use": "Apoio ao turno e guarda de pertences comuns.",
        "access": "Credencial"
      }
    ]
  },
  "x": {
    "title": "Interface da Ala X",
    "file": "br67-planta-x.svg",
    "note": "A planta mostra somente a interface. Mantém a autoridade supranacional e não revela a operação interna de X-4824.",
    "rooms": [
      {
        "name": "Recepção de serviço",
        "use": "Registro e encaminhamento de solicitações de infraestrutura.",
        "access": "Designado"
      },
      {
        "name": "Apoio técnico BR-67",
        "use": "Execução restrita ao serviço e à área autorizados.",
        "access": "Designado"
      },
      {
        "name": "Posto da Tropa X",
        "use": "Custódia e conferência pela cadeia própria da Ala X.",
        "access": "Restrito"
      },
      {
        "name": "Partição da custódia",
        "use": "Setor interno compartimentado: sem detalhamento nesta planta de interface.",
        "access": "Restrito"
      }
    ]
  }
};

function installationPlan(id){
  const plan=installationPlans[id];
  if(!plan)return '';
  const image='<figure class="installation-functional-figure"><a href="'+plan.file+'" target="_blank" rel="noopener"><img src="'+plan.file+'" width="1200" height="900" loading="lazy" alt="Esquema funcional de '+installationEscape(plan.title)+', com ambientes, equipamentos e circulação"></a><figcaption>Esquema funcional de ambientes e acessos, sem escala. '+plan.note+'</figcaption></figure>';
  const humanized=typeof installationHumanizedFigure==='function'?installationHumanizedFigure(id,plan):'';
  return '<section class="installation-plan" id="planta-'+id+'"><h2>Planta da área</h2>'+(humanized?humanized+'<details class="installation-technical"><summary>Consultar esquema de funções e acessos</summary>'+image+'</details>':image)+(humanized?'':'<h3>Como os espaços funcionam</h3><div class="installation-plan-notes">'+plan.rooms.map((room,i)=>'<section id="ambiente-'+id+'-'+i+'" tabindex="-1"><h4><span class="installation-room-key">'+String.fromCharCode(65+i)+'</span>'+room.name+'</h4><p>'+room.use+'</p><p class="installation-room-access"><b>Acesso:</b> '+room.access+'</p></section>').join('')+'</div>')+'</section>';
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-installation-plan]');
  if(!button)return;
  document.getElementById(button.dataset.installationPlan)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
});

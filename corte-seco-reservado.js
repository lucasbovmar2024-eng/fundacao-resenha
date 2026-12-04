/* Compartimentação narrativa: não é um sistema de autenticação do site público. */
const cs078Reserved={
 code:'AR-CS-078',clearance:'ACESSO 5 / DIRETORIA E INSTÂNCIAS SUPERIORES',
 subject:'Filiação de Corte Seco ao Culto do Deus Recobo',
 access:'Colegiado Diretivo da BR-67, Dr. Bovas por prerrogativa equivalente à Diretoria e autoridades superiores habilitadas da Central Brasileira. Cargo de pesquisador sênior, credencial operacional ou participação no atendimento não concedem acesso por si só.',
 finding:'Corte Seco integra o Culto do Deus Recobo. A ligação antecede seu ingresso na Fundação e foi revelada durante o INC-078. O soldado declarou sua filiação e apresentou símbolo de argamassa e páginas devocionais de uso pessoal.',
 limits:'A filiação é confirmada no arquivo reservado. Não há demonstração de ordem do culto para o ataque, espionagem, missão de infiltração, rede de funcionários devotos ou responsabilidade por ocorrências anteriores. A acusação de que Daycaros seria um falso deus é a interpretação do soldado; não comprova a natureza do padre.',
 handling:'Circulação do depoimento, dos objetos devocionais e da análise limitada ao compartimento diretivo. As testemunhas conservam o que presenciaram e ficam vinculadas ao sigilo; prestar depoimento não autoriza consultar o dossiê completo. As equipes de saúde, manutenção e guarnição recebem somente os dados necessários ao atendimento, reparo e controle de acesso.',
 ordinary:'Agressão não autorizada a Daycaros; motivação sob apuração reservada. Soldado internado e afastado, sem braço direito; armamento retido e credencial sob revisão.'
};

function cs078ReservedHeader(){return `<div class="eyebrow">${cs078Reserved.code} / ANEXO COMPARTIMENTADO</div><h2>Arquivo reservado da Diretoria</h2><span class="tag red">${cs078Reserved.clearance}</span><p><b>Destinatários:</b> ${cs078Reserved.access}</p>`;}
function cs078ReservedFile(){return `<details class="entity-conduct cs078-reserved"><summary><b>${cs078Reserved.code} / abrir arquivo na perspectiva da Diretoria</b></summary><div>${cs078ReservedHeader()}<h3>${cs078Reserved.subject}</h3><p>${cs078Reserved.finding}</p><h3>O que a confirmação não estabelece</h3><p>${cs078Reserved.limits}</p><h3>Circulação e dever de sigilo</h3><p>${cs078Reserved.handling}</p><h3>Versão para circulação operacional</h3><p>${cs078Reserved.ordinary}</p><p>O conhecimento deste anexo não se estende automaticamente a Joana, aos demais doutores ou às tropas. O acesso de Bovas decorre de sua autoridade diretiva equivalente, não apenas do título de doutor.</p><p class="mono">Leitura na perspectiva das autoridades autorizadas do universo ficcional.</p></div></details>`;}

const cs078FeatureBase=csDaycarosFeature;
csDaycarosFeature=function(role){
 if(!['soldado','culto'].includes(role))return cs078FeatureBase(role);
 const text=role==='soldado'?cs078Reserved.ordinary:'INV-REC-01 permanece aberto. A identificação individual associada ao INC-078 foi compartimentada em anexo da Diretoria. A consulta comum não expõe nome, depoimento ou material de filiação. Isso não classifica o culto inteiro como hostil nem confirma a existência de sua divindade.';
 return `<section class="entity-conduct"><div class="eyebrow">VERSÃO DE CIRCULAÇÃO / INC-078</div><h2>Apuração de segurança reservada</h2><p>${text}</p><p>O duelo e suas consequências médicas permanecem registrados. A documentação sobre a motivação recebe acesso separado.</p>${csDaycarosLinks()}${cs078ReservedFile()}</section>`;
};

/* A ficha comum do grupo não identifica o devoto do anexo. */
const cs078CultFile=goiRecords.find(g=>g.id==='003');
cs078CultFile.stance='INVESTIGAÇÃO ABERTA / ADENDO DIRETIVO RESERVADO';
cs078CultFile.records=cs078CultFile.records.map(t=>t.startsWith('INC-078:')?'INC-078: informações de identificação e filiação mantidas em anexo compartimentado da Diretoria. Sem determinação de ordem coletiva do culto.':t);
cs078CultFile.organization=cs078CultFile.organization.replace(' Após o INC-078, Corte Seco é identificado como devoto por sua declaração e material pessoal. Isso não esclarece a direção do culto ou demonstra uma ordem para o ataque.',' Informações individuais obtidas após o INC-078 têm circulação diretiva reservada. Hierarquia, número de adeptos e liderança formal continuam sob investigação.');
cs078CultFile.figures=cs078CultFile.figures.filter(f=>f[0]!=='Soldado Corte Seco');
cs078CultFile.figureCaption='A versão de circulação não apresenta a identidade compartimentada no AR-CS-078. Oficiante e Devota continuam perfis genéricos; Recobo é divindade alegada, sem existência comprovada.';
cs078CultFile.open[3]='Se há violência organizada ou instalações próprias do culto. A apuração compartimentada do INC-078 não estabeleceu uma ordem coletiva.';
cs078CultFile.capabilities[1][1]='Não foi demonstrado arsenal próprio ou força militar do culto. A análise de equipamento associada ao INC-078 tem circulação reservada.';
cs078CultFile.capabilities[3][1]='Relatos, iconografia e adendo individual reservado à Diretoria. Direção, número de adeptos e estrutura ainda sob investigação.';
cs078CultFile.links=cs078CultFile.links.map(([id,label])=>[id,id==='inc-078'?'INC-078 / versão de circulação e anexo reservado':label]);
goiPresentation['003'].current='INV-REC-01 permanece aberto. Dados individuais associados ao INC-078 estão compartimentados no AR-CS-078, acessível na lore à Diretoria e instâncias superiores autorizadas. A versão comum não identifica a filiação.';
goiPresentation['003'].links=goiPresentation['003'].links.map(([id,label])=>[id,id==='inc-078'?'INC-078 / documentação reservada':label]);
const cs078GoiBase=goiDossier;
goiDossier=function(route){const html=cs078GoiBase(route);return route==='goi-003'?html.replace('Nenhum integrante individual identificado com segurança. Os perfis abaixo vêm de relatos.','Nenhuma identificação individual liberada nesta versão. Os perfis abaixo vêm dos relatos não classificados.'):html;};

/* O índice não deve entregar a revelação antes da abertura da leitura reservada. */
csDaycarosStory.summary='Corte Seco inicia um duelo não autorizado com Daycaros e é derrotado. O relato completo da motivação e da escuta posterior integra o arquivo reservado da Diretoria; a versão comum preserva o balanço e as consequências.';
const cs078ChronicleBase=chroniclePage;
chroniclePage=function(route){
 const html=cs078ChronicleBase(route);if(route!=='cron-cs-002')return html;
 return `${crumb('CRÔNICAS / DOCUMENTO RESERVADO')}<article><div class="eyebrow">CRÔNICA COMPARTIMENTADA / INC-078</div><h1>O herege não tinha alvará</h1><p>Corte Seco enfrenta Daycaros numa agressão não autorizada. O padre vence; o soldado sobrevive e permanece afastado após amputação. A motivação e os depoimentos têm circulação reservada.</p>${cs078ReservedHeader()}<details class="entity-conduct cs078-reserved"><summary><b>Abrir a crônica na perspectiva da Diretoria</b></summary><div>${html}</div></details><p><a class="file-link" href="#inc-078">Consultar versão operacional do incidente</a> · <a class="file-link" href="#soldado-corte-seco">Ficha do soldado</a></p></article>`;
};
const cs078ReportBase=incidentPage;
incidentPage=function(route){
 const html=cs078ReportBase(route);if(route!=='inc-078')return html;
 return `${crumb('INCIDENTES / INC-078 / VERSÃO DE CIRCULAÇÃO')}<article><div class="eyebrow">RELATÓRIO PARCIAL / INC-078</div><h1>O herege não tinha alvará</h1><span class="tag red">MOTIVAÇÃO COMPARTIMENTADA</span><p>${cs078Reserved.ordinary}</p><h2>Balanço operacional</h2><p>Sete pessoas da Fundação na resposta: Corte Seco, quatro Resenhinhos e dois profissionais de saúde. Um ferido grave, seis sem lesão, zero mortos e zero desaparecidos. Daycaros vence, coopera com o atendimento e permanece não contido.</p><p>A agressão não foi autorizada. A espada e a armadura seguem para perícia; o atendimento não encerra a apuração. Os dados médicos necessários continuam disponíveis às equipes responsáveis.</p>${cs078ReservedFile()}<details class="entity-conduct cs078-reserved"><summary><b>Abrir relatório integral / Diretoria e instâncias superiores</b></summary><div>${cs078ReservedHeader()}${html}</div></details><p><a class="file-link" href="#cron-cs-002">Crônica reservada</a> · <a class="file-link" href="#scp-7777">Capacidades observadas de Daycaros</a></p></article>`;
};
const cs078Thread=timelineThreads.find(t=>t.title==='Corte Seco e Daycaros / a fé virou agressão');
cs078Thread.title='Corte Seco e Daycaros / duelo e apuração reservada';
cs078Thread.groups=['Segurança e Operações','Resenhinhos'];
cs078Thread.events[1].title='Duelo não autorizado';
cs078Thread.events[1].text='Corte Seco ataca Daycaros e é derrotado, sofrendo amputação do braço direito. A motivação e as informações de filiação estão em documentação diretiva compartimentada.';
cs078Thread.events[2].text='Sete pessoas da Fundação presentes, um ferido grave, zero mortos ou desaparecidos. Corte Seco estável, internado e afastado, sem regeneração ou prótese funcional. Daycaros continua não contido; a apuração de segurança tem circulação reservada.';

/* Ilustrações de rotina; não acrescentam operações ou incidentes ao registro. */
const corteSecoRoutineScenes=[
 {id:'laboratorio',title:'Na bancada / Bovas e Joana',image:'corte-seco-laboratorio.webp',alt:'Corte Seco sentado com o braço apoiado numa bancada, Bovas aponta para um gráfico e Joana acompanha com uma prancheta',caption:'LABORATÓRIO / Avaliação do equipamento com Bovas e Joana. O gráfico representa dados de sensores; não mede o futuro.',text:'A armadura chega à bancada com registros de esforço e movimento. Bovas examina os dados, Joana questiona a interpretação e o soldado tenta explicar por que o alerta apareceu depois da manobra. O exame procura entender a margem de erro do conjunto.',links:[['dr-bovas','Dr. Bovas'],['dr-joana','Dra. Joana']]},
 {id:'treino',title:'A parede entrou na rota',image:'corte-seco-treino.webp',alt:'Corte Seco mantém ambas as botas e uma mão aderidas à parede acima do chão acolchoado, acompanhado por dois Resenhinhos de rosto fechado e um técnico',caption:'TREINO / Aderência em parede sólida, cabo de apoio e observação da equipe. A espada permanece guardada.',text:'O soldado pratica a troca dos apoios enquanto um técnico acompanha o equipamento. Dois Resenhinhos observam do lado de fora da área de manobra. O cabo oferece apoio de segurança; a aderência depende das botas, das manoplas e da resistência da superfície. Os observadores continuam com seu equipamento convencional.',links:[['resenhinhos','Resenhinhos'],['ala-operacoes','Área de apoio operacional']]},
 {id:'jjj',title:'Um enigma que o visor não resolve',image:'corte-seco-jjj.webp',alt:'Corte Seco sentado no sofá com um caderno conversa com Júnior do Enigma, canídeo de face humanoide e laço rosa, num recinto confortável',caption:'R-199 / Conversa com SCP-199-C numa visita autorizada, acompanhada por funcionário. O recinto preserva sua função de moradia sob sigilo.',text:'Corte Seco escuta Júnior do Enigma com o caderno na mão. A previsão de movimentos ajuda a acompanhar um corpo; entender uma charada exige outro trabalho. A e B não aparecem nesta cena. C continua sendo o único J.J.J. que fala e não traduz os pensamentos dos outros dois.',links:[['scp-199','J.J.J. / ficha e charadas'],['cela-199','Recinto R-199']]},
 {id:'aliados',title:'A conversa e a conta da manutenção',image:'corte-seco-aliados.webp',alt:'Corte Seco conversa com Nex de pele violeta e chifres e com Ferro-Vivo de armadura azul pesada, que segura um pequeno recibo numa área comum',caption:'CONVIVÊNCIA / Corte Seco, Nex e Ferro-Vivo conversam com o equipamento em repouso. A espada está na bainha sobre a mesa.',text:'Nex faz graça com o tamanho da espada. Ferro-Vivo examina um recibo pequeno demais para suas mãos mecânicas, enquanto Corte Seco aguarda a vez de reclamar da oficina. Os dois SCPs aliados circulam nas áreas comuns conforme suas credenciais. Esta conversa não acrescenta um integrante ao Pacto nem estabelece uma operação conjunta.',links:[['scp-666','Nex'],['scp-8080','Ferro-Vivo'],['mtf-13','Pacto da Resenha']]}
];

function corteSecoRoutineGallery(){
 return `<section id="corte-seco-cotidiano" class="corte-seco-routine"><h2>Na instalação / rotina ilustrada</h2><p>Quatro cenas conceituais de convivência, trabalho e treino na BR-67. São ilustrações de rotina, sem data de ocorrência; não representam novos incidentes ou fotografias de operações anteriores. Clique nas imagens para ampliar.</p>${corteSecoRoutineScenes.map(scene=>`<section><h3>${scene.title}</h3><figure class="island-figure"><img src="${scene.image}" width="1672" height="941" alt="${scene.alt}" loading="lazy"><figcaption>${scene.caption}</figcaption></figure><p>${scene.text}</p><p>${scene.links.map(([route,label])=>`<a class="file-link" href="#${route}">${label}</a>`).join(' · ')}</p></section>`).join('')}</section>`;
}

function corteSecoRoutineRelated(route){
 const notes={
  'dr-bovas':'Uma cena de bancada com Corte Seco e Joana ilustra a revisão dos sensores da armadura.',
  'dr-joana':'Uma cena com Bovas e Corte Seco ilustra a discussão dos dados do equipamento.',
  'resenhinhos':'A galeria do soldado mostra dois operadores da força padrão acompanhando um treino, com rostos totalmente cobertos e equipamento convencional.',
  'scp-199':'A galeria de Corte Seco inclui uma conversa ilustrativa com C no R-199. A e B não aparecem nem recebem fala; o trio conserva sua rotina e seus limites.',
  'scp-666':'Uma cena de área comum mostra Nex conversando com Corte Seco e Ferro-Vivo, com equipamentos em repouso e sem ativação do Deboche Infernal.',
  'scp-8080':'Uma cena de área comum mostra Ferro-Vivo conversando com Corte Seco e Nex. Não há interface tecnológica ou novo poder em uso.'
 };
 return notes[route]?`<section class="entity-conduct"><h2>Na instalação / galeria de Corte Seco</h2><p>${notes[route]} A imagem é uma ilustração de rotina, sem nova ocorrência no registro.</p><p><a class="file-link" href="#corte-seco-cotidiano">Ver as cenas na BR-67</a></p></section>`:'';
}

const csRoutineBovasBase=bovasSupplement;
bovasSupplement=function(){return csRoutineBovasBase()+corteSecoRoutineRelated('dr-bovas');};
const csRoutineJoanaBase=joanaDossier;
joanaDossier=function(){return csRoutineJoanaBase().replace('<div class="document-end">',corteSecoRoutineRelated('dr-joana')+'<div class="document-end">');};
const csRoutineResenhinhosBase=resenhinhos;
resenhinhos=function(){return csRoutineResenhinhosBase().replace('<div class="document-end">',corteSecoRoutineRelated('resenhinhos')+'<div class="document-end">');};
const csRoutineTrioBase=trio;
trio=function(){return csRoutineTrioBase().replace('<div class="document-end">',corteSecoRoutineRelated('scp-199')+'<div class="document-end">');};
const csRoutinePactoBase=pactoSCP;
pactoSCP=function(id){return csRoutinePactoBase(id).replace('<div class="document-end">',corteSecoRoutineRelated('scp-'+id)+'<div class="document-end">');};

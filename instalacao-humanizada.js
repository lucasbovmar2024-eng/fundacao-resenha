/* Plantas arquitetônicas ilustradas; marcadores ligam a vista aos ambientes. */
const installationHumanPlans={"pesquisa":{"file":"br67-planta-pesquisa.webp","pins":[[18,28],[48,27],[17,71],[48,72],[82,28],[82,73]]},"avaliacao":{"file":"br67-planta-avaliacao.webp","pins":[[20,73],[50,26],[80,25],[50,73],[23,28],[80,72]]},"monitoramento":{"file":"br67-planta-monitoramento.webp","pins":[[40,73],[80,70],[78,24],[21,23],[49,24]]},"investigacao":{"file":"br67-planta-investigacao.webp","pins":[[30,30],[77,30],[23,65],[76,65]]},"argatha":{"file":"br67-planta-argatha.webp","pins":[[19,22],[25,73],[48,76],[76,74],[46,27],[76,24]]},"operacoes":{"file":"br67-planta-operacoes.webp","pins":[[28,29],[66,25],[74,46],[28,75],[71,74]]},"expedicoes":{"file":"br67-planta-expedicoes.webp","pins":[[26,64],[31,21],[72,27],[77,63]]},"decimo":{"file":"br67-planta-decimo.webp","pins":[[62,27],[20,73],[49,72],[78,73]]},"pacto":{"file":"br67-planta-pacto.webp","pins":[[74,73],[20,35],[51,31],[82,35],[22,71]]},"convivencia":{"file":"br67-planta-convivencia.webp","pins":[[50,67],[36,28],[79,28]]},"x":{"file":"br67-planta-x.webp","pins":[[38,72],[29,30],[70,29],[77,63]]}};
function installationRoomLegend(id,plan){
  return '<h3 class="installation-legend-heading">Ambientes e funções</h3><div class="installation-plan-notes">'+plan.rooms.map((room,i)=>'<section id="ambiente-'+id+'-'+i+'" tabindex="-1"><h4><span class="installation-room-key">'+String.fromCharCode(65+i)+'</span>'+room.name+'</h4><p>'+room.use+'</p><p class="installation-room-access"><b>Acesso:</b> '+room.access+'</p></section>').join('')+'</div>';
}
function installationHumanizedFigure(id,plan){
  const visual=installationHumanPlans[id];
  if(!visual)return '';
  const wing=installationWings.find(item=>item.id===id);
  return '<figure class="installation-human-figure"><div class="installation-plan-description"><div class="eyebrow">PLANTA HUMANIZADA / INSTALAÇÃO BR-67</div><h3>'+installationEscape(plan.title)+'</h3><p>'+installationEscape(wing.purpose)+'</p></div><div class="installation-human-view"><a href="'+visual.file+'" target="_blank" rel="noopener" aria-label="Ampliar planta humanizada de '+installationEscape(plan.title)+'"><img src="'+visual.file+'" width="1536" height="1024" loading="lazy" alt="Planta humanizada em 3D de '+installationEscape(plan.title)+', em vista superior com paredes em corte, móveis e equipamentos"></a><div class="installation-room-pins">'+visual.pins.map(([x,y],i)=>'<button type="button" class="installation-room-pin" style="left:'+x+'%;top:'+y+'%" data-installation-room="ambiente-'+id+'-'+i+'" aria-label="'+String.fromCharCode(65+i)+' / '+installationEscape(plan.rooms[i].name)+'" title="'+installationEscape(plan.rooms[i].name)+'">'+String.fromCharCode(65+i)+'</button>').join('')+'</div></div><div class="installation-human-legend">'+installationRoomLegend(id,plan)+'</div><figcaption>Vista arquitetônica ilustrativa, sem escala. Toque nas letras para destacar a descrição do ambiente ou amplie a imagem para ver os detalhes.</figcaption></figure>';
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-installation-room]');
  if(!button)return;
  const room=document.getElementById(button.dataset.installationRoom);
  if(!room)return;
  document.querySelectorAll('[data-room-selected]').forEach(item=>item.removeAttribute('data-room-selected'));
  room.setAttribute('data-room-selected','');
  room.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});
  room.focus({preventScroll:true});
});

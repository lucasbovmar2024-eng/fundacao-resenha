(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const readSetting = key => {try {return localStorage.getItem(key);} catch {return null;}};
  const saveSetting = (key,value) => {try {localStorage.setItem(key,value);} catch { /* Reading remains available without storage. */ }};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const storedEffects=readSetting('festa-effects');
  let effects=storedEffects===null ? !reduced : storedEffects==='true';
  let active=0;
  const statuses=['Registro estável.','Guardamos seu lugar.','A cozinha fica logo ali.','Você já conhece o caminho.','A equipe também pode sentar.','Agora é intervalo.','Eu fiz espaço.','Daniel também disse que só ia olhar.','Ainda tem refrigerante.','Se voltar, não precisa trazer nada.','Documento recuperado.'];
  function updatePhase(number) {
    active=number;
    document.body.dataset.phase=String(number);
    $('#attendance').textContent=effects&&number>1&&number<10?'1 convidado presente':'1 leitor presente';
    $('#host-status').textContent=effects?statuses[number]:'Leitura sem interferências.';
    const invitation=$('.reading-title h2');
    invitation.textContent=effects&&number>=8&&number<=9?'Ainda tem lugar.':'Você acabou de chegar.';
    document.querySelectorAll('[data-nav]').forEach(a=>{
      if(Number(a.dataset.nav)===number)a.setAttribute('aria-current','true');
      else a.removeAttribute('aria-current');
    });
  }
  function setEffects(value) {
    effects=value;
    document.body.classList.toggle('effects-on',value);
    $('#effects').setAttribute('aria-pressed',String(value));
    $('#effects span').textContent=value?'ligados':'desligados';
    saveSetting('festa-effects',String(value));
    updatePhase(active);
  }
  function setTheme(light) {
    document.body.classList.toggle('light',light);
    $('#theme').textContent=light?'Tema escuro':'Tema claro';
    $('#theme').setAttribute('aria-pressed',String(light));
    saveSetting('festa-light',String(light));
  }
  setEffects(effects);
  setTheme(readSetting('festa-light')==='true');
  $('#effects').addEventListener('click',()=>setEffects(!effects));
  $('#theme').addEventListener('click',()=>setTheme(!document.body.classList.contains('light')));
  const experience=$('#experience'),outside=$('#outside');
  function leave() {
    experience.hidden=true;outside.hidden=false;
    window.scrollTo({top:0,behavior:'instant'});
    outside.focus({preventScroll:true});
    $('#attendance').textContent='Nenhum convidado retido';
  }
  function comeBack(plain=false) {
    if(plain)setEffects(false);
    outside.hidden=true;experience.hidden=false;
    const target=plain?$('#leitura'):$('#inicio');
    target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
    target.scrollIntoView({behavior:'instant'});
    updatePhase(0);
  }
  $('#exit').addEventListener('click',leave);
  $('#exit-bottom').addEventListener('click',leave);
  $('#return').addEventListener('click',()=>comeBack());
  $('#plain-return').addEventListener('click',()=>comeBack(true));
  $('.brand').addEventListener('click',()=>{if(!outside.hidden)comeBack();});
  document.querySelector('footer a').addEventListener('click',()=>{if(!outside.hidden)comeBack();});
  const chapters=[...document.querySelectorAll('[data-chapter]')];
  let scheduled=false;
  function observeReading(){
    scheduled=false;
    if(experience.hidden)return;
    let number=0;
    const threshold=window.innerHeight*.45;
    for(const chapter of chapters){if(chapter.getBoundingClientRect().top<=threshold)number=Number(chapter.dataset.chapter);}
    if(number!==active)updatePhase(number);
  }
  window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(observeReading);}},{passive:true});
  window.addEventListener('resize',observeReading);
  window.addEventListener('pageshow',observeReading);
  const dialog=$('#lightbox');
  if(typeof dialog.showModal==='function') {
    let opener=null;
    document.querySelectorAll('.image-open').forEach(a=>a.addEventListener('click',event=>{
      event.preventDefault();opener=a;
      const img=a.querySelector('img');
      dialog.querySelector('img').src=img.src;dialog.querySelector('img').alt=img.alt;
      dialog.querySelector('p').textContent=a.closest('figure').querySelector('figcaption').textContent;
      dialog.showModal();
    }));
    $('#close-image').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
    dialog.addEventListener('close',()=>opener?.focus());
  }
})();

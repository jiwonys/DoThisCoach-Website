(() => {
  const sports={general:{label:'All sports',account:'general',film:'tennis',scene:'Tennis practice',copy:'A week that makes room for your game.'},tennis:{label:'Tennis',account:'tennis',film:'tennis',scene:'Tennis practice',copy:'Your next match belongs in the plan.'},basketball:{label:'Basketball',account:'basketball',film:'basketball',scene:'Basketball practice',copy:'Your court time belongs in the plan.'},volleyball:{label:'Volleyball',account:'volleyball',film:'gym',scene:'Off-court strength training',copy:'Training around the days you play.'},soccer:{label:'Soccer',account:'soccer',film:'soccer',scene:'Soccer practice',copy:'Your next game belongs in the plan.'},pickleball:{label:'Pickleball',account:'pickleball',film:'gym',scene:'Off-court strength training',copy:'Training around the days you play.'}};
  const buttons=[...document.querySelectorAll('[data-sport]')];
  const initial=new URLSearchParams(location.search).get('sport');
  function select(key,history=false){
    key=Object.hasOwn(sports,key)?key:'general';const s=sports[key];
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sport===key)));
    document.querySelectorAll('[data-download]').forEach(a=>a.href=key==='general'?'/app/':`/app/${key}/`);
    document.querySelectorAll('[data-capture]').forEach(img=>{const feature=img.dataset.capture;img.src=`/assets/next-game/${s.account}-${feature}.webp`;if(img.closest('a'))img.closest('a').href=img.src;img.alt=`DoThis ${feature==='athlete-week'?'Athlete Week':feature} screen — ${s.label==='All sports'?'general volleyball example':s.label+' example'}`;});
    document.querySelectorAll('[data-caption]').forEach(el=>el.textContent=`Real DoThis app · ${key==='general'?'volleyball':s.label.toLowerCase()} example account`);
    document.querySelectorAll('[data-product-copy]').forEach(el=>el.textContent=s.copy);
    document.querySelectorAll('[data-film-poster]').forEach(img=>{img.src=`/assets/beyond-court/${s.film}-poster.jpg`;img.alt=s.scene;});
    document.querySelectorAll('[data-scene]').forEach(el=>el.textContent=s.scene);
    const shot=document.querySelector('.main-shot'),video=shot?.querySelector('video');
    if(video){video.pause();video.removeAttribute('src');shot.classList.remove('playing');document.querySelector('[data-film-button] span').textContent='Play practice film';video.dataset.source=`/assets/beyond-court/${s.film}.mp4`;}
    if(history){const url=new URL(location.href);if(key==='general')url.searchParams.delete('sport');else url.searchParams.set('sport',key);window.history.pushState({},'',url);}
  }
  buttons.forEach(b=>b.addEventListener('click',()=>select(b.dataset.sport,true)));
  window.addEventListener('popstate',()=>select(new URLSearchParams(location.search).get('sport')));
  document.querySelector('[data-film-button]')?.addEventListener('click',async()=>{
    const video=document.querySelector('.main-shot video'),shot=video.parentElement,button=document.querySelector('[data-film-button] span');
    if(!video.paused){video.pause();button.textContent='Play practice film';return;}
    video.src=video.dataset.source;video.hidden=false;
    try{await video.play();shot.classList.add('playing');button.textContent='Pause practice film';}catch{button.textContent='Retry practice film';shot.classList.remove('playing');}
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden){const video=document.querySelector('video');video?.pause();}});
  select(initial);
})();

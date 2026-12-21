(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const sports = {
    general: { label: 'All sports', account: 'general', example: 'volleyball', film: 'tennis', scene: 'Tennis practice', week: 'Your next game belongs in the conversation, not outside the plan.' },
    tennis: { label: 'Tennis', account: 'tennis', example: 'tennis', film: 'tennis', scene: 'Tennis practice', week: 'Court time and strength training belong in the same week. Confirm the days you play, then choose your training around them.' },
    basketball: { label: 'Basketball', account: 'basketball', example: 'basketball', film: 'basketball', scene: 'Basketball practice', week: 'The court is part of your training week. Confirm your game and gym days so the plan has the context you do.' },
    volleyball: { label: 'Volleyball', account: 'volleyball', example: 'volleyball', film: null, scene: 'Volleyball · At the net', alt: 'A volleyball attacker rises to spike against a double block', week: 'Playing Saturday? Put the match in Athlete Week so your strength sessions can account for the jumps and landings ahead.' },
    soccer: { label: 'Soccer', account: 'soccer', example: 'soccer', film: 'soccer', scene: 'Soccer practice', week: 'Pitch time matters. Confirm your sport and gym days before choosing how to fit your strength training around them.' },
    pickleball: { label: 'Pickleball', account: 'pickleball', example: 'pickleball', film: null, scene: 'Pickleball · On the move', alt: 'A pickleball player reaches for a low return with her paddle', week: 'Doubles twice this week? Add those court days so your training can account for quick stops and changes of direction.' },
  };
  const features = {
    workout: { label: 'Workout', title: 'Make the session your own.', copy: 'Build workouts around your sport, available equipment, recent training and feedback. Review your targets before you begin, then adjust your sets as you train.', detail: 'Log the work you actually do. Your completed reps and weights give future training a starting point.' },
    'athlete-week': { label: 'Athlete Week', title: 'The whole week belongs here.', copy: 'Choose your lifting, sport and recovery days. Confirm the time you can make for training before building your next session.', detail: 'A schedule you confirm gives DoThis context. You still review and choose the workout that fits.' },
    coach: { label: 'Coach', title: 'Keep the conversation going.', copy: 'A busy week. Different equipment. A session that felt too hard. Give Coach the context, ask your questions and review the guidance.', detail: 'Your notes are part of the conversation. Changes to your training remain choices you review in the app.' },
    fuel: { label: 'Nutrition', title: 'Fuel belongs in the picture.', copy: 'Log meals and follow calories and macros alongside your training. Keep the day’s nutrition in view, without a separate food diary.', detail: 'Your nutrition targets and logged meals stay visible with the rest of your day.' },
    progress: { label: 'Progress', title: 'Keep sight of the work.', copy: 'Look back on the weights, reps and workouts you actually logged. Keep a record of your training as you build consistency.', detail: 'Completed performance is your training history. Planned targets and skipped work are not the same thing.' },
  };
  const sportButtons = [...document.querySelectorAll('[data-sport]')];
  const featureButtons = [...document.querySelectorAll('[data-feature]')];
  const video = document.querySelector('.main-shot video');
  const filmButton = document.querySelector('[data-film-button]');
  const shot = document.querySelector('.main-shot');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let sport = 'general', feature = 'workout', currentFilm = null;
  function image(el, source, alt) {
    if (!el) return;
    if (el.getAttribute('src') !== source) el.src = source;
    el.alt = alt;
    const link = el.closest('a');
    if (link) link.href = source;
  }
  function stopFilm() {
    if (!video) return;
    video.pause();
    filmButton.querySelector('span').textContent = 'Play practice film';
    filmButton.setAttribute('aria-pressed', 'false');
  }
  function render() {
    const selected = sports[sport], selectedFeature = features[feature];
    sportButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.sport === sport)));
    featureButtons.forEach(button => { const active = button.dataset.feature === feature;button.setAttribute('aria-selected', String(active));button.tabIndex = active ? 0 : -1; });
    document.querySelectorAll('[data-download]').forEach(link => { link.href = sport === 'general' ? '/app/' : `/app/${sport}/`; });
    image(document.querySelector('[data-week-capture]'), `/assets/next-game/${selected.account}-athlete-week.webp`, `DoThis Athlete Week — ${selected.example} example account`);
    document.querySelector('[data-week-caption]').textContent = `Real DoThis app · ${selected.example} example account`;
    document.querySelector('[data-week-copy]').textContent = selected.week;
    const productSource = feature === 'coach' ? '/assets/you-can-too/coach-conversation.webp' : `/assets/next-game/${selected.account}-${feature}.webp`;
    image(document.querySelector('[data-product-capture]'), productSource, feature === 'coach' ? 'An example recovery conversation in DoThis Coach' : `DoThis ${selectedFeature.label} — ${selected.example} example account`);
    document.querySelector('[data-product-caption]').textContent = feature === 'coach' ? 'Real DoThis app · example Coach conversation' : `Real DoThis app · ${selected.example} example account`;
    document.querySelector('[data-product-link]').setAttribute('aria-label', `View full-size ${selectedFeature.label} example`);
    document.querySelector('[data-feature-title]').textContent = selectedFeature.title;
    document.querySelector('[data-feature-copy]').textContent = selectedFeature.copy;
    document.querySelector('[data-feature-detail]').textContent = selectedFeature.detail;
    document.querySelector('#product-panel').setAttribute('aria-labelledby', `tab-${feature}`);
    image(document.querySelector('[data-film-poster]'), `/assets/beyond-court/${selected.film ?? sport}-poster.jpg`, selected.alt ?? selected.scene);
    filmButton.hidden = !selected.film;
    video.hidden = !selected.film;
    document.querySelector('[data-scene]').textContent = selected.scene;
    if (currentFilm !== selected.film) {
      stopFilm();video.removeAttribute('src');video.load();shot.classList.remove('playing');currentFilm = selected.film;
    }
  }
  function readState() {
    const params = new URLSearchParams(location.search), requestedSport = params.get('sport'), requestedFeature = params.get('view');
    sport = Object.hasOwn(sports, requestedSport) ? requestedSport : 'general';
    feature = Object.hasOwn(features, requestedFeature) ? requestedFeature : 'workout';
    render();
  }
  function writeState() {
    const url = new URL(location.href);
    if (sport === 'general') url.searchParams.delete('sport');else url.searchParams.set('sport', sport);
    if (feature === 'workout') url.searchParams.delete('view');else url.searchParams.set('view', feature);
    if (url.href !== location.href) history.pushState({}, '', url);
  }
  function selectSport(key) { sport = key;render();writeState(); }
  function selectFeature(key) { feature = key;render();writeState(); }
  sportButtons.forEach(button => button.addEventListener('click', () => selectSport(button.dataset.sport)));
  featureButtons.forEach(button => {
    button.addEventListener('click', () => selectFeature(button.dataset.feature));
    button.addEventListener('keydown', event => {
      const index = featureButtons.indexOf(button);
      const next = event.key === 'ArrowRight' ? (index + 1) % featureButtons.length : event.key === 'ArrowLeft' ? (index - 1 + featureButtons.length) % featureButtons.length : event.key === 'Home' ? 0 : event.key === 'End' ? featureButtons.length - 1 : null;
      if (next === null) return;
      event.preventDefault();featureButtons[next].focus();selectFeature(featureButtons[next].dataset.feature);
    });
  });
  document.querySelectorAll('[data-open-feature]').forEach(link => link.addEventListener('click', () => selectFeature(link.dataset.openFeature)));
  filmButton.addEventListener('click', async () => {
    if (!currentFilm) return;
    const requested = currentFilm;
    if (!video.paused) { stopFilm();return; }
    if (!video.getAttribute('src')) video.src = `/assets/beyond-court/${currentFilm}.mp4`;
    try { await video.play();if (requested !== currentFilm || video.paused) return;shot.classList.add('playing');filmButton.querySelector('span').textContent = 'Pause practice film';filmButton.setAttribute('aria-pressed', 'true'); }
    catch { if (requested !== currentFilm) return;shot.classList.remove('playing');filmButton.querySelector('span').textContent = 'Retry practice film';filmButton.setAttribute('aria-pressed', 'false'); }
  });
  video.addEventListener('error', () => { shot.classList.remove('playing');filmButton.querySelector('span').textContent = 'Retry practice film'; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopFilm(); });
  reduced.addEventListener('change', () => { if (reduced.matches) stopFilm(); });
  new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) stopFilm(); }, { threshold: .05 }).observe(shot);
  addEventListener('popstate', readState);
  document.querySelector('#year').textContent = new Date().getFullYear();
  document.querySelectorAll('[data-download]').forEach(link => link.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('dothis:cta', { detail: { event: 'homepage_app_store_click', sport, location: link.dataset.ctaLocation } }));
  }));
  readState();
})();

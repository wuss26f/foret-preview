/* Four local photographs, progressive loading, decoded crossfades, no dependencies. */
(() => {
  const hero = document.querySelector('.home-hero');
  if (!hero) return;
  const slides = [...hero.querySelectorAll('.hero-slide')];
  const indicators = [...hero.querySelectorAll('[data-select]')];
  const playback = hero.querySelector('.hero-playback');
  const status = hero.querySelector('.hero-status');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const loaded = new Map();
  let current = 0, timer, fadeTimer, request = 0, paused = false, keyboardFocus = false, keyboard = false;
  const mayPlay = () => !paused && !motion.matches && !document.hidden && !keyboardFocus;
  function load(index) {
    if (!loaded.has(index)) {
      loaded.set(index, (async () => {
        const img = slides[index].querySelector('img');
        if (img.dataset.src) {
          img.fetchPriority = 'low';
          if (img.dataset.srcset) img.srcset = img.dataset.srcset;
          img.src = img.dataset.src;
        }
        await img.decode();
        if (!img.naturalWidth) throw new Error('Photograph unavailable');
      })().catch(error => { loaded.delete(index); throw error; }));
    }
    return loaded.get(index);
  }
  function controls() {
    const stopped = !mayPlay();
    playback.classList.toggle('is-paused', stopped);
    playback.disabled = motion.matches;
    playback.setAttribute('aria-label', motion.matches ? 'Autoplay disabled for reduced motion' : paused ? 'Play slideshow' : keyboardFocus ? 'Autoplay paused while using keyboard controls' : 'Pause slideshow');
    slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== current)));
    indicators.forEach((button, i) => button.setAttribute('aria-pressed', String(i === current)));
  }
  function settle() {
    clearTimeout(fadeTimer);
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-current', i === current);
      slide.classList.remove('is-entering');
    });
  }
  function schedule() {
    clearTimeout(timer);
    controls();
    if (mayPlay()) timer = setTimeout(() => select((current + 1) % slides.length, false), 6000);
  }
  async function select(index, manual = true) {
    clearTimeout(timer);
    const id = ++request;
    if (index === current) { schedule(); return; }
    try { await load(index); } catch (_) { if (id === request) schedule(); return; }
    if (id !== request || (!manual && !mayPlay())) return;
    settle();
    const outgoing = slides[current], incoming = slides[index];
    incoming.classList.add('is-entering');
    // A separate painted frame starts the opacity transition from zero.
    incoming.getBoundingClientRect();
    incoming.classList.add('is-current');
    current = index;
    controls();
    if (manual) status.textContent = `Photo ${index + 1} of ${slides.length}: ${incoming.querySelector('img').alt}`;
    if (motion.matches) settle();
    else fadeTimer = setTimeout(() => {
      outgoing.classList.remove('is-current');
      incoming.classList.remove('is-entering');
    }, 1850);
    // One image ahead, after the selected image has decoded. Never fetch all slides up front.
    load((current + 1) % slides.length).catch(() => {});
    schedule();
  }
  indicators.forEach(button => button.addEventListener('click', () => select(Number(button.dataset.select))));
  playback.addEventListener('click', () => { paused = !paused; ++request; schedule(); });
  document.addEventListener('keydown', event => { if (event.key === 'Tab') keyboard = true; });
  document.addEventListener('pointerdown', () => { keyboard = false; if (keyboardFocus) { keyboardFocus = false; schedule(); } }, {passive:true});
  hero.addEventListener('focusin', () => { if (keyboard) { keyboardFocus = true; ++request; schedule(); } });
  hero.addEventListener('focusout', () => queueMicrotask(() => {
    if (!hero.contains(document.activeElement)) { keyboardFocus = false; schedule(); }
  }));
  document.addEventListener('visibilitychange', () => { ++request; schedule(); });
  motion.addEventListener('change', () => { ++request; settle(); schedule(); });
  load(0).then(() => {
    hero.querySelector('.hero-controls').hidden = false;
    // Let the priority storefront paint before requesting a second photograph.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      load(1).catch(() => {});
      schedule();
    }));
  }).catch(() => {});
})();

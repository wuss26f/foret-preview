(() => {
  'use strict';
  const photos = Array.from(document.querySelectorAll('#gallery .photo-grid > button.gallery-photo'));
  if (!photos.length) return;
  // Native lazy loading may fetch nearby photos immediately. Wait for the hero
  // first, unless the visitor scrolls directly to the grid. No-JS uses the CSS fallback.
  const reveal = () => photos.forEach(photo => { photo.querySelector('img').hidden = false; });
  const hero = document.querySelector('.home-hero img');
  if (hero && !hero.complete) {
    hero.addEventListener('load', reveal, {once:true});
    hero.addEventListener('error', reveal, {once:true});
    window.addEventListener('scroll', reveal, {once:true, passive:true});
  } else reveal();
  const dialog = document.createElement('dialog');
  dialog.className = 'photo-dialog';
  dialog.setAttribute('aria-label', 'Café photo viewer');
  const toolbar = document.createElement('div'); toolbar.className = 'photo-toolbar';
  const button = (label, text) => { const el = document.createElement('button'); el.type = 'button'; el.setAttribute('aria-label', label); el.textContent = text; return el; };
  const previous = button('Previous photograph', '← Previous');
  const next = button('Next photograph', 'Next →');
  const close = button('Close photo', 'Close ×'); close.className = 'dialog-close';
  const count = document.createElement('span'); count.className = 'photo-count';
  toolbar.append(previous, count, next, close);
  const image = document.createElement('img'); image.decoding = 'async';
  const caption = document.createElement('p'); caption.setAttribute('aria-live', 'polite');
  dialog.append(toolbar, image, caption); document.body.append(dialog);
  let index = 0, opener, previousOverflow;
  const show = n => {
    index = (n + photos.length) % photos.length;
    const source = photos[index].querySelector('img');
    // Only the selected full-resolution original is requested, never prefetched.
    image.src = source.dataset.full || source.currentSrc || source.src;
    image.alt = source.alt;
    image.width = Number(source.dataset.fullWidth || source.width);
    image.height = Number(source.dataset.fullHeight || source.height);
    caption.textContent = source.alt;
    count.textContent = `${index + 1} / ${photos.length}`;
  };
  photos.forEach((el, n) => el.addEventListener('click', () => {
    opener = el; previousOverflow = document.body.style.overflow;
    show(n); dialog.showModal(); document.body.style.overflow = 'hidden'; close.focus();
  }));
  previous.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); show(index + (event.key === 'ArrowRight' ? 1 : -1)); }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => { document.body.style.overflow = previousOverflow; opener?.focus({preventScroll:true}); });
})();

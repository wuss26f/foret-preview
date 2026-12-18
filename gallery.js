(() => {
  'use strict';
  const photos = Array.from(document.querySelectorAll('#gallery .photo-grid > button.gallery-photo'));
  if (!photos.length) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'photo-dialog';
  dialog.setAttribute('aria-label', 'Restaurant photo viewer');
  const close = document.createElement('button');
  close.className = 'dialog-close';
  close.type = 'button';
  close.textContent = 'Close photo ×';
  const image = document.createElement('img');
  const caption = document.createElement('p');
  dialog.append(close, image, caption);
  document.body.append(dialog);
  let opener;
  let previousOverflow;

  photos.forEach(button => button.addEventListener('click', () => {
    const source = button.querySelector('img');
    if (!source) return;
    opener = button;
    image.src = source.dataset.full || source.currentSrc || source.src;
    image.alt = source.alt;
    // Gallery captions are optional: the current markup contains only images.
    caption.textContent = button.querySelector('span')?.textContent.replace('↗', '').trim() || source.alt;
    previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    close.focus();
  }));

  close.addEventListener('click', () => dialog.close());
  // Native dialog handles Escape; only clicks outside its bounds dismiss the backdrop.
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    opener?.focus({preventScroll: true});
  });
})();

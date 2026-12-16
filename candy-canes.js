(() => {
  'use strict';
  const layer = document.createElement('div');
  layer.className = 'candy-cane-edges';
  layer.setAttribute('aria-hidden', 'true');
  document.body.append(layer);
  let previous = '', frame;
  const protectedSelector = 'header .wrap,.hero-photo,.intro p,.intro .actions,.section-heading,.menu-toolbar,.menu-book,.menu-fine,.gallery-photo,.story-photo,#story>div,.breather p,.breather>span,#visit>div,.footer-brand,.footer-top>span,.footer-top>.text-link,.footer-bottom';
  function layout() {
    const width = document.documentElement.clientWidth;
    const height = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    const key = `${width}/${height}`;
    if (key === previous) return;
    previous = key;
    const mobile = width <= 760;
    const count = 2 * (mobile ? Math.max(6, Math.min(10, Math.round(height / 960))) : Math.max(12, Math.min(18, Math.round(height / 380))));
    const rects = [...document.querySelectorAll(protectedSelector)].map(el => {
      let r = el.getBoundingClientRect();
      if (el.matches('.breather p,.breather>span')) {
        const range = document.createRange();
        range.selectNodeContents(el);
        r = range.getBoundingClientRect();
      }
      return {left:r.left,right:r.right,top:r.top+scrollY,bottom:r.bottom+scrollY};
    });
    let seed = 73129;
    const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const right = i % 2 === 1;
      const row = Math.floor(i / 2), rows = Math.ceil(count / 2);
      const y = row === rows-1 ? height-130-random()*220 : 150 + (row + .12 + random() * .66) * (height - 310) / rows;
      const angle = (random() - .5) * 78;
      const desired = mobile ? 22 + random()*12 : 42 + random()*35;
      const rad = Math.abs(angle) * Math.PI / 180;
      const factor = .77778 * Math.cos(rad) + Math.sin(rad);
      // Keep a full rotated bounding box inside the available side margin.
      const nearby = rects.filter(r => r.top < y + desired * 2 && r.bottom > y - desired);
      const available = Math.min(width * (mobile ? .12 : .24), ...nearby.map(r => right ? width-r.right : r.left));
      const size = Math.min(desired, Math.max(8, available-8) / factor);
      const boxWidth = size * factor;
      const inset = 3 + random() * Math.max(0, available-boxWidth-7);
      const cane = document.createElement('span');
      cane.className = 'candy-cane';
      cane.style.cssText = `--cane-size:${size}px;--cane-angle:${angle}deg;--cane-facing:${random()>.5?-1:1};top:${y}px;${right?'right':'left'}:${inset+(boxWidth-size*.77778)/2}px`;
      fragment.append(cane);
    }
    layer.style.height = `${height}px`;
    layer.replaceChildren(fragment);
  }
  const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(layout); };
  document.fonts.ready.then(schedule);
  window.addEventListener('load', schedule, {once:true});
  window.addEventListener('resize', schedule, {passive:true});
  new ResizeObserver(schedule).observe(document.body);
  document.querySelectorAll('img').forEach(img => img.addEventListener('load', schedule, {once:true}));
})();

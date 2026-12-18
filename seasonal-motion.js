(() => {
  'use strict';
  if (!document.querySelector('link[href^="seasonal.css"]')) return;
  // Pause decorative animation while nobody can see the tab.
  const pause = () => document.documentElement.classList.toggle('decorations-paused', document.hidden);
  document.addEventListener('visibilitychange', pause);
  pause();
  const sources = new Map();
  const load = name => {
    if (!sources.has(name)) sources.set(name, fetch(`images/seasonal/${name === 'garland' ? 'garland-glints' : name}.svg?v=3`)
      .then(response => {
        if (!response.ok) throw new Error('Decoration unavailable');
        return response.text();
      })
      .then(text => {
        const svg = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
        if (svg.localName !== 'svg') throw new Error('Invalid decoration');
        return svg;
      }));
    return sources.get(name);
  };
  const between = (min, max) => min + Math.random() * (max - min);
  const placeGlint = surface => {
    const radius = Number(surface.dataset.radius);
    const height = Number(surface.dataset.height);
    const size = between(.82, 1.13) * Math.min(1.25, radius / 17);
    surface.querySelector('.glint-position').setAttribute('transform',
      `translate(${between(-.30, .30) * radius} ${between(-.30, .18) * height}) rotate(${between(-16, 16)}) scale(${size})`);
  };
  const randomize = svg => {
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('festive-animate');
    svg.setAttribute('focusable', 'false');
    // Unique IDs prevent gradients in repeated inline SVGs from referring to another tile.
    const suffix = Math.random().toString(36).slice(2);
    const ids = new Map(Array.from(svg.querySelectorAll('[id]'), el => [el.id, `${el.id}-${suffix}`]));
    svg.querySelectorAll('*').forEach(el => {
      for (const attr of Array.from(el.attributes)) {
        let value = attr.value;
        ids.forEach((next, old) => { value = value.replaceAll(`url(#${old})`, `url(#${next})`); });
        if (attr.name === 'id') value = ids.get(value);
        if (value !== attr.value) el.setAttribute(attr.name, value);
      }
    });
    svg.querySelectorAll('.bulb-light').forEach(el => {
      el.style.setProperty('--duration', `${between(3, 7).toFixed(3)}s`);
      el.style.setProperty('--delay', `${-between(0, 14).toFixed(3)}s`);
    });
    svg.querySelectorAll('.ornament-sparkle').forEach(surface => {
      placeGlint(surface);
      const glint = surface.querySelector('.glass-glint');
      glint.style.setProperty('--sparkle-duration', `${between(1.35, 2.95).toFixed(3)}s`);
      glint.style.setProperty('--sparkle-delay', `${-between(0, 6).toFixed(3)}s`);
    });
    return svg;
  };
  const targets = [
    ['header', 'garland'], ['footer', 'garland'], ['.breather', 'lights'],
    ['.visit>div:first-child', 'ornaments'], ['#story>div', 'mocha']
  ];
  targets.forEach(async ([selector, name]) => {
    const host = document.querySelector(selector);
    if (!host) return;
    try {
      const source = (await load(name)).cloneNode(true);
      if (name === 'garland') {
        // Cache the full foliage as one background; inline only tiny surface glints.
        for (const child of Array.from(source.children)) {
          if (['defs', 'style'].includes(child.localName)) continue;
          const glint = child.querySelector('.ornament-sparkle');
          if (!glint) child.remove();
          else child.replaceChildren(glint);
        }
      }
      const decoration = getComputedStyle(host, '::before');
      if (!decoration.backgroundImage.includes(`${name}.svg?v=3`)) return;
      const strip = document.createElement('div');
      strip.className = 'festive-motion-strip';
      strip.setAttribute('aria-hidden', 'true');
      strip.addEventListener('animationiteration', event => {
        if (event.animationName !== 'ornament-shimmer') return;
        const surface = event.target.closest('.ornament-sparkle');
        if (surface) placeGlint(surface); // Reposition only at the invisible end of a cycle.
      });
      let previousSize = '';
      const layout = () => {
        host.classList.remove('festive-motion-ready');
        const computed = getComputedStyle(host, '::before');
        const style = Object.fromEntries(['width','height','backgroundRepeat','backgroundSize','marginTop','marginRight','marginBottom','marginLeft'].map(key => [key, computed[key]]));
        host.classList.add('festive-motion-ready');
        const width = style.width;
        const height = parseFloat(style.height);
        const repeat = style.backgroundRepeat.includes('repeat-x');
        const tileWidth = repeat ? parseFloat(style.backgroundSize) : parseFloat(width);
        const size = `${width}/${height}/${tileWidth}/${style.marginLeft}/${style.marginRight}`;
        if (size === previousSize) return;
        previousSize = size;
        Object.assign(strip.style, {width, maxWidth: '100%', height: `${height}px`,
          marginTop: style.marginTop, marginRight: style.marginRight,
          marginBottom: style.marginBottom, marginLeft: style.marginLeft});
        strip.replaceChildren();
        if (name === 'garland') Object.assign(strip.style, {backgroundImage: 'url(images/seasonal/garland.svg?v=3)', backgroundSize: `${tileWidth}px ${height}px`, backgroundRepeat: 'repeat-x', backgroundPosition: 'center top'});
        const available = strip.getBoundingClientRect().width;
        if (repeat) {
          const count = Math.ceil(available / tileWidth) + 3;
          // Match the centered CSS background tile origin for odd AND even tile counts.
          const anchor = (available - tileWidth) / 2;
          const left = anchor + (Math.floor(-anchor / tileWidth) - 1) * tileWidth;
          for (let i = 0; i < count; i++) {
            const svg = randomize(source.cloneNode(true));
            Object.assign(svg.style, {position: 'absolute', left: `${left + i * tileWidth}px`,
              top: '0', width: `${tileWidth}px`, height: `${height}px`});
            strip.append(svg);
          }
        } else {
          const svg = randomize(source.cloneNode(true));
          Object.assign(svg.style, {display: 'block', width: '100%', height: '100%'});
          strip.append(svg);
        }
      };
      host.prepend(strip);
      host.classList.add('festive-motion-ready');
      layout();
      new ResizeObserver(layout).observe(host);
    } catch (error) {
      console.warn(`Festive animation unavailable for ${selector}:`, error);
      // Keep the original SVG background if enhancement is unavailable.
    }
  });
})();

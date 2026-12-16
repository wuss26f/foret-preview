(() => {
  'use strict';
  if (!document.querySelector('link[href^="seasonal.css"]')) return;
  const sources = new Map();
  const load = name => {
    if (!sources.has(name)) sources.set(name, fetch(`images/seasonal/${name}.svg?v=2`)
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
    svg.querySelectorAll('.glass-glint').forEach(el => {
      el.style.setProperty('--duration', `${between(5, 9).toFixed(3)}s`);
      el.style.setProperty('--delay', `${-between(0, 20).toFixed(3)}s`);
    });
    return svg;
  };
  const targets = [
    ['header', 'garland'], ['footer', 'garland'], ['.breather', 'lights'],
    ['.visit>div:first-child', 'ornaments']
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
          const glint = child.querySelector('.glass-glint');
          if (!glint) child.remove();
          else child.replaceChildren(glint);
        }
      }
      const decoration = getComputedStyle(host, '::before');
      if (!decoration.backgroundImage.includes(`${name}.svg?v=2`)) return;
      const strip = document.createElement('div');
      strip.className = 'festive-motion-strip';
      strip.setAttribute('aria-hidden', 'true');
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
        const size = `${width}/${height}/${tileWidth}`;
        if (size === previousSize) return;
        previousSize = size;
        Object.assign(strip.style, {width, maxWidth: '100%', height: `${height}px`,
          marginTop: style.marginTop, marginRight: style.marginRight,
          marginBottom: style.marginBottom, marginLeft: style.marginLeft});
        strip.replaceChildren();
        if (name === 'garland') Object.assign(strip.style, {backgroundImage: 'url(images/seasonal/garland.svg?v=2)', backgroundSize: `${tileWidth}px ${height}px`, backgroundRepeat: 'repeat-x', backgroundPosition: 'center top'});
        const available = strip.getBoundingClientRect().width;
        if (repeat) {
          const count = Math.ceil(available / tileWidth) + 2;
          const left = (available - count * tileWidth) / 2;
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

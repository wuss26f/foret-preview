(() => {
  'use strict';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 760px)');
  const layer = document.createElement('div');
  layer.className = 'edge-snowfall';
  layer.setAttribute('aria-hidden', 'true');
  layer.inert = true;
  document.body.append(layer);
  const random = (min, max) => min + Math.random() * (max - min);
  const pause = () => layer.classList.toggle('is-paused', document.visibilityState !== 'visible');
  const render = () => {
    layer.replaceChildren();
    layer.hidden = motion.matches;
    if (motion.matches) return;
    const count = mobile.matches ? 3 : 6;
    for (const side of ['left', 'right']) {
      const rail = document.createElement('div');
      rail.className = `snowfall-rail snowfall-rail--${side}`;
      for (let i = 0; i < count; i++) {
        const particle = document.createElement('span');
        particle.className = 'snowfall-particle';
        const duration = random(12, 25);
        // Negative phase delays distribute flakes down the viewport immediately.
        const phase = (i + random(.15, .85)) / count;
        const rotation = random(-180, 180);
        // Stratified randomness covers the whole outer band without piling into columns.
        const band = mobile.matches ? 13 : 25;
        const railWidth = mobile.matches ? 18 : 36;
        const start = ((i + random(.1, .9)) / count) * (band / railWidth) * 100;
        particle.style[side === 'left' ? 'left' : 'right'] = `${start.toFixed(3)}%`;
        const direction = side === 'left' ? 1 : -1;
        const wander = !mobile.matches && i === count - 1;
        const distance = mobile.matches ? random(1.1, 3.5) : wander ? random(8, 11) : random(2.5, 6);
        const firstDirection = wander ? 1 : Math.random() < .5 ? -1 : 1;
        const properties = {
          '--size': `${random(10, mobile.matches ? 18 : 28).toFixed(2)}px`,
          '--opacity': random(.28, .62).toFixed(2),
          '--fall-duration': `${duration.toFixed(2)}s`,
          '--fall-delay': `${(-duration * phase).toFixed(2)}s`,
          '--drift-duration': `${random(8, 18).toFixed(2)}s`,
          '--drift-delay': `${(-random(0, 18)).toFixed(2)}s`,
          '--drift-start': `${(direction * random(-.6, .6)).toFixed(3)}vw`,
          '--drift-a': `${(direction * distance * firstDirection * random(.35, .8)).toFixed(3)}vw`,
          '--drift-b': `${(direction * distance * random(.35, 1)).toFixed(3)}vw`,
          '--drift-end': `${(direction * distance * -firstDirection * random(.2, .65)).toFixed(3)}vw`,
          '--rotation-start': `${rotation.toFixed(2)}deg`,
          '--rotation-end': `${(rotation + random(-80, 80)).toFixed(2)}deg`
        };
        Object.entries(properties).forEach(([key, value]) => particle.style.setProperty(key, value));
        const crystal = document.createElement('span');
        crystal.className = 'snowfall-crystal';
        particle.append(crystal);
        rail.append(particle);
      }
      layer.append(rail);
    }
    pause();
  };
  motion.addEventListener('change', render);
  mobile.addEventListener('change', render);
  document.addEventListener('visibilitychange', pause);
  render();
})();

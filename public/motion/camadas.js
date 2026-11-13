const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ease = (from, to, amount) => from + (to - from) * amount;

export function initLayers(scene) {
  if (!scene) return { refresh: () => {} };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const layers = [...scene.querySelectorAll('[data-layer]')];
  const target = { x: 0, y: 0, progress: 0 };
  const current = { x: 0, y: 0, progress: 0 };
  let active = true;
  let raf = 0;
  let lastKey = '';
  const getProgress = () => {
    const max = Math.max(1, scene.offsetHeight - window.innerHeight);
    return clamp(-scene.getBoundingClientRect().top / max);
  };
  const write = () => {
    current.x = ease(current.x, target.x, reduced ? 1 : .05);
    current.y = ease(current.y, target.y, reduced ? 1 : .05);
    current.progress = ease(current.progress, target.progress, reduced ? 1 : .08);
    const p = current.progress;
    const values = {
      backdrop: [current.x * .05, current.y * .05 - p * innerHeight * .06, 1, 1],
      topography: [current.x * .18, current.y * .18 - p * innerHeight * .16, 1, 1],
      middle: [current.x * .34, current.y * .34 - p * innerHeight * .32, 1, 1],
      compass: [current.x * .58, current.y * .58 - p * innerHeight * .6, 1 - clamp((p - .28) / .3), 1],
      foreground: [current.x, current.y - p * innerHeight * 1.25, 1 + p * .38, 1],
      wall: [0, (1 - p) * innerHeight * .58, 1, clamp((p - .55) / .25)]
    };
    const compass = values.compass;
    const key = Object.entries(values).map(([name, val]) => `${name}:${val.map((n) => n.toFixed(2)).join(',')}`).join('|');
    if (key !== lastKey) {
      lastKey = key;
      layers.forEach((layer) => {
        const value = values[layer.dataset.layer];
        if (!value) return;
        layer.style.transform = `translate3d(${value[0].toFixed(2)}px, ${value[1].toFixed(2)}px, 0) scale(${value[2].toFixed(3)})`;
        layer.style.opacity = value[3];
      });
      scene.style.setProperty('--exit-progress', p.toFixed(3));
      scene.querySelector('[data-layer="foreground"]')?.style.setProperty('--front-opacity', String(1 - clamp(p / .34)));
      scene.querySelector('.hero-ui')?.style.setProperty('--ui-opacity', String(1 - clamp(p / .3)));
      scene.querySelector('.hero-hud')?.style.setProperty('--hud-opacity', String(1 - clamp(p / .22)));
      scene.querySelector('.hero-veil')?.style.setProperty('opacity', String(clamp((p - .5) / .4)));
    }
    if (active && !reduced) raf = requestAnimationFrame(write);
  };
  const onPointer = (event) => {
    const rect = scene.getBoundingClientRect();
    target.x = ((event.clientX - rect.left) / rect.width - .5) * -52;
    target.y = ((event.clientY - rect.top) / rect.height - .5) * -28;
  };
  const resetPointer = () => { target.x = 0; target.y = 0; };
  const onScroll = () => { target.progress = getProgress(); if (reduced) write(); };
  const observer = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    scene.classList.toggle('is-paused', !active);
    if (active && !raf && !reduced) raf = requestAnimationFrame(write);
    if (!active && raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { threshold: .01 });
  scene.addEventListener('pointermove', onPointer, { passive: true });
  scene.addEventListener('pointerleave', resetPointer, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  observer.observe(scene);
  onScroll();
  if (!reduced) raf = requestAnimationFrame(write); else write();
  return { refresh: onScroll };
}

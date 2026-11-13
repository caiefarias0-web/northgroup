import { gsap } from 'gsap';

export function initHud(scene, getCopy) {
  const heading = scene?.querySelector('[data-heading]');
  if (!heading) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const render = (value) => {
    const copy = getCopy();
    heading.textContent = copy.hudLeft[0].replace('{heading}', String(Math.round(value)).padStart(3, '0'));
  };
  if (reduce) { render(0); return; }
  const state = { value: 270 };
  gsap.to(state, { value: 0, duration: 2.8, ease: 'power2.out', onUpdate: () => render(state.value), onComplete: () => {
    gsap.to(state, { value: 2, duration: 1.7, repeat: -1, yoyo: true, ease: 'sine.inOut', onUpdate: () => render(state.value) });
  }});
}

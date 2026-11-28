const waitForFonts = () => {
  const fonts = document.fonts?.ready || Promise.resolve();
  return Promise.race([fonts, new Promise((resolve) => setTimeout(resolve, 3000))]);
};

export async function initEntrance(scene) {
  if (!scene) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  await waitForFonts();
  if (reduce) {
    scene.classList.add('is-entered');
    scene.querySelectorAll('[data-split-name] .hero-letter, .hero-copy-line').forEach((element) => { element.style.opacity = '1'; });
    return;
  }
  const name = scene.querySelector('[data-split-name]');
  if (name && !name.querySelector('.hero-letter')) {
    name.innerHTML = [...name.textContent].map((letter, index) => `<span class="hero-letter" style="--letter-index:${index}">${letter}</span>`).join('');
  }
  const nav = scene.closest('.site-shell')?.querySelector('.north-nav-wrap');
  const tl = window.gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => scene.classList.add('is-entered') });
  tl.set(scene, { autoAlpha: 1 })
    .fromTo(scene.querySelector('.hero-backdrop .hero-layer-inner'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, 0)
    .fromTo(scene.querySelector('.hero-topography .hero-layer-inner'), { autoAlpha: 0, yPercent: 8 }, { autoAlpha: 1, yPercent: 0, duration: 1.4 }, .35)
    .fromTo(scene.querySelector('.hero-middleground .hero-layer-inner'), { autoAlpha: 0, yPercent: 10 }, { autoAlpha: 1, yPercent: 0, duration: 1.5 }, .55)
    .fromTo(scene.querySelector('.hero-compass-layer .hero-layer-inner'), { autoAlpha: 0, yPercent: 20, scale: .94 }, { autoAlpha: 1, yPercent: 0, scale: 1, duration: 2.8, ease: 'power4.out' }, .62)
    .fromTo(scene.querySelector('.compass-ring--outer'), { opacity: 0 }, { opacity: 1, duration: 2.2, ease: 'power2.out' }, .8)
    .fromTo(scene.querySelector('.compass-needle-intro'), { rotation: -128, svgOrigin: '300 300' }, { rotation: 0, duration: 2.4, ease: 'elastic.out(1, .55)', clearProps: 'transform', svgOrigin: '300 300' }, .66)
    .fromTo(scene.querySelector('.hero-foreground .hero-layer-inner'), { autoAlpha: 0, yPercent: 14 }, { autoAlpha: 1, yPercent: 0, duration: 1.6 }, 1.45)
    .fromTo(scene.querySelector('.hero-lockup'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .8 }, 2.15)
    .fromTo(scene.querySelectorAll('.hero-letter'), { autoAlpha: 0, yPercent: 115 }, { autoAlpha: 1, yPercent: 0, duration: .62, stagger: .065, ease: 'power3.out' }, 2.25)
    .fromTo(scene.querySelector('.hero-pitch'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: .8 }, 2.55)
    .fromTo(nav, { autoAlpha: 0, y: -14 }, { autoAlpha: 1, y: 0, duration: .65 }, 2.7)
    .fromTo(scene.querySelectorAll('.hero-hud, .hero-explore'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .7 }, 2.8);
  return tl;
}

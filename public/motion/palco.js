export function initStage(scene) {
  if (!scene) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  scene.classList.add('is-stage-ready');
  if (reduce) scene.classList.add('is-reduced');
  const io = new IntersectionObserver(([entry]) => {
    scene.classList.toggle('is-in-view', entry.isIntersecting);
  }, { threshold: .01 });
  io.observe(scene);
}

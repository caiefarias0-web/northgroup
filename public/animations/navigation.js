export function initNav(nav, fecho) {
  if (!nav) return;
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-hidden', y > lastY + 5 && y > 70);
    nav.classList.toggle('is-light', Boolean(fecho && fecho.getBoundingClientRect().top < 76));
    lastY = y;
  };
  nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

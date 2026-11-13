/* North Group — camada premium (aditiva). Não toca em idiomas, diagnóstico, links ou Instagram. */
(() => {
  'use strict';
  const doc = document, root = doc.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const g = window.gsap, ST = window.ScrollTrigger;
  const motion = !!(g && ST) && !reduce;
  if (motion) g.registerPlugin(ST);

  /* 1. Símbolos Unicode -> ícones SVG (também após troca de idioma) */
  const P = {
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>', up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
    tri: '<path d="M12 7 19 18H5z" fill="currentColor"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    spark: '<path d="m12 3 2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>', star: '<path d="M12 4v16M5 8l14 8M19 8 5 16"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>', form: '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9h6M9 13h6"/>'
  };
  const G = { '↗': 'arrow', '↑': 'up', '▲': 'tri', '✓': 'check', '◎': 'compass', '✦': 'spark', '✳': 'star', '⌁': 'code', '□': 'form' };
  const SPLIT = /([↗↑▲✓◎✦✳⌁□])/, TEST = /[↗↑▲✓◎✦✳⌁□]/;
  const icon = (n) => { const t = doc.createElement('template'); t.innerHTML = `<svg class="ng-i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`; return t.content.firstChild; };
  const swap = (scope) => {
    const w = doc.createTreeWalker(scope, NodeFilter.SHOW_TEXT, { acceptNode: (n) => TEST.test(n.nodeValue) && !/^(SCRIPT|STYLE|OPTION|TITLE)$/.test(n.parentNode.nodeName) ? 1 : 2 });
    const list = []; while (w.nextNode()) list.push(w.currentNode);
    list.forEach((n) => { const f = doc.createDocumentFragment(); n.nodeValue.split(SPLIT).forEach((p) => { if (p) f.append(G[p] ? icon(G[p]) : doc.createTextNode(p)); }); n.replaceWith(f); });
  };
  swap(doc.body);
  const track = doc.querySelector('.marquee-track');
  if (track) new MutationObserver(() => swap(track)).observe(track, { childList: true });

  /* 2. Pré-loader com contador (1x por sessão, nunca bloqueia: máx. ~2,5 s) */
  const heroIntro = () => doc.querySelectorAll('.ng-word').forEach((w) => { w.style.animation = 'none'; void w.offsetWidth; w.style.animation = ''; });
  if (root.classList.contains('ng-loading')) {
    const L = doc.createElement('div'); L.className = 'ng-loader'; L.setAttribute('aria-hidden', 'true');
    L.innerHTML = '<div class="ng-loader-top"><span class="ng-loader-mark"><i></i><i></i><i></i></span>NORTH GROUP</div><div class="ng-loader-count"><b>0</b><small>%</small></div><div class="ng-loader-line"><i></i></div>';
    doc.body.append(L);
    const num = L.querySelector('b'), bar = L.querySelector('.ng-loader-line i');
    let loaded = doc.readyState === 'complete'; addEventListener('load', () => { loaded = true; });
    const t0 = performance.now();
    const tick = (t) => {
      const e = t - t0; let p = Math.min(e / 1100, 1);
      if (!loaded && e < 2500) p = Math.min(p, .92);
      const v = 1 - Math.pow(1 - p, 3);
      num.textContent = Math.round(v * 100); bar.style.scale = `${v} 1`;
      if (p < 1) return requestAnimationFrame(tick);
      root.classList.remove('ng-loading'); L.classList.add('ng-done'); heroIntro();
      try { sessionStorage.setItem('ng-seen', '1'); } catch (_) { /* storage indisponível */ }
      setTimeout(() => L.remove(), 1000);
    };
    requestAnimationFrame(tick);
  }

  /* 3. Hero: bússola 3D (projeção em perspectiva, canvas 2D, sem biblioteca extra) */
  const hv = doc.querySelector('.hero-visual'), hero = doc.querySelector('.hero');
  if (hv && hero) {
    const cv = doc.createElement('canvas'); cv.className = 'ng-compass'; cv.setAttribute('aria-hidden', 'true'); hv.prepend(cv);
    const c = cv.getContext('2d');
    let W = 1, H = 1, dpr = 1, tx = 0, ty = 0, mx = 0, my = 0, t = 0, raf = 0;
    const size = () => { const b = hv.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, innerWidth < 620 ? 1.5 : 2); W = b.width; H = b.height; cv.width = W * dpr; cv.height = H * dpr; };
    const pr = (x, y, z, rx, ry) => {
      const y1 = y * Math.cos(rx) - z * Math.sin(rx), z1 = y * Math.sin(rx) + z * Math.cos(rx);
      const x2 = x * Math.cos(ry) + z1 * Math.sin(ry), z2 = -x * Math.sin(ry) + z1 * Math.cos(ry);
      const f = 3 / (3 + z2), R = Math.min(W, H * 1.15) * .5; return [W / 2 + x2 * R * f, H / 2 + y1 * R * f];
    };
    const seg = (a, b, col, al, lw) => { c.strokeStyle = col; c.globalAlpha = al; c.lineWidth = lw || 1; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };
    const draw = () => {
      mx += (tx - mx) * .06; my += (ty - my) * .06; if (!reduce) t += .008;
      const sc = Math.min(scrollY / innerHeight, 1), rx = .9 + my * .3 + sc * .5, ry = Math.sin(t) * .25 + mx * .45;
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
      [[1, .5, '#83e8cf'], [.8, .3, '#83e8cf'], [.45, .22, '#b7f34a']].forEach(([r, al, col]) => {
        let prev = pr(0, -r, 0, rx, ry);
        for (let i = 1; i <= 72; i++) { const a = i / 72 * Math.PI * 2, p = pr(Math.sin(a) * r, -Math.cos(a) * r, 0, rx, ry); seg(prev, p, col, al); prev = p; }
      });
      for (let i = 0; i < 48; i++) {
        const a = i / 48 * Math.PI * 2, s = Math.sin(a), k = -Math.cos(a), long = i % 12 === 0;
        seg(pr(s, k, 0, rx, ry), pr(s * (long ? 1.16 : 1.06), k * (long ? 1.16 : 1.06), 0, rx, ry), long ? '#b7f34a' : '#93a1b7', long ? .9 : .35, long ? 1.6 : 1);
      }
      const h = mx * .9 + Math.sin(t * 1.7) * .12, dx = Math.sin(h), dy = -Math.cos(h), px = Math.cos(h), py = Math.sin(h);
      const N = pr(dx * .95, dy * .95, 0, rx, ry), S = pr(-dx * .6, -dy * .6, 0, rx, ry), E = pr(px * .09, py * .09, .07, rx, ry), Wp = pr(-px * .09, -py * .09, .07, rx, ry);
      c.globalAlpha = .28; c.fillStyle = '#b7f34a'; c.beginPath(); c.moveTo(N[0], N[1]); c.lineTo(E[0], E[1]); c.lineTo(Wp[0], Wp[1]); c.closePath(); c.fill();
      [[N, E], [N, Wp], [E, Wp]].forEach(([a, b]) => seg(a, b, '#b7f34a', 1, 1.6));
      [[S, E], [S, Wp]].forEach(([a, b]) => seg(a, b, '#93a1b7', .7, 1.2));
      const o = pr(0, 0, .07, rx, ry); c.globalAlpha = 1; c.fillStyle = '#b7f34a'; c.beginPath(); c.arc(o[0], o[1], 3, 0, 7); c.fill();
    };
    const loop = () => { draw(); raf = requestAnimationFrame(loop); };
    size(); draw();
    addEventListener('resize', () => { size(); draw(); }, { passive: true });
    if (!reduce) {
      new IntersectionObserver(([e]) => { if (e.isIntersecting && !raf) loop(); else if (!e.isIntersecting) { cancelAnimationFrame(raf); raf = 0; } }).observe(hv);
      hero.addEventListener('pointermove', (e) => { const b = hero.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width * 2 - 1; ty = (e.clientY - b.top) / b.height * 2 - 1; }, { passive: true });
      hero.addEventListener('pointerleave', () => { tx = ty = 0; }, { passive: true });
    }
  }

  /* 4. Scroll: parallax, divisores entre seções e manifesto (só com GSAP + ScrollTrigger) */
  ['#diagnostico', '#servicos', '.manifesto-section', '#contacto'].forEach((s) => {
    const el = doc.querySelector(s); if (!el) return;
    const r = doc.createElement('div'); r.className = 'ng-rule'; r.innerHTML = '<i></i>'; el.before(r);
    if (motion) ST.create({ trigger: r, start: 'top 92%', end: 'top 55%', scrub: true, onUpdate: (st) => { r.firstChild.style.scale = `${st.progress} 1`; } });
    else r.firstChild.style.scale = '1 1';
  });
  if (motion) {
    const copy = doc.querySelector('.hero-copy');
    ST.create({ trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true, onUpdate: (st) => { if (copy) copy.style.translate = `0 ${-st.progress * 40}px`; if (hv) hv.style.translate = `0 ${st.progress * 30}px`; } });
    doc.querySelectorAll('.service-card').forEach((card) => {
      const v = card.querySelector('.service-visual'); if (!v) return;
      ST.create({ trigger: card, start: 'top bottom', end: 'bottom top', scrub: true, onUpdate: (st) => { v.style.translate = `0 ${(.5 - st.progress) * 18}px`; } });
    });
    const p = doc.querySelector('.manifesto-section > p');
    if (p) {
      const words = p.textContent.trim().split(/\s+/); p.textContent = '';
      words.forEach((w, i) => { const s = doc.createElement('span'); s.className = 'ng-w'; s.textContent = w; p.append(s, i < words.length - 1 ? ' ' : ''); });
      g.to('.ng-w', { opacity: 1, stagger: .06, ease: 'none', scrollTrigger: { trigger: p, start: 'top 82%', end: 'bottom 52%', scrub: true } });
    }
  }

  /* 5. Botões magnéticos (somente mouse) */
  if (fine && !reduce) doc.querySelectorAll('.button-primary, .header-cta, .floating-instagram').forEach((b) => {
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .18}px ${(e.clientY - r.top - r.height / 2) * .25}px`; }, { passive: true });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  });
})();

import { copy, sceneCopy } from './content/site-copy.js';
import { getVisitorNorth } from './visitor-north.js';
import { renderNav } from './components/navigation.js';
import { renderHero } from './components/hero-section.js';
import { renderFecho } from './components/closing-section.js';
import { initLayers } from './animations/layers.js';
import { initStage } from './animations/stage.js';
import { initEntrance } from './animations/entrance.js';
import { initHud } from './animations/hud.js';
import { initNav } from './animations/navigation.js';
import { initGrain } from './animations/grain.js';

const gsapReady = new Promise((resolve) => {
  if (window.gsap) { resolve(window.gsap); return; }
  const script = document.createElement('script');
  script.src = '/vendor/gsap.min.js';
  script.onload = () => resolve(window.gsap);
  document.head.appendChild(script);
});

const INSTAGRAM_HANDLE = 'northgroup.tech';
const INSTAGRAM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;
const STORAGE_KEY = 'northgroup-language';
const requestedLocale = new URLSearchParams(window.location.search).get('lang');
let locale = sceneCopy[requestedLocale] ? requestedLocale : (localStorage.getItem(STORAGE_KEY) || 'pt-BR');
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const currentSceneCopy = () => sceneCopy[locale] || sceneCopy['pt-BR'];
const currentLegacyCopy = () => copy[locale] || copy['pt-BR'];

const navSlot = document.querySelector('[data-nav-slot]');
const heroSlot = document.querySelector('[data-hero-slot]');
const fechoSlot = document.querySelector('[data-fecho-slot]');
if (navSlot) navSlot.innerHTML = renderNav();
if (heroSlot) heroSlot.innerHTML = renderHero(currentSceneCopy());
if (fechoSlot) fechoSlot.innerHTML = renderFecho(currentSceneCopy());

const nav = document.querySelector('[data-nav]');
const scene = document.querySelector('[data-hero-scene]');
const fecho = document.querySelector('[data-fecho]');
const toast = document.querySelector('[data-toast]');
let toastTimer;
const selected = new Set();

function showToast(message = currentLegacyCopy().toast) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2600);
}
function selectedMessage() {
  const labels = [...selected].sort((a, b) => a - b).map((index) => currentLegacyCopy().problemLabels[index]);
  if (locale === 'es-ES') return labels.length ? `He identificado este reto en mi negocio: ${labels.join(', ')}. Me gustaría saber cómo puede ayudarme North Group.` : 'Hola, he llegado desde la web de North Group y quiero conocer mejor sus servicios.';
  if (locale === 'pt-PT') return labels.length ? `Identifiquei este(s) desafio(s) no meu negócio: ${labels.join(', ')}. Gostaria de perceber como a North Group pode ajudar.` : 'Olá, vim do site da North Group e gostaria de saber mais sobre os serviços.';
  return labels.length ? `Identifiquei este(s) desafio(s) no meu negócio: ${labels.join(', ')}. Gostaria de entender como a North Group pode ajudar.` : 'Olá, vim pelo site da North Group e quero entender mais sobre os serviços.';
}
function serviceMessage(key) {
  const serviceIndex = { automation: 0, spreadsheets: 1, powerbi: 2, websites: 3, social: 4, google: 5, forms: 6 };
  const serviceName = (currentLegacyCopy().services[serviceIndex[key]]?.[0] || 'os serviços de tecnologia e estratégia').replace(/<[^>]+>/g, '');
  if (locale === 'es-ES') return `Hola, he llegado desde la web de North Group. Quiero resolver este punto: ${serviceName}. ¿Podéis hablar conmigo por mensaje directo?`;
  if (locale === 'pt-PT') return `Olá, vim do site da North Group. Quero resolver este ponto: ${serviceName}. Podem falar comigo pelo Direct?`;
  return `Olá, vim pelo site da North Group. Quero resolver este ponto: ${serviceName}. Podem falar comigo pelo Direct?`;
}
async function openInstagram(message) {
  const directUrl = `${INSTAGRAM_URL}?text=${encodeURIComponent(message)}`;
  const popup = window.open(directUrl, '_blank', 'noopener,noreferrer');
  let copied = false;
  try { await navigator.clipboard.writeText(message); copied = true; } catch (_) { /* clipboard may be unavailable */ }
  showToast(copied ? currentLegacyCopy().toast : (locale === 'es-ES' ? 'Abriendo Instagram…' : locale === 'pt-PT' ? 'A abrir o Instagram…' : 'Abrindo o Instagram…'));
  if (!popup) document.querySelector('#contacto')?.scrollIntoView({ behavior: motionQuery.matches ? 'auto' : 'smooth', block: 'start' });
}
function bindInstagram() {
  document.querySelectorAll('[data-instagram]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const message = link.dataset.serviceKey ? serviceMessage(link.dataset.serviceKey) : link.classList.contains('result-cta') ? selectedMessage() : `Olá, vim pelo site da North Group e quero entender mais sobre os serviços.`;
      openInstagram(message);
    });
  });
}
function updateDiagnostic() {
  const c = currentLegacyCopy();
  const resultTitle = document.querySelector('[data-result-title]');
  const resultText = document.querySelector('[data-result-text]');
  const resultCta = document.querySelector('.result-cta');
  const selectionCount = document.querySelector('[data-selection-count]');
  if (selectionCount) selectionCount.textContent = selected.size;
  if (!resultTitle || !resultText || !resultCta) return;
  if (!selected.size) { resultTitle.textContent = c.resultEmptyTitle; resultText.textContent = c.resultEmptyText; resultCta.classList.add('is-hidden'); return; }
  const firstSelected = [...selected].sort((a, b) => a - b)[0];
  const [title, text] = c.insights[firstSelected];
  resultTitle.textContent = selected.size > 1 ? `${selected.size} sinais. ${locale === 'es-ES' ? 'Un camino más claro.' : 'Um caminho mais claro.'}` : title;
  resultText.textContent = selected.size > 1 ? (locale === 'es-ES' ? 'North Group conecta estos puntos para crear un sistema único de mejora — desde la primera conversación hasta la decisión que hace avanzar tu negocio.' : 'A North Group liga estes pontos para criar um sistema único de melhoria — da primeira conversa à decisão que faz o negócio avançar.') : text;
  resultCta.classList.remove('is-hidden');
}
function bindDiagnostic() {
  document.querySelectorAll('[data-diagnostic-card]').forEach((card) => card.addEventListener('click', () => {
    const index = Number(card.dataset.index);
    selected.has(index) ? selected.delete(index) : selected.add(index);
    const active = selected.has(index);
    card.classList.toggle('is-selected', active);
    card.setAttribute('aria-pressed', String(active));
    updateDiagnostic();
  }));
}
function renderSceneLanguage() {
  const c = currentSceneCopy();
  document.documentElement.lang = c.htmlLang || locale;
  document.querySelector('[data-language]').value = locale;
  document.querySelectorAll('[data-nav-label]').forEach((item) => { item.textContent = c.nav[Number(item.dataset.navLabel)]; });
  document.querySelector('[data-scene="heroKicker"]').textContent = c.heroKicker;
  document.querySelector('[data-scene="description"]').textContent = c.description;
  document.querySelector('[data-scene="cta"] span:first-child').textContent = c.cta;
  document.querySelector('[data-scene="explore"]').textContent = c.explore;
  const north = getVisitorNorth(locale);
  document.querySelector('[data-region]').textContent = north.full;
  document.querySelector('[data-visitor-north]').textContent = north.short.toUpperCase();
  document.querySelector('.compass-art')?.setAttribute('aria-label', `${c.compassAlt} Norte local: ${north.short}.`);
  document.querySelector('[data-hud-right]').textContent = c.hudRight;
  document.querySelector('[data-scene="closeLabel"]').textContent = c.closeLabel;
  document.querySelector('[data-scene="closeTitle"]').innerHTML = c.closeTitle.replace(/\n/g, '<br />');
  document.querySelector('[data-scene="closeCta"] span:first-child').textContent = c.closeCta;
  document.querySelector('[data-scene="closeText"]').textContent = c.closeText;
  document.querySelectorAll('[data-scene-fronts] .fecho-data__cell').forEach((cell, index) => { cell.querySelector('.fecho-data__label').textContent = c.fronts[index][0]; cell.querySelector('strong').textContent = c.fronts[index][1]; });
}
function renderLegacyLanguage() {
  const c = currentLegacyCopy();
  document.title = 'North Group — Technology & Strategy';
  const navItems = document.querySelectorAll('.desktop-nav a');
  navItems.forEach((item, index) => { if (c.nav?.[index]) item.textContent = c.nav[index]; });
  document.querySelectorAll('.question-text').forEach((item, index) => { if (c.questions?.[index]) item.textContent = c.questions[index]; });
  const selectors = [['#diagnostico .eyebrow', c.diagnosticEyebrow], ['#diagnostico h2', c.diagnosticTitle], ['#diagnostico .section-intro p', c.diagnosticDescription], ['.result-kicker', c.resultKicker], ['#servicos .eyebrow', c.servicesEyebrow], ['#servicos h2', c.servicesTitle], ['#servicos .section-heading-row > p', c.servicesDescription], ['.manifesto-copy .eyebrow', c.manifestoEyebrow], ['.manifesto-copy h2', c.manifestoTitle], ['.manifesto-section > p', c.manifestoText], ['.final-cta .eyebrow', c.finalEyebrow], ['.final-cta h2', c.finalTitle], ['.final-cta p', c.finalText]];
  selectors.forEach(([selector, value]) => { const node = document.querySelector(selector); if (node && value) node.innerHTML = value; });
  document.querySelectorAll('.service-card').forEach((card, index) => { const service = c.services?.[index]; if (!service) return; const title = card.querySelector('.service-copy h3'); const text = card.querySelector('.service-copy p'); const link = card.querySelector('.service-link'); if (title) title.innerHTML = service[0]; if (text) text.textContent = service[1]; if (link) link.childNodes[0].textContent = `${service[2]} `; });
  const footer = document.querySelector('.site-footer p'); if (footer) footer.textContent = c.footer;
  const backTop = document.querySelector('.back-top'); if (backTop) backTop.childNodes[0].textContent = `${c.backTop} `;
  const floating = document.querySelector('.floating-label'); if (floating) floating.textContent = c.floating;
  updateDiagnostic();
}
function bindLanguage() {
  document.querySelector('[data-language]')?.addEventListener('change', (event) => { locale = event.target.value; localStorage.setItem(STORAGE_KEY, locale); renderSceneLanguage(); renderLegacyLanguage(); initHud(scene, currentSceneCopy); });
}
function initReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  const show = (el) => el.classList.add('reveal-in');
  if (motionQuery.matches || !('IntersectionObserver' in window)) { items.forEach(show); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    setTimeout(() => show(el), Number(el.dataset.delay || 0));
    io.unobserve(el);
  }), { threshold: 0, rootMargin: '0px 0px -5% 0px' });
  items.forEach((el) => io.observe(el));
  setTimeout(() => items.forEach(show), 4000);
}
function bindAnchors() {
  document.querySelectorAll('a[href^="#"], [data-scroll-target]').forEach((anchor) => anchor.addEventListener('click', (event) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: motionQuery.matches ? 'auto' : 'smooth', block: 'start' });
  }));
}

bindInstagram();
bindDiagnostic();
bindLanguage();
bindAnchors();
initReveal();
renderSceneLanguage();
renderLegacyLanguage();
initStage(scene);
initLayers(scene);
gsapReady.then(() => {
  initEntrance(scene);
  initHud(scene, currentSceneCopy);
});
initNav(nav, fecho);
initGrain();

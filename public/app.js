const INSTAGRAM_HANDLE = 'northgroup.tech';
const INSTAGRAM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;
const STORAGE_KEY = 'northgroup-language';

const copy = {
  'pt-BR': {
    htmlLang: 'pt-BR',
    nav: ['Diagnóstico', 'Serviços', 'Contato'],
    headerCta: 'Fale pelo Instagram',
    heroEyebrow: 'Tecnologia que aponta o caminho',
    heroTitle: 'O próximo nível do seu negócio <em>começa aqui.</em>',
    heroLead: 'Estratégia e tecnologia para transformar o seu negócio.',
    heroDescription: 'Encontramos os pontos invisíveis que travam a sua operação e construímos sistemas simples para fazê-la crescer com mais clareza, velocidade e controle.',
    heroCta: 'Fale com a North Group',
    heroLink: 'Fazer diagnóstico rápido',
    proof: '<strong>Decisões melhores.</strong><br />Operações mais inteligentes.',
    marquee: ['ESTRATÉGIA', 'AUTOMAÇÃO', 'DADOS', 'CRESCIMENTO'],
    diagnosticEyebrow: 'Diagnóstico rápido',
    diagnosticTitle: 'O que parece pequeno pode estar <em>custando caro.</em>',
    diagnosticDescription: 'Marque os pontos que reconhece na sua rotina. Em menos de um minuto, veja onde podemos começar a transformar a operação.',
    questions: [
      'Você demora muito para responder seus clientes?',
      'Sabia que pode estar perdendo vendas por falta de automação ou direcionamento?',
      'Você não sabe exatamente em qual produto/cliente está lucrando ou perdendo dinheiro no mês?',
      'Seus processos dependem de planilhas confusas e sem visualização clara?'
    ],
    resultKicker: 'O seu ponto de partida', resultEmptyTitle: 'Vamos descobrir juntos.', resultEmptyText: 'Selecione pelo menos um ponto acima para receber uma leitura rápida dos seus gargalos.', resultCta: 'Resolver isso pelo Instagram', selected: 'selecionados',
    servicesEyebrow: 'O que fazemos', servicesTitle: 'Ferramentas para <em>avançar.</em>', servicesDescription: 'Do primeiro contato ao painel de decisão, ligamos estratégia, tecnologia e design para sua empresa funcionar melhor.',
    services: [
      ['Automação de atendimento <em>com IA</em>', 'Atendimento automatizado 24h para responder, filtrar e qualificar clientes sem deixar nenhuma oportunidade para trás.', 'Ver como funciona'],
      ['Excel inteligente <em>& dashboards</em>', 'Painéis financeiros e de vendas personalizados para saber onde ganha, perde e cresce.', 'Quero resolver minhas planilhas'],
      ['Dashboards em <em>Power BI</em>', 'Acompanhe os indicadores que realmente movem o seu negócio.', 'Ver possibilidades'],
      ['Landing pages <em>& sites</em>', 'Páginas de alta conversão que transformam atenção em ação.', 'Criar presença digital'],
      ['Design para <em>redes sociais</em>', 'Layouts consistentes para feed, stories e status que fazem a marca ser lembrada.', 'Dar forma à marca'],
      ['Google <em>Meu Negócio</em>', 'Mais visibilidade e autoridade onde seus clientes já estão procurando.', 'Ser encontrado'],
      ['Formulários Google <em>& links inteligentes</em>', 'Capte, organize e encaminhe cada lead para o próximo passo certo.', 'Simplificar o fluxo']
    ],
    manifestoEyebrow: 'O nosso norte', manifestoTitle: 'Menos ruído.<br /><em>Mais direção.</em>', manifestoText: 'Não entregamos tecnologia por tecnologia. Entregamos clareza para tomar decisões, sistemas para ganhar tempo e uma estratégia que faz sentido para o momento da sua empresa.',
    finalEyebrow: 'Pronto para avançar?', finalTitle: 'Leve a sua empresa<br />para o <em>próximo nível.</em>', finalText: 'Uma conversa pode ser o começo de uma operação mais inteligente.', finalCta: 'Falar com a North Group',
    footer: '© 2026 North Group. Tecnologia com direção.', backTop: 'Voltar ao topo', floating: 'Falar no Instagram', toast: 'Mensagem copiada. Abrindo o Instagram…',
    insights: [['Tempo não pode ser um gargalo.', 'A automação organiza as primeiras respostas, filtra pedidos e entrega ao seu time apenas as conversas que precisam de atenção humana.'], ['Cada lead merece um próximo passo.', 'Criamos fluxos inteligentes para direcionar cada pessoa para a oferta, formulário ou especialista certo — sem deixar oportunidades pelo caminho.'], ['Decidir sem dados custa caro.', 'Com Excel inteligente e dashboards, transformamos números dispersos numa visão simples sobre margem, clientes, vendas e investimentos.'], ['Clareza é uma vantagem competitiva.', 'Desenhamos processos e painéis que substituem planilhas confusas por uma operação visual, organizada e fácil de acompanhar.']],
    problemLabels: ['responder clientes', 'automação e direcionamento', 'lucratividade por produto/cliente', 'planilhas e visualização']
  },
  'pt-PT': {
    htmlLang: 'pt-PT', nav: ['Diagnóstico', 'Serviços', 'Contacto'], headerCta: 'Fale pelo Instagram', heroEyebrow: 'Tecnologia que aponta o caminho', heroTitle: 'O próximo nível do seu negócio <em>começa aqui.</em>', heroLead: 'Estratégia e tecnologia para transformar o seu negócio.', heroDescription: 'Encontramos os pontos invisíveis que travam a sua operação e construímos sistemas simples para a fazer crescer com mais clareza, velocidade e controlo.', heroCta: 'Fale com a North Group', heroLink: 'Fazer diagnóstico rápido', proof: '<strong>Decisões melhores.</strong><br />Operações mais inteligentes.', marquee: ['ESTRATÉGIA', 'AUTOMAÇÃO', 'DADOS', 'CRESCIMENTO'], diagnosticEyebrow: 'Diagnóstico rápido', diagnosticTitle: 'O que parece pequeno pode estar a <em>custar caro.</em>', diagnosticDescription: 'Marque os pontos que reconhece na sua rotina. Em menos de um minuto, veja onde podemos começar a transformar a operação.', questions: ['Demora demasiado tempo a responder aos seus clientes?', 'Pode estar a perder vendas por falta de automação ou direcionamento?', 'Não sabe exatamente em que produto/cliente está a lucrar ou a perder dinheiro por mês?', 'Os seus processos dependem de folhas de cálculo confusas e sem visualização clara?'], resultKicker: 'O seu ponto de partida', resultEmptyTitle: 'Vamos descobrir juntos.', resultEmptyText: 'Selecione pelo menos um ponto acima para receber uma leitura rápida dos seus gargalos.', resultCta: 'Resolver isto pelo Instagram', selected: 'selecionados', servicesEyebrow: 'O que fazemos', servicesTitle: 'Ferramentas para <em>avançar.</em>', servicesDescription: 'Do primeiro contacto ao painel de decisão, ligamos estratégia, tecnologia e design para a sua empresa funcionar melhor.', services: [['Automação de atendimento <em>com IA</em>', 'Atendimento automatizado 24 horas para responder, filtrar e qualificar clientes sem deixar nenhuma oportunidade para trás.', 'Ver como funciona'], ['Excel inteligente <em>& dashboards</em>', 'Painéis financeiros e de vendas personalizados para saber onde ganha, perde e cresce.', 'Quero resolver as minhas folhas de cálculo'], ['Dashboards em <em>Power BI</em>', 'Acompanhe os indicadores que realmente movem o seu negócio.', 'Ver possibilidades'], ['Landing pages <em>& sites</em>', 'Páginas de alta conversão que transformam atenção em ação.', 'Criar presença digital'], ['Design para <em>redes sociais</em>', 'Layouts consistentes para feed, stories e status que fazem a marca ser lembrada.', 'Dar forma à marca'], ['Google <em>Meu Negócio</em>', 'Mais visibilidade e autoridade onde os seus clientes já estão a procurar.', 'Ser encontrado'], ['Formulários Google <em>& links inteligentes</em>', 'Capte, organize e encaminhe cada lead para o próximo passo certo.', 'Simplificar o fluxo']], manifestoEyebrow: 'O nosso norte', manifestoTitle: 'Menos ruído.<br /><em>Mais direção.</em>', manifestoText: 'Não entregamos tecnologia por tecnologia. Entregamos clareza para tomar decisões, sistemas para ganhar tempo e uma estratégia que faz sentido para o momento da sua empresa.', finalEyebrow: 'Pronto para avançar?', finalTitle: 'Leve a sua empresa<br />para o <em>próximo nível.</em>', finalText: 'Uma conversa pode ser o começo de uma operação mais inteligente.', finalCta: 'Falar com a North Group', footer: '© 2026 North Group. Tecnologia com direção.', backTop: 'Voltar ao topo', floating: 'Falar no Instagram', toast: 'Mensagem copiada. A abrir o Instagram…', insights: [['O tempo não pode ser um gargalo.', 'A automação organiza as primeiras respostas, filtra pedidos e entrega à sua equipa apenas as conversas que precisam de atenção humana.'], ['Cada lead merece um próximo passo.', 'Criamos fluxos inteligentes para direcionar cada pessoa para a oferta, formulário ou especialista certo — sem deixar oportunidades pelo caminho.'], ['Decidir sem dados sai caro.', 'Com Excel inteligente e dashboards, transformamos números dispersos numa visão simples sobre margem, clientes, vendas e investimento.'], ['A clareza é uma vantagem competitiva.', 'Desenhamos processos e painéis que substituem folhas de cálculo confusas por uma operação visual e fácil de acompanhar.']], problemLabels: ['responder clientes', 'automação e direcionamento', 'rentabilidade por produto/cliente', 'folhas de cálculo e visualização']
  },
  'es-ES': {
    htmlLang: 'es-ES', nav: ['Diagnóstico', 'Servicios', 'Contacto'], headerCta: 'Habla por Instagram', heroEyebrow: 'Tecnología que marca el camino', heroTitle: 'El siguiente nivel de tu negocio <em>empieza aquí.</em>', heroLead: 'Estrategia y tecnología para transformar tu negocio.', heroDescription: 'Encontramos los puntos invisibles que frenan tu operación y construimos sistemas simples para hacerla crecer con más claridad, velocidad y control.', heroCta: 'Habla con North Group', heroLink: 'Hacer diagnóstico rápido', proof: '<strong>Mejores decisiones.</strong><br />Operaciones más inteligentes.', marquee: ['ESTRATEGIA', 'AUTOMATIZACIÓN', 'DATOS', 'CRECIMIENTO'], diagnosticEyebrow: 'Diagnóstico rápido', diagnosticTitle: 'Lo que parece pequeño puede estar <em>costando caro.</em>', diagnosticDescription: 'Marca los puntos que reconoces en tu rutina. En menos de un minuto, descubre por dónde podemos empezar a transformar tu operación.', questions: ['¿Tardas demasiado en responder a tus clientes?', '¿Podrías estar perdiendo ventas por falta de automatización o dirección?', '¿No sabes exactamente con qué producto/cliente ganas o pierdes dinero cada mes?', '¿Tus procesos dependen de hojas de cálculo confusas y sin una visualización clara?'], resultKicker: 'Tu punto de partida', resultEmptyTitle: 'Lo descubrimos juntos.', resultEmptyText: 'Selecciona al menos un punto para recibir una lectura rápida de tus cuellos de botella.', resultCta: 'Resolverlo por Instagram', selected: 'seleccionados', servicesEyebrow: 'Lo que hacemos', servicesTitle: 'Herramientas para <em>avanzar.</em>', servicesDescription: 'Desde el primer contacto hasta el panel de decisión, unimos estrategia, tecnología y diseño para que tu empresa funcione mejor.', services: [['Automatización de atención <em>con IA</em>', 'Atención automatizada 24/7 para responder, filtrar y cualificar clientes sin perder oportunidades.', 'Ver cómo funciona'], ['Excel inteligente <em>& dashboards</em>', 'Paneles financieros y de ventas personalizados para saber dónde ganas, pierdes y creces.', 'Resolver mis hojas de cálculo'], ['Dashboards en <em>Power BI</em>', 'Sigue los indicadores que realmente mueven tu negocio.', 'Ver posibilidades'], ['Landing pages <em>& sitios web</em>', 'Páginas de alta conversión que convierten la atención en acción.', 'Crear presencia digital'], ['Diseño para <em>redes sociales</em>', 'Diseños consistentes para feed, stories y estados que hacen que tu marca sea recordada.', 'Dar forma a la marca'], ['Google <em>Mi Negocio</em>', 'Más visibilidad y autoridad donde tus clientes ya están buscando.', 'Ser encontrado'], ['Formularios de Google <em>& enlaces inteligentes</em>', 'Captura, organiza y dirige cada lead hacia el siguiente paso correcto.', 'Simplificar el flujo']], manifestoEyebrow: 'Nuestro norte', manifestoTitle: 'Menos ruido.<br /><em>Más dirección.</em>', manifestoText: 'No entregamos tecnología por tecnología. Entregamos claridad para decidir, sistemas para ganar tiempo y una estrategia que encaja con el momento de tu empresa.', finalEyebrow: '¿Listo para avanzar?', finalTitle: 'Lleva tu empresa<br />al <em>siguiente nivel.</em>', finalText: 'Una conversación puede ser el inicio de una operación más inteligente.', finalCta: 'Hablar con North Group', footer: '© 2026 North Group. Tecnología con dirección.', backTop: 'Volver arriba', floating: 'Hablar por Instagram', toast: 'Mensaje copiado. Abriendo Instagram…', insights: [['El tiempo no puede ser un cuello de botella.', 'La automatización organiza las primeras respuestas, filtra solicitudes y entrega a tu equipo solo las conversaciones que necesitan atención humana.'], ['Cada lead merece un siguiente paso.', 'Creamos flujos inteligentes para dirigir a cada persona hacia la oferta, formulario o especialista adecuado.'], ['Decidir sin datos sale caro.', 'Con Excel inteligente y dashboards, convertimos números dispersos en una visión sencilla de margen, clientes, ventas e inversión.'], ['La claridad es una ventaja competitiva.', 'Diseñamos procesos y paneles que sustituyen hojas de cálculo confusas por una operación visual y fácil de seguir.']], problemLabels: ['respuestas a clientes', 'automatización y dirección', 'rentabilidad por producto/cliente', 'hojas de cálculo y visualización']
  }
};

const requestedLocale = new URLSearchParams(window.location.search).get('lang');
let locale = copy[requestedLocale] ? requestedLocale : (localStorage.getItem(STORAGE_KEY) || 'pt-BR');
const toast = document.querySelector('[data-toast]');
let toastTimer;
const selected = new Set();
const diagnosticCards = [...document.querySelectorAll('[data-diagnostic-card]')];
const resultTitle = document.querySelector('[data-result-title]');
const resultText = document.querySelector('[data-result-text]');
const resultCta = document.querySelector('.result-cta');
const selectionCount = document.querySelector('[data-selection-count]');

function currentCopy() { return copy[locale]; }
function showToast(message = currentCopy().toast) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2600);
}
function selectedMessage() {
  const labels = [...selected].sort((a, b) => a - b).map((index) => currentCopy().problemLabels[index]);
  if (locale === 'es-ES') return labels.length ? `He identificado este reto en mi negocio: ${labels.join(', ')}. Me gustaría saber cómo puede ayudarme North Group.` : 'Hola, he llegado desde la web de North Group y quiero conocer mejor sus servicios.';
  if (locale === 'pt-PT') return labels.length ? `Identifiquei este(s) desafio(s) no meu negócio: ${labels.join(', ')}. Gostaria de perceber como a North Group pode ajudar.` : 'Olá, vim do site da North Group e gostaria de saber mais sobre os serviços.';
  return labels.length ? `Identifiquei este(s) desafio(s) no meu negócio: ${labels.join(', ')}. Gostaria de entender como a North Group pode ajudar.` : 'Olá, vim pelo site da North Group e quero entender mais sobre os serviços.';
}
function serviceMessage(key) {
  const serviceIndex = { automation: 0, spreadsheets: 1, powerbi: 2, websites: 3, social: 4, google: 5, forms: 6 };
  const serviceName = (currentCopy().services[serviceIndex[key]]?.[0] || 'os serviços de tecnologia e estratégia').replace(/<[^>]+>/g, '');
  if (locale === 'es-ES') return `Hola, he llegado desde la web de North Group. Quiero resolver este punto: ${serviceName}. ¿Podéis hablar conmigo por mensaje directo?`;
  if (locale === 'pt-PT') return `Olá, vim do site da North Group. Quero resolver este ponto: ${serviceName}. Podem falar comigo pelo Direct?`;
  return `Olá, vim pelo site da North Group. Quero resolver este ponto: ${serviceName}. Podem falar comigo pelo Direct?`;
}
async function openInstagram(message) {
  const directUrl = `${INSTAGRAM_URL}?text=${encodeURIComponent(message)}`;
  const popup = window.open(directUrl, '_blank', 'noopener,noreferrer');
  let copied = false;
  try { await navigator.clipboard.writeText(message); copied = true; } catch (error) { /* clipboard may be unavailable in embedded preview */ }
  showToast(copied ? currentCopy().toast : (locale === 'es-ES' ? 'Abriendo Instagram…' : locale === 'pt-PT' ? 'A abrir o Instagram…' : 'Abrindo o Instagram…'));
  if (!popup) document.querySelector('#contacto')?.scrollIntoView({ behavior: motionQuery.matches ? 'auto' : 'smooth', block: 'start' });
}

document.querySelectorAll('[data-instagram]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const message = link.dataset.serviceKey ? serviceMessage(link.dataset.serviceKey) : (link.classList.contains('result-cta') ? selectedMessage() : `Olá, vim pelo site da North Group e quero entender mais sobre os serviços.`);
    openInstagram(message);
  });
});

function updateDiagnostic() {
  const c = currentCopy();
  const total = selected.size;
  const visibleSelectionCount = document.querySelector('[data-selection-count]');
  if (visibleSelectionCount) visibleSelectionCount.textContent = total;
  if (!total) {
    resultTitle.textContent = c.resultEmptyTitle;
    resultText.textContent = c.resultEmptyText;
    resultCta.classList.add('is-hidden');
    return;
  }
  const firstSelected = [...selected].sort((a, b) => a - b)[0];
  const [title, text] = c.insights[firstSelected];
  resultTitle.textContent = total > 1 ? `${total} sinais. ${locale === 'es-ES' ? 'Un camino más claro.' : 'Um caminho mais claro.'}` : title;
  resultText.textContent = total > 1 ? (locale === 'es-ES' ? 'North Group conecta estos puntos para crear un sistema único de mejora — desde la primera conversación hasta la decisión que hace avanzar tu negocio.' : 'A North Group liga estes pontos para criar um sistema único de melhoria — da primeira conversa à decisão que faz o negócio avançar.') : text;
  resultCta.classList.remove('is-hidden');
}

diagnosticCards.forEach((card) => {
  card.addEventListener('click', () => {
    const index = Number(card.dataset.index);
    if (selected.has(index)) selected.delete(index); else selected.add(index);
    const isSelected = selected.has(index);
    card.classList.toggle('is-selected', isSelected);
    card.setAttribute('aria-pressed', String(isSelected));
    updateDiagnostic();
  });
});

function renderLanguage() {
  const c = currentCopy();
  document.documentElement.lang = c.htmlLang;
  document.title = `North Group — Technology & Strategy`;
  document.querySelector('[data-language]').value = locale;
  const nav = document.querySelectorAll('.desktop-nav a');
  nav.forEach((item, index) => { item.textContent = c.nav[index]; });
  document.querySelector('.header-cta').childNodes[0].textContent = `${c.headerCta} `;
  document.querySelector('.hero .eyebrow').lastChild.textContent = ` ${c.heroEyebrow}`;
  document.querySelector('.hero h1').innerHTML = c.heroTitle;
  applyKineticTitle();
  document.querySelector('.hero-lead').textContent = c.heroLead;
  document.querySelector('.hero-description').textContent = c.heroDescription;
  document.querySelector('.hero .button-primary').childNodes[0].textContent = `${c.heroCta} `;
  document.querySelector('.text-link').childNodes[0].textContent = c.heroLink;
  document.querySelector('.hero-proof p').innerHTML = c.proof;
  const visualText = locale === 'es-ES'
    ? { map: 'Mapa de<br /><strong>crecimiento</strong>', efficiency: 'Índice de eficiencia', automation: 'Automatización', decision: 'Decisión basada en', data: 'datos reales' }
    : locale === 'pt-PT'
      ? { map: 'Mapa de<br /><strong>crescimento</strong>', efficiency: 'Índice de eficiência', automation: 'Automação', decision: 'Decisão baseada em', data: 'dados reais' }
      : { map: 'Mapa de<br /><strong>crescimento</strong>', efficiency: 'Índice de eficiência', automation: 'Automação', decision: 'Decisão baseada em', data: 'dados reais' };
  document.querySelector('.signal-heading > span:first-child').innerHTML = visualText.map;
  document.querySelector('.growth-row small').textContent = visualText.efficiency;
  document.querySelector('.float-top small').textContent = visualText.automation;
  document.querySelector('.float-bottom small').textContent = visualText.decision;
  document.querySelector('.float-bottom strong').textContent = visualText.data;
  document.querySelector('.marquee-track').innerHTML = [...c.marquee, ...c.marquee].map((item, index) => `<span>${item}</span>${index < c.marquee.length * 2 - 1 ? '<b>✳</b>' : ''}`).join('');
  document.querySelector('#diagnostico .eyebrow').lastChild.textContent = ` ${c.diagnosticEyebrow}`;
  document.querySelector('#diagnostico h2').innerHTML = c.diagnosticTitle;
  document.querySelector('#diagnostico .section-intro p').textContent = c.diagnosticDescription;
  document.querySelectorAll('.question-text').forEach((item, index) => { item.textContent = c.questions[index]; });
  document.querySelector('.result-kicker').textContent = c.resultKicker;
  document.querySelector('.result-cta').childNodes[0].textContent = `${c.resultCta} `;
  document.querySelector('.selection-count').innerHTML = `<b data-selection-count>${selected.size}</b> de 4 ${c.selected}`;
  document.querySelector('#servicos .eyebrow').lastChild.textContent = ` ${c.servicesEyebrow}`;
  document.querySelector('#servicos h2').innerHTML = c.servicesTitle;
  document.querySelector('#servicos .section-heading-row > p').textContent = c.servicesDescription;
  document.querySelectorAll('.service-card').forEach((card, index) => {
    const service = c.services[index];
    card.querySelector('.service-copy h3').innerHTML = service[0];
    card.querySelector('.service-copy p').textContent = service[1];
    card.querySelector('.service-link').childNodes[0].textContent = `${service[2]} `;
  });
  document.querySelector('.manifesto-copy .eyebrow').lastChild.textContent = ` ${c.manifestoEyebrow}`;
  document.querySelector('.manifesto-copy h2').innerHTML = c.manifestoTitle;
  document.querySelector('.manifesto-section > p').textContent = c.manifestoText;
  document.querySelector('.final-cta .eyebrow').lastChild.textContent = ` ${c.finalEyebrow}`;
  document.querySelector('.final-cta h2').innerHTML = c.finalTitle;
  document.querySelector('.final-cta p').textContent = c.finalText;
  document.querySelector('.final-cta .button-primary').childNodes[0].textContent = `${c.finalCta} `;
  document.querySelector('.site-footer p').textContent = c.footer;
  document.querySelector('.back-top').childNodes[0].textContent = `${c.backTop} `;
  document.querySelector('.floating-label').textContent = c.floating;
  updateDiagnostic();
}

document.querySelector('[data-language]').addEventListener('change', (event) => {
  locale = event.target.value;
  localStorage.setItem(STORAGE_KEY, locale);
  renderLanguage();
});

const revealItems = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.delay || 0);
      window.setTimeout(() => entry.target.classList.add('reveal-in'), delay);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else revealItems.forEach((item) => item.classList.add('reveal-in'));

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: motionQuery.matches ? 'auto' : 'smooth', block: 'start' });
  });
});


/* North Group immersive layer: native Canvas keeps the static site light. */
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const immersiveCanvas = document.querySelector('.ng-3d-canvas');
const heroVisual = document.querySelector('.hero-visual');

function initImmersiveLayer() {
  if (!immersiveCanvas || !heroVisual) return;
  const context = immersiveCanvas.getContext('2d', { alpha: true });
  if (!context) return;
  let width = 0;
  let height = 0;
  let ratio = 1;
  let frame = 0;
  let lastTime = 0;
  let scrollY = window.scrollY;
  let targetPointer = { x: 0, y: 0 };
  let pointer = { x: 0, y: 0 };
  let particles = [];

  const resize = () => {
    const bounds = heroVisual.getBoundingClientRect();
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    immersiveCanvas.width = Math.floor(width * ratio);
    immersiveCanvas.height = Math.floor(height * ratio);
    immersiveCanvas.style.width = `${width}px`;
    immersiveCanvas.style.height = `${height}px`;
    const amount = window.innerWidth < 620 ? 34 : 62;
    particles = Array.from({ length: amount }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: .18 + Math.random() * .82,
      speed: .00004 + Math.random() * .00009,
      size: .7 + Math.random() * 1.8
    }));
  };

  const draw = (time) => {
    const delta = Math.min(32, time - lastTime || 16);
    lastTime = time;
    pointer.x += (targetPointer.x - pointer.x) * .06;
    pointer.y += (targetPointer.y - pointer.y) * .06;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    const points = particles.map((particle) => {
      if (!motionQuery.matches) particle.z -= particle.speed * delta;
      if (particle.z < .12) { particle.z = 1; particle.x = Math.random() * 2 - 1; particle.y = Math.random() * 2 - 1; }
      const perspective = 1 / particle.z;
      return { x: width / 2 + (particle.x + pointer.x * .045) * width * .23 * perspective, y: height / 2 + (particle.y + pointer.y * .045) * height * .26 * perspective, size: particle.size * perspective * .55, alpha: Math.min(.7, .08 + perspective * .12) };
    });
    context.lineWidth = .65;
    points.forEach((point, index) => {
      points.slice(index + 1).forEach((other) => {
        const dx = point.x - other.x;
        const dy = point.y - other.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 86) { context.strokeStyle = `rgba(131,232,207,${(1 - distance / 86) * .18})`; context.beginPath(); context.moveTo(point.x, point.y); context.lineTo(other.x, other.y); context.stroke(); }
      });
      context.fillStyle = `rgba(183,243,74,${point.alpha})`;
      context.beginPath(); context.arc(point.x, point.y, point.size, 0, Math.PI * 2); context.fill();
    });
    const scrollProgress = Math.min(1, Math.max(0, scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)));
    heroVisual.style.setProperty('--ng-scroll', scrollProgress.toFixed(3));
    if (!motionQuery.matches || frame < 2) frame = window.requestAnimationFrame(draw);
  };

  const onPointerMove = (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    targetPointer.x = ((event.clientX - bounds.left) / bounds.width - .5) * 2;
    targetPointer.y = ((event.clientY - bounds.top) / bounds.height - .5) * 2;
    heroVisual.style.setProperty('--ng-pointer-x', `${targetPointer.x * 12}px`);
    heroVisual.style.setProperty('--ng-pointer-y', `${targetPointer.y * 12}px`);
  };
  const onPointerLeave = () => { targetPointer = { x: 0, y: 0 }; heroVisual.style.setProperty('--ng-pointer-x', '0px'); heroVisual.style.setProperty('--ng-pointer-y', '0px'); };
  const onScroll = () => { scrollY = window.scrollY; };
  const visibility = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !frame) frame = window.requestAnimationFrame(draw);
    if (!entry.isIntersecting) { window.cancelAnimationFrame(frame); frame = 0; }
  }, { threshold: .02 });

  resize();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  visibility.observe(heroVisual);
  heroVisual.addEventListener('pointermove', onPointerMove, { passive: true });
  heroVisual.addEventListener('pointerleave', onPointerLeave, { passive: true });
  if (motionQuery.addEventListener) motionQuery.addEventListener('change', resize);
  frame = window.requestAnimationFrame(draw);
};

function applyKineticTitle() {
  const title = document.querySelector('.hero h1');
  if (!title) return;
  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  let index = 0;
  textNodes.forEach((node) => {
    const fragment = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach((part) => {
      if (!part.trim()) { fragment.appendChild(document.createTextNode(part)); return; }
      const word = document.createElement('span');
      word.className = 'ng-word';
      word.style.setProperty('--word-index', index++);
      word.textContent = part;
      fragment.appendChild(word);
    });
    node.parentNode.replaceChild(fragment, node);
  });
}

function initServiceTilt() {
  if (motionQuery.matches || window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.service-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - .5) * 5;
      const y = ((event.clientY - bounds.top) / bounds.height - .5) * -5;
      card.classList.add('ng-tilt-active');
      card.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) translateY(-7px)`;
    }, { passive: true });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; card.classList.remove('ng-tilt-active'); });
  });
}

initImmersiveLayer();
initServiceTilt();

renderLanguage();

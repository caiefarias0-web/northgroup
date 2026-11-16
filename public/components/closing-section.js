import { arrowUpCircle } from './ui-icons.js';

export function renderFecho(copy) {
  const cells = copy.fronts.map(([label, value]) => `
    <div class="fecho-data__cell">
      <span class="fecho-data__label">${label}</span>
      <strong>${value}</strong>
    </div>
  `).join('');
  return `
    <section class="fecho" id="direcao" data-fecho>
      <div class="fecho__inner">
        <p class="fecho__eyebrow" data-scene="closeLabel">${copy.closeLabel}</p>
        <h2 class="fecho__title" data-scene="closeTitle">${copy.closeTitle.replace(/\n/g, '<br />')}</h2>
        <div class="fecho-data" data-scene-fronts>${cells}</div>
        <div class="fecho__action-row">
          <a href="#contacto" class="north-pill north-pill--ink" data-instagram data-scene="closeCta">
            <span>${copy.closeCta}</span>${arrowUpCircle('north-pill__arrow')}
          </a>
          <p data-scene="closeText">${copy.closeText}</p>
        </div>
        <footer class="fecho__footer">
          <span>${copy.footer[0]}</span><span>${copy.footer[1]}</span><span>${copy.footer[2]}</span>
        </footer>
      </div>
    </section>
  `;
}

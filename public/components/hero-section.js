import { arrowUpCircle } from './ui-icons.js';

const glyphs = {
  gear: '<path d="M12 8.7a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Z"/><path d="m19.4 13.5 1.1.8-1.5 2.6-1.3-.5a7.1 7.1 0 0 1-1.5.9l-.2 1.4h-3l-.2-1.4a7.1 7.1 0 0 1-1.5-.9l-1.3.5-1.5-2.6 1.1-.8a6.5 6.5 0 0 1 0-1.8l-1.1-.8L10 8.3l1.3.5a7.1 7.1 0 0 1 1.5-.9l.2-1.4h3l.2 1.4a7.1 7.1 0 0 1 1.5.9l1.3-.5 1.5 2.6-1.1.8a6.5 6.5 0 0 1 0 1.8Z"/>',
  bars: '<path d="M5 19V9M12 19V5M19 19v-7"/><path d="M3 19h18"/>',
  north: '<path d="M12 20V4M8 8l4-4 4 4"/><path d="M7 20h10"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.8 9h16.4M3.8 15h16.4M12 3.5c2.1 2.4 3.1 5.2 3.1 8.5s-1 6.1-3.1 8.5c-2.1-2.4-3.1-5.2-3.1-8.5s1-6.1 3.1-8.5Z"/>'
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${glyphs[name]}</svg>`;
}

function ticks() {
  return Array.from({ length: 48 }, (_, index) => {
    const major = index % 4 === 0;
    return `<line class="compass-tick ${major ? 'is-major' : ''}" x1="300" y1="25" x2="300" y2="${major ? 48 : 37}" transform="rotate(${index * 7.5} 300 300)" />`;
  }).join('');
}

function particles() {
  return Array.from({ length: 26 }, (_, index) => {
    const x = (index * 37) % 101;
    const y = (index * 61) % 103;
    const size = index % 5 === 0 ? 3 : index % 2 ? 1 : 2;
    return `<i class="hero-particle" style="--particle-x:${x}%;--particle-y:${y}%;--particle-size:${size}px;--particle-delay:-${(index * .73).toFixed(2)}s;--particle-speed:${(8 + index % 5 * 2.4).toFixed(1)}s"></i>`;
  }).join('');
}

function glassModule(label, kind, className, depth) {
  return `<article class="glass-module ${className}" style="--module-depth:${depth}">
    <span class="glass-module__icon">${icon(kind)}</span>
    <span class="glass-module__label">${label}</span>
  </article>`;
}

export function renderHero(copy) {
  const title = copy.title;
  return `
    <section class="hero-scene" id="top" data-hero-scene>
      <div class="hero-sticky">
        <div class="hero-backdrop hero-layer-outer" data-layer="backdrop"><div class="hero-layer-inner">
          <div class="hero-horizon-glow"></div>
          <div class="hero-cold-glow"></div>
          <div class="hero-vignette"></div>
        </div></div>
        <div class="hero-topography hero-layer-outer" data-layer="topography"><div class="hero-layer-inner">
          <svg class="topography-svg" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
            <g fill="none" stroke="currentColor" stroke-width="1">
              <path d="M-100 638C160 520 260 730 488 624s338-49 532-168 378-90 690 12" />
              <path d="M-130 692c280-125 356 95 616-8s315-16 518-139 382-92 670 8" />
              <path d="M-130 746c288-126 386 91 622-9s340-7 530-134 382-77 662 12" />
              <path d="M-150 800c312-129 395 77 644-8s350 4 548-127 385-64 641 9" />
              <path d="M-130 852c312-126 416 58 660-3s354 20 553-110 368-44 624 6" />
              <path d="M-140 326c264-115 345 76 594-16s351-5 551-128 360-54 624 14" />
              <path d="M-120 382c273-113 356 77 603-14s345 4 556-121 368-54 624 13" />
            </g>
            <g class="topography-dots">
              <path d="M0 190H1600M0 240H1600M0 290H1600M0 340H1600M0 390H1600M0 440H1600" />
            </g>
          </svg>
        </div></div>
        <div class="hero-middleground hero-layer-outer" data-layer="middle"><div class="hero-layer-inner">
          <div class="hero-particles" aria-hidden="true">${particles()}</div>
          ${glassModule('Intelligence', 'bars', 'glass-module--cold glass-module--mid-one', '.34')}
          ${glassModule('Digital', 'globe', 'glass-module--cold glass-module--mid-two', '.28')}
          <div class="hero-base-mist"></div>
        </div></div>
        <div class="hero-compass-layer hero-layer-outer" data-layer="compass"><div class="hero-layer-inner">
          <div class="compass-halo"></div>
          <svg class="compass-art" viewBox="0 0 600 600" role="img" aria-label="${copy.compassAlt}" focusable="false">
            <defs>
              <radialGradient id="compassFace" cx="35%" cy="25%" r="82%"><stop offset="0" stop-color="#23444b"/><stop offset=".62" stop-color="#172f38"/><stop offset="1" stop-color="#091820"/></radialGradient>
              <linearGradient id="compassRing" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d7f48a" stop-opacity=".88"/><stop offset=".38" stop-color="#85c9c3" stop-opacity=".42"/><stop offset="1" stop-color="#f2ecde" stop-opacity=".1"/></linearGradient>
              <linearGradient id="compassSweep" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d7f48a" stop-opacity="0"/><stop offset=".55" stop-color="#d7f48a" stop-opacity=".9"/><stop offset="1" stop-color="#85c9c3" stop-opacity="0"/></linearGradient>
              <linearGradient id="needleNorth" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#eaf5c0"/><stop offset="1" stop-color="#b8e04a"/></linearGradient>
              <filter id="compassBlur"><feGaussianBlur stdDeviation="16"/></filter>
              <filter id="needleGlow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            <circle class="compass-aura" cx="300" cy="300" r="236" fill="#b8e04a" opacity=".07" filter="url(#compassBlur)"/>
            <circle class="compass-face" cx="300" cy="300" r="219" fill="url(#compassFace)"/>
            <circle class="compass-ring compass-ring--outer" cx="300" cy="300" r="248" fill="none" stroke="url(#compassRing)" stroke-width="2"/>
            <circle class="compass-ring compass-ring--second" cx="300" cy="300" r="232" fill="none" stroke="#85c9c3" stroke-opacity=".26" stroke-width="1"/>
            <circle class="compass-ring compass-ring--inner" cx="300" cy="300" r="196" fill="none" stroke="#f2ecde" stroke-opacity=".22" stroke-width="1"/>
            <circle cx="300" cy="300" r="172" fill="none" stroke="#b8e04a" stroke-opacity=".11" stroke-width="1" stroke-dasharray="2 13"/>
            <g class="compass-sweep-group"><path class="compass-sweep" d="M300 300 300 52A248 248 0 0 1 533 215Z" fill="url(#compassSweep)"/></g>
            <circle class="compass-pulse" cx="300" cy="300" r="219" fill="none" stroke="#d7f48a" stroke-width="1.5"/>
            <g class="compass-ticks" stroke="#f2ecde" stroke-opacity=".48">${ticks()}</g>
            <g class="compass-cardinals" fill="#f2ecde" font-family="IBM Plex Mono, monospace" font-size="17" text-anchor="middle"><text x="300" y="83">N</text><text x="300" y="534">S</text><text x="520" y="306">L</text><text x="80" y="306">O</text></g>
            <text class="compass-local-north" data-visitor-north x="300" y="38" text-anchor="middle"></text>
            <g class="compass-needle-intro"><g class="compass-needle" data-needle filter="url(#needleGlow)"><path d="M300 100 319 300 300 286 281 300Z" fill="url(#needleNorth)"/><path d="m300 500-19-200 19 14 19-14Z" fill="#6d858b" opacity=".9"/><circle cx="300" cy="300" r="13" fill="#172f38" stroke="#d7f48a" stroke-width="2"/><circle cx="300" cy="300" r="4" fill="#b8e04a"/></g></g>
            <path class="compass-reflection" d="M145 171c64-59 126-78 183-78" fill="none" stroke="#f2ecde" stroke-opacity=".28" stroke-width="4" stroke-linecap="round"/>
          </svg>
        </div></div>
        <div class="hero-foreground hero-layer-outer" data-layer="foreground"><div class="hero-layer-inner">
          ${glassModule('Systems', 'gear', 'glass-module glass-module--front-one', '.92')}
          ${glassModule('Branding', 'north', 'glass-module glass-module--front-two', '.84')}
          <div class="glass-fragment glass-fragment--one"></div><div class="glass-fragment glass-fragment--two"></div>
        </div></div>
        <div class="hero-exit-wall hero-layer-outer" data-layer="wall"><div class="hero-layer-inner">
          <div class="wall-row wall-row--one">${glassModule('Systems', 'gear', 'glass-module glass-module--wall', '1')}${glassModule('Digital', 'globe', 'glass-module glass-module--wall', '1')}</div>
          <div class="wall-row wall-row--two">${glassModule('Intelligence', 'bars', 'glass-module glass-module--wall', '1')}${glassModule('Branding', 'north', 'glass-module glass-module--wall', '1')}</div>
          <div class="wall-row wall-row--three">${glassModule('Digital', 'globe', 'glass-module glass-module--wall', '1')}${glassModule('Systems', 'gear', 'glass-module glass-module--wall', '1')}</div>
        </div></div>
        <div class="hero-shadow" aria-hidden="true"></div>
        <div class="hero-ui">
          <div class="hero-hud hero-hud--left" data-hud-left><span data-heading>N 270° · Rumo norte</span><span data-region>${copy.hudLeft[1]}</span></div>
          <div class="hero-hud hero-hud--right" data-hud-right>${copy.hudRight}</div>
          <div class="hero-lockup">
            <p class="hero-kicker" data-scene="heroKicker">${copy.heroKicker}</p>
            <h1 class="hero-name"><span data-split-name aria-hidden="true">${title}</span><span class="sr-only">${title}</span><svg class="north-arrow-mark" viewBox="0 0 24 42" aria-hidden="true"><path d="M12 40V3M5 10l7-7 7 7M5 40h14"/></svg></h1>
          </div>
          <div class="hero-pitch">
            <p data-scene="description">${copy.description}</p>
            <a href="#direcao" class="north-pill north-pill--cream" data-scroll-target data-scene="cta"><span>${copy.cta}</span>${arrowUpCircle('north-pill__arrow')}</a>
          </div>
          <a href="#direcao" class="hero-explore" data-scroll-target data-scene="explore">${copy.explore}</a>
        </div>
      </div>
    </section>
  `;
}

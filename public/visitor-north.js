const BRAZIL_ZONES = /^America\/(Sao_Paulo|Bahia|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Recife|Fortaleza|Araguaina|Belem|Santarem|Palmas|Maceio|Itabuna|Jupiter|Noronha)/;
const PORTUGAL_ZONES = /^(Europe\/Lisbon|Atlantic\/(Azores|Madeira))/;
const SPAIN_ZONES = /^(Europe\/Madrid|Atlantic\/Canary)/;

const REGION_NAMES = {
  'pt-BR': {
    brazil: 'Brasil', portugal: 'Portugal', spain: 'Espanha',
    americas: 'Américas', europe: 'Europa', africa: 'África',
    asia: 'Ásia', oceania: 'Oceania', unknown: 'Mundo',
    prefix: 'Seu norte'
  },
  'pt-PT': {
    brazil: 'Brasil', portugal: 'Portugal', spain: 'Espanha',
    americas: 'Américas', europe: 'Europa', africa: 'África',
    asia: 'Ásia', oceania: 'Oceania', unknown: 'Mundo',
    prefix: 'O teu norte'
  },
  'es-ES': {
    brazil: 'Brasil', portugal: 'Portugal', spain: 'España',
    americas: 'Américas', europe: 'Europa', africa: 'África',
    asia: 'Asia', oceania: 'Oceanía', unknown: 'Mundo',
    prefix: 'Tu norte'
  }
};

function detectRegionKey(timeZone) {
  if (BRAZIL_ZONES.test(timeZone)) return 'brazil';
  if (PORTUGAL_ZONES.test(timeZone)) return 'portugal';
  if (SPAIN_ZONES.test(timeZone)) return 'spain';
  if (/^America\//.test(timeZone)) return 'americas';
  if (/^Europe\//.test(timeZone)) return 'europe';
  if (/^Africa\//.test(timeZone)) return 'africa';
  if (/^Asia\//.test(timeZone)) return 'asia';
  if (/^(Australia|Pacific)\//.test(timeZone)) return 'oceania';
  return 'unknown';
}

/**
 * Infere a região do visitante a partir do fuso horário do dispositivo.
 * Não pede permissão nem envia localização para lugar algum.
 */
export function getVisitorNorth(locale = 'pt-BR') {
  const names = REGION_NAMES[locale] || REGION_NAMES['pt-BR'];
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  const key = detectRegionKey(timeZone);
  const short = names[key];
  return {
    short,
    full: `${names.prefix} · ${short}`,
    timeZone
  };
}

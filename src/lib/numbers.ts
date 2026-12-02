// Number dictation: French number words, the items read out in each category, and grading of what was typed.
// The app writes the words itself and gives them to the voice, so every number is read the same,
// standard way (e.g. phone numbers in pairs), whatever the voice would do with digits.

export type Rng = () => number; // like Math.random: a number in [0, 1)

const UNITS = [
  'zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix',
  'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf',
];
const TENS: Record<number, string> = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };

function below100(n: number): string {
  if (n < 20) return UNITS[n];
  if (n < 70) {
    const t = TENS[Math.floor(n / 10)];
    const u = n % 10;
    return u === 0 ? t : u === 1 ? `${t} et un` : `${t}-${UNITS[u]}`;
  }
  if (n < 80) return n === 71 ? 'soixante et onze' : `soixante-${UNITS[n - 60]}`;
  return n === 80 ? 'quatre-vingts' : `quatre-vingt-${UNITS[n - 80]}`;
}

// `last`: whether nothing follows. "Quatre-vingts" and "deux cents" lose their s before "mille".
function below1000(n: number, last = true): string {
  const h = Math.floor(n / 100);
  const r = n % 100;
  let words = r === 0 && h > 0 ? '' : below100(r);
  if (!last && words.endsWith('quatre-vingts')) words = words.slice(0, -1);
  if (h === 0) return words;
  const head = h === 1 ? 'cent' : `${UNITS[h]} cent${r === 0 && last ? 's' : ''}`;
  return words ? `${head} ${words}` : head;
}

// 0 to 999 999 999 in words, e.g. 1997 → "mille neuf cent quatre-vingt-dix-sept", 80 000 → "quatre-vingt mille".
export function frenchNumber(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n >= 1e9) throw new Error(`frenchNumber: ${n}`);
  if (n === 0) return 'zéro';
  const millions = Math.floor(n / 1e6);
  const thousands = Math.floor((n % 1e6) / 1000);
  const rest = n % 1000;
  const parts: string[] = [];
  if (millions) parts.push(millions === 1 ? 'un million' : `${below1000(millions)} millions`);
  if (thousands) parts.push(thousands === 1 ? 'mille' : `${below1000(thousands, false)} mille`);
  if (rest) parts.push(below1000(rest));
  return parts.join(' ');
}

// Before a feminine noun: "vingt et une heures", "une heure".
const feminine = (words: string) => words.replace(/\bun$/, 'une');

// "1 250 000": digits grouped by three with a space, as written in French.
export function groupDigits(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

// ---------- Categories ----------

export type CategoryId =
  | 'n0_59' | 'n60_79' | 'n80_99' | 'hundreds' | 'thousands'
  | 'price' | 'time' | 'date' | 'year' | 'phone' | 'percent' | 'temperature';

export type Category = { id: CategoryId; label: string; group: 'pure' | 'context' };

export const CATEGORIES: Category[] = [
  { id: 'n0_59', label: '0 à 59', group: 'pure' },
  { id: 'n60_79', label: '60 à 79', group: 'pure' },
  { id: 'n80_99', label: '80 à 99', group: 'pure' },
  { id: 'hundreds', label: 'Centaines', group: 'pure' },
  { id: 'thousands', label: 'Milliers', group: 'pure' },
  { id: 'price', label: 'Prix', group: 'context' },
  { id: 'time', label: 'Heures', group: 'context' },
  { id: 'date', label: 'Dates', group: 'context' },
  { id: 'year', label: 'Années', group: 'context' },
  { id: 'phone', label: 'Téléphone', group: 'context' },
  { id: 'percent', label: 'Pourcentages', group: 'context' },
  { id: 'temperature', label: 'Températures', group: 'context' },
];
export const CATEGORY_BY_ID = new Map(CATEGORIES.map((c) => [c.id, c]));

// Tier 0, 1, 2: the level within a category. Higher tiers read faster, use longer numbers,
// and at tier 2 the number comes inside a sentence.
export const MAX_TIER = 2;
export const TIER_RATE = [0.85, 1, 1.1];

export type NumberItem = {
  category: CategoryId;
  tier: number;
  spoken: string; // what the voice reads
  display: string; // the written answer shown afterwards, e.g. "18 h 45"
  prompt: string; // what to type, e.g. "Tapez l'heure"
  keyboard: 'numbers-and-punctuation' | 'default';
  check: (typed: string) => boolean;
  choices?: string[]; // set for multiple-choice items: four options, one of them `answer`
  answer?: string;
};

const int = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));
const pick = <T,>(rng: Rng, list: readonly T[]): T => list[Math.floor(rng() * list.length)];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// ---------- Normalising typed answers ----------

const SPACES = /[\s  ]+/g;
const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[−–—]/g, '-');

// Digits only, ignoring spaces, dots and commas used as thousands separators: "1 250", "1.250" → "1250".
const digits = (s: string) => plain(s).replace(SPACES, '').replace(/[.,']/g, '');

// A decimal as typed, with a comma: "12.5", "12,5" → "12,5".
const decimal = (s: string) => plain(s).replace(SPACES, '').replace('.', ',');

// ---------- Item makers ----------

function sentence(rng: Rng, templates: string[], words: string) {
  return cap(pick(rng, templates).replace('{x}', words));
}

const COUNT_SENTENCES = [
  'Le village compte {x} habitants.',
  'Nous avons reçu {x} dossiers cette année.',
  'Il y a {x} étudiants inscrits au cours.',
  'La salle peut accueillir {x} spectateurs.',
  'Ce modèle coûte {x} dollars.',
];

// Pure numbers at tiers 0 and 1 are read on their own; tier 2 puts them in a sentence.
function pureItem(rng: Rng, category: CategoryId, tier: number, n: number): NumberItem {
  const words = frenchNumber(n);
  return {
    category,
    tier,
    spoken: tier >= 2 && n >= 2 ? sentence(rng, COUNT_SENTENCES, words) : words,
    display: groupDigits(n),
    prompt: tier >= 2 ? 'Tapez le nombre entendu dans la phrase' : 'Tapez le nombre entendu',
    keyboard: 'numbers-and-punctuation',
    check: (typed) => digits(typed) === String(n),
  };
}

// 60–79 or 80–99, alone at first, then as the end of a longer number (371, 4 285).
function tensItem(rng: Rng, category: 'n60_79' | 'n80_99', tier: number): NumberItem {
  const end = category === 'n60_79' ? int(rng, 60, 79) : int(rng, 80, 99);
  const n = tier === 0 ? end : tier === 1 ? int(rng, 1, 9) * 100 + end : int(rng, 1, 9) * 1000 + int(rng, 0, 9) * 100 + end;
  return pureItem(rng, category, tier, n);
}

function hundredsItem(rng: Rng, tier: number): NumberItem {
  // Round hundreds ("trois cents") a quarter of the time, since their spelling and sound trip people up.
  const n = rng() < 0.25 ? int(rng, 1, 9) * 100 : int(rng, 100, 999);
  return pureItem(rng, 'hundreds', tier, n);
}

function thousandsItem(rng: Rng, tier: number): NumberItem {
  let n = tier === 0 ? int(rng, 1000, 9999) : tier === 1 ? int(rng, 10_000, 999_999) : int(rng, 1000, 2_500_000);
  if (n % 1e6 === 0) n += 1; // "deux millions habitants" would need "d'"
  return pureItem(rng, 'thousands', tier, n);
}

const PRICE_SENTENCES = [
  'Le billet coûte {x}.',
  'Ça vous fait {x}, s’il vous plaît.',
  'Le loyer est de {x} par mois.',
  'Au total, vous me devez {x}.',
];

function priceItem(rng: Rng, tier: number): NumberItem {
  const euros = tier === 0 ? int(rng, 2, 99) : int(rng, 2, 2500);
  const cents = rng() < 0.2 ? 0 : tier === 0 ? int(rng, 1, 19) * 5 : int(rng, 1, 99);
  const words = `${frenchNumber(euros)} euros${cents ? ` ${frenchNumber(cents)}` : ''}`;
  const display = `${groupDigits(euros)}${cents ? `,${String(cents).padStart(2, '0')}` : ''} €`;
  const want = cents ? `${euros},${String(cents).padStart(2, '0')}` : String(euros);
  return {
    category: 'price',
    tier,
    spoken: tier >= 2 ? sentence(rng, PRICE_SENTENCES, words) : words,
    display,
    prompt: 'Tapez le prix (ex. 12,50)',
    keyboard: 'numbers-and-punctuation',
    check: (typed) => {
      // "12€50" → "12,50"; then drop the currency, spaces and thousands separators.
      let s = plain(typed).replace(/\s*(?:€|euros?)\s*(?=\d)/, ',').replace(/euros?|€/g, '').replace(SPACES, '').replace('.', ',');
      s = s.replace(/^(\d+),(\d{3})(?=,|$)/, '$1$2'); // "1.250,50" typed with a thousands dot
      if (s.endsWith(',00')) s = s.slice(0, -3);
      if (/^\d+,\d$/.test(s)) s += '0'; // "12,5" means 12,50
      return s === want;
    },
  };
}

const TIME_SENTENCES = ['Le train part à {x}.', 'Le magasin ouvre à {x}.', 'Votre rendez-vous est à {x}.', 'Le film commence à {x}.'];

const hoursWords = (h: number) => (h === 1 ? 'une heure' : `${feminine(frenchNumber(h))} heures`);

// 24-hour ("dix-huit heures quarante-cinq") or everyday ("sept heures moins le quart") time.
function timeItem(rng: Rng, tier: number): NumberItem {
  let words: string;
  let accepted: [number, number][];
  let display: string;
  const fmt = (h: number, m: number) => `${h} h ${String(m).padStart(2, '0')}`;
  if (rng() < 0.5) {
    const h = int(rng, 1, 23);
    const m = tier === 0 ? int(rng, 0, 11) * 5 : int(rng, 0, 59);
    words = `${hoursWords(h)}${m ? ` ${feminine(frenchNumber(m))}` : ''}`;
    accepted = [[h, m]];
    display = fmt(h, m);
  } else {
    // Everyday time: hours 1 to 12 (or midi / minuit), with et quart, et demie, moins le quart, moins dix…
    const offsets = tier === 0 ? [0, 15, 30, -15] : [0, 5, 10, 15, 20, 25, 30, -25, -20, -15, -10, -5];
    const off = pick(rng, offsets);
    const special = rng() < 0.15 ? pick(rng, ['midi', 'minuit'] as const) : null;
    const h = special ? 12 : int(rng, 1, 11);
    const base = special ?? hoursWords(h);
    const demi = special ? 'demi' : 'demie';
    const tail =
      off === 0 ? '' : off === 15 ? ' et quart' : off === 30 ? ` et ${demi}` : off === -15 ? ' moins le quart' : off > 0 ? ` ${frenchNumber(off)}` : ` moins ${frenchNumber(-off)}`;
    words = base + tail;
    // "Sept heures moins le quart" is 6 h 45; morning or evening are both accepted.
    let hh = off < 0 ? h - 1 : h;
    const mm = off < 0 ? 60 + off : off;
    if (special === 'minuit') {
      accepted = off < 0 ? [[23, mm]] : [[0, mm], [24, mm]];
      display = fmt(off < 0 ? 23 : 0, mm);
    } else if (special === 'midi') {
      accepted = [[hh, mm]];
      display = fmt(hh, mm);
    } else {
      if (hh === 0) hh = 12; // "une heure moins le quart": 12 h 45 or 0 h 45
      const other = hh === 12 ? 0 : hh + 12;
      accepted = [[hh, mm], [other, mm]];
      display = `${fmt(hh, mm)} (ou ${fmt(other, mm)})`;
    }
  }
  return {
    category: 'time',
    tier,
    spoken: tier >= 2 ? sentence(rng, TIME_SENTENCES, words) : words,
    display,
    prompt: 'Tapez l’heure (ex. 18 h 45 ou 18:45)',
    keyboard: 'numbers-and-punctuation',
    check: (typed) => {
      const m = plain(typed).replace(SPACES, '').match(/^(\d{1,2})(?:[h:.](\d{0,2}))?$/);
      if (!m) return false;
      const h = Number(m[1]);
      const min = m[2] ? Number(m[2]) : 0;
      return accepted.some(([ah, am]) => ah === h && am === min);
    },
  };
}

export const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const DATE_SENTENCES = ['Votre rendez-vous est {x}.', 'L’examen aura lieu {x}.', 'Les inscriptions ferment {x}.', 'Nous partons en vacances {x}.'];

// The year as said in France ("mille neuf cent quatre-vingt-dix-sept") or, from tier 1, sometimes
// as many Quebecers say it ("dix-neuf cent quatre-vingt-dix-sept").
function yearWords(rng: Rng, y: number, tier: number) {
  if (tier >= 1 && y >= 1100 && y < 2000 && rng() < 0.3) {
    const r = y % 100;
    return `${frenchNumber(Math.floor(y / 100))} cent${r ? ` ${frenchNumber(r)}` : ''}`;
  }
  return frenchNumber(y);
}

function dateItem(rng: Rng, tier: number): NumberItem {
  const month = int(rng, 0, 11);
  const day = int(rng, 1, DAYS_IN_MONTH[month]);
  const year = tier >= 1 ? int(rng, 1990, 2030) : null;
  const words = `le ${day === 1 ? 'premier' : frenchNumber(day)} ${MONTHS[month]}${year ? ` ${yearWords(rng, year, tier)}` : ''}`;
  return {
    category: 'date',
    tier,
    spoken: tier >= 2 ? sentence(rng, DATE_SENTENCES, words) : cap(words),
    display: `${day === 1 ? '1er' : day} ${MONTHS[month]}${year ? ` ${year}` : ''}`,
    prompt: year ? 'Tapez la date avec l’année (ex. 23 mars 2027 ou 23/03/2027)' : 'Tapez la date (ex. 23 mars ou 23/03)',
    keyboard: 'default',
    check: (typed) => {
      const s = plain(typed).replace(/^le\s+/, '').replace(/(\d)\s*er\b/, '$1').trim();
      const m = s.match(/^(\d{1,2})\s*(?:[/.-]\s*)?([a-z]+|\d{1,2})(?:\s*[/.\s-]\s*(\d{4}))?$/);
      if (!m) return false;
      const monthIdx = /^\d+$/.test(m[2]) ? Number(m[2]) - 1 : MONTHS.map(plain).indexOf(m[2]);
      if (Number(m[1]) !== day || monthIdx !== month) return false;
      return year === null || Number(m[3]) === year;
    },
  };
}

const YEAR_SENTENCES = ['Il est arrivé au Canada en {x}.', 'Cette maison a été construite en {x}.', 'L’entreprise a été fondée en {x}.', 'Elle a obtenu son diplôme en {x}.'];

function yearItem(rng: Rng, tier: number): NumberItem {
  const y = tier === 0 ? int(rng, 1950, 2030) : int(rng, 1500, 2099);
  const words = yearWords(rng, y, tier);
  return {
    category: 'year',
    tier,
    spoken: tier >= 2 ? sentence(rng, YEAR_SENTENCES, words) : words,
    display: String(y),
    prompt: 'Tapez l’année',
    keyboard: 'numbers-and-punctuation',
    check: (typed) => digits(typed) === String(y),
  };
}

const PHONE_SENTENCES = ['Vous pouvez me joindre au {x}.', 'Mon numéro, c’est le {x}.', 'Rappelez-nous au {x}.'];

// A French phone number, read in pairs: "zéro six, douze, trente-quatre…".
function phoneItem(rng: Rng, tier: number): NumberItem {
  const pairs = [`0${pick(rng, [1, 2, 3, 4, 5, 6, 7, 9])}`, ...Array.from({ length: 4 }, () => String(int(rng, 0, 99)).padStart(2, '0'))];
  const pairWords = (p: string) => (p[0] === '0' ? `zéro ${UNITS[Number(p[1])]}` : frenchNumber(Number(p)));
  const words = pairs.map(pairWords).join(', ');
  return {
    category: 'phone',
    tier,
    spoken: tier >= 2 ? sentence(rng, PHONE_SENTENCES, words) : words,
    display: pairs.join(' '),
    prompt: 'Tapez le numéro (10 chiffres)',
    keyboard: 'numbers-and-punctuation',
    check: (typed) => plain(typed).replace(/\D/g, '') === pairs.join(''),
  };
}

const PERCENT_SENTENCES = ['Les prix ont augmenté de {x} cette année.', 'Le taux de chômage est de {x}.', 'Le magasin fait une remise de {x}.'];

function percentItem(rng: Rng, tier: number): NumberItem {
  const whole = tier === 0 ? int(rng, 2, 100) : int(rng, 2, 99);
  const tenth = tier === 0 ? 0 : rng() < 0.6 ? int(rng, 1, 9) : 0;
  const words = `${frenchNumber(whole)}${tenth ? ` virgule ${UNITS[tenth]}` : ''} pour cent`;
  const want = tenth ? `${whole},${tenth}` : String(whole);
  return {
    category: 'percent',
    tier,
    spoken: tier >= 2 ? sentence(rng, PERCENT_SENTENCES, words) : words,
    display: `${want} %`,
    prompt: 'Tapez le pourcentage (ex. 12,5)',
    keyboard: 'numbers-and-punctuation',
    check: (typed) => decimal(typed).replace(/%|pourcent/g, '') === want,
  };
}

const TEMP_SENTENCES = ['Demain, il fera {x}.', 'Ce matin, il faisait {x} à Montréal.', 'Cette nuit, la température descendra jusqu’à {x}.'];

function temperatureItem(rng: Rng, tier: number): NumberItem {
  const t = tier === 0 ? int(rng, -15, 35) : int(rng, -35, 40);
  const abs = Math.abs(t);
  const words = `${t < 0 ? 'moins ' : ''}${frenchNumber(abs)} ${abs < 2 ? 'degré' : 'degrés'}`;
  return {
    category: 'temperature',
    tier,
    spoken: tier >= 2 ? sentence(rng, TEMP_SENTENCES, words) : words,
    display: `${t} °C`,
    prompt: 'Tapez la température (ex. -5)',
    keyboard: 'numbers-and-punctuation',
    check: (typed) => {
      const s = plain(typed).replace(SPACES, '').replace(/^moins/, '-').replace(/°|degres?|c$/g, '');
      return s === String(t) || (t > 0 && s === `+${t}`);
    },
  };
}

export function makeItem(category: CategoryId, tier: number, rng: Rng = Math.random): NumberItem {
  const item = makeTypedItem(category, tier, rng);
  return CHOICE_CATEGORIES.has(category) ? asChoice(item, rng) : item;
}

// The item with a typed answer, before any multiple choice (the typed graders are kept and tested for later).
export function makeTypedItem(category: CategoryId, tier: number, rng: Rng): NumberItem {
  switch (category) {
    case 'n0_59': {
      const n = tier >= 2 ? int(rng, 2, 59) : int(rng, 0, 59);
      return pureItem(rng, 'n0_59', tier, n);
    }
    case 'n60_79':
    case 'n80_99':
      return tensItem(rng, category, tier);
    case 'hundreds':
      return hundredsItem(rng, tier);
    case 'thousands':
      return thousandsItem(rng, tier);
    case 'price':
      return priceItem(rng, tier);
    case 'time':
      return timeItem(rng, tier);
    case 'date':
      return dateItem(rng, tier);
    case 'year':
      return yearItem(rng, tier);
    case 'phone':
      return phoneItem(rng, tier);
    case 'percent':
      return percentItem(rng, tier);
    case 'temperature':
      return temperatureItem(rng, tier);
  }
}

// ---------- Multiple choice ----------
// Times, dates, prices, percentages and temperatures are awkward to type on a phone (units, « h », months),
// so they are asked as four options instead. The wrong options are what the ear tends to mix up:
// 75 / 95, deux / douze, quinze / cinquante, et quart / moins le quart, juin / juillet…

export const CHOICE_CATEGORIES: ReadonlySet<CategoryId> = new Set(['price', 'time', 'date', 'percent', 'temperature']);

// Numbers that sound like n, within [min, max], nearest-sounding first.
export function soundAlikes(n: number, min: number, max: number): number[] {
  const out: number[] = [];
  const r = n % 100;
  const base = n - r;
  const add = (x: number) => {
    if (Number.isInteger(x) && x >= min && x <= max && x !== n && !out.includes(x)) out.push(x);
  };
  // soixante-quinze (75) / quatre-vingt-quinze (95) / soixante-cinq (65) / quatre-vingt-cinq (85)
  if (r >= 60) {
    add(base + (r >= 80 ? r - 20 : r + 20));
    add(base + (r % 20 >= 10 ? r - 10 : r + 10));
  }
  // deux / douze, trois / treize … six / seize
  const u = r % 10;
  if (r < 20 && u >= 2 && u <= 6) add(base + (r < 10 ? r + 10 : r - 10));
  // treize / trente, quatorze / quarante, quinze / cinquante, seize / soixante
  const TEEN_TENS: Record<number, number> = { 13: 30, 14: 40, 15: 50, 16: 60, 30: 13, 40: 14, 50: 15, 60: 16 };
  if (TEEN_TENS[r] !== undefined) add(base + TEEN_TENS[r]);
  // cent / cents, mille: the hundreds digit misheard
  if (n >= 100) add(n + (Math.floor(n / 100) % 10 >= 5 ? -100 : 100));
  for (const d of [1, -1, 10, -10, 2, -2, 20, -20, 3, -3, 5, -5]) add(n + d);
  return out;
}

const shuffled = <T,>(rng: Rng, list: T[]) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Three wrong options: the first two from the most confusable candidates, the third at random among the rest.
function pickWrong(rng: Rng, candidates: string[], answer: string, exclude: string[] = []): string[] {
  const pool = candidates.filter((c, i) => c !== answer && !exclude.includes(c) && candidates.indexOf(c) === i);
  return [...pool.slice(0, 2), ...shuffled(rng, pool.slice(2)).slice(0, 1)];
}

function withChoices(rng: Rng, item: NumberItem, answer: string, wrong: string[], prompt: string): NumberItem {
  if (wrong.length < 3) throw new Error(`withChoices: not enough options for ${answer}`);
  return { ...item, prompt, answer, choices: shuffled(rng, [answer, ...wrong]), check: (s) => s === answer };
}

const fmtTime = (h: number, m: number) => `${h} h ${String(m).padStart(2, '0')}`;

function parseTime(s: string): [number, number] {
  const m = s.match(/^(\d+) h (\d+)/)!;
  return [Number(m[1]), Number(m[2])];
}

function timeChoices(rng: Rng, item: NumberItem): NumberItem {
  const answer = item.display.split(' (')[0];
  const [h, m] = parseTime(answer);
  const equal = item.display.match(/\d+ h \d+/g)!; // "6 h 45 (ou 18 h 45)": both are right
  const c: string[] = [];
  // et quart / moins le quart: 6 h 45 ↔ 7 h 15 and 6 h 15; et demie ↔ moins le quart
  // Only when the time was said the everyday way (spoken with quart, demie, moins…).
  const everyday = /quart|demi|moins|midi|minuit/.test(item.spoken) || item.display.includes('(ou');
  if (everyday && m === 45) c.push(fmtTime((h + 1) % 24, 15), fmtTime(h, 15));
  if (everyday && m === 15) c.push(fmtTime((h + 23) % 24, 45), fmtTime(h, 45));
  if (everyday && m === 30) c.push(fmtTime(h, 45), fmtTime(h, 15));
  // moins dix (6 h 50) ↔ 7 h 10
  if (everyday && m >= 35 && m !== 45) c.push(fmtTime((h + 1) % 24, 60 - m));
  for (const mm of soundAlikes(m, 0, 59).slice(0, 3)) c.push(fmtTime(h, mm));
  for (const hh of soundAlikes(h, 0, 23).slice(0, 2)) c.push(fmtTime(hh, m));
  return withChoices(rng, item, answer, pickWrong(rng, c, answer, equal), 'Choisissez l’heure entendue');
}

// Month names that are easy to mix up when heard.
const MONTH_ALIKE: Record<number, number[]> = { 2: [4], 4: [2], 5: [6], 6: [5], 0: [5], 8: [9, 10], 9: [10], 10: [9], 11: [10] };

function dateChoices(rng: Rng, item: NumberItem): NumberItem {
  const m = item.display.match(/^(\d+)(?:er)? (\S+)(?: (\d{4}))?$/)!;
  const day = Number(m[1]);
  const month = MONTHS.indexOf(m[2]);
  const year = m[3] ? Number(m[3]) : null;
  const label = (d: number, mo: number, y: number | null) => `${d === 1 ? '1er' : d} ${MONTHS[mo]}${y ? ` ${y}` : ''}`;
  // Only real dates: « 31 juin » would give the answer away.
  const months = [...(MONTH_ALIKE[month] ?? []), (month + 1) % 12, (month + 11) % 12, (month + 2) % 12, (month + 10) % 12].filter(
    (mo) => mo !== month && day <= DAYS_IN_MONTH[mo],
  );
  const days = soundAlikes(day, 1, 28);
  const c: string[] = [];
  const years = year ? soundAlikes(year, 1900, 2099) : [];
  if (year) {
    // Mix what changes so no single part gives the answer away.
    c.push(label(days[0], month, year), label(day, month, years[0]), label(day, months[0], year));
    c.push(label(days[1], month, years[0]), label(day, months[0], years[1]));
  } else {
    c.push(label(days[0], month, null), label(day, months[0], null), label(days[1], month, null), label(days[0], months[0], null));
  }
  return withChoices(rng, item, item.display, pickWrong(rng, c, item.display), 'Choisissez la date entendue');
}

function priceChoices(rng: Rng, item: NumberItem): NumberItem {
  const m = item.display.replace(/ (?=\d)/g, '').match(/^(\d+)(?:,(\d{2}))? €$/)!;
  const euros = Number(m[1]);
  const cents = m[2] ? Number(m[2]) : 0;
  const label = (e: number, ct: number) => `${groupDigits(e)}${ct ? `,${String(ct).padStart(2, '0')}` : ''} €`;
  const c: string[] = [];
  const es = soundAlikes(euros, 1, 9999);
  const cs = cents ? soundAlikes(cents, 1, 99) : [];
  if (cents) c.push(label(es[0], cents), label(euros, cs[0]), label(euros, cs[1]), label(es[1], cents), label(es[0], cs[0]));
  else c.push(...es.slice(0, 5).map((e) => label(e, 0)));
  return withChoices(rng, item, item.display, pickWrong(rng, c, item.display), 'Choisissez le prix entendu');
}

function percentChoices(rng: Rng, item: NumberItem): NumberItem {
  const m = item.display.match(/^(\d+)(?:,(\d))? %$/)!;
  const whole = Number(m[1]);
  const tenth = m[2] ? Number(m[2]) : 0;
  const label = (w: number, t: number) => `${w}${t ? `,${t}` : ''} %`;
  const c: string[] = [];
  const ws = soundAlikes(whole, 1, 100);
  if (tenth) c.push(label(ws[0], tenth), label(whole, tenth === 6 ? 2 : tenth === 2 ? 6 : tenth === 9 ? 8 : tenth + 1), label(ws[1], tenth), label(ws[0], 0));
  else c.push(...ws.slice(0, 5).map((w) => label(w, 0)));
  return withChoices(rng, item, item.display, pickWrong(rng, c, item.display), 'Choisissez le pourcentage entendu');
}

function temperatureChoices(rng: Rng, item: NumberItem): NumberItem {
  const t = Number(item.display.replace(' °C', ''));
  const sign = t < 0 ? -1 : 1;
  const label = (x: number) => `${x} °C`;
  const alikes = soundAlikes(Math.abs(t), 0, 45).map((x) => sign * x);
  // moins / plus: the sign is easy to miss
  const c = [label(alikes[0]), ...(t !== 0 ? [label(-t)] : []), ...alikes.slice(1, 5).map(label)];
  return withChoices(rng, item, item.display, pickWrong(rng, c, item.display), 'Choisissez la température entendue');
}

export function asChoice(item: NumberItem, rng: Rng = Math.random): NumberItem {
  switch (item.category) {
    case 'time':
      return timeChoices(rng, item);
    case 'date':
      return dateChoices(rng, item);
    case 'price':
      return priceChoices(rng, item);
    case 'percent':
      return percentChoices(rng, item);
    case 'temperature':
      return temperatureChoices(rng, item);
    default:
      return item;
  }
}

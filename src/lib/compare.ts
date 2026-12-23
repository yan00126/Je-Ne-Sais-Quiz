// Compares a typed sentence with the model, word by word, for dictation and « Dites-le en français ».
// Capitals, punctuation and apostrophe style never count; accents do, but as a small slip.

export type WordMark = 'ok' | 'accent' | 'missing';
export type Comparison = {
  words: { text: string; mark: WordMark }[]; // the model, word by word
  extra: string[]; // what was typed that the model doesn't have
  score: number; // 0 to 1, accents count as right
};

const plain = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const key = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’`ʼ]/g, "'")
    .replace(/[^\p{L}\p{N}'-]/gu, '')
    .replace(/^['-]+|-+$/g, '');

// Splits after an elision too, so "l'eau" typed "eau" only misses the article.
export function wordsOf(text: string): string[] {
  return text
    .replace(/([’'])(?=\p{L})/gu, '$1 ')
    .split(/\s+/)
    .filter((w) => key(w).length > 0);
}

export function compare(typed: string, model: string): Comparison {
  const a = wordsOf(model);
  const b = wordsOf(typed);
  const ka = a.map((w) => plain(key(w)));
  const kb = b.map((w) => plain(key(w)));
  // Longest common subsequence: keeps the order, so a skipped word doesn't make all the following ones wrong.
  const n = a.length;
  const m = b.length;
  const len = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      len[i][j] = ka[i] === kb[j] ? len[i + 1][j + 1] + 1 : Math.max(len[i + 1][j], len[i][j + 1]);
    }
  }
  const words: Comparison['words'] = [];
  const extra: string[] = [];
  let i = 0;
  let j = 0;
  while (i < n) {
    if (j < m && ka[i] === kb[j]) {
      words.push({ text: a[i], mark: key(a[i]) === key(b[j]) ? 'ok' : 'accent' });
      i++;
      j++;
    } else if (j < m && len[i][j + 1] >= len[i + 1][j]) {
      extra.push(b[j++]);
    } else {
      words.push({ text: a[i++], mark: 'missing' });
    }
  }
  extra.push(...b.slice(j));
  const right = words.filter((w) => w.mark !== 'missing').length;
  // Extra words cost as much as missing ones, so typing everything twice doesn't score full marks.
  return { words, extra, score: n + extra.length === 0 ? 0 : right / Math.max(n, n + extra.length - words.filter((w) => w.mark === 'missing').length) };
}

// From this share of words right, a dictated or translated sentence counts as right.
export const SENTENCE_PASS = 0.8;

// Free sentence with a given word: long enough, and the word (or a form of it) is in it.
export const MIN_SENTENCE_WORDS = 5;
export function usesWord(typed: string, headword: string): boolean {
  const have = wordsOf(typed).map((w) => plain(key(w)).replace(/'$/, ''));
  const need = wordsOf(headword)
    .map((w) => plain(key(w)).replace(/'$/, ''))
    .filter((w) => w.length > 2);
  if (!need.length) return true;
  // The start of the word is enough: "embaucher" → "embauchent", "un emploi" → "emplois".
  const stem = (w: string) => w.slice(0, Math.max(3, Math.min(w.length - 2, 6)));
  return need.every((w) => have.some((h) => h.startsWith(stem(w))));
}

import assert from 'node:assert/strict';
import test from 'node:test';
import { CATEGORIES, CHOICE_CATEGORIES, makeItem, MAX_TIER, MONTHS, soundAlikes } from './numbers.ts';

const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// Every option must be a well-formed value of its kind, or the odd one out gives the answer away.
const VALID: Record<string, (x: string) => boolean> = {
  time: (x) => { const m = x.match(/^(\d+) h (\d{2})$/); return !!m && Number(m[1]) <= 24 && Number(m[2]) <= 59; },
  date: (x) => { const m = x.match(/^(\d+)(?:er)? (\S+)(?: (\d{4}))?$/); const mo = m ? MONTHS.indexOf(m[2]) : -1; return !!m && mo >= 0 && Number(m[1]) >= 1 && Number(m[1]) <= DAYS[mo]; },
  price: (x) => /^\d{1,3}( \d{3})*(,\d{2})? €$/.test(x),
  percent: (x) => /^\d+(,[1-9])? %$/.test(x),
  temperature: (x) => /^-?\d+ °C$/.test(x),
};

// A small seeded random generator, so failures can be replayed.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

test('awkward formats are four-option questions with one right answer', () => {
  for (const c of CATEGORIES) {
    for (let tier = 0; tier <= MAX_TIER; tier++) {
      for (let seed = 1; seed <= 300; seed++) {
        const item = makeItem(c.id, tier, rng(seed * 31 + tier));
        if (!CHOICE_CATEGORIES.has(c.id)) {
          assert.equal(item.choices, undefined, c.id);
          continue;
        }
        const label = `${c.id} tier ${tier} seed ${seed}: ${item.display} → ${item.choices}`;
        assert.ok(item.choices && item.answer, label);
        assert.equal(item.choices.length, 4, label);
        assert.equal(new Set(item.choices).size, 4, label);
        assert.equal(item.choices.filter((x) => item.check(x)).length, 1, label);
        assert.ok(item.check(item.answer), label);
        // Neither wrong option may be another way of writing the right time ("6 h 45 (ou 18 h 45)").
        const right = item.display.match(/\d+ h \d+/g) ?? [item.display];
        for (const x of item.choices) if (x !== item.answer) assert.ok(!right.includes(x), label);
        for (const x of item.choices) assert.ok(VALID[c.id](x), `${label}: bad option ${x}`);
      }
    }
  }
});

test('sound-alikes are the classic French mix-ups', () => {
  assert.ok(soundAlikes(75, 0, 99).slice(0, 2).includes(95));
  assert.ok(soundAlikes(92, 0, 99).slice(0, 2).includes(72));
  assert.ok(soundAlikes(12, 0, 99).includes(2));
  assert.ok(soundAlikes(15, 0, 99).includes(50));
  assert.ok(soundAlikes(1975, 0, 9999).includes(1995));
  assert.ok(!soundAlikes(5, 0, 59).includes(5));
});

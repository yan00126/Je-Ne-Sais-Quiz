import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyVocabProgress, newWordAllowance, REVIEWS_FULL_NEW, REVIEWS_NO_NEW, speakingCounts, stepProgress, todaysPlan, writingCounts } from './plan.ts';

test('the daily plan is about an hour and alternates writing and speaking', () => {
  const even = todaysPlan(new Date(2026, 9, 30));
  const odd = todaysPlan(new Date(2026, 9, 31));
  const minutes = (plan: ReturnType<typeof todaysPlan>) => plan.reduce((sum, s) => sum + s.minutes, 0);
  assert.ok(minutes(even) >= 55 && minutes(even) <= 70);
  assert.ok(minutes(odd) >= 55 && minutes(odd) <= 70);
  assert.equal(even.at(-1)?.skill, 'writing');
  assert.equal(odd.at(-1)?.skill, 'speaking');
});

test('a step is done only when its target is reached', () => {
  const listening = todaysPlan(new Date(2026, 9, 30))[1];
  assert.deepEqual(stepProgress(listening, { listening: 1 }, 0), { done: false, label: '1/3' });
  assert.deepEqual(stepProgress(listening, { listening: 3 }, 0), { done: true, label: '3/3' });
});

test('vocabulary is done only when the review queue is empty', () => {
  const vocab = todaysPlan(new Date(2026, 9, 30))[0];
  assert.equal(stepProgress(vocab, { vocab: 40 }, 2).done, false);
  assert.equal(stepProgress(vocab, {}, 0).done, true);
});

test('short writing and short recordings do not count', () => {
  assert.equal(writingCounts(12, 60), false);
  assert.equal(writingCounts(60, 60), true);
  assert.equal(speakingCounts(10, 120), false);
  assert.equal(speakingCounts(72, 120), true);
});

test('shadowing is a daily step with its own count', () => {
  for (const day of [30, 31]) {
    const shadowing = todaysPlan(new Date(2026, 9, day)).find((s) => s.id === 'shadowing');
    assert.equal(shadowing?.href, '/practice/shadowing');
    assert.equal(stepProgress(shadowing!, { speaking: 2 }, 0).done, false);
    assert.equal(stepProgress(shadowing!, { shadowing: 1 }, 0).done, true);
  }
});

test('step ids are unique so the Today tiles have distinct keys', () => {
  const ids = todaysPlan(new Date(2026, 9, 31)).map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('writing and speaking alternate across month ends and DST changes', () => {
  const previous = process.env.TZ;
  process.env.TZ = 'America/Toronto';
  try {
    for (const [month, day] of [[0, 31], [2, 7], [2, 8], [9, 31], [10, 1]] as const) {
      const first = new Date(2026, month, day, 12);
      const second = new Date(first);
      second.setDate(second.getDate() + 1);
      assert.notEqual(todaysPlan(first).at(-1)?.id, todaysPlan(second).at(-1)?.id, first.toString());
      assert.equal(todaysPlan(first).at(-1)?.id, todaysPlan(new Date(2026, month, day, 23, 59)).at(-1)?.id);
    }
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
});

test('the daily vocab task counts only its fixed set, so cards falling due again do not undo it', () => {
  const ids = ['v1', 'v2', 'v3'];
  assert.deepEqual(dailyVocabProgress(ids, new Set(['v1']), new Map(), 0), { total: 3, left: 2, waitUntil: null });
  // v1, v2, v3 reviewed and out of learning; v9 (not in the set) is just extra practice.
  assert.deepEqual(dailyVocabProgress(ids, new Set(['v1', 'v2', 'v3', 'v9']), new Map([['v9', 5]]), 0), { total: 3, left: 0, waitUntil: null });
  assert.deepEqual(dailyVocabProgress([], new Set(), new Map(), 0), { total: 0, left: 0, waitUntil: null });
});

test('a word seen once but still in its learning step must come back before the task is done', () => {
  const ids = ['v1', 'v2'];
  const all = new Set(ids);
  // v1 back at 600, v2 at 900: both waiting, the first one is back at 600.
  assert.deepEqual(dailyVocabProgress(ids, all, new Map([['v1', 600], ['v2', 900]]), 0), { total: 2, left: 2, waitUntil: 600 });
  // At 600 v1 can be done now, so nothing to wait for.
  assert.deepEqual(dailyVocabProgress(ids, all, new Map([['v1', 600], ['v2', 900]]), 600), { total: 2, left: 2, waitUntil: null });
  // While a card is still unseen there is no wait either.
  assert.deepEqual(dailyVocabProgress(ids, new Set(['v1']), new Map([['v1', 600]]), 0), { total: 2, left: 2, waitUntil: null });
});

test('fewer new words when many reviews are due, none past the limit', () => {
  assert.equal(newWordAllowance(0, 25), 25);
  assert.equal(newWordAllowance(REVIEWS_FULL_NEW, 25), 25);
  assert.equal(newWordAllowance(120, 25), 12);
  assert.equal(newWordAllowance(REVIEWS_NO_NEW - 1, 25), 0);
  assert.equal(newWordAllowance(REVIEWS_NO_NEW, 25), 0);
  assert.equal(newWordAllowance(500, 25), 0);
  for (let due = 0; due < 200; due++) assert.ok(newWordAllowance(due + 1, 25) <= newWordAllowance(due, 25));
});

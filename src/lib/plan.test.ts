import { test } from 'node:test';
import assert from 'node:assert/strict';
import { examTaskOfDay, newWordAllowance, REVIEWS_FULL_NEW, REVIEWS_NO_NEW, speakingCounts, writingCounts } from './plan.ts';

test('short writing and short recordings do not count', () => {
  assert.equal(writingCounts(12, 60), false);
  assert.equal(writingCounts(60, 60), true);
  assert.equal(speakingCounts(10, 120), false);
  assert.equal(speakingCounts(72, 120), true);
});

test('writing and speaking alternate across month ends and DST changes', () => {
  const previous = process.env.TZ;
  process.env.TZ = 'America/Toronto';
  try {
    for (const [month, day] of [[0, 31], [2, 7], [2, 8], [9, 31], [10, 1]] as const) {
      const first = new Date(2026, month, day, 12);
      const second = new Date(first);
      second.setDate(second.getDate() + 1);
      assert.notEqual(examTaskOfDay(first), examTaskOfDay(second), first.toString());
      assert.equal(examTaskOfDay(first), examTaskOfDay(new Date(2026, month, day, 23, 59)));
    }
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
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

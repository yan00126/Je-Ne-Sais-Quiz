import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dueDrills, nextRule, ruleStates, type GrammarAnswer } from './grammarPlan.ts';
import { DRILLS } from '../data/grammar/drills.ts';
import { GRAMMAR } from '../data/grammar/index.ts';

const at = (day: number, hour = 18) => new Date(2026, 11, day, hour).getTime();
const a = (ruleId: string, day: number, correct = 1, drill = 0): GrammarAnswer => ({ ruleId, drill, correct, at: at(day) });
const RULES = [{ id: 'A', level: 'A2' as const }, { id: 'B', level: 'B1' as const }, { id: 'C', level: 'B2' as const }];

test('every rule has at least three drills, each with distinct choices and one blank or question', () => {
  for (const r of GRAMMAR) {
    const list = DRILLS.filter((d) => d.ruleId === r.id);
    assert.ok(list.length >= 3, `${r.id} has ${list.length} drills`);
    list.forEach((d) => {
      assert.ok(d.choices.length >= 2 && new Set(d.choices).size === d.choices.length, `${r.id}: ${d.prompt}`);
      assert.ok(/___|:$/.test(d.prompt), `${r.id}: no blank in « ${d.prompt} »`);
      assert.ok(d.note.trim(), `${r.id}: no note`);
    });
  }
  const known = new Set(GRAMMAR.map((r) => r.id));
  assert.ok(DRILLS.every((d) => known.has(d.ruleId)));
});

test('a new rule at the learner level comes first, then easier, then harder', () => {
  assert.equal(nextRule(RULES, new Map(), 'B1', at(10))?.id, 'B');
  assert.equal(nextRule(RULES, ruleStates([a('B', 9)]), 'B1', at(10))?.id, 'A');
  assert.equal(nextRule(RULES, ruleStates([a('B', 9), a('A', 9)]), 'B1', at(10))?.id, 'C');
});

test('a rule missed on an earlier day is taught again, but not twice the same day', () => {
  const missed = [a('B', 9), a('B', 9, 0)];
  assert.equal(nextRule(RULES, ruleStates(missed), 'B1', at(10))?.id, 'B');
  assert.equal(nextRule(RULES, ruleStates(missed), 'B1', at(9, 20))?.id, 'A');
});

test('questions on a rule come back after longer and longer gaps', () => {
  const once = [a('B', 1)];
  assert.deepEqual(dueDrills(once, ruleStates(once), () => 3, at(3, 8), 2), []);
  assert.deepEqual(dueDrills(once, ruleStates(once), () => 3, at(4, 8), 2), [{ ruleId: 'B', index: 1 }]);
  const twice = [...once, a('B', 4, 1, 1)];
  assert.deepEqual(dueDrills(twice, ruleStates(twice), () => 3, at(10), 2), []);
  assert.deepEqual(dueDrills(twice, ruleStates(twice), () => 3, at(11), 2), [{ ruleId: 'B', index: 2 }]);
});

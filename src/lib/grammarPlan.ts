// Which grammar rule to teach in the next lesson, and which questions on earlier rules to ask again.
// A rule comes back after 1, 3, 7, 21 then 60 days, one step further each day it is answered without a mistake;
// a mistake sends it back to the start. Pure: the answers are passed in, oldest first.

import type { Level } from './level.ts';
import { LEVELS } from './level.ts';
import { dayKey } from './stats.ts';

export type GrammarAnswer = { ruleId: string; drill: number; correct: number; at: number };
type Rule = { id: string; level: Level };

export const GAPS_DAYS = [1, 3, 7, 21, 60];
const DAY = 86_400_000;

export type RuleState = { step: number; lastAt: number; dueAt: number; failed: boolean };

export function ruleStates(answers: readonly GrammarAnswer[]): Map<string, RuleState> {
  // Per rule and local day: one mistake that day is enough to count the day as missed.
  const days = new Map<string, { day: string; at: number; ok: boolean }[]>();
  for (const a of answers) {
    const list = days.get(a.ruleId) ?? [];
    const day = dayKey(a.at);
    const last = list.at(-1);
    if (last?.day === day) {
      last.ok = last.ok && a.correct === 1;
      last.at = a.at;
    } else list.push({ day, at: a.at, ok: a.correct === 1 });
    days.set(a.ruleId, list);
  }
  return new Map(
    [...days].map(([id, list]) => {
      let step = 0;
      list.forEach((d, i) => {
        step = d.ok ? (i === 0 ? 1 : step + 1) : 0;
      });
      const last = list.at(-1)!;
      // From midnight, so a rule learned in the evening is ready the next morning.
      const start = new Date(last.at);
      start.setHours(0, 0, 0, 0);
      return [id, { step, lastAt: last.at, dueAt: start.getTime() + GAPS_DAYS[Math.min(step, GAPS_DAYS.length - 1)] * DAY, failed: !last.ok }];
    }),
  );
}

// The next rule to teach: one missed on an earlier day first (it is explained again), then a new one at the
// learner's level, then easier and harder ones, and once all are known, the one waiting the longest.
export function nextRule<T extends Rule>(rules: readonly T[], states: ReadonlyMap<string, RuleState>, level: Level, now: number): T | null {
  const today = dayKey(now);
  const failed = rules
    .filter((r) => states.get(r.id)?.failed && dayKey(states.get(r.id)!.lastAt) !== today)
    .sort((a, b) => states.get(a.id)!.lastAt - states.get(b.id)!.lastAt);
  if (failed.length) return failed[0];
  const at = LEVELS.indexOf(level);
  const distance = (r: Rule) => {
    const d = LEVELS.indexOf(r.level) - at;
    return d === 0 ? 0 : d < 0 ? -d : d + LEVELS.length;
  };
  const fresh = rules.filter((r) => !states.has(r.id)).sort((a, b) => distance(a) - distance(b));
  if (fresh.length) return fresh[0];
  const oldest = rules.filter((r) => dayKey(states.get(r.id)!.lastAt) !== today).sort((a, b) => states.get(a.id)!.dueAt - states.get(b.id)!.dueAt);
  return oldest[0] ?? null;
}

// Questions on rules whose time has come, one per rule, taking a different question each time.
export function dueDrills(answers: readonly GrammarAnswer[], states: ReadonlyMap<string, RuleState>, countOf: (ruleId: string) => number, now: number, max: number) {
  return [...states]
    .filter(([id, s]) => !s.failed && s.dueAt <= now && countOf(id) > 0)
    .sort((a, b) => a[1].dueAt - b[1].dueAt)
    .slice(0, max)
    .map(([ruleId]) => {
      const last = answers.filter((a) => a.ruleId === ruleId).at(-1)!;
      return { ruleId, index: (last.drill + 1) % countOf(ruleId) };
    });
}

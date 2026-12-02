import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import * as plan from './plan.ts';
import * as stats from './stats.ts';

test('weekly new words use local midnight six calendar days ago across DST', async () => {
  const previous = process.env.TZ;
  process.env.TZ = 'America/Toronto';
  try {
    for (const [month, day] of [[2, 10], [10, 3], [0, 3]] as const) {
      const now = new Date(2026, month, day, 15).getTime();
      const expected = new Date(2026, month, day - 6).getTime();
      const exports: { newWordsThisWeek?: (db: object) => Promise<number> } = {};
      class Clock extends Date {
        constructor() { super(now); }
        static now() { return now; }
      }
      runInNewContext(ts.transpileModule(readFileSync(new URL('./db.ts', import.meta.url), 'utf8'), {
        compilerOptions: { module: ts.ModuleKind.CommonJS },
      }).outputText, {
        exports, Date: Clock,
        require: (name: string) => {
          if (name === '../data/vocab') return { STARTER_VOCAB: [] };
          if (name === './srs' || name === './level' || name === './answer') return {};
          if (name === './stats') return stats;
          if (name === './plan') return plan;
          throw new Error(`Unexpected import: ${name}`);
        },
      });
      const query = async (n: number | null) => {
        let cutoff: number | undefined;
        const result = await exports.newWordsThisWeek!({
          getFirstAsync: async (_sql: string, value: number) => { cutoff = value; return n === null ? null : { n }; },
        });
        assert.equal(cutoff, expected, new Date(now).toString());
        return result;
      };
      assert.equal(await query(3), 3);
      assert.equal(await query(0), 0);
      assert.equal(await query(null), 0);
      await assert.rejects(exports.newWordsThisWeek!({ getFirstAsync: async () => { throw new Error('read failed'); } }), /read failed/);
    }
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
});

// db.ts loaded with a fixed clock and the given SQL answers.
function loadDb(clock: { now: number }) {
  const exports: Record<string, any> = {};
  class Clock extends Date {
    constructor(...args: any[]) { if (args.length) super(...(args as [number])); else super(clock.now); }
    static now() { return clock.now; }
  }
  runInNewContext(ts.transpileModule(readFileSync(new URL('./db.ts', import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText, {
    exports, Date: Clock, JSON, Set, Array,
    require: (name: string) => {
      if (name === '../data/vocab') return { STARTER_VOCAB: [] };
      if (name === './srs' || name === './level' || name === './answer') return {};
      if (name === './stats') return stats;
      if (name === './plan') return plan;
      throw new Error(`Unexpected import: ${name}`);
    },
  });
  return exports;
}

test('the daily vocab task is fixed at the first look of the day and resets the next day', async () => {
  const previous = process.env.TZ;
  process.env.TZ = 'America/Toronto';
  try {
    const clock = { now: new Date(2026, 11, 2, 9).getTime() };
    const db = loadDb(clock);
    let saved: string | null = null;
    let reviewed: string[] = [];
    const fake = {
      getFirstAsync: async (sql: string) => (sql.includes('daily_vocab') ? (saved === null ? null : { value: saved }) : null),
      getAllAsync: async (sql: string) => (sql.includes('DISTINCT item_id') ? reviewed.map((item_id) => ({ item_id })) : []),
      runAsync: async (sql: string, value: string) => { if (sql.includes('daily_vocab')) saved = value; },
    };
    // Morning: three cards due. The set is taken now.
    assert.deepEqual(await db.getDailyVocab(fake, [{ id: 'a' }, { id: 'b' }, { id: 'c' }]), { total: 3, left: 3 });
    reviewed = ['a', 'b', 'c'];
    // Ten minutes later a wrong answer (a) and another card (d) are due again: still done.
    clock.now += 10 * 60_000;
    assert.deepEqual(await db.getDailyVocab(fake, [{ id: 'a' }, { id: 'd' }]), { total: 3, left: 0 });
    // Next day: a new set from what is due then; yesterday's reviews don't count.
    clock.now = new Date(2026, 11, 3, 8).getTime();
    reviewed = [];
    assert.deepEqual(await db.getDailyVocab(fake, [{ id: 'a' }, { id: 'd' }]), { total: 2, left: 2 });
    // A broken saved value is replaced rather than crashing.
    saved = '{oops';
    assert.deepEqual(await db.getDailyVocab(fake, [{ id: 'x' }]), { total: 1, left: 1 });
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
});

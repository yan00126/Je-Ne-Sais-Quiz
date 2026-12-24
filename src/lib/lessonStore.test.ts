import { test } from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { DatabaseSync } from 'node:sqlite';

// The real database code on a real SQLite database, so a wrong query or migration shows here.
register(new URL('../../scripts/test/app-modules.mjs', import.meta.url));
// Paths in variables: the type checker does not follow them, the app's own files are checked by `npm run typecheck`.
const load = (path: string): Promise<any> => import(new URL(path, import.meta.url).href);
const DB = await load('./db.ts');
const { createLesson, loadLesson, saveLesson } = await load('./lessonStore.ts');
const { gradeWord } = await load('./gradeWord.ts');
const { advance, currentStep, NEW_PER_LESSON, REVIEWS_PER_LESSON } = await load('./lesson.ts');
const { Rating, State } = await load('./srs.ts');

function open() {
  const sql = new DatabaseSync(':memory:');
  const flat = (a: unknown[]) => a.flat().map((x) => (typeof x === 'boolean' ? Number(x) : x)) as any[];
  const db = {
    execAsync: async (q: string) => sql.exec(q),
    runAsync: async (q: string, ...a: unknown[]) => sql.prepare(q).run(...flat(a)),
    getFirstAsync: async (q: string, ...a: unknown[]) => sql.prepare(q).get(...flat(a)) ?? null,
    getAllAsync: async (q: string, ...a: unknown[]) => sql.prepare(q).all(...flat(a)),
    withTransactionAsync: async (f: () => Promise<void>) => {
      sql.exec('BEGIN');
      await f();
      sql.exec('COMMIT');
    },
  };
  return { sql, db };
}

const DAY = 86_400_000;
const realNow = Date.now;
async function at<T>(now: number, f: () => Promise<T>): Promise<T> {
  const Real = Date;
  class Clock extends Real {
    constructor(...a: any[]) {
      if (a.length) super(...(a as [number]));
      else super(now);
    }
    static now() {
      return now;
    }
  }
  globalThis.Date = Clock as DateConstructor;
  try {
    return await f();
  } finally {
    globalThis.Date = Real;
  }
}

// Does a whole lesson, every word right except those `miss` picks.
async function study(db: object, miss: (n: number) => boolean) {
  let l = await createLesson(db);
  const first = l;
  let n = 0;
  while (currentStep(l).kind !== 'done') {
    const s = currentStep(l);
    let right: boolean | undefined;
    if (['word', 'check', 'recall'].includes(s.kind)) {
      right = !miss(n++);
      await gradeWord(db, await DB.getReviewCard(db, s.cardId), right ? Rating.Good : Rating.Again, { typed: s.kind === 'recall' });
    } else if (s.kind === 'question' || s.kind === 'drill') right = true;
    l = advance(l, right, 'x');
    assert.ok(n < 300, 'the lesson never ends');
  }
  return first;
}

test('an app with progress from the version before keeps all of it', async () => {
  const { sql, db } = open();
  await DB.migrate(db);
  // Back to how the previous version left the phone.
  sql.exec('DROP TABLE grammar_answers; PRAGMA user_version = 8;');
  const now = realNow();
  for (const id of ['v001', 'v002', 'v003']) {
    await gradeWord(db, await DB.getReviewCard(db, id), Rating.Good, { typed: true });
    sql.prepare('UPDATE cards SET state = 2, stability = 12, due = ? WHERE id = ?').run(now - DAY, id);
  }
  await DB.logStudyTime(db, 'vocab', now - DAY, 600);
  await DB.logMistake(db, 'reading', 'r001', 0, 1);
  // Leftovers of the daily vocabulary goal are simply ignored.
  sql.prepare("INSERT INTO settings (key, value) VALUES ('daily_vocab', ?), ('theme', 'cahier')").run('{"day":"2026-12-22","ids":["v001"]}');
  const before = sql.prepare('SELECT * FROM cards ORDER BY id').all();

  await DB.migrate(db);
  assert.deepEqual(sql.prepare('SELECT * FROM cards ORDER BY id').all(), before);
  assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM attempts').get()!.n, 3);
  assert.equal(sql.prepare("SELECT value FROM settings WHERE key = 'theme'").get()!.value, 'cahier');
  assert.equal((await DB.getStudySessions(db)).length, 1);
  assert.equal((await DB.getOpenMistakes(db)).length, 1);

  const l = await createLesson(db);
  assert.deepEqual(l.steps.filter((s: any) => s.kind === 'word').map((s: any) => s.cardId).sort(), ['v001', 'v002', 'v003']);
});

test('new words only come from the lesson, never from the review queue', async () => {
  const { db } = open();
  await DB.migrate(db);
  assert.deepEqual(await DB.getStudyQueue(db), []);
  const l = await createLesson(db);
  assert.equal(l.steps.filter((s: any) => s.kind === 'learn').length, NEW_PER_LESSON);
});

test('three weeks of lessons keep teaching new words and never let reviews pile up', async () => {
  const { db } = open();
  const start = new Date(2027, 0, 4, 18).getTime();
  await at(start, () => DB.migrate(db));
  for (let day = 0; day < 21; day++) {
    const l = await at(start + day * DAY, () => study(db, (n) => n % 9 === 8));
    assert.equal(l.steps.filter((s: any) => s.kind === 'learn').length, NEW_PER_LESSON, `day ${day + 1}`);
  }
  const due = await at(start + 21 * DAY, () => DB.getStudyQueue(db));
  assert.ok(due.length <= 2 * REVIEWS_PER_LESSON, `${due.length} words due`);
  assert.ok(due.every((c: any) => c.reps > 0 && c.state !== State.New));
});

test('a lesson started before the opening pages were removed resumes at the same step', async () => {
  const { db } = open();
  await DB.migrate(db);
  const l = await createLesson(db);
  const intro = { stage: 'discover', kind: 'intro' };
  await saveLesson(db, { ...l, steps: [intro, ...l.steps.slice(0, 4), intro, ...l.steps.slice(4)], index: 6 });
  const resumed = await loadLesson(db);
  assert.equal(resumed.index, 4);
  assert.deepEqual(resumed.steps, l.steps);
});

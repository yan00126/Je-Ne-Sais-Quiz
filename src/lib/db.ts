import type { SQLiteDatabase } from 'expo-sqlite';
import { STARTER_VOCAB, type VocabItem } from '../data/vocab';
import { newCardRow, State, type CardRow } from './srs';
import { answerHistory, type Answer, type History } from './answer';
import { currentLevel, type Attempt, type Level, type LevelState } from './level';
import { dayKey, newWordsCutoff, wordTiers, type Session, type WordTiers } from './stats';
import { dailyVocabProgress, newWordAllowance, type DailyVocab } from './plan';
import type { NumberAnswer } from './numberDrill';
import type { GrammarAnswer } from './grammarPlan';
import type { ErrorType, WordMistake } from './wordMistakes';
import type { CategoryId } from './numbers';

export const DB_NAME = 'jenesaisquiz.db';
export const NEW_CARDS_PER_DAY = 25;

export type Skill = 'vocab' | 'listening' | 'reading' | 'writing' | 'speaking';
// Repeating after a model is logged as speaking, with this in front of the item id.
export const SHADOWING_PREFIX = 'sh-';

// `streak` and `missed` come from the word's past answers and decide which exercise it gets (see exerciseFor).
export type ReviewCard = CardRow & Pick<VocabItem, 'fr' | 'en' | 'example'> & History;

// Runs on app start via SQLiteProvider's onInit. Bump user_version when adding a migration.
export async function migrate(db: SQLiteDatabase) {
  const { user_version } = (await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version')) ?? { user_version: 0 };
  if (user_version < 1) {
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS cards (
        id TEXT PRIMARY KEY NOT NULL,
        due INTEGER NOT NULL,
        stability REAL NOT NULL,
        difficulty REAL NOT NULL,
        elapsed_days INTEGER NOT NULL,
        scheduled_days INTEGER NOT NULL,
        learning_steps INTEGER NOT NULL,
        reps INTEGER NOT NULL,
        lapses INTEGER NOT NULL,
        state INTEGER NOT NULL,
        last_review INTEGER,
        introduced_at INTEGER
      );
      CREATE TABLE IF NOT EXISTS attempts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        skill TEXT NOT NULL,
        item_id TEXT NOT NULL,
        score INTEGER NOT NULL,
        total INTEGER NOT NULL,
        created_at INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS writings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        prompt_id TEXT NOT NULL,
        body TEXT NOT NULL,
        word_count INTEGER NOT NULL,
        created_at INTEGER NOT NULL
      );
      PRAGMA user_version = 1;
    `);
  }
  if (user_version < 2) {
    // counts = 1 when the attempt was real work (enough words written, enough time spoken).
    // Earlier attempts default to 1; only today's progress reads it, so old rows don't matter.
    await db.execAsync(`
      ALTER TABLE attempts ADD COLUMN counts INTEGER NOT NULL DEFAULT 1;
      CREATE TABLE IF NOT EXISTS mistakes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        skill TEXT NOT NULL,
        item_id TEXT NOT NULL,
        question INTEGER NOT NULL,
        picked INTEGER NOT NULL,
        created_at INTEGER NOT NULL,
        reviewed_at INTEGER
      );
      CREATE TABLE IF NOT EXISTS custom_vocab (
        id TEXT PRIMARY KEY NOT NULL,
        fr TEXT NOT NULL,
        en TEXT NOT NULL,
        example TEXT NOT NULL DEFAULT ''
      );
      PRAGMA user_version = 2;
    `);
  }
  if (user_version < 3) {
    // Your own speaking recordings. file is a name inside the recordings folder, not a full path:
    // iOS moves the app's folder on updates. text is the model sentence or the task prompt.
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS recordings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        file TEXT NOT NULL,
        kind TEXT NOT NULL,
        item_id TEXT NOT NULL,
        title TEXT NOT NULL,
        text TEXT NOT NULL,
        seconds REAL NOT NULL,
        created_at INTEGER NOT NULL,
        starred INTEGER NOT NULL DEFAULT 0
      );
      CREATE INDEX IF NOT EXISTS recordings_created ON recordings (created_at);
      PRAGMA user_version = 3;
    `);
  }
  if (user_version < 4) {
    // Active study time, saved in chunks of about a minute while a practice screen is open.
    // Time before this version wasn't recorded, so totals start from the update.
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS study_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        skill TEXT NOT NULL,
        started_at INTEGER NOT NULL,
        seconds REAL NOT NULL
      );
      CREATE INDEX IF NOT EXISTS study_sessions_started ON study_sessions (started_at);
      PRAGMA user_version = 4;
    `);
  }
  if (user_version < 5) {
    // Small app settings, e.g. the French voice picked in « Voix française ».
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL);
      PRAGMA user_version = 5;
    `);
  }
  if (user_version < 6) {
    // Number dictation answers. score: 1 right, 0.5 right but slow or replayed, 0 wrong. The adaptive
    // levels are replayed from these rows, so they survive app updates like the rest of the progress.
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS number_answers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category TEXT NOT NULL,
        tier INTEGER NOT NULL,
        score REAL NOT NULL,
        expected TEXT NOT NULL,
        typed TEXT NOT NULL,
        ms INTEGER NOT NULL,
        created_at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS number_answers_created ON number_answers (created_at);
      PRAGMA user_version = 6;
    `);
  }
  if (user_version < 7) {
    // Which exercise a word gets is worked out from its past answers (see answerHistory).
    await db.execAsync(`
      CREATE INDEX IF NOT EXISTS attempts_item ON attempts (skill, item_id);
      PRAGMA user_version = 7;
    `);
  }
  if (user_version < 8) {
    // Wrong vocabulary answers with what was typed or picked, so the patterns behind them can be found
    // (see src/lib/wordMistakes.ts). given: the text typed, or the option picked. confused_with: the id of
    // the other word it was mixed up with. rule_id: the grammar card it points to (src/data/grammar).
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS word_mistakes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        card_id TEXT NOT NULL,
        exercise TEXT NOT NULL,
        expected TEXT NOT NULL,
        given TEXT NOT NULL,
        error_type TEXT NOT NULL,
        confused_with TEXT,
        rule_id TEXT,
        created_at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS word_mistakes_created ON word_mistakes (created_at);
      PRAGMA user_version = 8;
    `);
  }
  if (user_version < 9) {
    // Answers to the grammar drills (src/data/grammar/drills.ts): which rule to teach next, and which old
    // ones to ask again, is worked out from them (see grammarPlan.ts).
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS grammar_answers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        rule_id TEXT NOT NULL,
        drill INTEGER NOT NULL,
        correct INTEGER NOT NULL,
        created_at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS grammar_answers_rule ON grammar_answers (rule_id);
      PRAGMA user_version = 9;
    `);
  }
  await seedCards(db);
}

// Adds any starter words not yet in the deck, so new vocabulary ships with app updates.
async function seedCards(db: SQLiteDatabase) {
  const have = new Set((await db.getAllAsync<{ id: string }>('SELECT id FROM cards')).map((r) => r.id));
  const missing = STARTER_VOCAB.filter((v) => !have.has(v.id));
  if (!missing.length) return;
  const now = new Date();
  await db.withTransactionAsync(async () => {
    for (const item of missing) {
      const r = newCardRow(item.id, now);
      await db.runAsync(
        `INSERT OR IGNORE INTO cards (id, due, stability, difficulty, elapsed_days, scheduled_days, learning_steps, reps, lapses, state, last_review)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        r.id, r.due, r.stability, r.difficulty, r.elapsed_days, r.scheduled_days, r.learning_steps, r.reps, r.lapses, r.state, r.last_review,
      );
    }
  });
}

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function startOfTomorrow() {
  const d = new Date();
  d.setHours(24, 0, 0, 0);
  return d.getTime();
}

const VOCAB_BY_ID = new Map(STARTER_VOCAB.map((v) => [v.id, v]));
const DECK_ORDER = new Map(STARTER_VOCAB.map((v, i) => [v.id, i]));

// Words the learner added come first, then starter words in deck order (core 100, then topics mixed).
export function newCardOrder(id: string) {
  return id.startsWith('u') ? -1 : DECK_ORDER.get(id) ?? Infinity;
}

async function withVocab(db: SQLiteDatabase, rows: CardRow[]): Promise<ReviewCard[]> {
  const custom = await db.getAllAsync<VocabItem>('SELECT * FROM custom_vocab');
  const byId = new Map([...VOCAB_BY_ID, ...custom.map((v) => [v.id, v] as const)]);
  // Past answers of the words in the queue only (new words have none), read through the attempts index.
  const scores = new Map<string, Answer[]>();
  const seenIds = rows.filter((r) => r.reps > 0).map((r) => r.id);
  if (seenIds.length) {
    const answers = await db.getAllAsync<Answer & { item_id: string }>(
      `SELECT item_id, score, total FROM attempts WHERE skill = 'vocab' AND item_id IN (${seenIds.map(() => '?').join(',')}) ORDER BY created_at, id`,
      ...seenIds,
    );
    for (const a of answers) {
      const list = scores.get(a.item_id);
      if (list) list.push(a);
      else scores.set(a.item_id, [a]);
    }
  }
  return rows.flatMap((r) => {
    const v = byId.get(r.id);
    return v ? [{ ...r, fr: v.fr, en: v.en, example: v.example, ...answerHistory(scores.get(r.id) ?? []) }] : [];
  });
}

// A word the learner adds (e.g. from a mistake). It joins the deck as a new card, ahead of the starter words.
export async function addCustomWord(db: SQLiteDatabase, fr: string, en: string, example = '') {
  const id = `u${Date.now()}`;
  const r = newCardRow(id, new Date());
  await db.runAsync('INSERT INTO custom_vocab (id, fr, en, example) VALUES (?, ?, ?, ?)', id, fr, en, example);
  await db.runAsync(
    `INSERT INTO cards (id, due, stability, difficulty, elapsed_days, scheduled_days, learning_steps, reps, lapses, state, last_review)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    r.id, r.due, r.stability, r.difficulty, r.elapsed_days, r.scheduled_days, r.learning_steps, r.reps, r.lapses, r.state, r.last_review,
  );
}

export type Mistake = { id: number; skill: 'listening' | 'reading'; item_id: string; question: number; picked: number };

export async function logMistake(db: SQLiteDatabase, skill: Mistake['skill'], itemId: string, question: number, picked: number) {
  await db.runAsync(
    'INSERT INTO mistakes (skill, item_id, question, picked, created_at) VALUES (?, ?, ?, ?, ?)',
    skill, itemId, question, picked, Date.now(),
  );
}

export async function getOpenMistakes(db: SQLiteDatabase): Promise<Mistake[]> {
  return db.getAllAsync<Mistake>('SELECT id, skill, item_id, question, picked FROM mistakes WHERE reviewed_at IS NULL ORDER BY created_at DESC');
}

export async function markMistakeReviewed(db: SQLiteDatabase, id: number) {
  await db.runAsync('UPDATE mistakes SET reviewed_at = ? WHERE id = ?', Date.now(), id);
}

export type WordMistakeInput = {
  cardId: string;
  exercise: string;
  expected: string;
  given: string;
  type: ErrorType;
  confusedWith: string | null;
  ruleId: string | null;
};

export async function logWordMistake(db: SQLiteDatabase, m: WordMistakeInput) {
  await db.runAsync(
    'INSERT INTO word_mistakes (card_id, exercise, expected, given, error_type, confused_with, rule_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    m.cardId, m.exercise, m.expected, m.given, m.type, m.confusedWith, m.ruleId, Date.now(),
  );
}

// Wrong vocabulary answers from the last `days` days, newest first.
export async function getWordMistakes(db: SQLiteDatabase, days = 30): Promise<WordMistake[]> {
  return db.getAllAsync<WordMistake>(
    'SELECT card_id, error_type, confused_with, rule_id, created_at FROM word_mistakes WHERE created_at >= ? ORDER BY created_at DESC',
    Date.now() - days * 86_400_000,
  );
}

// Today's new-word allowance, worked out the first time it is needed on a local day and saved, so it
// doesn't grow back during the day as reviews get done (see newWordAllowance). `due` is how many reviews
// were due then; the Cards screen says so when it made the allowance smaller.
export type NewWordLimit = { limit: number; due: number };
export async function newWordLimit(db: SQLiteDatabase): Promise<NewWordLimit> {
  const today = dayKey(Date.now());
  const row = await db.getFirstAsync<{ value: string }>("SELECT value FROM settings WHERE key = 'new_words_today'");
  try {
    const saved = row ? (JSON.parse(row.value) as NewWordLimit & { day: string }) : null;
    if (saved?.day === today && typeof saved.limit === 'number' && typeof saved.due === 'number') return { limit: saved.limit, due: saved.due };
  } catch {}
  // Today's task was taken before the limit was worked out (the day this version is installed): it
  // already holds the full share of new words, so keep it, or some of them could never be reached.
  const task = await db.getFirstAsync<{ value: string }>("SELECT value FROM settings WHERE key = 'daily_vocab'");
  let taskTaken = false;
  try {
    taskTaken = !!task && (JSON.parse(task.value) as { day?: string }).day === today;
  } catch {}
  // Reviews of words already met due by the end of today, the same ones getStudyQueue lists.
  const count = await db.getFirstAsync<{ n: number }>(
    'SELECT COUNT(*) AS n FROM cards WHERE reps > 0 AND (due < ? OR state IN (?, ?))',
    startOfTomorrow(), State.Learning, State.Relearning,
  );
  const due = count?.n ?? 0;
  const value = { limit: taskTaken ? NEW_CARDS_PER_DAY : newWordAllowance(due, NEW_CARDS_PER_DAY), due };
  await db.runAsync("INSERT OR REPLACE INTO settings (key, value) VALUES ('new_words_today', ?)", JSON.stringify({ day: today, ...value }));
  return value;
}

// New words still to start today. A word marked « Je connais ce mot » (a KNOWN attempt) doesn't use up
// the allowance: the next word of the deck takes its place.
export async function newCardsLeftToday(db: SQLiteDatabase) {
  const { limit } = await newWordLimit(db);
  const row = await db.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM cards WHERE introduced_at >= ?', startOfToday());
  const known = await db.getFirstAsync<{ n: number }>(
    "SELECT COUNT(DISTINCT item_id) AS n FROM attempts WHERE skill = 'vocab' AND total = 0 AND created_at >= ?",
    startOfToday(),
  );
  return Math.max(0, limit - (row?.n ?? 0) + (known?.n ?? 0));
}

// Adds words to today's fixed vocab task: the new word that replaces one marked « Je connais ce mot ».
// Nothing changes once the task is saved as done or before it was taken.
export async function addToDailyVocab(db: SQLiteDatabase, add: readonly string[]) {
  if (!add.length) return;
  const row = await db.getFirstAsync<{ value: string }>("SELECT value FROM settings WHERE key = 'daily_vocab'");
  try {
    const saved = row ? (JSON.parse(row.value) as { day: string; ids: string[]; done?: boolean }) : null;
    if (!saved || saved.day !== dayKey(Date.now()) || saved.done || !Array.isArray(saved.ids)) return;
    const ids = [...new Set([...saved.ids, ...add])];
    await db.runAsync("INSERT OR REPLACE INTO settings (key, value) VALUES ('daily_vocab', ?)", JSON.stringify({ ...saved, ids }));
  } catch {}
}

// Cards to study now: everything due that has been seen before, plus today's allowance of new cards.
export async function getStudyQueue(db: SQLiteDatabase): Promise<ReviewCard[]> {
  const now = Date.now();
  // Review cards due any time today count as today's (a card reviewed yesterday at 18:00 is due at 18:00
  // today), so they can be done in the morning. Cards in learning steps are always listed, even before
  // they are due, so the Vocabulaire page can count down to them (studyQueue only shows them at their due time)
  // instead of saying « C'est tout » after the app was closed and opened again.
  const due = await db.getAllAsync<CardRow>(
    'SELECT * FROM cards WHERE reps > 0 AND (due <= ? OR (state = ? AND due < ?) OR state IN (?, ?)) ORDER BY due',
    now, State.Review, startOfTomorrow(), State.Learning, State.Relearning,
  );
  const unseen = await db.getAllAsync<CardRow>('SELECT * FROM cards WHERE reps = 0');
  const fresh = unseen
    .sort((a, b) => newCardOrder(a.id) - newCardOrder(b.id) || a.id.localeCompare(b.id))
    .slice(0, await newCardsLeftToday(db));
  return withVocab(db, [...due, ...fresh]);
}

// One card with its word and history, for a step of the guided lesson.
export async function getReviewCard(db: SQLiteDatabase, id: string): Promise<ReviewCard | null> {
  const row = await db.getFirstAsync<CardRow>('SELECT * FROM cards WHERE id = ?', id);
  return row ? (await withVocab(db, [row]))[0] ?? null : null;
}

// Words already met, for the other pairs of a matching question.
export async function getSeenWordIds(db: SQLiteDatabase): Promise<Set<string>> {
  const rows = await db.getAllAsync<{ id: string }>('SELECT id FROM cards WHERE reps > 0');
  return new Set(rows.map((r) => r.id));
}

// Today's fixed vocab task. The first time the queue is read on a local day, the cards due then (all of
// them, a backlog from missed days included, plus the day's new words and any card already reviewed
// today) are saved as the day's set; a new set is taken the next day. The task is done once each card of
// the set was reviewed today and is out of its learning steps (a new word or a wrong answer comes back
// after a few cards, see dailyVocabProgress). Once done it is saved as done, so it stays done for the
// day. Cards outside the set (due later, or seen again for practice) are extra practice.
export async function getDailyVocab(db: SQLiteDatabase, queue?: readonly { id: string }[]): Promise<DailyVocab> {
  const today = dayKey(Date.now());
  const reviewed = await getItemsDoneToday(db, 'vocab');
  const row = await db.getFirstAsync<{ value: string }>("SELECT value FROM settings WHERE key = 'daily_vocab'");
  let ids: string[] | null = null;
  let done = false;
  try {
    const saved = row ? (JSON.parse(row.value) as { day: string; ids: string[]; done?: boolean }) : null;
    if (saved?.day === today && Array.isArray(saved.ids)) {
      ids = saved.ids;
      done = saved.done === true;
    }
  } catch {}
  const save = (value: { day: string; ids: string[]; done?: boolean }) =>
    db.runAsync("INSERT OR REPLACE INTO settings (key, value) VALUES ('daily_vocab', ?)", JSON.stringify(value));
  if (!ids) {
    const cards = queue ?? (await getStudyQueue(db));
    ids = [...new Set([...cards.map((c) => c.id), ...reviewed])];
    await save({ day: today, ids });
  }
  if (done) return { total: ids.length, left: 0, waitUntil: null };
  // Cards still in their learning steps must be answered once more before they count.
  const learning = await db.getAllAsync<{ id: string; due: number }>(
    'SELECT id, due FROM cards WHERE state IN (?, ?)', State.Learning, State.Relearning,
  );
  const progress = dailyVocabProgress(ids, reviewed, new Map(learning.map((c) => [c.id, c.due])), Date.now());
  if (progress.left === 0) await save({ day: today, ids, done: true });
  return progress;
}

export async function saveReview(db: SQLiteDatabase, row: CardRow, wasNew: boolean) {
  await db.runAsync(
    `UPDATE cards SET due = ?, stability = ?, difficulty = ?, elapsed_days = ?, scheduled_days = ?, learning_steps = ?,
       reps = ?, lapses = ?, state = ?, last_review = ?, introduced_at = COALESCE(introduced_at, ?) WHERE id = ?`,
    row.due, row.stability, row.difficulty, row.elapsed_days, row.scheduled_days, row.learning_steps,
    row.reps, row.lapses, row.state, row.last_review, wasNew ? Date.now() : null, row.id,
  );
}

// `counts` is false for attempts too short to count as a finished task (e.g. a 10-second recording).
export async function logAttempt(db: SQLiteDatabase, skill: Skill, itemId: string, score: number, total: number, counts = true) {
  await db.runAsync(
    'INSERT INTO attempts (skill, item_id, score, total, created_at, counts) VALUES (?, ?, ?, ?, ?, ?)',
    skill, itemId, score, total, Date.now(), counts ? 1 : 0,
  );
}

// For speaking: which tasks already have a counted recording today.
export async function getItemsDoneToday(db: SQLiteDatabase, skill: Skill): Promise<Set<string>> {
  const rows = await db.getAllAsync<{ item_id: string }>(
    'SELECT DISTINCT item_id FROM attempts WHERE skill = ? AND counts = 1 AND created_at >= ?',
    skill, startOfToday(),
  );
  return new Set(rows.map((r) => r.item_id));
}

export async function saveWriting(db: SQLiteDatabase, promptId: string, body: string, wordCount: number) {
  await db.runAsync(
    'INSERT INTO writings (prompt_id, body, word_count, created_at) VALUES (?, ?, ?, ?)',
    promptId, body, wordCount, Date.now(),
  );
}

export type SkillStats = { skill: Skill; attempts: number; score: number; total: number };

export async function getSkillStats(db: SQLiteDatabase): Promise<SkillStats[]> {
  return db.getAllAsync<SkillStats>(
    `SELECT skill, SUM(counts) AS attempts, SUM(score) AS score, SUM(total) AS total
     FROM attempts GROUP BY skill`,
  );
}

export async function getDeckStats(db: SQLiteDatabase) {
  return (
    (await db.getFirstAsync<{ learned: number; due: number; total: number }>(
      `SELECT SUM(CASE WHEN reps > 0 THEN 1 ELSE 0 END) AS learned,
              SUM(CASE WHEN reps > 0 AND due <= ? THEN 1 ELSE 0 END) AS due,
              COUNT(*) AS total
       FROM cards`,
      Date.now(),
    )) ?? { learned: 0, due: 0, total: 0 }
  );
}

// Picks the item practised least often (ties go to list order), so content rotates.
export async function pickNextItem<T extends { id: string }>(db: SQLiteDatabase, skill: Skill, items: T[]): Promise<T> {
  const rows = await db.getAllAsync<{ item_id: string; n: number }>(
    'SELECT item_id, COUNT(*) AS n FROM attempts WHERE skill = ? AND counts = 1 GROUP BY item_id',
    skill,
  );
  const counts = new Map(rows.map((r) => [r.item_id, r.n]));
  return items.reduce((best, item) => ((counts.get(item.id) ?? 0) < (counts.get(best.id) ?? 0) ? item : best));
}

// The learner's level for a comprehension skill, replayed from every counted attempt in order.
export async function getLevelState(
  db: SQLiteDatabase,
  skill: Skill,
  items: { id: string; level: Level }[],
): Promise<LevelState> {
  const levels = new Map(items.map((i) => [i.id, i.level]));
  const rows = await db.getAllAsync<{ item_id: string; score: number; total: number }>(
    'SELECT item_id, score, total FROM attempts WHERE skill = ? AND counts = 1 ORDER BY created_at, id',
    skill,
  );
  const history: Attempt[] = rows.flatMap((r) => {
    const level = levels.get(r.item_id);
    return level ? [{ level, score: r.score, total: r.total }] : [];
  });
  return currentLevel(history);
}

export async function logStudyTime(db: SQLiteDatabase, skill: Skill, startedAt: number, seconds: number) {
  await db.runAsync('INSERT INTO study_sessions (skill, started_at, seconds) VALUES (?, ?, ?)', skill, startedAt, seconds);
}

export async function getStudySessions(db: SQLiteDatabase): Promise<Session[]> {
  return db.getAllAsync<Session>('SELECT skill, started_at, seconds FROM study_sessions');
}

// Every day with study time or a finished exercise. Exercises go back to the first version,
// so the streak counts days from before study time was recorded.
export async function getActiveDays(db: SQLiteDatabase): Promise<Set<string>> {
  const rows = await db.getAllAsync<{ t: number }>(
    'SELECT started_at AS t FROM study_sessions UNION ALL SELECT created_at AS t FROM attempts WHERE counts = 1',
  );
  return new Set(rows.map((r) => dayKey(r.t)));
}

export async function getWordTiers(db: SQLiteDatabase): Promise<WordTiers> {
  return wordTiers(await db.getAllAsync<{ reps: number; state: number; stability: number }>('SELECT reps, state, stability FROM cards'));
}

// New words first studied in the last 7 days.
export async function newWordsThisWeek(db: SQLiteDatabase) {
  const row = await db.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM cards WHERE introduced_at >= ?', newWordsCutoff(Date.now()));
  return row?.n ?? 0;
}

export async function logNumberAnswer(
  db: SQLiteDatabase,
  a: { category: CategoryId; tier: number; score: number; expected: string; typed: string; ms: number },
) {
  await db.runAsync(
    'INSERT INTO number_answers (category, tier, score, expected, typed, ms, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    a.category, a.tier, a.score, a.expected, a.typed, Math.round(a.ms), Date.now(),
  );
}

// Every number dictation answer, oldest first.
export async function getNumberHistory(db: SQLiteDatabase): Promise<NumberAnswer[]> {
  return db.getAllAsync<NumberAnswer>('SELECT category, score, created_at AS at FROM number_answers ORDER BY created_at, id');
}

export async function logGrammarAnswer(db: SQLiteDatabase, ruleId: string, drill: number, correct: boolean) {
  await db.runAsync('INSERT INTO grammar_answers (rule_id, drill, correct, created_at) VALUES (?, ?, ?, ?)', ruleId, drill, correct ? 1 : 0, Date.now());
}

// Every grammar drill answer, oldest first.
export async function getGrammarAnswers(db: SQLiteDatabase): Promise<GrammarAnswer[]> {
  return db.getAllAsync<GrammarAnswer>('SELECT rule_id AS ruleId, drill, correct, created_at AS at FROM grammar_answers ORDER BY created_at, id');
}

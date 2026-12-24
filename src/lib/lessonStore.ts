import type { SQLiteDatabase } from 'expo-sqlite';
import { LISTENING, READING } from '../data/comprehension';
import { DIALOGUES } from '../data/dialogues';
import { GRAMMAR } from '../data/grammar';
import { drillsFor } from '../data/grammar/drills';
import { SHADOW_SENTENCES } from '../data/shadowing';
import { STARTER_VOCAB, type VocabItem } from '../data/vocab';
import { getGrammarAnswers, getLevelState, getOpenMistakes, getStudyQueue, newCardOrder, pickNextItem } from './db';
import { wordsOf } from './compare';
import { dueDrills, nextRule, ruleStates } from './grammarPlan';
import { buildLesson, NEW_PER_LESSON, OLD_DRILLS_PER_LESSON, type Lesson } from './lesson';
import { newWordAllowance } from './plan';
import { dayKey } from './stats';

const KEY = 'lesson';

// Today's lesson, or null if none was started today. An unfinished lesson from another day is dropped:
// its answers are already saved, and what was left is due again today.
export async function loadLesson(db: SQLiteDatabase): Promise<Lesson | null> {
  const row = await db.getFirstAsync<{ value: string }>('SELECT value FROM settings WHERE key = ?', KEY);
  try {
    const l = row ? (JSON.parse(row.value) as Lesson) : null;
    return l && l.day === dayKey(Date.now()) && Array.isArray(l.steps) ? withoutIntros(l) : null;
  } catch {
    return null;
  }
}

// A lesson started before the opening page of each stage was removed still holds those pages.
function withoutIntros(l: Lesson): Lesson {
  const intro = (s: { kind: string }) => s.kind === 'intro';
  if (!l.steps.some(intro)) return l;
  return { ...l, index: l.index - l.steps.slice(0, l.index).filter(intro).length, steps: l.steps.filter((s) => !intro(s)) };
}

export async function saveLesson(db: SQLiteDatabase, lesson: Lesson) {
  await db.runAsync('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', KEY, JSON.stringify(lesson));
}

// Builds a lesson from what is due, what was missed and the learner's level. It is not saved yet.
export async function createLesson(db: SQLiteDatabase, number = 1): Promise<Lesson> {
  const [queue, mistakes, oral, written, unseenRows, custom, grammar] = await Promise.all([
    getStudyQueue(db),
    getOpenMistakes(db),
    getLevelState(db, 'listening', LISTENING),
    getLevelState(db, 'reading', READING),
    db.getAllAsync<{ id: string }>('SELECT id FROM cards WHERE reps = 0'),
    db.getAllAsync<VocabItem>('SELECT * FROM custom_vocab'),
    getGrammarAnswers(db),
  ]);
  const unseen = new Set(unseenRows.map((r) => r.id));
  const words = [...custom, ...STARTER_VOCAB].filter((v) => unseen.has(v.id)).sort((a, b) => newCardOrder(a.id) - newCardOrder(b.id));
  const listening = await pickNextItem(db, 'listening', LISTENING.filter((i) => i.level === oral.level));
  const reading = await pickNextItem(db, 'reading', READING.filter((i) => i.level === written.level));
  const dialogue = await pickNextItem(db, 'speaking', DIALOGUES);
  const times = await db.getFirstAsync<{ n: number }>("SELECT COUNT(*) AS n FROM attempts WHERE skill = 'speaking' AND item_id = ?", dialogue.id);
  // Two turns at a time: the next two each time this dialogue comes back.
  const firstTurn = ((times?.n ?? 0) * 2) % (Math.ceil(dialogue.turns.length / 2) * 2);
  // Sentences to say in French: the level's list in order, a new pair each lesson. B2 ones are too long to
  // hold in memory and translate, so B2 keeps to B1 sentences, said without help.
  const done = await db.getFirstAsync<{ n: number }>("SELECT COUNT(*) AS n FROM attempts WHERE skill = 'writing' AND item_id LIKE 'tr-%'");
  const bank = SHADOW_SENTENCES.filter((s) => s.level === (written.level === 'A2' ? 'A2' : 'B1') && wordsOf(s.fr).length <= 14);
  const from = (done?.n ?? 0) % bank.length;
  const now = Date.now();
  const states = ruleStates(grammar);
  const rule = nextRule(GRAMMAR, states, written.level, now);
  return buildLesson({
    day: dayKey(now),
    now,
    number,
    due: queue,
    mistakes: [...mistakes].reverse(),
    unseen: words,
    newWords: newWordAllowance(queue.length, NEW_PER_LESSON),
    listening,
    reading,
    dialogue,
    firstTurn,
    rule: rule && { ruleId: rule.id, drills: drillsFor(rule.id).map((d) => d.index) },
    oldDrills: dueDrills(grammar, states, (id) => drillsFor(id).length, now, OLD_DRILLS_PER_LESSON + 1),
    sentences: [...bank.slice(from), ...bank.slice(0, from)].slice(0, 2),
  });
}

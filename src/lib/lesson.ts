// The daily guided lesson: one path through the day's work, instead of a menu of exercises.
//
// How it is built, and why:
//  1. Réviser      words due today, past mistakes and old rules, answered from memory (retrieval + spacing)
//  2. Découvrir    a few new words and one grammar rule, taught first, then asked right away
//  3. Comprendre   an audio document and a text that contain those words (input at your level)
//  4. S'exprimer   say it, then write it, compared with a model (output + feedback)
//  5. Bilan        the new words again, typed this time, and everything missed today
// The steps are fixed when the lesson starts and saved after each answer, so it can be stopped and resumed.
// Pure: everything it needs is passed in (see lessonStore.ts).

import type { ComprehensionItem } from '../data/comprehension.ts';
import type { Dialogue } from '../data/dialogues.ts';
import { NEVER_IN_CONTEXT, OTHER_SENSE } from '../data/senses.ts';
import type { VocabItem } from '../data/vocab.ts';
import { headword, makeCloze } from './answer.ts';
import { splitTurns } from './script.ts';
import type { Sentence } from './shadowing.ts';
import { wordsOf } from './compare.ts';

export type Stage = 'review' | 'discover' | 'understand' | 'express' | 'recap';
export const STAGES: Stage[] = ['review', 'discover', 'understand', 'express', 'recap'];

export type DocSkill = 'listening' | 'reading';

export type LessonStep = { stage: Stage; tries?: number } & (
  | { kind: 'intro' }
  | { kind: 'word'; cardId: string } // a word met before: the exercise depends on its history
  | { kind: 'question'; skill: DocSkill; itemId: string; question: number; mistakeId?: number }
  | { kind: 'learn'; cardId: string; where: DocSkill | null }
  | { kind: 'check'; cardId: string } // first question on a word just taught
  | { kind: 'rule'; ruleId: string }
  | { kind: 'drill'; ruleId: string; drill: number }
  | { kind: 'listen'; itemId: string }
  | { kind: 'dictation'; itemId: string; sentence: string }
  | { kind: 'read'; itemId: string }
  | { kind: 'repeat'; id: string; fr: string }
  | { kind: 'respond'; dialogueId: string; turn: number }
  | { kind: 'translate'; fr: string; en: string }
  | { kind: 'sentence'; cardId: string }
  | { kind: 'recall'; cardId: string } // a new word, typed at the end of the lesson
  | { kind: 'done' }
);

export type Lesson = {
  day: string;
  steps: LessonStep[];
  index: number; // the next step to do
  right: number;
  answered: number;
  missed: string[]; // labels of what was missed, for the summary
  docs: Record<string, { right: number; total: number }>; // first tries only
  startedAt: number;
  spent?: number; // seconds of work, without the breaks
  finishedAt: number | null;
  number: number; // 1 for the first lesson of the day
  spare?: { id: string; where: DocSkill | null }[]; // new words to use when one is already known
};

export const REVIEWS_PER_LESSON = 10;
export const MISTAKES_PER_LESSON = 2;
export const NEW_PER_LESSON = 6;
// Kept aside to replace a new word the learner already knows.
export const SPARE_WORDS = 12;
export const OLD_DRILLS_PER_LESSON = 2;
// A missed item is asked again at the end, at most this many times, so a lesson always ends.
export const MAX_TRIES = 2;

export type LessonInput = {
  day: string;
  now: number;
  number: number;
  due: { id: string }[]; // words to review, most urgent first
  mistakes: { id: number; skill: DocSkill; item_id: string; question: number }[]; // open, oldest first
  unseen: VocabItem[]; // new words in deck order
  newWords: number; // how many may be added today
  listening: ComprehensionItem;
  reading: ComprehensionItem;
  dialogue: Dialogue;
  firstTurn: number; // where in the dialogue to start, so it moves on each time it comes back
  rule: { ruleId: string; drills: number[] } | null; // today's grammar point
  oldDrills: { ruleId: string; index: number }[]; // questions on rules met on earlier days
  sentences: Sentence[]; // to say in French
};

// Very short words match by accident ("en", "or"): they are not a reason to pick a document's word.
const MIN_MATCH = 4;
type Doc = Pick<ComprehensionItem, 'id' | 'text'>;
// The word has its card's meaning in this document (see senses.ts).
const sameSense = (v: VocabItem, docId: string) => {
  const w = headword(v.fr);
  return !NEVER_IN_CONTEXT.includes(w) && !OTHER_SENSE[docId]?.includes(w);
};
const inText = (v: VocabItem, doc: Doc, text = doc.text) => headword(v.fr).length >= MIN_MATCH && sameSense(v, doc.id) && makeCloze(v.fr, text) !== null;

// New words come from today's documents first, so they are met again in context minutes after being learned.
export function pickNewWords(unseen: VocabItem[], listening: Doc, reading: Doc, count: number) {
  const picked: { item: VocabItem; where: DocSkill | null }[] = [];
  const take = (items: VocabItem[], where: DocSkill | null, max: number) => {
    for (const item of items) {
      if (max <= 0 || picked.length >= count) return;
      if (picked.some((p) => p.item.id === item.id)) continue;
      picked.push({ item, where });
      max--;
    }
  };
  // Words the learner added go first: they chose them.
  take(unseen.filter((v) => v.id.startsWith('u')), null, Math.ceil(count / 2));
  take(unseen.filter((v) => inText(v, listening)), 'listening', Math.ceil(count / 2));
  take(unseen.filter((v) => inText(v, reading)), 'reading', count);
  take(unseen.filter((v) => inText(v, listening)), 'listening', count);
  take(unseen, null, count);
  return picked;
}

// Sentences of a document worth writing or repeating: complete, and short enough to hold in memory.
export function keySentences(text: string, min = 5, max = 14): string[] {
  return splitTurns(text)
    .flatMap((t) => t.line.split(/(?<=[.!?…])\s+/))
    .map((s) => s.trim())
    .filter((s) => {
      const n = wordsOf(s).length;
      return n >= min && n <= max && !/[«»]/.test(s);
    });
}

// The best sentence to write down: one with a word learned today, otherwise the longest that fits.
function dictationSentence(doc: Doc, words: VocabItem[]): string | null {
  const all = keySentences(doc.text);
  const shorter = all.filter((s) => wordsOf(s).length <= 11);
  const pool = shorter.length ? shorter : all;
  return pool.find((s) => words.some((w) => inText(w, doc, s))) ?? pool.sort((a, b) => b.length - a.length)[0] ?? null;
}

export function buildLesson(input: LessonInput): Lesson {
  const { listening, reading, dialogue } = input;
  const steps: LessonStep[] = [];

  const due = input.due.slice(0, REVIEWS_PER_LESSON);
  // Not a question about today's own documents: the text would give it away.
  const mistakes = input.mistakes
    .filter((m) => m.item_id !== listening.id && m.item_id !== reading.id)
    .slice(0, MISTAKES_PER_LESSON);
  const oldDrills = input.oldDrills.filter((d) => d.ruleId !== input.rule?.ruleId).slice(0, OLD_DRILLS_PER_LESSON);
  if (due.length + mistakes.length + oldDrills.length) {
    steps.push({ stage: 'review', kind: 'intro' });
    steps.push(...due.map((c): LessonStep => ({ stage: 'review', kind: 'word', cardId: c.id })));
    steps.push(
      ...mistakes.map((m): LessonStep => ({ stage: 'review', kind: 'question', skill: m.skill, itemId: m.item_id, question: m.question, mistakeId: m.id })),
    );
    steps.push(...oldDrills.map((d): LessonStep => ({ stage: 'review', kind: 'drill', ruleId: d.ruleId, drill: d.index })));
  }

  const wanted = Math.min(input.newWords, NEW_PER_LESSON);
  const picked = pickNewWords(input.unseen, listening, reading, wanted ? wanted + SPARE_WORDS : 0);
  const fresh = pickNewWords(input.unseen, listening, reading, wanted);
  const spare = picked.filter((p) => !fresh.some((f) => f.item.id === p.item.id)).map((p) => ({ id: p.item.id, where: p.where }));
  if (fresh.length || input.rule) steps.push({ stage: 'discover', kind: 'intro' });
  if (fresh.length) {
    // By groups of three: short enough to remember, long enough that the question isn't an echo.
    for (let i = 0; i < fresh.length; i += 3) {
      const group = fresh.slice(i, i + 3);
      steps.push(...group.map((w): LessonStep => ({ stage: 'discover', kind: 'learn', cardId: w.item.id, where: w.where })));
      steps.push(...group.map((w): LessonStep => ({ stage: 'discover', kind: 'check', cardId: w.item.id })));
    }
  }

  if (input.rule) {
    const { ruleId, drills } = input.rule;
    steps.push({ stage: 'discover', kind: 'rule', ruleId });
    steps.push(...drills.map((drill): LessonStep => ({ stage: 'discover', kind: 'drill', ruleId, drill })));
  }

  const words = fresh.map((w) => w.item);
  steps.push({ stage: 'understand', kind: 'intro' });
  steps.push({ stage: 'understand', kind: 'listen', itemId: listening.id });
  steps.push(...listening.questions.map((_, q): LessonStep => ({ stage: 'understand', kind: 'question', skill: 'listening', itemId: listening.id, question: q })));
  const dictated = dictationSentence(listening, words);
  if (dictated) steps.push({ stage: 'understand', kind: 'dictation', itemId: listening.id, sentence: dictated });
  steps.push({ stage: 'understand', kind: 'read', itemId: reading.id });
  steps.push(...reading.questions.map((_, q): LessonStep => ({ stage: 'understand', kind: 'question', skill: 'reading', itemId: reading.id, question: q })));

  steps.push({ stage: 'express', kind: 'intro' });
  // A very short document may have a single sentence of the right length: then it is both written and said.
  const others = keySentences(listening.text).filter((s) => s !== dictated).slice(0, 2);
  const toRepeat = others.length ? others : dictated ? [dictated] : [];
  steps.push(...toRepeat.map((fr, i): LessonStep => ({ stage: 'express', kind: 'repeat', id: `${listening.id}-${i}`, fr })));
  steps.push(...dialogue.turns
      .map((_, turn): LessonStep => ({ stage: 'express', kind: 'respond', dialogueId: dialogue.id, turn }))
      .slice(input.firstTurn, input.firstTurn + 2));
  steps.push(...input.sentences.slice(0, 2).map((s): LessonStep => ({ stage: 'express', kind: 'translate', fr: s.fr, en: s.en })));
  if (words.length) steps.push({ stage: 'express', kind: 'sentence', cardId: words[0].id });

  if (words.length) {
    steps.push({ stage: 'recap', kind: 'intro' });
    steps.push(...words.map((w): LessonStep => ({ stage: 'recap', kind: 'recall', cardId: w.id })));
  }
  steps.push({ stage: 'recap', kind: 'done' });

  return {
    day: input.day,
    steps,
    index: 0,
    right: 0,
    answered: 0,
    missed: [],
    docs: {},
    startedAt: input.now,
    finishedAt: null,
    number: input.number,
    spare,
  };
}

const RETRIED = new Set<LessonStep['kind']>(['word', 'check', 'question', 'recall', 'drill']);

// Moves past the current step. `right` is given for steps with a right answer. What was missed comes back
// just before the end of the lesson.
export function advance(lesson: Lesson, right?: boolean, label?: string): Lesson {
  const step = lesson.steps[lesson.index];
  if (!step || step.kind === 'done') return lesson;
  const next: Lesson = { ...lesson, index: lesson.index + 1 };
  if (right === undefined) return next;
  const tries = step.tries ?? 0;
  if (tries === 0) {
    next.answered++;
    if (right) next.right++;
    else if (label && !next.missed.includes(label)) next.missed = [...next.missed, label];
    if (step.kind === 'question' && step.mistakeId === undefined) {
      const d = lesson.docs[step.itemId] ?? { right: 0, total: 0 };
      next.docs = { ...lesson.docs, [step.itemId]: { right: d.right + (right ? 1 : 0), total: d.total + 1 } };
    }
  }
  if (!right && RETRIED.has(step.kind) && tries < MAX_TRIES) {
    // A checked new word already comes back in the recap: no need to add it twice.
    const planned = step.kind === 'check' && lesson.steps.some((s, i) => i > lesson.index && s.kind === 'recall' && s.cardId === step.cardId);
    if (!planned) {
      const again: LessonStep = { ...step, stage: 'recap', tries: tries + 1 };
      next.steps = [...lesson.steps.slice(0, -1), again, lesson.steps[lesson.steps.length - 1]];
    }
  }
  return next;
}

// « Je le connais déjà »: another new word takes its place, so the lesson still teaches as many. With none left,
// the word's questions are simply removed.
export function dropWord(lesson: Lesson, cardId: string): Lesson {
  const [next, ...spare] = lesson.spare ?? [];
  if (next) {
    const steps = lesson.steps.map((s, i) => (i > lesson.index && 'cardId' in s && s.cardId === cardId ? { ...s, cardId: next.id } : s));
    steps.splice(lesson.index + 1, 0, { stage: 'discover', kind: 'learn', cardId: next.id, where: next.where });
    return { ...lesson, steps, spare };
  }
  return {
    ...lesson,
    steps: lesson.steps.filter((s, i) => i <= lesson.index || !((s.kind === 'check' || s.kind === 'recall' || s.kind === 'sentence') && s.cardId === cardId)),
  };
}

// « Je ne peux pas parler maintenant »: drops the remaining speaking steps.
export function skipSpeaking(lesson: Lesson): Lesson {
  return {
    ...lesson,
    steps: lesson.steps.filter((s, i) => i < lesson.index || (s.kind !== 'repeat' && s.kind !== 'respond')),
  };
}

export const currentStep = (l: Lesson): LessonStep => l.steps[Math.min(l.index, l.steps.length - 1)];
export const isLastQuestion = (l: Lesson, itemId: string) =>
  !l.steps.some((s, i) => i > l.index && s.kind === 'question' && s.itemId === itemId && s.mistakeId === undefined && !s.tries);

export type StageProgress = { stage: Stage; done: number; total: number };

// Each stage of this lesson and how much of it is done, for the progress bar. Empty stages are left out.
export function stageProgress(l: Lesson): StageProgress[] {
  return STAGES.flatMap((stage) => {
    let done = 0;
    let total = 0;
    l.steps.forEach((s, i) => {
      if (s.stage !== stage) return;
      total++;
      if (i < l.index || l.finishedAt !== null) done++;
    });
    return total ? [{ stage, done, total }] : [];
  });
}

// Rough seconds per step, to say how long is left.
const SECONDS: Record<LessonStep['kind'], number> = {
  intro: 5, word: 15, question: 25, learn: 20, check: 10, rule: 40, drill: 15, listen: 60, dictation: 60, read: 75,
  repeat: 35, respond: 75, translate: 60, sentence: 60, recall: 15, done: 10,
};
export const minutesLeft = (l: Lesson) => Math.max(1, Math.round(l.steps.slice(l.index).reduce((n, s) => n + SECONDS[s.kind], 0) / 60));

// How long a stage takes, for the plan on the Today screen.
export const stageMinutes = (l: Lesson, stage: Stage) =>
  Math.max(1, Math.round(l.steps.filter((s) => s.stage === stage).reduce((n, s) => n + SECONDS[s.kind], 0) / 60));

// What each stage holds, for the plan on the Today screen and the stage's opening page.
export function stageContent(l: Lesson, stage: Stage) {
  const steps = l.steps.filter((s) => s.stage === stage && !s.tries);
  const n = (...kinds: LessonStep['kind'][]) => steps.filter((s) => kinds.includes(s.kind)).length;
  return {
    words: n('word', 'learn', 'recall'),
    questions: steps.filter((s) => (s.kind === 'question' && s.mistakeId !== undefined) || (s.kind === 'drill' && stage === 'review')).length,
    rules: n('rule'),
    speaking: n('repeat', 'respond'),
    writing: n('translate', 'sentence'),
  };
}

// ── Reading help ──

export type Segment = { text: string; id?: string };

// Splits a text so the deck's words in it can be tapped for their meaning. Longer entries win over the words
// inside them ("transports en commun" over "commun"), and each entry is linked once, at its first place.
export function glossText({ id: docId, text }: Doc, vocab: readonly VocabItem[]): Segment[] {
  const found: { start: number; end: number; id: string }[] = [];
  const candidates = vocab
    .filter((v) => headword(v.fr).length >= MIN_MATCH && sameSense(v, docId))
    .sort((a, b) => headword(b.fr).length - headword(a.fr).length);
  for (const v of candidates) {
    const c = makeCloze(v.fr, text);
    if (!c) continue;
    const start = c.sentence.indexOf('____');
    const end = start + c.answer.length;
    if (found.some((f) => start < f.end && end > f.start)) continue;
    found.push({ start, end, id: v.id });
  }
  found.sort((a, b) => a.start - b.start);
  const out: Segment[] = [];
  let at = 0;
  for (const f of found) {
    if (f.start > at) out.push({ text: text.slice(at, f.start) });
    out.push({ text: text.slice(f.start, f.end), id: f.id });
    at = f.end;
  }
  if (at < text.length) out.push({ text: text.slice(at) });
  return out;
}

// The sentence of a document that holds the answer, from the words the explanation quotes: « … ».
// After a wrong answer only this sentence is played or shown again.
export function evidence(text: string, explanation?: string): string | null {
  if (!explanation) return null;
  const flat = (s: string) => s.toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').replace(/[.,;:!?…]+$/, '').trim();
  const quotes = [...explanation.matchAll(/«\s*([^»]+?)\s*»/g)].map((m) => flat(m[1])).filter((q) => q.includes(' '));
  const sentences = splitTurns(text)
    .flatMap((t) => t.line.split(/(?<=[.!?…])\s+/))
    .map((s) => s.trim())
    .filter(Boolean);
  for (const q of quotes) {
    // A long quote can run over two sentences: its first one is enough to find the place.
    const start = flat(q.split(/(?<=[.!?…])\s+/)[0]);
    const hit = sentences.find((s) => flat(s).includes(start));
    if (hit) return hit;
  }
  return null;
}

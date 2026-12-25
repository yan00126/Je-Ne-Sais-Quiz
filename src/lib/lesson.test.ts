import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LISTENING, READING } from '../data/comprehension.ts';
import { DIALOGUES } from '../data/dialogues.ts';
import { OTHER_SENSE } from '../data/senses.ts';
import { STARTER_VOCAB } from '../data/vocab.ts';
import { headword } from './answer.ts';
import {
  advance, buildLesson, currentStep, dropWord, evidence, glossText, isLastQuestion, keySentences, MAX_TRIES, minutesLeft,
  NEW_PER_LESSON, pickNewWords, REVIEWS_PER_LESSON, skipSpeaking, stageProgress, type Lesson, type LessonInput,
} from './lesson.ts';

const input = (over: Partial<LessonInput> = {}): LessonInput => ({
  day: '2026-12-23', now: 0, number: 1,
  due: Array.from({ length: 30 }, (_, i) => ({ id: `d${i}` })),
  mistakes: [{ id: 7, skill: 'reading', item_id: 'r999', question: 0 }],
  unseen: STARTER_VOCAB, newWords: NEW_PER_LESSON,
  listening: LISTENING.find((l) => l.id === 'l024')!,
  reading: READING.find((r) => r.id === 'r002')!,
  dialogue: DIALOGUES[0], firstTurn: 0,
  rule: { ruleId: 'G-COND-02', drills: [0, 1, 2] },
  oldDrills: [{ ruleId: 'G-PRON-01', index: 1 }],
  sentences: [{ id: 'b1-001', level: 'B1', fr: 'Il faut que je parte.', en: 'I have to leave.' }],
  ...over,
});
const kinds = (l: Lesson) => l.steps.map((s) => s.kind);
const run = (l: Lesson, answer: (l: Lesson) => boolean) => {
  let guard = 0;
  while (currentStep(l).kind !== 'done') {
    const asks = ['word', 'question', 'check', 'drill', 'recall'].includes(currentStep(l).kind);
    l = advance(l, asks ? answer(l) : undefined);
    assert.ok(++guard < 500, 'the lesson never ends');
  }
  return l;
};

test('a lesson goes review, discover, understand, express, recap, and stays about half an hour', () => {
  const l = buildLesson(input());
  assert.deepEqual(stageProgress(l).map((s) => s.stage), ['review', 'discover', 'understand', 'express', 'recap']);
  assert.equal(l.steps.filter((s) => s.kind === 'word').length, REVIEWS_PER_LESSON);
  assert.equal(l.steps.filter((s) => s.kind === 'learn').length, NEW_PER_LESSON);
  assert.equal(kinds(l).at(-1), 'done');
  assert.ok(minutesLeft(l) >= 18 && minutesLeft(l) <= 35, `${minutesLeft(l)} min`);
});

test('a first lesson has nothing to review and starts with something to learn', () => {
  const l = buildLesson(input({ due: [], mistakes: [], oldDrills: [] }));
  assert.equal(stageProgress(l)[0].stage, 'discover');
  assert.equal(l.steps[0].kind, 'learn');
});

test('a word is always taught before it is asked, and typed at the end', () => {
  const l = buildLesson(input());
  for (const s of l.steps) {
    if (s.kind !== 'learn') continue;
    const at = (kind: string) => l.steps.findIndex((x) => x.kind === kind && 'cardId' in x && x.cardId === s.cardId);
    assert.ok(at('learn') < at('check') && at('check') < at('recall'), s.cardId);
  }
});

test('new words come from the documents of the day', () => {
  const { listening, reading, unseen } = input();
  const words = pickNewWords(unseen, listening, reading, 6);
  assert.equal(words.length, 6);
  assert.equal(new Set(words.map((w) => w.item.id)).size, 6);
  assert.ok(words.filter((w) => w.where === 'listening').length === 3 && words.filter((w) => w.where === 'reading').length === 3);
});

test('every document gives a lesson with a sentence to write and one to repeat', () => {
  for (const listening of LISTENING) {
    const l = buildLesson(input({ listening }));
    assert.ok(kinds(l).includes('dictation'), `${listening.id} has no dictation`);
    assert.ok(kinds(l).includes('repeat'), `${listening.id} has nothing to repeat`);
  }
});

test('what is missed comes back before the end, a limited number of times', () => {
  const l = buildLesson(input());
  const wrong = run(l, () => false);
  const tries = new Map<string, number>();
  for (const s of wrong.steps) if (s.tries) tries.set(JSON.stringify({ ...s, tries: 0 }), Math.max(tries.get(JSON.stringify({ ...s, tries: 0 })) ?? 0, s.tries));
  assert.ok(tries.size > 0 && [...tries.values()].every((n) => n === MAX_TRIES));
  assert.equal(wrong.right, 0);
  assert.equal(run(l, () => true).steps.length, l.steps.length);
});

test('a missed first question on a new word is not repeated: the word is already in the recap', () => {
  let l = buildLesson(input({ due: [], mistakes: [], oldDrills: [] }));
  while (currentStep(l).kind !== 'check') l = advance(l);
  assert.equal(advance(l, false).steps.length, l.steps.length);
});

test('the score of a document only counts first tries', () => {
  const l = run(buildLesson(input()), (x) => (currentStep(x).tries ?? 0) > 0);
  assert.deepEqual(l.docs.l024, { right: 0, total: 2 });
});

test('the last question of a document is known even with retries queued', () => {
  let l = buildLesson(input({ due: [], mistakes: [], oldDrills: [] }));
  const seen: boolean[] = [];
  while (currentStep(l).kind !== 'dictation') {
    const s = currentStep(l);
    if (s.kind === 'question') seen.push(isLastQuestion(l, s.itemId));
    l = advance(l, s.kind === 'question' ? false : undefined);
  }
  assert.deepEqual(seen, [false, true]);
});

test('a known word and speaking can be dropped without touching what is done', () => {
  let l = buildLesson(input({ due: [], mistakes: [], oldDrills: [] }));
  l = advance(l);
  const id = (currentStep(l) as { cardId: string }).cardId;
  // Another word takes the place of a known one: taught next, then asked like the others.
  const swapped = dropWord(l, id);
  const next = l.spare![0].id;
  assert.deepEqual(swapped.steps[l.index + 1], { stage: 'discover', kind: 'learn', cardId: next, where: l.spare![0].where });
  assert.equal(swapped.steps.filter((s) => 'cardId' in s && s.cardId === id).length, 1);
  assert.ok(swapped.steps.some((s) => s.kind === 'recall' && s.cardId === next));
  assert.equal(swapped.spare!.length, l.spare!.length - 1);
  const dropped = dropWord({ ...l, spare: [] }, id);
  assert.equal(dropped.steps.filter((s) => 'cardId' in s && s.cardId === id).length, 1);
  assert.equal(currentStep(dropped), currentStep(l));
  assert.ok(!kinds(skipSpeaking(l)).some((k) => k === 'repeat' || k === 'respond'));
});

test('sentences to repeat are complete and short', () => {
  for (const d of LISTENING) for (const s of keySentences(d.text)) assert.ok(/[.!?…]$/.test(s) && !/ : /.test(s.slice(0, 15)), `${d.id}: ${s}`);
});

test('tapping help rebuilds the text exactly, without overlaps', () => {
  for (const d of [...READING, ...LISTENING]) {
    const parts = glossText(d, STARTER_VOCAB);
    assert.equal(parts.map((p) => p.text).join(''), d.text);
    const ids = parts.flatMap((p) => p.id ?? []);
    assert.equal(new Set(ids).size, ids.length);
  }
});

test('the sentence with the answer is found from the explanation, for every document written with this rebuild', () => {
  const misses: string[] = [];
  const questions = [...LISTENING.filter((d) => d.id >= 'l024'), ...READING.filter((d) => d.id >= 'r041')].flatMap((d) => d.questions.map((q) => ({ d, q })));
  for (const { d, q } of questions) if (!evidence(d.text, q.explanation)) misses.push(`${d.id} ${q.prompt}`);
  assert.deepEqual(misses, []);
  assert.equal(evidence('Bonjour. Il pleut.', undefined), null);
});

test('every sense listed is a word of the deck and of that document', () => {
  const docs = new Map([...LISTENING, ...READING].map((d) => [d.id, d.text.toLowerCase()]));
  const heads = new Set(STARTER_VOCAB.map((v) => headword(v.fr)));
  for (const [id, words] of Object.entries(OTHER_SENSE)) {
    for (const w of words) {
      assert.ok(heads.has(w), `${id}: « ${w} » is not in the deck`);
      assert.ok(docs.get(id)?.includes(w), `${id}: « ${w} » is not in the document`);
    }
  }
  const poste = glossText(READING.find((r) => r.id === 'r001')!, STARTER_VOCAB).filter((p) => p.id).map((p) => p.text.toLowerCase());
  assert.ok(!poste.includes('poste') && !poste.includes('pour') && poste.includes('immeuble'));
});

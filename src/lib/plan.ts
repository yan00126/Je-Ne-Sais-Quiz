import type { Href } from 'expo-router';
import type { Skill, StepId } from './db';

export type Step = {
  id: StepId;
  skill: Skill;
  title: string;
  detail: string;
  short: string; // a few words for the Today tiles
  minutes: number;
  target: number; // how many counted attempts finish the step (vocab: the review queue must be empty)
  href: Href;
};

// Rules for when an attempt is real work and counts toward the daily plan.
export const SPEAKING_MIN_SHARE = 0.6; // recorded at least 60 % of the task's time limit
export const writingCounts = (words: number, minWords: number) => words >= minWords;
export const speakingCounts = (seconds: number, limit: number) => seconds >= limit * SPEAKING_MIN_SHARE;

// About an hour a day. Vocabulary, listening, reading and a short shadowing session every day;
// writing and speaking alternate, so over a week all four TCF skills get roughly equal time.
export function todaysPlan(date: Date): Step[] {
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000;
  const writingDay = day % 2 === 0;
  return [
    { id: 'vocab', skill: 'vocab', title: 'Vocabulaire', detail: 'Toutes les cartes du jour', short: 'Cartes du jour', minutes: 10, target: 1, href: '/cards' },
    { id: 'listening', skill: 'listening', title: 'Compréhension orale', detail: '3 documents audio', short: '3 audios', minutes: 12, target: 3, href: '/practice/listening' },
    { id: 'reading', skill: 'reading', title: 'Compréhension écrite', detail: '3 textes', short: '3 textes', minutes: 18, target: 3, href: '/practice/reading' },
    { id: 'shadowing', skill: 'speaking', title: 'Répéter après le modèle', detail: '1 série par niveau ou 1 dialogue : écoutez et répétez chaque phrase', short: '1 série', minutes: 5, target: 1, href: '/practice/shadowing' },
    writingDay
      ? { id: 'writing', skill: 'writing', title: 'Expression écrite', detail: '1 tâche, nombre de mots minimum atteint', short: '1 tâche', minutes: 25, target: 1, href: '/practice/writing' }
      : { id: 'speaking', skill: 'speaking', title: 'Expression orale', detail: '3 séances : tâche enregistrée (60 % du temps au moins) ou dialogue guidé', short: '3 séances', minutes: 20, target: 3, href: '/practice/speaking' },
  ];
}

// The day's fixed vocab task. A card of the set is finished once it was reviewed today and is out of its
// learning steps: a new word, or one answered wrong, comes back after a few cards and must be answered
// again. A finished card stays finished for the day (its next review is a day or more away), so once the
// task is done it stays done. learning: cards of the deck in learning or relearning, with their due time.
// waitUntil: when every card left is waiting for its learning step, the time the first one is back.
export type DailyVocab = { total: number; left: number; waitUntil: number | null };
export function dailyVocabProgress(
  ids: readonly string[],
  reviewedToday: ReadonlySet<string>,
  learning: ReadonlyMap<string, number> = new Map(),
  now = Date.now(),
): DailyVocab {
  const unreviewed = ids.filter((id) => !reviewedToday.has(id)).length;
  const again = ids.filter((id) => reviewedToday.has(id) && learning.has(id)).map((id) => learning.get(id)!);
  const waiting = unreviewed === 0 && again.length > 0 && again.every((due) => due > now);
  return { total: ids.length, left: unreviewed + again.length, waitUntil: waiting ? Math.min(...again) : null };
}

// vocabLeft = cards of today's fixed vocab task not reviewed yet (not the live queue, which refills
// during the day as cards in learning fall due again).
export function stepProgress(step: Step, todayCounts: Partial<Record<StepId, number>>, vocabLeft: number) {
  if (step.id === 'vocab') return { done: vocabLeft === 0, label: vocabLeft === 0 ? 'terminé' : `${vocabLeft} carte(s) restante(s)` };
  const n = Math.min(todayCounts[step.id] ?? 0, step.target);
  return { done: n >= step.target, label: `${n}/${step.target}` };
}

// New words for the day, from the reviews due when the day starts. Reviews are never capped (a backlog
// from missed days is all in the day's task), so when many are due fewer new words join, and none from
// REVIEWS_NO_NEW on: each new word brings about ten more reviews over the next month, and a growing pile
// is how a vocab habit breaks. Up to REVIEWS_FULL_NEW due, the full allowance; in between, it goes down
// in a straight line. Rounded down, so the day never gets more than its share.
export const REVIEWS_FULL_NEW = 80;
export const REVIEWS_NO_NEW = 160;
export function newWordAllowance(dueReviews: number, perDay: number) {
  if (dueReviews <= REVIEWS_FULL_NEW) return perDay;
  if (dueReviews >= REVIEWS_NO_NEW) return 0;
  return Math.floor((perDay * (REVIEWS_NO_NEW - dueReviews)) / (REVIEWS_NO_NEW - REVIEWS_FULL_NEW));
}

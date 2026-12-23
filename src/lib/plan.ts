// Rules for when an attempt is real work and counts toward the daily plan.
export const SPEAKING_MIN_SHARE = 0.6; // recorded at least 60 % of the task's time limit
export const writingCounts = (words: number, minWords: number) => words >= minWords;
export const speakingCounts = (seconds: number, limit: number) => seconds >= limit * SPEAKING_MIN_SHARE;

// The full TCF task suggested once the lesson is done: writing one day, speaking the next.
export function examTaskOfDay(date: Date): 'writing' | 'speaking' {
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000;
  return day % 2 === 0 ? 'writing' : 'speaking';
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

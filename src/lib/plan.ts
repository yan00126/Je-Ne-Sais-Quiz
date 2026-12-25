// Rules for when an attempt is real work and counts toward the daily plan.
export const SPEAKING_MIN_SHARE = 0.6; // recorded at least 60 % of the task's time limit
export const writingCounts = (words: number, minWords: number) => words >= minWords;
export const speakingCounts = (seconds: number, limit: number) => seconds >= limit * SPEAKING_MIN_SHARE;

// The full TCF task suggested once the lesson is done: writing one day, speaking the next.
export function examTaskOfDay(date: Date): 'writing' | 'speaking' {
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000;
  return day % 2 === 0 ? 'writing' : 'speaking';
}

// New words for a lesson, from how many reviews are due. Up to REVIEWS_FULL_NEW, the full share; then fewer in a
// straight line, and none from REVIEWS_NO_NEW on: each new word brings more reviews over the next month, and a
// growing pile is how a vocab habit breaks. Rounded down, so the day never gets more than its share.
export const REVIEWS_FULL_NEW = 80;
export const REVIEWS_NO_NEW = 160;
export function newWordAllowance(dueReviews: number, perDay: number) {
  if (dueReviews <= REVIEWS_FULL_NEW) return perDay;
  if (dueReviews >= REVIEWS_NO_NEW) return 0;
  return Math.floor((perDay * (REVIEWS_NO_NEW - dueReviews)) / (REVIEWS_NO_NEW - REVIEWS_FULL_NEW));
}

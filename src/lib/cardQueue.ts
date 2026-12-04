import { State } from 'ts-fsrs';

// gap: for a card in learning steps, how many other cards to answer before it comes back.
type QueuedCard = { id: string; due: number; state: number; gap?: number };

// A new word or a wrong answer comes back after this many other cards, or at its due time (1 min, see
// srs.ts) when no other card is left to do.
export const CARDS_BETWEEN = 3;

const inLearning = (item: QueuedCard) => item.state === State.Learning || item.state === State.Relearning;

export function mergeStudyQueue<T extends QueuedCard>(previous: readonly T[], fresh: readonly T[], now: number): T[] {
  const merged = new Map(fresh.map((card) => [card.id, card]));
  for (const card of previous) {
    const row = merged.get(card.id);
    if (!row) {
      if (card.due > now && inLearning(card)) merged.set(card.id, card);
    } else if (card.gap !== undefined && inLearning(row) && row.due === card.due) {
      // Same card, not reviewed elsewhere since: keep its place in the cards-between count.
      merged.set(card.id, { ...row, gap: card.gap });
    }
  }
  return [...merged.values()];
}

export function studyQueue<T extends QueuedCard>(queue: readonly T[], now: number) {
  // A review card in the queue is due today (see getStudyQueue), so it can be done now.
  const other = queue.find((item) => !inLearning(item) && (item.due <= now || item.state === State.Review));
  // A card in learning comes back once CARDS_BETWEEN other cards were answered. Its due time (1 min) only
  // counts when no other card is ready, so it never cuts in before its cards between. One loaded from the
  // database (no gap: the app was closed meanwhile) comes first once due.
  const card =
    queue.find((item) => inLearning(item) && (item.gap === undefined ? item.due <= now : item.gap <= 0)) ??
    other ??
    queue.find((item) => inLearning(item) && item.due <= now);
  const nextDue = queue.length ? Math.min(...queue.map((item) => item.due)) : null;
  return { card, nextDue };
}

export function afterReview<T extends QueuedCard>(queue: readonly T[], next: T): T[] {
  const rest = queue
    .filter((item) => item.id !== next.id)
    .map((item) => (item.gap !== undefined ? { ...item, gap: item.gap - 1 } : item));
  return inLearning(next) ? [...rest, { ...next, gap: CARDS_BETWEEN }] : rest;
}

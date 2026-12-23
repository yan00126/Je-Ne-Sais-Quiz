import type { SQLiteDatabase } from 'expo-sqlite';
import { KNOWN, makeCloze, recognitionSteps } from './answer';
import { logAttempt, logWordMistake, saveReview, type ReviewCard } from './db';
import { STARTER_VOCAB } from '../data/vocab';
import { Rating, review, State, type Grade } from './srs';
import { classifyMiss, type Miss } from './wordMistakes';

// Saves the answer to a word: its next review date, the attempt, and what went wrong if it did.
// `typed`: the word was written from memory. Picking it among four choices is weaker proof, so on a word
// still being relearned it counts as "Hard" (same rule as the Vocabulaire screen).
export async function gradeWord(
  db: SQLiteDatabase,
  card: ReviewCard,
  grade: Grade,
  { typed = false, known = false, exercise = 'lesson', miss }: { typed?: boolean; known?: boolean; exercise?: string; miss?: Miss } = {},
) {
  const recognising =
    !typed && !known && card.state === State.Review && card.streak < recognitionSteps(makeCloze(card.fr, card.example) !== null, card.missed).length;
  const g = recognising && grade === Rating.Good ? Rating.Hard : grade;
  await saveReview(db, review(card, g, new Date()), card.reps === 0);
  if (known) await logAttempt(db, 'vocab', card.id, KNOWN.score, KNOWN.total);
  else await logAttempt(db, 'vocab', card.id, g === Rating.Again ? 0 : 1, 1);
  if (!miss) return;
  const c = classifyMiss(card.fr, miss, exercise, STARTER_VOCAB, card.id);
  if (c) {
    await logWordMistake(db, {
      cardId: card.id, exercise, expected: miss.expected ?? card.fr, given: miss.given, type: c.type, confusedWith: c.confusedWith, ruleId: c.ruleId,
    }).catch(() => {});
  }
}

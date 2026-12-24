import type { SQLiteDatabase } from 'expo-sqlite';
import { KNOWN, makeCloze, recognitionSteps } from './answer';
import { logAttempt, logWordMistake, saveReview, type ReviewCard } from './db';
import { STARTER_VOCAB } from '../data/vocab';
import { Rating, review, State, type CardRow, type Grade } from './srs';
import { classifyMiss, type Miss } from './wordMistakes';

// Saves the answer to a word: its next review date, the attempt, and what went wrong if it did.
// Used by the lesson and by Pratique → Vocabulaire. Throws if the review can't be saved.
// `typed`: the word was produced from memory. Picking it among four choices is weaker proof, so on a word
// still being relearned it counts as "Hard".
// `hold`: right, but maybe by elimination (the last pair of a matching question): a part score, so the word stays
// at the same step instead of moving on to harder questions.
export async function gradeWord(
  db: SQLiteDatabase,
  card: ReviewCard,
  grade: Grade,
  { typed = false, known = false, hold = false, exercise = 'lesson', miss }: { typed?: boolean; known?: boolean; hold?: boolean; exercise?: string; miss?: Miss } = {},
): Promise<CardRow> {
  const recognising =
    !typed && !known && card.state === State.Review && card.streak < recognitionSteps(makeCloze(card.fr, card.example) !== null, card.missed).length;
  const g = recognising && grade === Rating.Good ? Rating.Hard : grade;
  const row = review(card, g, new Date());
  await saveReview(db, row, card.reps === 0);
  if (known) await logAttempt(db, 'vocab', card.id, KNOWN.score, KNOWN.total);
  else await logAttempt(db, 'vocab', card.id, g === Rating.Again ? 0 : 1, hold ? 2 : 1);
  if (!miss) return row;
  const c = classifyMiss(card.fr, miss, exercise, STARTER_VOCAB, card.id);
  if (c) {
    await logWordMistake(db, {
      cardId: card.id, exercise, expected: miss.expected ?? card.fr, given: miss.given, type: c.type, confusedWith: c.confusedWith, ruleId: c.ruleId,
    }).catch(() => {});
  }
  return row;
}

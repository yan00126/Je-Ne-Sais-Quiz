import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Text } from 'react-native';
import { articleCheck, exerciseFor, gradeAnswer, hint, makeCloze, maxHints, phraseKind } from '../../lib/answer';
import { useAutoNext } from '../../lib/autoNext';
import { getReviewCard, type ReviewCard } from '../../lib/db';
import { choiceOptions } from '../../lib/distractors';
import type { Outcome } from '../../lib/feedback';
import { gradeWord } from '../../lib/gradeWord';
import type { DocSkill, LessonStep } from '../../lib/lesson';
import { Rating, State, type Grade } from '../../lib/srs';
import { stopSpeech } from '../../lib/speech';
import { classifyAnswer, type Miss } from '../../lib/wordMistakes';
import { makeStyles } from '../../theme/ThemeProvider';
import { Button, Card, Footer, QuietButton, Row, useCompact } from '../ui';
import { Blank, cannotType, Example, Field, Options, PlayButton, POOL, Prompt, Result, sayWord, shortLabel, WordTitle, type StepApi } from './parts';

export type PickMode = 'choice' | 'cloze' | 'listen';
export type TypeMode = 'dictation' | 'meaning' | 'cloze';

// Loads the word of a step. A word that no longer exists (a deleted custom word) is skipped.
function useCard(id: string, onMissing: () => void) {
  const db = useSQLiteContext();
  const [card, setCard] = useState<ReviewCard | null>(null);
  useEffect(() => {
    let active = true;
    getReviewCard(db, id).then((c) => active && (c ? setCard(c) : onMissing()), () => active && onMissing());
    return () => {
      active = false;
    };
  }, [id]);
  return card;
}

const WHERE: Record<DocSkill, string> = { listening: 'Vous l’entendrez tout à l’heure', reading: 'Vous le lirez tout à l’heure' };

export function LearnStep({ step, api, onKnown }: { step: Extract<LessonStep, { kind: 'learn' }>; api: StepApi; onKnown: (id: string) => void }) {
  const db = useSQLiteContext();
  const card = useCard(step.cardId, api.next);
  const busy = useRef(false);
  if (!card) return null;

  async function known() {
    if (busy.current) return;
    busy.current = true;
    await gradeWord(db, card!, Rating.Easy, { known: true }).catch(() => {});
    onKnown(card!.id);
  }

  return <LearnWord card={card} tag={step.where ? `Nouveau mot · ${WHERE[step.where]}` : 'Nouveau mot'} onNext={api.next} onKnown={known} />;
}

// Teaches a new word before anything is asked about it: seen, heard, said aloud, in a sentence.
export function LearnWord({ card, tag, onNext, onKnown }: { card: ReviewCard; tag: string; onNext: () => void; onKnown: () => void }) {
  const s = useStyles();
  useEffect(() => {
    sayWord(card);
    return stopSpeech;
  }, []);
  return (
    <>
      <Prompt icon="ear" tag={tag}>
        Écoutez et répétez à voix haute
      </Prompt>
      <Card style={s.card}>
        <PlayButton onPress={() => sayWord(card)} size={64} label="Écouter le mot" />
        <WordTitle fr={card.fr} />
        <Text style={s.meaning}>{card.en}</Text>
        <Example card={card} />
      </Card>
      <Footer>
        <Button title="C’est retenu" onPress={onNext} />
        <QuietButton title="Je le connais déjà" onPress={onKnown} />
      </Footer>
    </>
  );
}

// A word met before. Easy questions first, then harder ones as it is remembered (see exerciseFor).
export function WordStep({ step, api }: { step: Extract<LessonStep, { kind: 'word' | 'check' | 'recall' }>; api: StepApi }) {
  const db = useSQLiteContext();
  const card = useCard(step.cardId, api.next);
  const saved = useRef(false);
  if (!card) return null;
  const cloze = makeCloze(card.fr, card.example);

  function onAnswer(grade: Grade, extra: { typed?: boolean; exercise: string; miss?: Miss }) {
    if (saved.current) return;
    saved.current = true;
    // A failed save leaves the word due, so it simply comes back: never a reason to stop the lesson.
    gradeWord(db, card!, grade, extra).catch(() => {});
    api.answer(grade !== Rating.Again, shortLabel(card!.fr));
  }

  let pick: PickMode | null = null;
  let type: TypeMode = 'meaning';
  if (step.kind === 'check') pick = 'choice';
  else if (step.kind === 'recall') pick = cannotType(card.fr) ? (cloze ? 'cloze' : 'choice') : null;
  else {
    // A word taught in a lesson was already typed there: after two right answers it is typed again,
    // without the last recognition question.
    const streak = !card.missed && card.streak === 2 && card.state === State.Review ? 3 : card.streak;
    const kind = exerciseFor({ streak, missed: card.missed }, cloze !== null, phraseKind(card.fr));
    if (kind === 'choice' || kind === 'match' || kind === 'build') pick = 'choice';
    else if (kind === 'clozeChoice') pick = 'cloze';
    else if (kind === 'listen') pick = 'listen';
    else type = kind;
  }
  const tag = step.tries ? 'Encore une fois' : step.kind === 'recall' ? 'Mot du jour' : undefined;
  return pick ? (
    <PickWord card={card} mode={pick} tag={tag} onAnswer={onAnswer} onNext={api.next} />
  ) : (
    <TypeWord card={card} mode={type} tag={tag} firstHints={step.kind === 'recall' ? step.tries ?? 0 : 0} onAnswer={onAnswer} onNext={api.next} />
  );
}

// Called once per question, with the grade and what was answered if it was wrong.
export type OnAnswer = (grade: Grade, extra: { typed?: boolean; exercise: string; miss?: Miss }) => void;

// Pick among four words that are easy to confuse. After the pick, every option shows what it means.
export function PickWord({ card, mode, tag, onAnswer, onNext }: { card: ReviewCard; mode: PickMode; tag?: string; onAnswer: OnAnswer; onNext: () => void }) {
  const s = useStyles();
  const cloze = mode === 'cloze' ? makeCloze(card.fr, card.example) : null;
  const options = useMemo(
    () =>
      choiceOptions(card, POOL, `${card.id}:${card.reps}:${card.lapses}`, cloze?.answer).map((o) =>
        mode === 'listen' ? { key: o.id, text: o.en, note: o.text, correct: o.correct } : { key: o.id, text: o.text, note: o.en, correct: o.correct },
      ),
    [card.id],
  );
  const [picked, setPicked] = useState<string | null>(null);
  const right = picked !== null && options.some((o) => o.key === picked && o.correct);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const auto = useAutoNext(onNext);

  useEffect(() => {
    if (mode === 'listen') sayWord(card);
    return () => {
      clearTimeout(timer.current);
      stopSpeech();
    };
  }, []);

  function answer(key: string) {
    if (picked !== null) return;
    setPicked(key);
    const o = options.find((x) => x.key === key);
    const exercise = mode === 'cloze' ? 'clozeChoice' : mode;
    onAnswer(o?.correct ? Rating.Good : Rating.Again, {
      exercise,
      miss: o?.correct ? undefined : { given: o ? (mode === 'listen' ? o.note ?? '' : o.text) : '', confusedWith: o?.key },
    });
    if (o?.correct) auto.arm();
    // Let the result sound finish before the word is read out.
    timer.current = setTimeout(() => sayWord(card, auto.said), 450);
  }

  return (
    <>
      <Prompt icon={mode === 'listen' ? 'ear' : mode === 'cloze' ? 'create' : 'help'} tag={tag}>
        {mode === 'listen' ? 'Que veut dire ce mot ?' : mode === 'cloze' ? 'Quel mot manque ?' : 'Comment dit-on en français ?'}
      </Prompt>
      {mode === 'listen' ? (
        <PlayButton onPress={() => sayWord(card)} size={72} />
      ) : (
        <Card style={s.question}>
          {cloze ? (
            <Blank sentence={cloze.sentence} answer={picked ? cloze.answer : null} outcome={picked ? (right ? 'correct' : 'wrong') : null} />
          ) : (
            <Text style={s.bigMeaning}>{card.en}</Text>
          )}
        </Card>
      )}
      <Options options={options} picked={picked} onPick={(o) => answer(o.key)} />
      {picked === null ? (
        <Footer>
          <QuietButton title="Je ne sais pas" onPress={() => answer('unknown')} />
        </Footer>
      ) : (
        <Result outcome={right ? 'correct' : 'wrong'} title={picked === 'unknown' ? 'À retenir' : undefined} detail={right ? undefined : `${card.fr} = ${card.en}`} onListen={() => sayWord(card)} onNext={onNext} quick={right} />
      )}
    </>
  );
}

// Type the word: from its sound, its meaning or a sentence. A hint, an accent or a gender slip counts as « presque ».
export function TypeWord({ card, mode, tag, firstHints = 0, onAnswer, onNext }: { card: ReviewCard; mode: TypeMode; tag?: string; firstHints?: number; onAnswer: OnAnswer; onNext: () => void }) {
  const s = useStyles();
  const compact = useCompact();
  const cloze = mode === 'cloze' ? makeCloze(card.fr, card.example) : null;
  const expected = cloze ? cloze.answer : card.fr;
  const base = shortLabel(expected);
  const limit = maxHints(base);
  const [typed, setTyped] = useState('');
  const [hints, setHints] = useState(Math.min(firstHints, Math.max(0, limit)));
  const [result, setResult] = useState<{ outcome: Outcome; title?: string; detail?: string } | null>(null);
  // A wrong answer is saved on the way out: before that, « Mon mot est juste aussi » can still change it.
  const wrong = useRef<Parameters<OnAnswer> | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const auto = useAutoNext(onNext);
  useEffect(() => {
    if (mode === 'dictation') sayWord(card);
    return () => {
      clearTimeout(timer.current);
      stopSpeech();
    };
  }, []);

  function check(gaveUp = false) {
    if (result || (!gaveUp && !typed.trim())) return;
    const verdict = gaveUp ? 'wrong' : gradeAnswer(typed, expected);
    // A noun without its article, or with the other gender's, is almost right: the gender is part of the word.
    const article = verdict === 'correct' ? articleCheck(typed, expected) : 'ok';
    const gender = article === 'wrong' || (verdict === 'correct' && classifyAnswer(expected, typed, [])?.type === 'gender');
    let grade: Grade = Rating.Good;
    if (verdict === 'wrong') {
      grade = Rating.Again;
      setResult({ outcome: 'wrong', title: gaveUp ? 'À retenir' : undefined, detail: `La réponse : ${expected}` });
    } else if (verdict === 'accents') {
      grade = Rating.Hard;
      setResult({ outcome: 'almost', detail: `Attention aux accents : ${expected}` });
    } else if (gender) {
      grade = Rating.Hard;
      setResult({ outcome: 'almost', detail: `Attention au genre : ${card.fr}` });
    } else if (article === 'missing') {
      grade = Rating.Hard;
      setResult({ outcome: 'almost', detail: `Avec l’article : ${card.fr}` });
    } else {
      if (hints > 0) grade = Rating.Hard;
      setResult({ outcome: 'correct', detail: hints > 0 ? 'Avec un indice' : undefined });
    }
    const answer: Parameters<OnAnswer> = [grade, { typed: true, exercise: mode, miss: { given: gaveUp ? '' : typed, expected } }];
    if (verdict === 'wrong' && !gaveUp) wrong.current = answer;
    else onAnswer(...answer);
    // Written right without help: on to the next one. Anything else has something to read first.
    if (grade === Rating.Good) auto.arm();
    timer.current = setTimeout(() => sayWord(card, auto.said), 450);
  }

  function next() {
    if (wrong.current) onAnswer(...wrong.current);
    onNext();
  }
  function synonym() {
    wrong.current = null;
    onAnswer(Rating.Good, { typed: true, exercise: mode });
    onNext();
  }

  return (
    <>
      <Prompt icon={mode === 'dictation' ? 'ear' : 'create'} tag={tag}>
        {mode === 'dictation' ? 'Écrivez le mot que vous entendez' : mode === 'cloze' ? 'Complétez la phrase' : 'Écrivez-le en français'}
      </Prompt>
      {mode === 'dictation' ? (
        <PlayButton onPress={() => sayWord(card)} size={64} />
      ) : (
        <Card style={[s.question, compact && s.compact]}>
          {cloze ? (
            <>
              <Blank sentence={cloze.sentence} answer={result ? cloze.answer : null} outcome={result?.outcome} />
              <Text style={s.gloss}>{result && cloze.answer !== card.fr ? `${card.fr} = ${card.en}` : card.en}</Text>
            </>
          ) : (
            <Text style={s.bigMeaning}>{card.en}</Text>
          )}
          {hints > 0 && !result && <Text style={s.hint}>{hint(base, hints)}</Text>}
        </Card>
      )}
      {mode === 'dictation' && hints > 0 && !result && <Text style={s.hint}>{hint(base, hints)}</Text>}
      <Field value={typed} onChange={setTyped} onSubmit={() => check()} editable={!result} outcome={result?.outcome} />
      {result ? (
        <>
          {mode === 'dictation' && <Text style={s.meaning}>{card.en}</Text>}
          {mode !== 'cloze' && <Example card={card} />}
          <Result {...result} onListen={() => sayWord(card)} onNext={next} quick={result.outcome === 'correct' && !result.detail}>
            {wrong.current && mode !== 'dictation' ? <QuietButton title="Mon mot est juste aussi" onPress={synonym} /> : null}
          </Result>
        </>
      ) : (
        <Footer>
          <Button title="Vérifier" disabled={!typed.trim()} onPress={() => check()} />
          <Row>
            <QuietButton title="Indice" icon="bulb-outline" disabled={hints >= limit} onPress={() => setHints(hints + 1)} />
            <QuietButton title="Je ne sais pas" onPress={() => check(true)} />
          </Row>
        </Footer>
      )}
    </>
  );
}

const useStyles = makeStyles((t) => ({
  card: { alignItems: 'stretch', gap: 10, paddingVertical: 14 },
  // Takes part of the free height, so the question stands between the instruction and the answers.
  question: { flexGrow: 1, maxHeight: 220, minHeight: 104, justifyContent: 'center', alignItems: 'center', gap: 8 },
  compact: { minHeight: 0, paddingVertical: 10, gap: 2 },
  meaning: { fontSize: 19, lineHeight: 26, fontWeight: '700', textAlign: 'center', color: t.colors.muted },
  bigMeaning: { fontSize: 23, lineHeight: 30, fontWeight: '700', textAlign: 'center', color: t.colors.ink },
  gloss: { fontSize: 16, fontWeight: '500', textAlign: 'center', color: t.colors.muted },
  hint: { fontSize: 24, fontWeight: '700', letterSpacing: 3, textAlign: 'center', color: t.colors.amberText },
}));

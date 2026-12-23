import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { Example, POOL, Prompt, sayWord, WordTitle } from '../../components/lesson/parts';
import { LearnWord, PickWord, TypeWord, type OnAnswer, type PickMode, type TypeMode } from '../../components/lesson/WordSteps';
import { outcomeColor, ResultBanner } from '../../components/ResultBanner';
import { Body, Button, Card, Footer, H1, QuietButton, Screen, shade, tap, tint } from '../../components/ui';
import { WORD_AUDIO } from '../../data/recordings';
import { STARTER_VOCAB } from '../../data/vocab';
import { markActive } from '../../lib/activity';
import { answerHistory, exerciseFor, KNOWN, makeCloze, phraseKind, recognitionSteps, type ExerciseKind } from '../../lib/answer';
import { play } from '../../lib/audio';
import { afterReview, mergeStudyQueue, studyQueue } from '../../lib/cardQueue';
import { addToDailyVocab, getDailyVocab, getSeenWordIds, getStudyQueue, logAttempt, logWordMistake, newWordLimit, NEW_CARDS_PER_DAY, saveReview, type NewWordLimit, type ReviewCard } from '../../lib/db';
import type { Outcome } from '../../lib/feedback';
import { matchItems, type MatchItem } from '../../lib/matching';
import type { DailyVocab } from '../../lib/plan';
import { Rating, review, State, type Grade } from '../../lib/srs';
import { useStudyTimer } from '../../lib/useStudyTimer';
import { classifyMiss, type Miss } from '../../lib/wordMistakes';
import { buildTiles, checkOrder, type Tile } from '../../lib/wordOrder';
import { makeStyles, useTheme } from '../../theme/ThemeProvider';

const PREVIEWS: ExerciseKind[] = ['build', 'match', 'choice', 'clozeChoice', 'listen'];

export default function Cards() {
  const db = useSQLiteContext();
  useStudyTimer('vocab');
  const [queue, setQueue] = useState<ReviewCard[] | null>(null);
  const [reviewed, setReviewed] = useState(0);
  // Today's fixed vocab task (see getDailyVocab). Null until loaded, or if it can't be read.
  const [daily, setDaily] = useState<DailyVocab | null>(null);
  const [now, setNow] = useState(Date.now);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [seen, setSeen] = useState<ReadonlySet<string>>(new Set());
  // Today's new-word allowance, to say when a pile of reviews made it smaller.
  const [newWords, setNewWords] = useState<NewWordLimit | null>(null);
  const grading = useRef(false);
  // The wrong answer given for the card on screen, saved once its review is saved (see miss and grade).
  const pendingMiss = useRef<Miss | null>(null);
  const dailyLoads = useRef(0); // only the latest load of the daily task may set it

  // Web only, for the fold check: /practice/cards?exercise=build&card=v087 shows that word (else the current card)
  // as that kind of question (build, match, choice or clozeChoice). The iPhone app ignores these.
  const params = useLocalSearchParams<{ exercise?: string; card?: string }>();
  const preview = Platform.OS === 'web' && PREVIEWS.includes(params.exercise as ExerciseKind) ? (params.exercise as ExerciseKind) : null;

  useFocusEffect(
    useCallback(() => {
      let active = true;
      setNow(Date.now());
      // The words already met load with the queue, so the first matching question can use them.
      Promise.all([getStudyQueue(db), getSeenWordIds(db).catch(() => new Set<string>())]).then(([cards, ids]) => {
        const refreshedAt = Date.now();
        if (!active) return;
        setSeen(ids);
        newWordLimit(db).then((n) => { if (active) setNewWords(n); }).catch(() => {});
        setQueue((previous) => mergeStudyQueue(previous ?? [], cards, refreshedAt));
        // Takes today's set if this is the first look at the queue today, before any card is graded.
        const load = ++dailyLoads.current;
        getDailyVocab(db, cards).then((d) => { if (active && load === dailyLoads.current) setDaily(d); }).catch(() => {});
      }).catch(() => {
        if (active) setError('Impossible de charger les cartes. Réessayez en rouvrant cette page.');
      });
      const timer = setInterval(() => setNow(Date.now()), 1000);
      return () => { active = false; clearInterval(timer); };
    }, [db]),
  );

  if (!queue) return error ? <Screen><Body>{error}</Body></Screen> : null;

  const next = studyQueue(queue, now);
  const previewWord = preview && next.card ? STARTER_VOCAB.find((v) => v.id === params.card) : undefined;
  const card = previewWord && next.card ? ({ ...next.card, ...previewWord } as ReviewCard) : next.card;
  const nextDue = next.nextDue;
  if (!card) {
    if (nextDue !== null) {
      return (
        <Screen>
          <H1>Petite pause !</H1>
          {daily?.left === 0 && <Body>Objectif du jour atteint !</Body>}
          {!!daily?.left && (
            <Body>
              Encore {daily.left} {daily.left === 1 ? 'carte' : 'cartes'} à revoir une fois pour terminer l’objectif du jour.
            </Body>
          )}
          <Body>Prochaine carte dans {Math.max(1, Math.ceil((nextDue - now) / 60_000))} min.</Body>
          <Body muted>Vos cartes en apprentissage reviendront à l’heure prévue. Vous pouvez pratiquer une autre compétence en attendant.</Body>
        </Screen>
      );
    }
    return (
      <Screen>
        <H1>C'est tout pour aujourd'hui !</H1>
        <Body muted>
          {reviewed > 0 ? `${reviewed} ${reviewed === 1 ? 'carte revue' : 'cartes revues'}. ` : ''}Revenez demain pour les prochaines révisions.
        </Body>
      </Screen>
    );
  }

  // `hold`: right, but not proof the word is known (matched by elimination). It is saved as a part score,
  // so the word stays at the same step instead of moving on to harder questions.
  // `known`: « Je connais ce mot » on a new word. It is graded "Easy", so it comes back in about nine days,
  // straight to typing (KNOWN skips the recognition questions), and the next new word takes its place
  // in today's task, so the day still has its full share of words to learn.
  async function grade(g: Grade, hold = false, known = false) {
    if (!card || grading.current) return;
    grading.current = true;
    setSaving(true);
    setError(null);
    try {
      // A word answered wrong while new gets four recognition questions but only has two learning steps,
      // so the last ones come on later days. A right pick there only shows the word is recognised, so it
      // counts as "Hard": "Good" would tell the scheduler it is remembered and push it out for days
      // before it is typed again. (A word that lapses later has four relearning steps, see srs.ts.)
      const recognising = card.state === State.Review && card.streak < recognitionSteps(cloze !== null, card.missed).length;
      if (recognising && g === Rating.Good && kind !== 'build') g = Rating.Hard;
      const next = review(card, g, new Date());
      await saveReview(db, next, card.reps === 0);
      if (known) await logAttempt(db, 'vocab', card.id, KNOWN.score, KNOWN.total);
      else await logAttempt(db, 'vocab', card.id, g === Rating.Again ? 0 : 1, hold ? 2 : 1);
      if (known) {
        // The replacement: a new word the queue doesn't have yet. Not fatal if it can't be read.
        const inQueue = new Set((queue ?? []).map((c) => c.id));
        const fresh = await getStudyQueue(db).catch(() => [] as ReviewCard[]);
        const added = fresh.filter((c) => c.reps === 0 && !inQueue.has(c.id)).slice(0, 1);
        await addToDailyVocab(db, added.map((c) => c.id)).catch(() => {});
        if (added.length) setQueue((current) => current && [...current, ...added]);
      }
      // After the save, so a retry or a double tap doesn't save the mistake twice.
      const missed = pendingMiss.current;
      pendingMiss.current = null;
      if (missed) saveMiss(missed);
      setReviewed((n) => n + 1);
      const load = ++dailyLoads.current;
      getDailyVocab(db).then((d) => { if (load === dailyLoads.current) setDaily(d); }).catch(() => {});
      // A wrong answer starts the word over with recognition questions (see exerciseFor).
      const history = known
        ? answerHistory([KNOWN])
        : { streak: g === Rating.Again ? 0 : hold ? card.streak : card.streak + 1, missed: card.missed || g === Rating.Again };
      setQueue((current) => current && afterReview(current, { ...card, ...next, ...history }));
      setSeen((ids) => (ids.has(card.id) ? ids : new Set([...ids, card.id])));
      setNow(next.last_review ?? now);
    } catch {
      setError('Impossible d’enregistrer la réponse. Réessayez.');
    } finally {
      grading.current = false;
      setSaving(false);
    }
  }

  // What went wrong, for « Mes points faibles ». The exercise reports it just before grading; it is saved
  // with the review. A failure here never blocks the card.
  function miss(m: Miss) {
    pendingMiss.current = m;
  }
  function saveMiss(m: Miss) {
    if (!card) return;
    try {
      const c = classifyMiss(card.fr, m, kind, STARTER_VOCAB, card.id);
      if (!c) return;
      logWordMistake(db, { cardId: card.id, exercise: kind, expected: m.expected ?? card.fr, given: m.given, type: c.type, confusedWith: c.confusedWith, ruleId: c.ruleId }).catch(() => {});
    } catch {
      // Not worth interrupting the session for.
    }
  }

  const cloze = makeCloze(card.fr, card.example);
  const kind: ExerciseKind = preview ?? exerciseFor(card, cloze !== null, phraseKind(card.fr));
  const key = `${card.id}-${card.reps}-${queue.length}`;
  const fewerNew = newWords !== null && newWords.limit < NEW_CARDS_PER_DAY;

  return (
    <Screen fieldAtEnd>
      <Body muted>
        {daily?.left === 0
          ? 'Objectif du jour atteint · cartes en plus'
          : `${daily?.left ?? queue.length} ${(daily?.left ?? queue.length) === 1 ? 'carte restante' : 'cartes restantes'}`}
        {fewerNew ? ` · ${newWords.limit} nouveau${newWords.limit > 1 ? 'x' : ''} seulement` : ''}
      </Body>
      {error && <Body>{error}</Body>}
      {kind === 'choice' || kind === 'clozeChoice' || kind === 'listen' ? (
        <ChoiceExercise
          key={key}
          card={card}
          mode={kind === 'clozeChoice' ? 'cloze' : kind}
          isNew={card.reps === 0}
          onGrade={grade}
          onKnown={() => {
            markActive();
            grade(Rating.Easy, false, true);
          }}
          onMiss={miss}
          saving={saving}
        />
      ) : kind === 'match' ? (
        <MatchExercise key={key} card={card} seen={seen} onGrade={grade} onMiss={miss} saving={saving} />
      ) : kind === 'build' ? (
        <BuildExercise key={key} card={card} onGrade={grade} onMiss={miss} saving={saving} />
      ) : (
        <TypedExercise key={key} card={card} mode={kind} onGrade={grade} onMiss={miss} saving={saving} />
      )}
    </Screen>
  );
}

type ExerciseProps = { card: ReviewCard; onGrade: (g: Grade) => void; onMiss: (m: Miss) => void; saving: boolean };

// The same question pages as in the lesson. The answer is saved on « Continuer », so a failed save can be retried.
function useAnswer({ onGrade, onMiss, saving }: ExerciseProps, isNew = false) {
  const answer = useRef<Parameters<OnAnswer> | null>(null);
  return {
    onAnswer: (...a: Parameters<OnAnswer>) => {
      markActive();
      answer.current = a;
    },
    onNext: () => {
      if (!answer.current || saving) return;
      const [g, { miss }] = answer.current;
      // A guess on a word never seen before isn't a mistake worth analysing.
      if (miss && !isNew) onMiss(miss);
      // Right just after being shown the word: it is not known yet, so it counts as "Hard".
      onGrade(isNew && g === Rating.Good ? Rating.Hard : g);
    },
  };
}

// Pick the right word (or, `listen`, its meaning). A new word is taught first; « Je le connais déjà » skips it.
function ChoiceExercise({ mode, isNew, onKnown, ...props }: ExerciseProps & { mode: PickMode; isNew: boolean; onKnown: () => void }) {
  const [taught, setTaught] = useState(!isNew);
  const answer = useAnswer(props, isNew);
  if (!taught) return <LearnWord card={props.card} tag="Nouveau mot" onNext={() => setTaught(true)} onKnown={onKnown} />;
  return <PickWord card={props.card} mode={mode} {...answer} />;
}

function TypedExercise({ mode, ...props }: ExerciseProps & { mode: TypeMode }) {
  return <TypeWord card={props.card} mode={mode} {...useAnswer(props)} />;
}

// Long phrases: tap the words in order to build the phrase from its meaning. Tapping a placed word
// sends it back. A couple of spare words from the same theme make the last pick more than a formality.
function BuildExercise({ card, onGrade, onMiss, saving }: { card: ReviewCard; onGrade: (g: Grade) => void; onMiss: (m: Miss) => void; saving: boolean }) {
  const t = useTheme();
  const styles = useStyles();
  const tiles = useMemo(() => buildTiles(card, POOL, `${card.id}:${card.reps}:${card.lapses}`), [card.id, card.reps, card.lapses]);
  const [picked, setPicked] = useState<Tile[]>([]);
  const [result, setResult] = useState<'correct' | 'wrong' | 'unknown' | null>(null);
  const answered = result !== null;
  const outcome: Outcome = result === 'correct' ? 'correct' : 'wrong';
  const done = useRef(false);
  const sayLater = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(sayLater.current), []);

  function finish(r: 'correct' | 'wrong' | 'unknown') {
    if (done.current) return;
    done.current = true;
    markActive();
    setResult(r);
    // Let the result sound finish before the phrase is read out; not if the next card is already up.
    sayLater.current = setTimeout(() => sayWord(card), 450);
  }

  return (
    <>
      <Prompt icon="swap-horizontal">Remettez les mots dans l’ordre</Prompt>
      <Card style={styles.choiceCard}>
        <Text style={styles.meaning}>{card.en}</Text>
        {!(result === 'unknown' && !picked.length) && (<View
          accessible={!picked.length}
          style={[styles.buildLine, answered && { borderColor: result === 'correct' ? t.colors.green : t.colors.red, borderStyle: 'solid' }]}
          accessibilityLabel={picked.length ? `Votre réponse : ${picked.map((p) => p.text).join(' ')}` : 'Votre réponse est vide'}
        >
          {picked.map((p) => (
            <WordTile key={p.id} text={p.text} hint={answered ? undefined : 'Touchez pour retirer'} disabled={answered} onPress={() => setPicked((list) => list.filter((x) => x.id !== p.id))} />
          ))}
        </View>)}
        {answered && (
          <View style={{ gap: 6 }}>
            <WordTitle fr={card.fr} size={26} />
            <Example card={card} />
          </View>
        )}
      </Card>
      {!answered && (
        <View style={styles.bank}>
          {tiles.map((tile) => {
            const used = picked.some((p) => p.id === tile.id);
            return (
              <WordTile key={tile.id} text={tile.text} placeholder={used} disabled={used} onPress={() => { markActive(); setPicked((list) => [...list, tile]); }} />
            );
          })}
        </View>
      )}
      <Footer>
        {!answered ? (
          <>
            <Button title="Vérifier" disabled={!picked.length} onPress={() => finish(checkOrder(picked, card.fr) ? 'correct' : 'wrong')} />
            <QuietButton title="Je ne sais pas" onPress={() => finish('unknown')} />
          </>
        ) : (
          <ResultBanner outcome={outcome} title={result === 'correct' ? 'Correct !' : result === 'unknown' ? 'À retenir' : 'Pas tout à fait'} onListen={() => sayWord(card)}>
            <Button title="Continuer" disabled={saving} color={outcomeColor(t, outcome)} onPress={() => {
                if (result !== 'correct') onMiss({ given: result === 'unknown' ? '' : picked.map((p) => p.text).join(' ') });
                onGrade(result === 'correct' ? Rating.Good : Rating.Again);
              }}
            />
          </ResultBanner>
        )}
      </Footer>
    </>
  );
}

// Matching: tap a French word, then its meaning (or the other way round). A right pair turns green and
// stays; a wrong one flashes red. Only the word being studied is graded: it counts as right when it was
// never part of a wrong pair. The three other words are practice.
// A word left for the very last pair is matched by elimination: that counts as right but "Hard", and the
// word stays at this step. Giving up after the word was already paired keeps that pair.
function MatchExercise({
  card,
  seen,
  onGrade,
  onMiss,
  saving,
}: {
  card: ReviewCard;
  seen: ReadonlySet<string>;
  onGrade: (g: Grade, hold?: boolean) => void;
  onMiss: (m: Miss) => void;
  saving: boolean;
}) {
  const t = useTheme();
  const styles = useStyles();
  // Fixed while the question is on screen, even when the words already met change.
  const [{ left, right }] = useState(() => matchItems(card, POOL, `${card.id}:${card.reps}:${card.lapses}`, seen));
  const [fr, setFr] = useState<string | null>(null);
  const [en, setEn] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<{ fr: string; en: string } | null>(null);
  const [missed, setMissed] = useState(false);
  // The first word the studied one was wrongly paired with, saved as the word it was confused with.
  const [mixedWith, setMixedWith] = useState<string | null>(null);
  const [gaveUp, setGaveUp] = useState(false);
  const answered = gaveUp || matched.length === left.length;
  const targetAt = matched.indexOf(card.id);
  const passed = answered && !missed && targetAt >= 0;
  // Paired last: the only tiles left, so it could be found without knowing it.
  const byElimination = passed && targetAt === left.length - 1;
  const outcome: Outcome = passed ? 'correct' : 'wrong';
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const flash = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(flash.current), []);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function tryPair(f: string | null, e: string | null) {
    setFr(f);
    setEn(e);
    if (!f || !e) return;
    markActive();
    if (f === e) {
      const done = [...matched, f];
      setMatched(done);
      setFr(null);
      setEn(null);
      // Let the last pair turn green before the word is read out.
      if (done.length === left.length) timers.current.push(setTimeout(() => sayWord(card), 450));
    } else {
      if (f === card.id || e === card.id) {
        setMissed(true);
        setMixedWith((w) => w ?? (f === card.id ? e : f));
      }
      setWrong({ fr: f, en: e });
      setFr(null);
      setEn(null);
      clearTimeout(flash.current);
      flash.current = setTimeout(() => setWrong(null), 700);
    }
  }

  function pickFr(item: MatchItem) {
    // Hear each French word as it is picked.
    play(item.fr, WORD_AUDIO[item.id]?.url);
    tryPair(fr === item.id ? null : item.id, en);
  }

  const stateOf = (id: string, side: 'fr' | 'en'): MatchState => {
    if (matched.includes(id) || gaveUp) return 'done';
    if ((side === 'fr' ? fr : en) === id) return 'selected';
    return wrong && wrong[side] === id ? 'wrong' : 'idle';
  };

  return (
    <>
      <Prompt icon="git-compare">Associez chaque mot à son sens</Prompt>
      {!answered ? (
        <View style={styles.matchGrid}>
          <View style={styles.matchColumn}>
            {left.map((item) => (
              <MatchTile key={item.id} text={item.fr} state={stateOf(item.id, 'fr')} onPress={() => pickFr(item)} />
            ))}
          </View>
          <View style={styles.matchColumn}>
            {right.map((item) => (
              <MatchTile key={item.id} text={item.en} small state={stateOf(item.id, 'en')} onPress={() => tryPair(fr, en === item.id ? null : item.id)} />
            ))}
          </View>
        </View>
      ) : (
        // Once done, the pairs side by side (tap one to hear it), the word being studied marked.
        <View style={{ gap: 8 }}>
          {left.map((item) => {
            const mark = item.id !== card.id ? null : passed ? t.colors.green : t.colors.red;
            return (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                accessibilityLabel={`${item.fr.replace(/'/g, '’')} : ${item.en}`}
                onPress={() => {
                  tap();
                  play(item.fr, WORD_AUDIO[item.id]?.url);
                }}
                style={[styles.pairRow, mark ? { borderColor: mark, backgroundColor: tint(mark, 0.12) } : null]}
              >
                <Text style={[styles.pairFr, mark ? { color: passed ? t.colors.greenText : t.colors.redText } : null]}>{item.fr.replace(/'/g, '’')}</Text>
                <Text style={styles.pairEn}>{item.en}</Text>
              </Pressable>
            );
          })}
          <Example card={card} />
        </View>
      )}
      <Footer>
        {!answered ? (
          <QuietButton
            title="Je ne sais pas"
            onPress={() => {
              markActive();
              setGaveUp(true);
              timers.current.push(setTimeout(() => sayWord(card), 450));
            }}
          />
        ) : (
          <ResultBanner
            outcome={outcome}
            title={passed ? 'Correct !' : gaveUp ? 'À retenir' : 'Pas tout à fait'}
            onListen={() => sayWord(card)}
            detail={byElimination ? 'Trouvé en dernier : on le revoit encore' : passed || gaveUp ? undefined : `${card.fr} : ${card.en}`}
          >
            <Button
              title="Continuer"
              disabled={saving}
              color={outcomeColor(t, outcome)}
              onPress={() => {
                if (!passed) {
                  const other = left.find((i) => i.id === mixedWith);
                  onMiss(other ? { given: other.fr, confusedWith: other.id } : { given: '' });
                }
                if (byElimination) onGrade(Rating.Hard, true);
                else onGrade(passed ? Rating.Good : Rating.Again);
              }}
            />
          </ResultBanner>
        )}
      </Footer>
    </>
  );
}

type MatchState = 'idle' | 'selected' | 'wrong' | 'done';

// One side of a pair. Picked: outlined in the accent colour. Wrong: red for a moment. Matched: green, done.
function MatchTile({ text, state, onPress, small }: { text: string; state: MatchState; onPress: () => void; small?: boolean }) {
  const t = useTheme();
  const styles = useStyles();
  const brutal = t.button === 'brutal';
  const mark = state === 'done' ? t.colors.green : state === 'wrong' ? t.colors.red : state === 'selected' ? t.colors.accent : null;
  const fg = state === 'done' ? t.colors.greenText : state === 'wrong' ? t.colors.redText : t.colors.ink;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={text.replace(/'/g, '’')}
      accessibilityState={{ disabled: state === 'done', selected: state === 'selected' }}
      disabled={state === 'done'}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [
        styles.matchTile,
        brutal
          ? [styles.optionBrutal, { backgroundColor: mark ? tint(mark, 0.35) : t.colors.card }, (pressed || state === 'done') && styles.optionBrutalDone]
          : [
              {
                backgroundColor: mark ? tint(mark, 0.14) : t.colors.card,
                borderColor: mark ?? t.colors.border,
                borderBottomColor: mark ? shade(mark, 0) : shade(t.colors.border, 0.12),
              },
              (pressed || state === 'done') && { borderBottomWidth: 2, transform: [{ translateY: 2 }] },
            ],
        state === 'done' && { opacity: 0.75 },
      ]}
    >
      <Text style={[small ? styles.matchGloss : styles.matchWord, { color: brutal ? t.colors.ink : fg }]} numberOfLines={3} adjustsFontSizeToFit minimumFontScale={0.8}>
        {text.replace(/'/g, '’')}
      </Text>
    </Pressable>
  );
}

// A word to place. A used word leaves an empty slot behind so the bank doesn't jump around.
function WordTile({ text, onPress, disabled, placeholder, hint }: { text: string; onPress: () => void; disabled?: boolean; placeholder?: boolean; hint?: string }) {
  const t = useTheme();
  const styles = useStyles();
  const brutal = t.button === 'brutal';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={text.replace(/'/g, '’')}
      accessibilityHint={hint}
      accessibilityState={{ disabled: !!disabled }}
      accessibilityElementsHidden={placeholder}
      importantForAccessibility={placeholder ? 'no-hide-descendants' : 'auto'}
      disabled={disabled}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [
        styles.tile,
        placeholder
          ? { backgroundColor: t.colors.border, borderColor: t.colors.border, borderBottomWidth: 2, opacity: 0.5 }
          : brutal
            ? [styles.optionBrutal, { backgroundColor: t.colors.card }, pressed && styles.gradeBrutalPressed]
            : [
                { backgroundColor: t.colors.card, borderColor: t.colors.border, borderBottomColor: shade(t.colors.border, 0.12) },
                pressed && { borderBottomWidth: 2, transform: [{ translateY: 2 }] },
              ],
      ]}
    >
      <Text style={[styles.tileText, { color: placeholder ? 'transparent' : t.colors.ink }]}>{text.replace(/'/g, '’')}</Text>
    </Pressable>
  );
}

const useStyles = makeStyles((t) => ({
  meaning: { fontSize: 21, lineHeight: 28, fontWeight: '700', textAlign: 'center', color: t.colors.ink },
  gradeBrutalPressed: { boxShadow: `0px 0px 0px ${t.colors.ink}`, transform: [{ translateX: 3 }, { translateY: 3 }] },
  choiceCard: { gap: 10 },
  optionBrutal: { borderWidth: 2.5, borderBottomWidth: 2.5, borderColor: t.colors.ink, boxShadow: `3px 3px 0px ${t.colors.ink}` },
  optionBrutalDone: { boxShadow: `0px 0px 0px ${t.colors.ink}`, transform: [{ translateX: 3 }, { translateY: 3 }] },
  buildLine: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    minHeight: 64,
    padding: 8,
    borderRadius: t.radius.field,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: t.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bank: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  tile: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: t.radius.field, borderWidth: 2, borderBottomWidth: 4, minHeight: 48, justifyContent: 'center' },
  tileText: { fontSize: 18, fontWeight: '700' },
  matchGrid: { flexDirection: 'row', gap: 10 },
  matchColumn: { flex: 1, gap: 10 },
  matchTile: { minHeight: 64, paddingVertical: 8, paddingHorizontal: 10, borderRadius: t.radius.field, borderWidth: 2, borderBottomWidth: 4, alignItems: 'center', justifyContent: 'center' },
  matchWord: { fontSize: 17, fontWeight: '700', textAlign: 'center' },
  matchGloss: { fontSize: 15, fontWeight: '600', textAlign: 'center' },
  pairRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 12, borderRadius: t.radius.field, borderWidth: 2, borderColor: t.colors.border, backgroundColor: t.colors.card },
  pairFr: { flex: 1, fontSize: 17, fontWeight: '700', color: t.colors.ink },
  pairEn: { flex: 1, fontSize: 15, color: t.colors.muted },
}));

import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { Example, POOL, Prompt, Result, sayWord, WordTitle } from '../../components/lesson/parts';
import { PickWord, TypeWord, type OnAnswer } from '../../components/lesson/WordSteps';
import { Mimi } from '../../components/Mimi';
import { Body, Button, Card, Footer, H1, QuietButton, Screen, shade, tap, tint } from '../../components/ui';
import { WORD_AUDIO } from '../../data/recordings';
import { markActive } from '../../lib/activity';
import { exerciseFor, makeCloze, phraseKind, type ExerciseKind } from '../../lib/answer';
import { play } from '../../lib/audio';
import { afterReview, mergeStudyQueue, studyQueue } from '../../lib/cardQueue';
import { getReviewCard, getSeenWordIds, getStudyQueue, type ReviewCard } from '../../lib/db';
import type { Outcome } from '../../lib/feedback';
import { gradeWord } from '../../lib/gradeWord';
import { matchItems, type MatchItem } from '../../lib/matching';
import { stopSpeech } from '../../lib/speech';
import { Rating, State, type Grade } from '../../lib/srs';
import { useStudyTimer } from '../../lib/useStudyTimer';
import type { Miss } from '../../lib/wordMistakes';
import { buildTiles, checkOrder, type Tile } from '../../lib/wordOrder';
import { makeStyles, useTheme } from '../../theme/ThemeProvider';

const PREVIEWS: ExerciseKind[] = ['build', 'match', 'choice', 'clozeChoice', 'listen', 'dictation', 'meaning', 'cloze'];

// Free practice: the words due for review, for as long as you like. No goal and no new words here, those belong to
// the daily lesson. A wrong answer comes back after a few other words.
export default function Cards() {
  const db = useSQLiteContext();
  useStudyTimer('vocab');
  const [queue, setQueue] = useState<ReviewCard[] | null>(null);
  const [reviewed, setReviewed] = useState(0);
  const [now, setNow] = useState(Date.now);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [seen, setSeen] = useState<ReadonlySet<string>>(new Set());
  const grading = useRef(false);

  // Web only, for the fold check: /practice/cards?exercise=build&card=v087 shows that word as that kind of question,
  // and saves nothing. The iPhone app ignores these.
  const params = useLocalSearchParams<{ exercise?: string; card?: string }>();
  const preview = Platform.OS === 'web' && PREVIEWS.includes(params.exercise as ExerciseKind) ? (params.exercise as ExerciseKind) : null;

  useFocusEffect(
    useCallback(() => {
      let active = true;
      setNow(Date.now());
      if (preview) {
        getReviewCard(db, params.card ?? 'v001').then((c) => active && setQueue(c ? [{ ...c, state: State.Review }] : []));
        return () => { active = false; };
      }
      // The words already met load with the queue, so the first matching question can use them.
      Promise.all([getStudyQueue(db), getSeenWordIds(db).catch(() => new Set<string>())]).then(([cards, ids]) => {
        if (!active) return;
        setSeen(ids);
        setQueue((previous) => mergeStudyQueue(previous ?? [], cards, Date.now()));
      }).catch(() => {
        if (active) setError('Impossible de charger les mots. Réessayez en rouvrant cette page.');
      });
      return () => { active = false; };
    }, [db]),
  );

  const { card, nextDue } = studyQueue(queue ?? [], now);
  // The clock only runs while waiting for a word to come back.
  const waiting = queue !== null && !card && nextDue !== null;
  useEffect(() => {
    if (!waiting) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [waiting]);

  if (!queue) return error ? <Screen><Body>{error}</Body></Screen> : null;

  if (!card) {
    return (
      <Screen footer={<Button title="Retour" onPress={() => (router.canGoBack() ? router.back() : router.replace('/practice'))} />}>
        <View style={{ alignItems: 'center', gap: 10, paddingTop: 24 }}>
          <Mimi size={110} mood="cheer" />
          <H1>{waiting ? 'Petite pause !' : 'Tout est revu !'}</H1>
          {reviewed > 0 && <Body>{`${reviewed} ${reviewed === 1 ? 'réponse' : 'réponses'} aujourd’hui.`}</Body>}
          <Body muted>
            {waiting
              ? `Le prochain mot revient dans ${Math.max(1, Math.ceil((nextDue! - now) / 60_000))} min.`
              : 'Les nouveaux mots arrivent dans la leçon du jour, puis reviennent ici quand il est temps de les revoir.'}
          </Body>
        </View>
      </Screen>
    );
  }

  const cloze = makeCloze(card.fr, card.example);
  const kind: ExerciseKind = preview ?? exerciseFor(card, cloze !== null, phraseKind(card.fr));

  // The answer is saved on « Continuer », so a save that fails can be tried again.
  async function grade(g: Grade, extra: { hold?: boolean; miss?: Miss } = {}) {
    if (!card || grading.current) return;
    if (preview) return setQueue([]);
    grading.current = true;
    setSaving(true);
    setError(null);
    try {
      const typed = kind === 'build' || !['choice', 'clozeChoice', 'listen', 'match'].includes(kind);
      const next = await gradeWord(db, card, g, { typed, exercise: kind, ...extra });
      setReviewed((n) => n + 1);
      // A wrong answer starts the word over with recognition questions (see exerciseFor).
      const again = g === Rating.Again;
      const history = { streak: again ? 0 : extra.hold ? card.streak : card.streak + 1, missed: card.missed || again };
      setQueue((current) => current && afterReview(current, { ...card, ...next, ...history }));
      setNow(next.last_review ?? now);
    } catch {
      setError('Impossible d’enregistrer la réponse. Réessayez.');
    } finally {
      grading.current = false;
      setSaving(false);
    }
  }

  const key = `${card.id}-${card.reps}-${queue.length}`;
  const props = { card, onGrade: grade, saving };
  return (
    <Screen fieldAtEnd>
      <Body muted>{`${queue.length} ${queue.length === 1 ? 'mot' : 'mots'} à revoir`}</Body>
      {error && <Body>{error}</Body>}
      {kind === 'match' ? (
        <MatchExercise key={key} seen={seen} {...props} />
      ) : kind === 'build' ? (
        <BuildExercise key={key} {...props} />
      ) : (
        <WordExercise key={key} kind={kind} {...props} />
      )}
    </Screen>
  );
}

type ExerciseProps = { card: ReviewCard; onGrade: (g: Grade, extra?: { hold?: boolean; miss?: Miss }) => void; saving: boolean };

// The same question pages as in the lesson.
function WordExercise({ card, kind, onGrade, saving }: ExerciseProps & { kind: Exclude<ExerciseKind, 'match' | 'build'> }) {
  const answer = useRef<Parameters<OnAnswer> | null>(null);
  const page = {
    card,
    onAnswer: (...a: Parameters<OnAnswer>) => {
      markActive();
      answer.current = a;
    },
    onNext: () => {
      if (answer.current && !saving) onGrade(answer.current[0], { miss: answer.current[1].miss });
    },
  };
  if (kind === 'choice' || kind === 'clozeChoice' || kind === 'listen') return <PickWord mode={kind === 'clozeChoice' ? 'cloze' : kind} {...page} />;
  return <TypeWord mode={kind} {...page} />;
}

// Long phrases: tap the words in order to build the phrase from its meaning. Tapping a placed word
// sends it back. A couple of spare words from the same theme make the last pick more than a formality.
function BuildExercise({ card, onGrade, saving }: ExerciseProps) {
  const t = useTheme();
  const styles = useStyles();
  const tiles = useMemo(() => buildTiles(card, POOL, `${card.id}:${card.reps}:${card.lapses}`), [card.id, card.reps, card.lapses]);
  const [picked, setPicked] = useState<Tile[]>([]);
  const [result, setResult] = useState<'correct' | 'wrong' | 'unknown' | null>(null);
  const answered = result !== null;
  const outcome: Outcome = result === 'correct' ? 'correct' : 'wrong';
  const done = useRef(false);
  const sayLater = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => {
    clearTimeout(sayLater.current);
    stopSpeech();
  }, []);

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
      {!answered ? (
        <Footer>
          <Button title="Vérifier" disabled={!picked.length} onPress={() => finish(checkOrder(picked, card.fr) ? 'correct' : 'wrong')} />
          <QuietButton title="Je ne sais pas" onPress={() => finish('unknown')} />
        </Footer>
      ) : (
        <Result
          outcome={outcome}
          title={result === 'unknown' ? 'À retenir' : undefined}
          onListen={() => sayWord(card)}
          disabled={saving}
          onNext={() =>
            result === 'correct'
              ? onGrade(Rating.Good)
              : onGrade(Rating.Again, { miss: { given: result === 'unknown' ? '' : picked.map((p) => p.text).join(' ') } })
          }
        />
      )}
    </>
  );
}

// Matching: tap a French word, then its meaning (or the other way round). A right pair turns green and
// stays; a wrong one flashes red. Only the word being studied is graded: it counts as right when it was
// never part of a wrong pair. The three other words are practice.
// A word left for the very last pair is matched by elimination: that counts as right but "Hard", and the
// word stays at this step. Giving up after the word was already paired keeps that pair.
function MatchExercise({ card, seen, onGrade, saving }: ExerciseProps & { seen: ReadonlySet<string> }) {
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
  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    stopSpeech();
  }, []);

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
      {!answered ? (
        <Footer>
          <QuietButton
            title="Je ne sais pas"
            onPress={() => {
              markActive();
              setGaveUp(true);
              timers.current.push(setTimeout(() => sayWord(card), 450));
            }}
          />
        </Footer>
      ) : (
        <Result
          outcome={outcome}
          title={gaveUp ? 'À retenir' : undefined}
          detail={byElimination ? 'Trouvé en dernier : on le revoit encore' : passed || gaveUp ? undefined : `${card.fr} : ${card.en}`}
          onListen={() => sayWord(card)}
          disabled={saving}
          onNext={() => {
            if (byElimination) return onGrade(Rating.Hard, { hold: true });
            if (passed) return onGrade(Rating.Good);
            const other = left.find((i) => i.id === mixedWith);
            onGrade(Rating.Again, { miss: other ? { given: other.fr, confusedWith: other.id } : { given: '' } });
          }}
        />
      )}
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
  bank: { marginTop: 'auto', flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  tile: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: t.radius.field, borderWidth: 2, borderBottomWidth: 4, minHeight: 48, justifyContent: 'center' },
  tileText: { fontSize: 18, fontWeight: '700' },
  matchGrid: { flexDirection: 'row', gap: 10, marginTop: 'auto' },
  matchColumn: { flex: 1, gap: 10 },
  matchTile: { minHeight: 64, paddingVertical: 8, paddingHorizontal: 10, borderRadius: t.radius.field, borderWidth: 2, borderBottomWidth: 4, alignItems: 'center', justifyContent: 'center' },
  matchWord: { fontSize: 17, fontWeight: '700', textAlign: 'center' },
  matchGloss: { fontSize: 15, fontWeight: '600', textAlign: 'center' },
  pairRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 12, borderRadius: t.radius.field, borderWidth: 2, borderColor: t.colors.border, backgroundColor: t.colors.card },
  pairFr: { flex: 1, fontSize: 17, fontWeight: '700', color: t.colors.ink },
  pairEn: { flex: 1, fontSize: 15, color: t.colors.muted },
}));

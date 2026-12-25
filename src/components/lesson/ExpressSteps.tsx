import Ionicons from '@expo/vector-icons/Ionicons';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { DIALOGUES } from '../../data/dialogues';
import { compare, MIN_SENTENCE_WORDS, SENTENCE_PASS, usesWord, wordsOf, type Comparison } from '../../lib/compare';
import { getReviewCard, logAttempt, saveWriting, SHADOWING_PREFIX, type ReviewCard } from '../../lib/db';
import type { LessonStep } from '../../lib/lesson';
import { stopSpeech } from '../../lib/speech';
import { speakFr, useRecording } from '../../lib/useRecording';
import { makeStyles, useTheme } from '../../theme/ThemeProvider';
import { Mimi } from '../Mimi';
import { SpeakBar } from '../SpeakBar';
import { Body, Button, Card, Footer, QuietButton, Row, tap, useCompact } from '../ui';
import { Marked } from './DocSteps';
import { Example, Field, nb, PlayButton, Prompt, Result, shortLabel, WordTitle, type StepApi } from './parts';

const CANNOT_SPEAK = 'Je ne peux pas parler maintenant';

// Says a sentence of the document after the model: rhythm and pronunciation, without having to invent.
export function RepeatStep({ step, api, onSkip }: { step: Extract<LessonStep, { kind: 'repeat' }>; api: StepApi; onSkip: () => void }) {
  const db = useSQLiteContext();
  const s = useStyles();
  const rec = useRecording();
  useEffect(() => {
    speakFr(step.fr);
    return stopSpeech;
  }, []);
  const done = rec.uri !== null && !rec.isRecording;
  return (
    <>
      <Prompt icon="repeat" tag="Une phrase du document">
        {done ? 'Comparez votre voix avec le modèle' : rec.isRecording ? 'À vous : imitez le rythme' : 'Écoutez, puis répétez'}
      </Prompt>
      <Card style={s.center}>
        {!done && <PlayButton onPress={() => speakFr(step.fr)} size={64} label="Écouter le modèle" disabled={rec.isRecording} />}
        <Text style={s.sentence}>{nb(step.fr)}</Text>
        <QuietButton title="Plus lentement" icon="play-back" disabled={rec.isRecording} onPress={() => speakFr(step.fr, true)} />
      </Card>
      <Footer>
        <SpeakBar
          rec={rec}
          start="Je répète"
          onStop={() => rec.stop({ kind: 'shadowing', itemId: `${SHADOWING_PREFIX}${step.id}`, title: 'Leçon · Répéter', text: step.fr })}
          onModel={() => speakFr(step.fr)}
          onNext={() => {
            logAttempt(db, 'speaking', `${SHADOWING_PREFIX}${step.id}`, 1, 1).catch(() => {});
            api.next();
          }}
          help={<QuietButton title={CANNOT_SPEAK} onPress={onSkip} />}
        />
      </Footer>
    </>
  );
}

// One exchange of a TCF speaking task: the examiner speaks, you answer, then you compare with a model.
export function RespondStep({ step, api, onSkip, last }: { step: Extract<LessonStep, { kind: 'respond' }>; api: StepApi; onSkip: () => void; last: boolean }) {
  const db = useSQLiteContext();
  const t = useTheme();
  const s = useStyles();
  const rec = useRecording();
  const dialogue = DIALOGUES.find((d) => d.id === step.dialogueId);
  const turn = dialogue?.turns[step.turn];
  const [hints, setHints] = useState(0);
  useEffect(() => {
    if (!turn) api.next();
    else if (turn.examiner) speakFr(turn.examiner);
    return stopSpeech;
  }, []);
  if (!dialogue || !turn) return null;
  const done = rec.uri !== null && !rec.isRecording;
  return (
    <>
      <Prompt icon="chatbubbles" tag={`TCF, tâche ${dialogue.task} · ${dialogue.title}`}>
        {done ? 'Qu’est-ce que le modèle dit de plus ?' : turn.goal}
      </Prompt>
      {turn.examiner ? (
        <Bubble who="L’examinateur" text={turn.examiner} />
      ) : (
        <Body muted>{dialogue.situation}</Body>
      )}
      {done ? (
        <>
          <Bubble who="Exemple de réponse" text={turn.model} mine />
          {turn.reply ? <Bubble who="L’examinateur répond" text={turn.reply} /> : null}
        </>
      ) : (
        <View style={s.hints}>
          {turn.hints.slice(0, hints).map((h) => (
            <Text key={h} style={s.hint}>
              {h}
            </Text>
          ))}
          {hints < turn.hints.length && (
            <QuietButton title={hints === 0 ? 'Comment commencer ?' : 'Un autre indice'} icon="bulb-outline" onPress={() => setHints(hints + 1)} />
          )}
        </View>
      )}
      {rec.isRecording && (
        <View style={s.recording}>
          <Mimi size={64} mood="listen" moving />
          <Text style={[s.recordingText, { color: t.colors.muted }]}>Mimi vous écoute. Deux ou trois phrases suffisent.</Text>
        </View>
      )}
      <Footer>
        <SpeakBar
          rec={rec}
          start="Je réponds"
          onStop={() => rec.stop({ kind: 'dialogue', itemId: dialogue.id, title: `${dialogue.title} · ${turn.goal}`, text: turn.model })}
          onModel={() => speakFr(turn.model)}
          onNext={() => {
            if (last) logAttempt(db, 'speaking', dialogue.id, 1, 1).catch(() => {});
            api.next();
          }}
          help={<QuietButton title={CANNOT_SPEAK} onPress={onSkip} />}
        />
      </Footer>
    </>
  );
}

function Bubble({ who, text, mine }: { who: string; text: string; mine?: boolean }) {
  const t = useTheme();
  const s = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Écouter : ${text}`}
      onPress={() => {
        tap();
        speakFr(text);
      }}
      style={({ pressed }) => [s.bubble, mine ? s.mine : s.theirs, pressed && { opacity: 0.75 }]}
    >
      <View style={s.bubbleHead}>
        <Ionicons name="volume-medium" size={16} color={t.colors.accentText} />
        <Text style={s.who}>{who}</Text>
      </View>
      <Text style={s.bubbleText}>{nb(text)}</Text>
    </Pressable>
  );
}

// From meaning to French: every gap shows. Another wording can be right too, so you have the last word.
export function TranslateStep({ step, api }: { step: Extract<LessonStep, { kind: 'translate' }>; api: StepApi }) {
  const db = useSQLiteContext();
  const s = useStyles();
  const [typed, setTyped] = useState('');
  const [hint, setHint] = useState(0);
  const [result, setResult] = useState<Comparison | null>(null);
  const [accepted, setAccepted] = useState(false);
  const compact = useCompact();
  const saved = useRef(false);
  const words = wordsOf(step.fr);

  // Saved when leaving the page, because « Ma phrase est juste aussi » can change the result.
  function next() {
    if (saved.current || !result) return;
    saved.current = true;
    const right = accepted || result.score >= SENTENCE_PASS;
    // Not counted as a writing task: it only keeps the place in the list of sentences.
    logAttempt(db, 'writing', 'tr-lesson', right ? 1 : 0, 1, false).catch(() => {});
    api.answer(right, step.fr);
    api.next();
  }

  const outcome = !result ? null : accepted || result.score === 1 ? 'correct' : result.score >= SENTENCE_PASS ? 'almost' : 'wrong';
  return (
    <>
      <Prompt icon="create" tag="Expression écrite">
        Comment le dire en français ?
      </Prompt>
      <Card style={[s.center, compact && s.compact]}>
        <Text style={s.source}>{step.en}</Text>
      </Card>
      {result && outcome ? (
        <>
          <Marked result={result} typed={typed} model="Une façon de le dire" />
          <Result
            key={outcome}
            outcome={outcome}
            title={accepted ? 'Bien aussi !' : undefined}
            detail={outcome === 'wrong' ? 'Repérez ce qui change dans le modèle.' : undefined}
            onListen={() => speakFr(step.fr)}
            onNext={next}
          >
            {outcome === 'wrong' && typed.trim() ? <QuietButton title="Ma phrase est juste aussi" onPress={() => setAccepted(true)} /> : null}
          </Result>
        </>
      ) : (
        <>
          <Field value={typed} onChange={setTyped} onSubmit={() => typed.trim() && setResult(compare(typed, step.fr))} multiline placeholder="Écrivez la phrase" />
          {hint > 0 && <Text style={s.hint}>{words.slice(0, hint * 2).join(' ').replace(/([’']) /g, '$1')}…</Text>}
          <Footer>
            <Button title="Comparer" disabled={!typed.trim()} onPress={() => setResult(compare(typed, step.fr))} />
            <Row>
              <QuietButton title="Indice" icon="bulb-outline" disabled={hint * 2 >= words.length - 2} onPress={() => setHint(hint + 1)} />
              <QuietButton title="Je ne sais pas" onPress={() => setResult(compare('', step.fr))} />
            </Row>
          </Footer>
        </>
      )}
    </>
  );
}

// A sentence of your own with a word of the day: using a word is what makes it yours.
export function SentenceStep({ step, api }: { step: Extract<LessonStep, { kind: 'sentence' }>; api: StepApi }) {
  const db = useSQLiteContext();
  const s = useStyles();
  const [card, setCard] = useState<ReviewCard | null>(null);
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const compact = useCompact();
  useEffect(() => {
    getReviewCard(db, step.cardId).then((c) => (c ? setCard(c) : api.next()), api.next);
  }, []);
  if (!card) return null;
  const word = shortLabel(card.fr);

  function check() {
    if (!card || done) return;
    const n = wordsOf(typed).length;
    if (!usesWord(typed, word)) return setNote(`Il manque « ${word} » dans votre phrase.`);
    if (n < MIN_SENTENCE_WORDS) return setNote(`Encore un peu : écrivez au moins ${MIN_SENTENCE_WORDS} mots.`);
    setNote(null);
    setDone(true);
    saveWriting(db, `word-${card.id}`, typed.trim(), n).catch(() => {});
    api.answer();
  }

  return (
    <>
      <Prompt icon="create" tag="Expression écrite">
        Écrivez une phrase sur votre vie avec ce mot
      </Prompt>
      <Card style={[s.center, compact && s.compact]}>
        <WordTitle fr={card.fr} size={compact ? 22 : 28} />
        <Text style={s.en}>{card.en}</Text>
      </Card>
      <Field
        value={typed}
        onChange={(v) => {
          setTyped(v);
          setNote(null);
        }}
        onSubmit={check}
        editable={!done}
        multiline
        placeholder="Par exemple : où, quand, avec qui ?"
      />
      {note && <Text style={s.hint}>{note}</Text>}
      {done ? (
        <>
          <Example card={card} />
          <Result outcome="correct" title="Bien joué !" detail="Relisez : accords, articles, accents. Puis comparez avec l’exemple." onNext={api.next}>
            <QuietButton title="Écouter ma phrase" icon="volume-medium" onPress={() => speakFr(typed)} />
          </Result>
        </>
      ) : (
        <Footer>
          <Button title="C’est écrit" disabled={!typed.trim()} onPress={check} />
          <QuietButton title="Passer" onPress={api.next} />
        </Footer>
      )}
    </>
  );
}

const useStyles = makeStyles((t) => ({
  center: { alignItems: 'center', gap: 8, paddingVertical: 18 },
  compact: { paddingVertical: 8, gap: 0 },
  sentence: { fontSize: 22, lineHeight: 32, fontWeight: '700', textAlign: 'center', color: t.colors.ink },
  source: { fontSize: 20, lineHeight: 28, fontWeight: '700', textAlign: 'center', color: t.colors.ink },
  en: { fontSize: 17, fontWeight: '500', textAlign: 'center', color: t.colors.muted },
  hints: { gap: 6 },
  hint: { fontSize: 17, lineHeight: 24, fontWeight: '700', textAlign: 'center', color: t.colors.amberText },
  bubble: { maxWidth: '92%', paddingVertical: 12, paddingHorizontal: 16, gap: 4, borderRadius: t.id === 'cahier' ? 12 : 22, borderWidth: t.card.borderWidth, borderColor: t.card.borderColor },
  theirs: { alignSelf: 'flex-start', backgroundColor: t.colors.card, borderBottomLeftRadius: 6, ...(t.card.boxShadow ? { boxShadow: t.card.boxShadow } : null) },
  mine: { alignSelf: 'flex-end', backgroundColor: t.skills.vocab.bg, borderBottomRightRadius: 6 },
  bubbleHead: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  who: { fontSize: 13, fontWeight: '700', color: t.id === 'cahier' ? t.colors.ink : t.colors.muted },
  bubbleText: { fontSize: 18, lineHeight: 26, fontWeight: '500', color: t.colors.ink },
  recording: { alignItems: 'center', gap: 6 },
  recordingText: { fontSize: 15, fontWeight: '500', textAlign: 'center' },
}));

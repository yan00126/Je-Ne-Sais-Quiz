import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { LISTENING, READING, type ComprehensionItem } from '../../data/comprehension';
import { STARTER_VOCAB } from '../../data/vocab';
import { compare, SENTENCE_PASS, wordsOf, type Comparison } from '../../lib/compare';
import { logMistake, markMistakeReviewed } from '../../lib/db';
import { seeded } from '../../lib/distractors';
import { evidence, glossText, type LessonStep } from '../../lib/lesson';
import { playbackFor } from '../../lib/level';
import { watchdogMs } from '../../lib/shadowing';
import { speakFr, speakScript, stopSpeech } from '../../lib/speech';
import { makeStyles, useTheme } from '../../theme/ThemeProvider';
import { Mimi } from '../Mimi';
import { Body, Button, Card, Footer, H2, QuietButton, Row, Sheet, textColor } from '../ui';
import { Field, nb, Options, Prompt, Result, sayWord, SourceLine, Waves, WordTitle, type Option, type StepApi } from './parts';

const DOCS = new Map<string, ComprehensionItem>([...LISTENING, ...READING].map((d) => [d.id, d]));
const VOCAB = new Map(STARTER_VOCAB.map((v) => [v.id, v]));

// Reads a document aloud. Some devices never report the end of speech, so a timer ends it too.
function useDocumentAudio(text: string) {
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const stop = () => {
    clearTimeout(timer.current);
    stopSpeech();
    setPlaying(false);
  };
  useEffect(() => () => {
    clearTimeout(timer.current);
    stopSpeech();
  }, []);
  function start(rate = 1) {
    stop();
    setPlaying(true);
    const end = () => {
      clearTimeout(timer.current);
      setPlaying(false);
    };
    timer.current = setTimeout(end, watchdogMs(text, rate));
    speakScript(text, { rate, onDone: end });
  }
  return { playing, start, stop };
}

// First listening: only the general idea. The bottom button says what to do next: listen, then go on.
export function ListenStep({ step, api }: { step: Extract<LessonStep, { kind: 'listen' }>; api: StepApi }) {
  const s = useStyles();
  const doc = DOCS.get(step.itemId)!;
  const playback = playbackFor(doc.level);
  const audio = useDocumentAudio(doc.text);
  const [plays, setPlays] = useState(0);
  const canPlay = !audio.playing && plays < playback.maxPlays;
  const listen = (rate: number) => {
    setPlays((n) => n + 1);
    audio.start(rate);
  };
  return (
    <>
      <Prompt icon="headset" tag={`Document audio · ${doc.level}`}>
        De quoi parle-t-on ? Écoutez l’idée générale
      </Prompt>
      <Card style={s.listen}>
        <Mimi size={128} mood="listen" moving={audio.playing} />
        <H2>{doc.title}</H2>
        <Waves playing={audio.playing} />
        <Text style={s.help}>
          {doc.level === 'B2'
            ? 'Une seule écoute, comme au TCF.'
            : plays === 0
              ? 'Qui parle ? À qui ? Pourquoi ?'
              : playback.maxPlays === Infinity
                ? 'Réécoutez autant que nécessaire.'
                : plays < playback.maxPlays
                  ? 'Vous pouvez réécouter une fois.'
                  : 'Vous êtes prêt pour les questions.'}
        </Text>
      </Card>
      <Footer>
        {plays === 0 ? (
          <Button title="Écouter" icon="play" onPress={() => listen(playback.defaultRate)} />
        ) : (
          <Button title={audio.playing ? 'Écoutez…' : 'Répondre aux questions'} disabled={audio.playing} onPress={api.next} />
        )}
        {plays > 0 && playback.slowOption && (
          <Row>
            <QuietButton title="Réécouter" icon="refresh" disabled={!canPlay} onPress={() => listen(playback.defaultRate)} />
            <QuietButton title={playback.defaultRate < 1 ? 'Plus vite' : 'Plus lentement'} icon="speedometer-outline" disabled={!canPlay} onPress={() => listen(playback.defaultRate < 1 ? 1 : 0.75)} />
          </Row>
        )}
      </Footer>
    </>
  );
}

// A question on a document, answered from memory first. The document is one tap away when it may be.
export function QuestionStep({ step, api }: { step: Extract<LessonStep, { kind: 'question' }>; api: StepApi }) {
  const db = useSQLiteContext();
  const s = useStyles();
  const doc = DOCS.get(step.itemId);
  const q = doc?.questions[step.question];
  const audio = useDocumentAudio(doc?.text ?? '');
  const [picked, setPicked] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const old = step.mistakeId !== undefined;
  const again = old || !!step.tries;
  const options = useMemo((): Option[] => {
    const list = (q?.choices ?? []).map((text, i) => ({ key: String(i), text, correct: i === q!.answer }));
    const rand = seeded(`${step.itemId}:${step.question}:${step.tries ?? 0}:${step.mistakeId ?? ''}`);
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }, [q]);
  // A question changed or removed by an update: nothing to ask.
  const missing = !doc || !q;
  useEffect(() => {
    if (missing) api.next();
  }, [missing]);
  if (!doc || !q) return null;

  const oral = step.skill === 'listening';
  const right = picked !== null && options.some((o) => o.key === picked && o.correct);
  const proof = evidence(doc.text, q.explanation);
  // The exam plays a document once: at B2 it is only played again for a question missed before.
  const mayListen = again || doc.level !== 'B2';

  function pick(o: Option) {
    if (picked !== null) return;
    audio.stop();
    setPicked(o.key);
    if (!o.correct && !again) logMistake(db, step.skill, step.itemId, step.question, Number(o.key)).catch(() => {});
    // Right on another day: the mistake is behind you.
    if (o.correct && old && !step.tries) markMistakeReviewed(db, step.mistakeId!).catch(() => {});
    api.answer(o.correct, q!.prompt);
  }

  return (
    <>
      <Prompt icon={oral ? 'headset' : 'book'} tag={old ? 'Question déjà manquée' : step.tries ? 'Encore une fois' : undefined}>
        {doc.title}
      </Prompt>
      <Card style={s.question}>
        <Text style={s.questionText}>{nb(q.prompt)}</Text>
      </Card>
      <Options options={options} picked={picked} onPick={pick} />
      {picked === null ? (
        <Footer>
          {oral ? (
            mayListen ? (
              <Button
                title={audio.playing ? 'Arrêter' : 'Réécouter le document'}
                icon={audio.playing ? 'stop' : 'play'}
                variant="outline"
                onPress={() => (audio.playing ? audio.stop() : audio.start(playbackFor(doc.level).defaultRate))}
              />
            ) : (
              <Text style={s.help}>Répondez de mémoire, comme au TCF.</Text>
            )
          ) : (
            <Button title="Relire le texte" icon="book-outline" variant="outline" onPress={() => setOpen(true)} />
          )}
        </Footer>
      ) : (
        <Result outcome={right ? 'correct' : 'wrong'} detail={right ? undefined : `Réponse : ${q.choices[q.answer]}`} onNext={api.next}>
          {q.explanation ? <Body>{q.explanation}</Body> : null}
          {!right && oral && proof ? <QuietButton title="Réécouter ce passage" icon="play" onPress={() => speakFr(proof, true)} /> : null}
          {!right && !oral ? <QuietButton title="Revoir dans le texte" icon="book-outline" onPress={() => setOpen(true)} /> : null}
        </Result>
      )}
      <Sheet visible={open} title={doc.title} onClose={() => setOpen(false)}>
        <DocText doc={doc} proof={picked !== null ? proof : null} />
      </Sheet>
    </>
  );
}

// A document's text with its credit; `proof` is the sentence with the answer, marked.
export function DocText({ doc, proof }: { doc: ComprehensionItem; proof?: string | null }) {
  const s = useStyles();
  const { text, source } = doc;
  const at = proof ? text.indexOf(proof) : -1;
  return (
    <>
      {source && <SourceLine source={source} />}
      {at < 0 ? (
        <Text style={s.text}>{text}</Text>
      ) : (
        <Text style={s.text}>
          {text.slice(0, at)}
          <Text style={s.proof}>{proof}</Text>
          {text.slice(at + proof!.length)}
        </Text>
      )}
    </>
  );
}

// Writing down one sentence of the document trains the ear on what is really said: small words, endings.
export function DictationStep({ step, api }: { step: Extract<LessonStep, { kind: 'dictation' }>; api: StepApi }) {
  const doc = DOCS.get(step.itemId);
  const [typed, setTyped] = useState('');
  const [result, setResult] = useState<Comparison | null>(null);
  const [open, setOpen] = useState(false);
  const count = wordsOf(step.sentence).length;
  useEffect(() => {
    speakFr(step.sentence);
    return stopSpeech;
  }, []);

  function check() {
    if (result) return;
    const c = compare(typed, step.sentence);
    setResult(c);
    api.answer(c.score >= SENTENCE_PASS, step.sentence);
  }

  const outcome = !result ? null : result.score === 1 && result.words.every((w) => w.mark === 'ok') ? 'correct' : result.score >= SENTENCE_PASS ? 'almost' : 'wrong';
  return (
    <>
      <Prompt icon="ear" tag="Dictée d’une phrase du document">
        Écrivez exactement ce que vous entendez
      </Prompt>
      <Row>
        <Button title="Écouter" icon="volume-medium" variant="outline" onPress={() => speakFr(step.sentence)} />
        <Button title="Ralenti" icon="play-back" variant="outline" onPress={() => speakFr(step.sentence, true)} />
      </Row>
      {result && outcome ? (
        <>
          <Marked result={result} typed={typed} />
          <Result outcome={outcome} detail={outcome === 'correct' ? undefined : `Mots justes : ${result.words.filter((w) => w.mark !== 'missing').length} sur ${count}`}
            onListen={() => speakFr(step.sentence)} onNext={api.next}>
            <QuietButton title="Lire tout le document" icon="document-text-outline" onPress={() => setOpen(true)} />
          </Result>
        </>
      ) : (
        <>
          <Field value={typed} onChange={setTyped} onSubmit={() => typed.trim() && check()} multiline placeholder={`${count} mots à écrire`} />
          <Footer>
            <Button title="Vérifier" disabled={!typed.trim()} onPress={check} />
            <QuietButton title="Je n’arrive pas à l’écrire" onPress={check} />
          </Footer>
        </>
      )}
      <Sheet visible={open} title={doc?.title ?? ''} onClose={() => setOpen(false)}>
        {doc && <DocText doc={doc} proof={step.sentence} />}
      </Sheet>
    </>
  );
}

// The model sentence with what was missed marked, and what was typed under it.
export function Marked({ result, typed, model }: { result: Comparison; typed: string; model?: string }) {
  const t = useTheme();
  const s = useStyles();
  const color = { ok: t.colors.ink, accent: textColor(t, t.colors.amber), missing: textColor(t, t.colors.red) };
  return (
    <Card style={{ gap: 12 }}>
      <View style={{ gap: 4 }}>
        <Text style={s.small}>{model ?? 'La phrase'}</Text>
        <Text style={s.model}>
          {result.words.map((w, i) => (
            <Text key={i} style={[s.modelWord, { color: color[w.mark] }, w.mark !== 'ok' && s.modelMark]}>
              {w.text}
            </Text>
          )).flatMap((node, i) => (/[’']$/.test(result.words[i].text) ? [node] : [node, ' ']))}
        </Text>
      </View>
      {typed.trim() ? (
        <View style={{ gap: 4 }}>
          <Text style={s.small}>Votre phrase</Text>
          <Text style={s.mine}>{typed.trim()}</Text>
        </View>
      ) : null}
    </Card>
  );
}

// The text, with the deck's words in it one tap from their meaning. Today's new words stand out.
export function ReadStep({ step, api, today }: { step: Extract<LessonStep, { kind: 'read' }>; api: StepApi; today: ReadonlySet<string> }) {
  const s = useStyles();
  const doc = DOCS.get(step.itemId)!;
  const parts = useMemo(() => glossText(doc, STARTER_VOCAB), [doc]);
  const [word, setWord] = useState<string | null>(null);
  const picked = word ? VOCAB.get(word) : undefined;
  return (
    <>
      <Prompt icon="book" tag={`Texte · ${doc.level}`}>
        Lisez une fois en entier, sans vous arrêter
      </Prompt>
      <Card>
        <H2>{doc.title}</H2>
        {doc.source && <SourceLine source={doc.source} />}
        <Text style={s.text}>
          {parts.map((p, i) =>
            p.id ? (
              <Text
                key={i}
                onPress={() => {
                  setWord(p.id!);
                  sayWord(VOCAB.get(p.id!)!);
                }}
                accessibilityRole="button"
                accessibilityHint="Affiche le sens"
                style={[s.gloss, today.has(p.id) && s.glossToday, word === p.id && s.glossOn]}
              >
                {p.text}
              </Text>
            ) : (
              p.text
            ),
          )}
        </Text>
      </Card>
      <Footer>
        {picked ? (
          <View style={s.meaning} accessibilityLiveRegion="polite">
            <WordTitle fr={picked.fr} size={21} />
            <Text style={s.meaningEn}>{picked.en}</Text>
          </View>
        ) : (
          <Text style={s.help}>Touchez un mot souligné pour voir son sens.</Text>
        )}
        <Button title="J’ai lu" onPress={api.next} />
      </Footer>
    </>
  );
}

const useStyles = makeStyles((t) => ({
  listen: { alignItems: 'center', gap: 6, paddingVertical: 20 },
  question: { flexGrow: 1, maxHeight: 200, minHeight: 72, justifyContent: 'center' },
  questionText: { fontSize: 21, lineHeight: 28, fontWeight: '700', textAlign: 'center', color: t.colors.ink },
  help: { fontSize: 15, lineHeight: 21, fontWeight: '500', textAlign: 'center', color: t.colors.muted },
  text: { fontSize: 18, lineHeight: 29, fontWeight: '500', color: t.colors.ink },
  proof: { fontSize: 18, fontWeight: '700', color: t.colors.ink, backgroundColor: t.id === 'cahier' ? t.colors.soft : t.skills.reading.bg },
  gloss: { fontSize: 18, textDecorationLine: 'underline', textDecorationStyle: 'dotted', textDecorationColor: t.colors.muted },
  glossToday: { fontWeight: '800', color: t.colors.onSoft, textDecorationColor: t.colors.accent },
  glossOn: { backgroundColor: t.colors.soft },
  meaning: { alignItems: 'center', gap: 2, paddingBottom: 2 },
  meaningEn: { fontSize: 16, fontWeight: '500', textAlign: 'center', color: t.colors.muted },
  small: { fontSize: 13, fontWeight: '700', color: t.colors.muted },
  model: { fontSize: 20, lineHeight: 30 },
  modelWord: { fontSize: 20, fontWeight: '500' },
  modelMark: { fontWeight: '800', textDecorationLine: 'underline' },
  mine: { fontSize: 17, lineHeight: 25, fontWeight: '500', color: t.colors.muted },
}));

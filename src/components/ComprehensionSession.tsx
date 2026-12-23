import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Text, View } from 'react-native';
import type { ComprehensionItem } from '../data/comprehension';
import { getLevelState, logAttempt, pickNextItem } from '../lib/db';
import type { LessonStep } from '../lib/lesson';
import { LEVELS, nextLevel, PROMOTE_AT, WINDOW, type LevelState } from '../lib/level';
import { stopSpeech } from '../lib/speech';
import { useStudyTimer } from '../lib/useStudyTimer';
import { makeStyles } from '../theme/ThemeProvider';
import { DocText, ListenStep, QuestionStep, ReadStep } from './lesson/DocSteps';
import type { StepApi } from './lesson/parts';
import { Mimi } from './Mimi';
import { Bar, Body, Button, Card, Footer, H1, H2, Screen } from './ui';

const NO_WORDS: ReadonlySet<string> = new Set();

// One document after another, with the same pages as in the daily lesson: listen or read, then one question
// per page, then the score. `header` goes above the document, e.g. the listening mode switcher.
export function ComprehensionSession({ skill, items, header }: { skill: 'listening' | 'reading'; items: ComprehensionItem[]; header?: ReactNode }) {
  const db = useSQLiteContext();
  useStudyTimer(skill);
  const [item, setItem] = useState<ComprehensionItem | null>(null);
  const [error, setError] = useState(false);
  // 0: the document. 1 to n: its questions. n + 1: the result.
  const [page, setPage] = useState(0);
  const [round, setRound] = useState(0);
  const score = useRef(0);
  const answered = useRef(false);
  // Listening only: documents come from your current level, which moves with your results.
  const adaptive = skill === 'listening';
  const [level, setLevel] = useState<LevelState | null>(null);
  const [change, setChange] = useState<'up' | 'down' | null>(null);

  async function load() {
    setError(false);
    try {
      let pool = items;
      if (adaptive) {
        const state = await getLevelState(db, skill, items);
        setLevel(state);
        pool = items.filter((i) => i.level === state.level);
      }
      setItem(await pickNextItem(db, skill, pool));
      score.current = 0;
      answered.current = false;
      setChange(null);
      setPage(0);
      setRound((n) => n + 1);
    } catch {
      setError(true);
    }
  }

  useEffect(() => {
    void load();
    return stopSpeech;
  }, []);

  const total = item?.questions.length ?? 0;

  async function finish() {
    await logAttempt(db, skill, item!.id, score.current, total);
    if (!adaptive || !level) return;
    const after = await getLevelState(db, skill, items);
    if (after.level !== level.level) setChange(LEVELS.indexOf(after.level) > LEVELS.indexOf(level.level) ? 'up' : 'down');
    setLevel(after);
  }

  const api = useMemo(
    (): StepApi => ({
      answer: (right) => {
        if (answered.current) return;
        answered.current = true;
        if (right) score.current++;
        if (page === total) finish().catch(() => {});
      },
      next: () => {
        answered.current = false;
        stopSpeech();
        setPage(page + 1);
      },
    }),
    [page, item, level],
  );
  const step = useMemo((): LessonStep | null => {
    if (!item || page > total) return null;
    if (page > 0) return { stage: 'understand', kind: 'question', skill, itemId: item.id, question: page - 1 };
    return { stage: 'understand', kind: adaptive ? 'listen' : 'read', itemId: item.id };
  }, [item, page]);

  if (error) {
    return (
      <Screen footer={<Button title="Réessayer" onPress={load} />}>
        {header}
        <Body>Le document n’a pas pu être chargé.</Body>
      </Screen>
    );
  }
  if (!item) return null;

  return (
    <Screen key={`${round}-${page}`}>
      {page === 0 && header}
      {page > 0 && page <= total && <Progress page={page} total={total} />}
      {step?.kind === 'listen' && <ListenStep step={step} api={api} />}
      {step?.kind === 'read' && <ReadStep step={step} api={api} today={NO_WORDS} />}
      {step?.kind === 'question' && <QuestionStep step={step} api={api} />}
      {page > total && (
        <>
          <View style={{ alignItems: 'center', gap: 8 }}>
            <Mimi size={96} mood={score.current === total ? 'cheer' : 'happy'} />
            <H1>
              {score.current} sur {total}
            </H1>
            {change === 'up' && <Body>Bravo ! Vous passez au niveau {level?.level}.</Body>}
            {change === 'down' && <Body>On revient au niveau {level?.level} pour consolider, puis vous remonterez.</Body>}
          </View>
          {level && change === null && <LevelProgress state={level} />}
          <Card>
            <H2>{adaptive ? 'Ce que vous avez entendu' : item.title}</H2>
            <DocText text={item.text} />
          </Card>
          <Footer>
            <Button title="Document suivant" onPress={load} />
          </Footer>
        </>
      )}
    </Screen>
  );
}

function Progress({ page, total }: { page: number; total: number }) {
  const s = useStyles();
  return (
    <View style={{ gap: 6 }}>
      <Text style={s.count}>
        Question {page} sur {total}
      </Text>
      <Bar pct={(100 * (page - 1)) / total} />
    </View>
  );
}

function LevelProgress({ state }: { state: LevelState }) {
  const next = nextLevel(state.level);
  const pct = state.accuracy === null ? null : Math.round(state.accuracy * 100);
  const goal = Math.round(PROMOTE_AT * 100);
  const left = WINDOW - state.recent.length;
  return (
    <Card>
      <Body muted>
        {!next
          ? 'Vous êtes au niveau le plus élevé.'
          : left > 0
            ? `Encore ${left} document${left > 1 ? 's' : ''} au niveau ${state.level} avant de viser le ${next}.`
            : `Il faut ${goal} % de bonnes réponses sur ${WINDOW} documents pour passer au ${next}.`}
        {pct !== null && ` Vous êtes à ${pct} %.`}
      </Body>
      {next && pct !== null && <Bar pct={(100 * pct) / goal} />}
    </Card>
  );
}

const useStyles = makeStyles((t) => ({
  count: { fontSize: 14, fontWeight: '700', color: t.colors.muted },
}));

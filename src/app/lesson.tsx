import { router, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Platform, View } from 'react-native';
import { DictationStep, ListenStep, QuestionStep, ReadStep } from '../components/lesson/DocSteps';
import { RepeatStep, RespondStep, SentenceStep, TranslateStep } from '../components/lesson/ExpressSteps';
import { DrillStep, RuleStep } from '../components/lesson/GrammarSteps';
import { LessonHeader } from '../components/lesson/LessonHeader';
import type { StepApi } from '../components/lesson/parts';
import { DoneStep, IntroStep } from '../components/lesson/StageSteps';
import { LearnStep, WordStep } from '../components/lesson/WordSteps';
import { Mimi } from '../components/Mimi';
import { Body, Button, Card, Screen } from '../components/ui';
import { logAttempt, type Skill } from '../lib/db';
import { advance, currentStep, dropWord, isLastQuestion, skipSpeaking, type Lesson, type LessonStep } from '../lib/lesson';
import { createLesson, loadLesson, saveLesson } from '../lib/lessonStore';
import { stopSpeech } from '../lib/speech';
import { IDLE_MS } from '../lib/stats';
import { useStudyTimer } from '../lib/useStudyTimer';

const SKILL: Record<LessonStep['kind'], Skill> = {
  intro: 'vocab', word: 'vocab', learn: 'vocab', check: 'vocab', recall: 'vocab', done: 'vocab',
  rule: 'writing', drill: 'writing', translate: 'writing', sentence: 'writing',
  listen: 'listening', dictation: 'listening', read: 'reading', question: 'reading',
  repeat: 'speaking', respond: 'speaking',
};

// The guided lesson, full screen: one step at a time, from the first review to the summary.
// Every answer is saved at once, so leaving and coming back resumes at the next step.
export default function LessonScreen() {
  const db = useSQLiteContext();
  // Web only, for the fold check: /lesson?step=listen opens a lesson at its first step of that kind, unsaved.
  const params = useLocalSearchParams<{ step?: string }>();
  const preview = Platform.OS === 'web' ? params.step : undefined;
  // `lesson` is where the learner is; `shown` is the step on screen, which stays while its result is read.
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [shown, setShown] = useState<{ step: LessonStep; key: number } | null>(null);
  const [error, setError] = useState(false);
  const latest = useRef<Lesson | null>(null);
  const onScreen = useRef(0);
  const answered = useRef(false);
  const lastTick = useRef(Date.now());

  // A pause longer than IDLE_MS on one step is not work: only that much of it counts.
  function update(changed: Lesson) {
    const now = Date.now();
    const next = { ...changed, spent: (changed.spent ?? 0) + Math.min(now - lastTick.current, IDLE_MS) / 1000 };
    lastTick.current = now;
    latest.current = next;
    setLesson(next);
    if (!preview) saveLesson(db, next).catch(() => {});
  }

  function show() {
    const l = latest.current!;
    answered.current = false;
    stopSpeech();
    const step = currentStep(l);
    if (step.kind === 'done' && l.finishedAt === null) update({ ...l, finishedAt: Date.now() });
    setShown({ step, key: ++onScreen.current });
  }

  async function open() {
    setError(false);
    try {
      const saved = preview ? null : await loadLesson(db);
      let l = saved && saved.finishedAt === null ? saved : await createLesson(db, (saved?.number ?? 0) + 1);
      if (preview) l = { ...l, index: Math.max(0, l.steps.findIndex((s) => s.kind === preview)) };
      update(l);
      show();
    } catch {
      setError(true);
    }
  }
  useEffect(() => {
    void open();
    return stopSpeech;
  }, []);

  const api = useMemo((): StepApi => {
    // A late or double tap on a step that is no longer on screen does nothing.
    const stale = () => shown?.key !== onScreen.current;
    const answer: StepApi['answer'] = (right, label) => {
      if (answered.current || !latest.current || stale()) return;
      answered.current = true;
      const before = latest.current;
      const step = currentStep(before);
      const next = advance(before, right, label);
      // A document counts as one attempt, with the score of its first tries: it drives the level.
      if (!preview && step.kind === 'question' && step.mistakeId === undefined && !step.tries && isLastQuestion(before, step.itemId)) {
        const d = next.docs[step.itemId];
        logAttempt(db, step.skill, step.itemId, d.right, d.total).catch(() => {});
      }
      update(next);
    };
    return {
      answer,
      next: () => {
        if (stale()) return;
        answer();
        show();
      },
    };
  }, [db, shown?.key]);

  function close() {
    stopSpeech();
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  function skipTalking() {
    update(skipSpeaking(latest.current!));
    show();
  }

  const step = shown?.step;
  const skill = !step ? 'vocab' : step.kind === 'question' ? step.skill : SKILL[step.kind];
  useStudyTimer(skill);

  const today = useMemo(() => new Set(lesson?.steps.flatMap((s) => (s.kind === 'learn' ? [s.cardId] : [])) ?? []), [lesson?.steps]);

  if (error) {
    return (
      <Screen footer={<Button title="Réessayer" onPress={open} />}>
        <View style={{ height: 60 }} />
        <Card style={{ alignItems: 'center' }}>
          <Mimi size={96} />
          <Body>La leçon n’a pas pu être préparée. Vos progrès sont intacts.</Body>
        </Card>
      </Screen>
    );
  }
  if (!lesson || !shown || !step) return null;

  const minutes = Math.max(1, Math.round((lesson.spent ?? 0) / 60));
  const lastTurn = !lesson.steps.some((s, i) => i > lesson.index && s.kind === 'respond');
  return (
    <Screen key={shown.key} header={<LessonHeader lesson={lesson} onClose={close} />}>
      <Enter>
        {step.kind === 'intro' && <IntroStep lesson={lesson} stage={step.stage} onNext={api.next} />}
        {step.kind === 'learn' && (
          <LearnStep
            step={step}
            api={api}
            onKnown={(id) => {
              update(dropWord(latest.current!, id));
              api.next();
            }}
          />
        )}
        {(step.kind === 'word' || step.kind === 'check' || step.kind === 'recall') && <WordStep step={step} api={api} />}
        {step.kind === 'rule' && <RuleStep step={step} api={api} />}
        {step.kind === 'drill' && <DrillStep step={step} api={api} />}
        {step.kind === 'listen' && <ListenStep step={step} api={api} />}
        {step.kind === 'question' && <QuestionStep step={step} api={api} />}
        {step.kind === 'dictation' && <DictationStep step={step} api={api} />}
        {step.kind === 'read' && <ReadStep step={step} api={api} today={today} />}
        {step.kind === 'repeat' && <RepeatStep step={step} api={api} onSkip={skipTalking} />}
        {step.kind === 'respond' && <RespondStep step={step} api={api} onSkip={skipTalking} last={lastTurn} />}
        {step.kind === 'translate' && <TranslateStep step={step} api={api} />}
        {step.kind === 'sentence' && <SentenceStep step={step} api={api} />}
        {step.kind === 'done' && <DoneStep lesson={lesson} minutes={minutes} onClose={close} />}
      </Enter>
    </Screen>
  );
}

// Each step slides in a little from the right: the lesson moves forward.
function Enter({ children }: { children: React.ReactNode }) {
  const x = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(x, { toValue: 1, duration: 220, useNativeDriver: true }).start();
  }, [x]);
  return <Animated.View style={{ gap: 16, opacity: x, transform: [{ translateX: x.interpolate({ inputRange: [0, 1], outputRange: [28, 0] }) }] }}>{children}</Animated.View>;
}

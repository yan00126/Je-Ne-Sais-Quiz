import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Mimi } from '../../components/Mimi';
import { Today, type Extra, type TodayData } from '../../components/Today';
import { Body, Button, Card, Screen } from '../../components/ui';
import { LISTENING, READING } from '../../data/comprehension';
import { getActiveDays, getLevelState, getStudyQueue } from '../../lib/db';
import { createLesson, loadLesson } from '../../lib/lessonStore';
import { examTaskOfDay } from '../../lib/plan';
import { streak } from '../../lib/stats';

const TITLES = new Map([...LISTENING, ...READING].map((d) => [d.id, d.title]));

export default function TodayScreen() {
  const db = useSQLiteContext();
  const [data, setData] = useState<TodayData | null>(null);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setError(false);
    try {
      const saved = await loadLesson(db);
      const lesson = saved ?? (await createLesson(db));
      const now = Date.now();
      const [days, queue, level] = await Promise.all([getActiveDays(db), getStudyQueue(db), getLevelState(db, 'listening', LISTENING)]);
      const exam = examTaskOfDay(new Date(now));
      const due = queue.length;
      const extras: Extra[] = [
        exam === 'writing'
          ? { title: 'Tâche d’expression écrite', detail: 'Une vraie tâche du TCF, avec minuterie', icon: 'create-outline', href: '/practice/writing' }
          : { title: 'Tâche d’expression orale', detail: 'Une vraie tâche du TCF, enregistrée', icon: 'mic-outline', href: '/practice/speaking' },
        ...(due > 0
          ? [{ title: 'Réviser plus de mots', detail: `${due} mot${due > 1 ? 's' : ''} à revoir`, icon: 'albums-outline', href: '/practice/cards' } as const]
          : []),
      ];
      setData({
        lesson,
        started: saved !== null,
        titles: lesson.steps.flatMap((s) => (s.kind === 'listen' || s.kind === 'read' ? [TITLES.get(s.itemId) ?? ''] : [])),
        streak: streak(days, now),
        level: level.level,
        extras,
      });
    } catch {
      setError(true);
    }
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  if (error && !data) {
    return (
      <Screen footer={<Button title="Réessayer" onPress={load} />}>
        <Card style={{ alignItems: 'center', marginTop: 80 }}>
          <Mimi size={96} />
          <Body>La leçon n’a pas pu être préparée. Vos progrès sont intacts.</Body>
        </Card>
      </Screen>
    );
  }
  return data && <Today {...data} />;
}

import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { TodayBonbon, TodayCahier, TodayMetro, type TodayData } from '../../components/TodayViews';
import { LISTENING } from '../../data/comprehension';
import { getActiveDays, getDailyVocab, getLevelState, getTodayCounts } from '../../lib/db';
import { stepProgress, todaysPlan } from '../../lib/plan';
import { streak } from '../../lib/stats';
import { useTheme } from '../../theme/ThemeProvider';

// « 12h20 », the French way of writing a time of day.
function backAt(ms: number) {
  const d = new Date(ms);
  return `${d.getHours()}h${String(d.getMinutes()).padStart(2, '0')}`;
}

export default function Today() {
  const db = useSQLiteContext();
  const theme = useTheme();
  const [data, setData] = useState<TodayData | null>(null);

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const vocab = await getDailyVocab(db);
        const vocabLeft = vocab.left;
        const counts = await getTodayCounts(db);
        const now = new Date();
        const plan = todaysPlan(now);
        const steps = plan.map((step) => {
          const p = stepProgress(step, counts, vocabLeft);
          if (step.id === 'vocab') {
            // The bar fills with the share of today's cards reviewed; nothing due today counts as done.
            const target = Math.max(vocab.total, 1);
            const n = vocab.total ? vocab.total - vocab.left : 1;
            const count = `${vocabLeft} carte${vocabLeft > 1 ? 's' : ''}`;
            if (vocab.waitUntil === null) return { step, done: p.done, label: p.label, count, n, target };
            // Every card left waits for its second try (at most a minute): say when it is back.
            const back = `Retour à ${backAt(vocab.waitUntil)}`;
            return { step: { ...step, short: back }, done: p.done, label: `${p.label}, ${back.toLowerCase()}`, count, n, target };
          }
          const n = Math.min(counts[step.id] ?? 0, step.target);
          return { step, done: p.done, label: p.label, count: p.label, n, target: step.target };
        });
        const level = (await getLevelState(db, 'listening', LISTENING).catch(() => null))?.level ?? null;
        setData({
          steps,
          minutes: plan.reduce((sum, s) => sum + s.minutes, 0),
          streak: streak(await getActiveDays(db), now.getTime()),
          level,
          now,
        });
      })();
    }, [db]),
  );

  if (!data) return null;
  if (theme.id === 'cahier') return <TodayCahier {...data} />;
  if (theme.id === 'metro') return <TodayMetro {...data} />;
  return <TodayBonbon {...data} />;
}

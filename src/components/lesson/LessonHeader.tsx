import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useRef } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { minutesLeft, stageProgress, type Lesson } from '../../lib/lesson';
import { makeStyles, useTheme } from '../../theme/ThemeProvider';
import { tap } from '../ui';
import { STAGE_LOOK } from './stages';

// Always on screen during the lesson: the way out, how far along each stage is, and the time left.
export function LessonHeader({ lesson, onClose }: { lesson: Lesson; onClose: () => void }) {
  const t = useTheme();
  const s = useStyles();
  const top = useSafeAreaInsets().top;
  const stages = stageProgress(lesson);
  const step = lesson.steps[Math.min(lesson.index, lesson.steps.length - 1)];
  const total = stages.reduce((n, x) => n + x.total, 0);
  const done = stages.reduce((n, x) => n + x.done, 0);
  return (
    <View style={[s.header, { paddingTop: top + 8 }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Quitter la leçon"
        accessibilityHint="Votre progression est enregistrée"
        hitSlop={10}
        onPress={() => {
          tap();
          onClose();
        }}
        style={({ pressed }) => [s.close, pressed && { opacity: 0.5 }]}
      >
        <Ionicons name="close" size={26} color={t.colors.muted} />
      </Pressable>
      <View style={s.bars} accessible accessibilityRole="progressbar" accessibilityLabel={`${STAGE_LOOK[step.stage].title}`} accessibilityValue={{ min: 0, max: total, now: done }}>
        {stages.map((x) => (
          <Segment key={x.stage} share={x.done / x.total} current={x.stage === step.stage} />
        ))}
      </View>
      <Text style={s.time}>{minutesLeft(lesson)} min</Text>
    </View>
  );
}

function Segment({ share, current }: { share: number; current: boolean }) {
  const t = useTheme();
  const s = useStyles();
  const width = useRef(new Animated.Value(share)).current;
  useEffect(() => {
    Animated.timing(width, { toValue: share, duration: 350, useNativeDriver: false }).start();
  }, [share, width]);
  return (
    <View style={[s.segment, { flexGrow: current ? 2.2 : 1 }]}>
      <Animated.View style={[s.fill, { backgroundColor: share >= 1 ? t.colors.green : t.colors.accent, width: width.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'], extrapolate: 'clamp' }) }]} />
    </View>
  );
}

const useStyles = makeStyles((t) => ({
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, paddingBottom: 8 },
  close: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  bars: { flex: 1, flexDirection: 'row', gap: 5 },
  segment: { flexBasis: 0, height: 12, borderRadius: t.id === 'cahier' ? 0 : 99, overflow: 'hidden', backgroundColor: t.colors.track, borderWidth: t.id === 'cahier' ? 2 : 0, borderColor: t.colors.ink },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: t.id === 'cahier' ? 0 : 99 },
  time: { minWidth: 48, textAlign: 'right', fontSize: 14, fontWeight: '700', color: t.colors.muted },
}));

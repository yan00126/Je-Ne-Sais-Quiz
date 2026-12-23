import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { minutesLeft, stageMinutes, stageProgress, type Lesson } from '../lib/lesson';
import type { Level } from '../lib/level';
import { makeStyles, useTheme } from '../theme/ThemeProvider';
import { stageDetail } from './lesson/StageSteps';
import { STAGE_LOOK, type IconName } from './lesson/stages';
import { Mimi } from './Mimi';
import { BottomBar, Button, GridPaper, tap } from './ui';

export type Extra = { title: string; detail: string; icon: IconName; href: Href };
export type TodayData = {
  lesson: Lesson; // today's lesson: saved, or prepared but not started
  started: boolean;
  titles: string[]; // of the two documents
  streak: number;
  level: Level | null;
  extras: Extra[]; // once the lesson is done
};

function go(href: Href) {
  tap();
  router.push(href);
}

// The home page answers one question: what do I do now? The lesson, its five stages as a path, one button.
export function Today({ lesson, started, titles, streak, level, extras }: TodayData) {
  const t = useTheme();
  const s = useStyles();
  const top = useSafeAreaInsets().top;
  const done = lesson.finishedAt !== null;
  const stages = stageProgress(lesson);
  const current = done ? -1 : started ? stages.findIndex((x) => x.done < x.total) : 0;
  return (
    <View style={{ flex: 1, backgroundColor: t.colors.bg }}>
      {t.id === 'cahier' && <GridPaper />}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={[s.page, { paddingTop: top + 16 }]}>
        <View style={s.hello}>
          <Mimi size={68} mood={done ? 'cheer' : 'happy'} />
          <View style={{ flex: 1 }}>
            <Text style={s.title}>{done ? 'Bravo Felix !' : 'Salut Felix !'}</Text>
            <Text style={s.sub}>
              {done
                ? 'Votre leçon du jour est faite.'
                : started
                  ? `Encore ${minutesLeft(lesson)} min et c’est fait.`
                  : `Votre leçon est prête : ${minutesLeft(lesson)} min.`}
            </Text>
          </View>
        </View>

        <View style={s.chips}>
          <View style={s.chip}>
            <Ionicons name="flame" size={16} color={t.id === 'cahier' ? t.colors.ink : t.skills.speaking.color} />
            <Text style={s.chipText}>{streak > 0 ? `${streak} jour${streak > 1 ? 's' : ''} de suite` : 'Votre série commence aujourd’hui'}</Text>
          </View>
          {level && (
            <View style={s.chip}>
              <Ionicons name="trending-up" size={16} color={t.id === 'cahier' ? t.colors.ink : t.colors.accentText} />
              <Text style={s.chipText}>Niveau {level}</Text>
            </View>
          )}
        </View>

        <View style={s.card}>
          {stages.map((x, i) => {
            const look = STAGE_LOOK[x.stage];
            const skill = t.skills[look.skill];
            const finished = x.done >= x.total;
            const isNow = i === current;
            const last = i === stages.length - 1;
            return (
              <View key={x.stage} style={s.stage}>
                <View style={s.rail}>
                  <View
                    style={[
                      s.dot,
                      { backgroundColor: finished ? t.colors.green : skill.bg },
                      isNow && { borderColor: t.id === 'cahier' ? t.colors.ink : t.colors.accent, borderWidth: 3 },
                    ]}
                  >
                    <Ionicons name={finished ? 'checkmark' : look.icon} size={20} color={t.id === 'cahier' ? t.colors.ink : finished ? '#FFFFFF' : skill.color} />
                  </View>
                  {!last && <View style={[s.line, finished && { backgroundColor: t.colors.green }]} />}
                </View>
                <View style={[s.stageText, last && { paddingBottom: 0 }]}>
                  <View style={s.stageHead}>
                    <Text style={s.stageTitle}>{look.title}</Text>
                    <Text style={s.stageTime}>{finished ? 'Fait' : `${stageMinutes(lesson, x.stage)} min`}</Text>
                  </View>
                  <Text style={s.stageDetail} numberOfLines={2}>
                    {stageDetail(lesson, x.stage, titles)}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>

        {done && extras.length > 0 && (
          <View style={{ gap: 10 }}>
            <Text style={s.section}>Encore un peu de temps ?</Text>
            {extras.map((x) => (
              <Pressable key={x.title} accessibilityRole="button" onPress={() => go(x.href)} style={({ pressed }) => [s.extra, pressed && { opacity: 0.8 }]}>
                <View style={s.extraIcon}>
                  <Ionicons name={x.icon} size={22} color={t.id === 'cahier' ? t.colors.ink : t.colors.accentText} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.stageTitle}>{x.title}</Text>
                  <Text style={s.stageDetail}>{x.detail}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={t.colors.muted} />
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
      <BottomBar plain>
        <Button
          title={done ? 'Faire une autre leçon' : started ? 'Continuer la leçon' : 'Commencer la leçon'}
          variant={done ? 'outline' : 'solid'}
          onPress={() => router.push('/lesson')}
        />
      </BottomBar>
    </View>
  );
}

const useStyles = makeStyles((t) => {
  const brutal = t.button === 'brutal';
  return {
    page: { flexGrow: 1, paddingHorizontal: 20, paddingBottom: 12, gap: 16 },
    hello: { flexDirection: 'row', alignItems: 'center', gap: 14 },
    title: { fontFamily: 'head', fontWeight: '800', fontSize: t.headUpper ? 24 : 28, lineHeight: 33, color: t.colors.ink },
    sub: { fontSize: 16, lineHeight: 22, fontWeight: '700', color: t.colors.muted },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: {
      flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 7, backgroundColor: t.colors.card, borderRadius: brutal ? 8 : 999,
      borderWidth: brutal ? 2 : 1.5, borderColor: t.colors.border,
    },
    chipText: { fontSize: 14, fontWeight: '700', color: t.colors.ink },
    card: {
      backgroundColor: t.colors.card, borderRadius: t.radius.card, padding: 18, borderWidth: t.card.borderWidth, borderColor: t.card.borderColor,
      ...(t.card.boxShadow ? { boxShadow: t.card.boxShadow } : null),
    },
    stage: { flexDirection: 'row', gap: 14 },
    rail: { alignItems: 'center', width: 44 },
    dot: { width: 44, height: 44, borderRadius: brutal ? 10 : 22, alignItems: 'center', justifyContent: 'center', borderWidth: brutal ? 2 : 0, borderColor: t.colors.ink },
    line: { flexGrow: 1, width: 4, minHeight: 10, marginVertical: 4, borderRadius: 2, backgroundColor: brutal ? t.colors.ink : t.colors.track },
    stageText: { flex: 1, paddingBottom: 16, paddingTop: 1 },
    stageHead: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 },
    stageTitle: { fontFamily: brutal ? 'body' : 'head', fontWeight: '700', fontSize: 18, lineHeight: 23, color: t.colors.ink },
    stageTime: { fontSize: 14, fontWeight: '700', color: t.colors.muted },
    stageDetail: { fontSize: 14, lineHeight: 19, fontWeight: '500', color: t.colors.muted },
    section: { fontFamily: brutal ? 'body' : 'head', fontWeight: '700', fontSize: 19, color: t.colors.ink },
    extra: {
      flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, backgroundColor: t.colors.card, borderRadius: brutal ? t.radius.card : 22,
      borderWidth: brutal ? 2.5 : 1.5, borderColor: t.colors.border,
    },
    extraIcon: { width: 44, height: 44, borderRadius: brutal ? 10 : 22, alignItems: 'center', justifyContent: 'center', backgroundColor: t.colors.soft },
  };
});

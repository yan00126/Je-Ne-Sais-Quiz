import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { useState, type ComponentProps } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { autoNextEnabled, setAutoNextEnabled } from '../lib/autoNext';
import type { Skill } from '../lib/db';
import { setSoundEnabled, soundEnabled } from '../lib/feedback';
import { formatMinutes, type Day, type WordTiers } from '../lib/stats';
import { makeStyles, useTheme } from '../theme/ThemeProvider';
import { StudyTimeCard, WordsCard } from './StatsCards';
import { Card, H1, H2, Screen, Sheet, tap } from './ui';

// One row per TCF skill: time spent, its share of the four, and how it went.
export type SkillRow = { skill: Skill; title: string; minutes: number; share: number; attempts: number; accuracy: number | null };

export type ProgressData = {
  days: Day[];
  streak: number;
  tracking: boolean;
  skills: SkillRow[];
  tiers: WordTiers;
  newWords: number;
  due: number;
};

type IconName = ComponentProps<typeof Ionicons>['name'];
const SKILL_ICON: Record<Skill, IconName> = {
  vocab: 'albums-outline',
  listening: 'headset-outline',
  reading: 'book-outline',
  writing: 'create-outline',
  speaking: 'mic-outline',
};

// What the skill row says about results: accuracy for the graded skills, otherwise how many were done.
const result = (r: SkillRow) =>
  r.accuracy !== null ? `${r.accuracy} % juste` : r.attempts > 0 ? `${r.attempts} exercice${r.attempts > 1 ? 's' : ''}` : 'Pas encore commencé';

function go(href: Href) {
  tap();
  router.push(href);
}

// Looks back only: how much, how regularly, on what. What there is to do is on Aujourd'hui and Pratique.
export function ProgressView(d: ProgressData) {
  const t = useTheme();
  const s = useStyles();
  const top = useSafeAreaInsets().top; // no header bar on this page
  const [settings, setSettings] = useState(false);
  const numbers = [
    { v: formatMinutes(d.days.at(-1)?.minutes ?? 0), l: 'aujourd’hui' },
    { v: `${d.streak} jour${d.streak > 1 ? 's' : ''}`, l: 'de suite' },
    { v: formatMinutes(d.days.reduce((sum, x) => sum + x.minutes, 0)), l: 'sur 7 jours' },
  ];
  return (
    <Screen>
      <View style={[s.head, { marginTop: top }]}>
        <View style={{ flex: 1 }}>
          <H1>Vos progrès</H1>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Réglages"
          hitSlop={8}
          onPress={() => {
            tap();
            setSettings(true);
          }}
          style={({ pressed }) => [s.gear, pressed && { opacity: 0.7 }]}
        >
          <Ionicons name="settings-outline" size={22} color={t.colors.ink} />
        </Pressable>
      </View>

      <View style={s.hero}>
        {numbers.map((x) => (
          <View key={x.l} style={{ flex: 1, alignItems: 'center' }}>
            <Text style={s.heroValue} numberOfLines={1} adjustsFontSizeToFit>
              {x.v}
            </Text>
            <Text style={s.heroLabel}>{x.l}</Text>
          </View>
        ))}
      </View>

      <StudyTimeCard days={d.days} tracking={d.tracking} title="Votre semaine" />

      <Card style={{ gap: 14 }}>
        <View>
          <H2>Vos 4 épreuves</H2>
          <Text style={s.small}>Au TCF, elles comptent autant : visez environ 25 % du temps pour chacune.</Text>
        </View>
        {d.skills.map((r) => {
          const look = t.skills[r.skill];
          return (
            <View key={r.skill} style={s.skill}>
              <View style={[s.tile, { backgroundColor: look.bg }]}>
                <Ionicons name={SKILL_ICON[r.skill]} size={20} color={look.icon} />
              </View>
              <View style={{ flex: 1, gap: 6 }}>
                <View style={s.skillHead}>
                  <Text style={s.skillTitle} numberOfLines={1}>
                    {r.title}
                  </Text>
                  <Text style={s.skillTime}>{formatMinutes(r.minutes)}</Text>
                </View>
                <View style={s.track}>
                  {r.share > 0 && <View style={[s.fill, { width: `${r.share}%`, backgroundColor: look.color }]} />}
                  <View style={s.quarter} />
                </View>
                <Text style={s.small}>
                  {r.share} % du temps · {result(r)}
                </Text>
              </View>
            </View>
          );
        })}
      </Card>

      <WordsCard tiers={d.tiers} newThisWeek={d.newWords} due={d.due} />

      <View style={s.list}>
        <LinkRow icon="mic-circle-outline" title="Mes enregistrements" detail="Réécoutez-vous et entendez le chemin parcouru" onPress={() => go('/recordings')} first />
      </View>

      <Settings visible={settings} onClose={() => setSettings(false)} />
    </Screen>
  );
}

function LinkRow({ icon, title, detail, onPress, first }: { icon: IconName; title: string; detail: string; onPress: () => void; first?: boolean }) {
  const t = useTheme();
  const s = useStyles();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [s.row, !first && s.sep, pressed && { backgroundColor: t.colors.soft }]}>
      <RowText icon={icon} title={title} detail={detail} />
      <Ionicons name="chevron-forward" size={20} color={t.colors.muted} />
    </Pressable>
  );
}

function SwitchRow({ icon, title, detail, on, onChange }: { icon: IconName; title: string; detail: string; on: boolean; onChange: (on: boolean) => void }) {
  const t = useTheme();
  const s = useStyles();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: on }}
      onPress={() => {
        tap();
        onChange(!on);
      }}
      style={({ pressed }) => [s.row, s.sep, pressed && { backgroundColor: t.colors.soft }]}
    >
      <RowText icon={icon} title={title} detail={detail} />
      <Ionicons name={on ? 'checkbox' : 'square-outline'} size={24} color={on ? t.colors.accentText : t.colors.muted} />
    </Pressable>
  );
}

function RowText({ icon, title, detail }: { icon: IconName; title: string; detail: string }) {
  const t = useTheme();
  const s = useStyles();
  return (
    <>
      <View style={[s.tile, { backgroundColor: t.colors.soft }]}>
        <Ionicons name={icon} size={20} color={t.colors.onSoft} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.rowTitle}>{title}</Text>
        <Text style={s.small}>{detail}</Text>
      </View>
    </>
  );
}

function Settings({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const t = useTheme();
  const s = useStyles();
  const [sound, setSound] = useState(soundEnabled);
  const [auto, setAuto] = useState(autoNextEnabled);
  // Open the page once the sheet has faded out: pushing during a Modal's dismissal can glitch on iOS.
  const open = (href: Href) => {
    onClose();
    setTimeout(() => go(href), 250);
  };
  return (
    <Sheet visible={visible} title="Réglages" onClose={onClose}>
      <View style={s.list}>
        <LinkRow icon="color-palette-outline" title="Style de l’appli" detail={`Actuel : ${t.name}`} onPress={() => open('/style')} first />
        <LinkRow icon="volume-medium-outline" title="Voix française" detail="La voix qui lit les phrases" onPress={() => open('/voice')} />
        <SwitchRow
          icon="play-forward-outline"
          title="Enchaîner les mots"
          detail={auto ? 'Mot juste : la question suivante arrive seule' : 'Vous touchez « Continuer » à chaque fois'}
          on={auto}
          onChange={(on) => {
            setAutoNextEnabled(on);
            setAuto(on);
          }}
        />
        <SwitchRow
          icon={sound ? 'notifications-outline' : 'notifications-off-outline'}
          title="Sons des réponses"
          detail={sound ? 'Activés' : 'Désactivés'}
          on={sound}
          onChange={(on) => {
            setSoundEnabled(on);
            setSound(on);
          }}
        />
      </View>
    </Sheet>
  );
}

const useStyles = makeStyles((t) => ({
  head: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  gear: {
    width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: t.radius.tile,
    backgroundColor: t.colors.card, borderWidth: t.line.frame, borderColor: t.colors.border,
  },
  hero: { flexDirection: 'row', gap: 8, paddingVertical: 16, paddingHorizontal: 10, borderRadius: t.radius.card, backgroundColor: t.hero.bg },
  heroValue: { fontFamily: 'head', fontWeight: '700', fontSize: 23, textTransform: 'none', color: t.hero.value },
  heroLabel: { fontSize: 13, fontWeight: '600', color: t.hero.label },
  small: { fontSize: 14, lineHeight: 19, fontWeight: '500', color: t.colors.muted },
  skill: { flexDirection: 'row', gap: 12 },
  tile: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: t.radius.tile, borderWidth: t.line.outline, borderColor: t.colors.ink },
  skillHead: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  skillTitle: { flex: 1, fontSize: 16, fontWeight: '700', color: t.colors.ink },
  skillTime: { fontSize: 15, fontWeight: '700', color: t.colors.ink, fontVariant: ['tabular-nums'] },
  track: { height: 10, borderRadius: t.radius.bar, backgroundColor: t.colors.track, borderWidth: t.line.outline, borderColor: t.colors.ink },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: t.radius.bar },
  // Where an even split would end.
  quarter: { position: 'absolute', left: '25%', top: -3, bottom: -3, width: 2, backgroundColor: t.colors.ink },
  list: { overflow: 'hidden', borderRadius: t.radius.card, backgroundColor: t.colors.card, borderWidth: t.line.frame, borderColor: t.colors.border },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 14 },
  sep: { borderTopWidth: t.line.rule, borderTopColor: t.colors.border },
  rowTitle: { fontSize: 17, fontWeight: '700', color: t.colors.ink },
}));

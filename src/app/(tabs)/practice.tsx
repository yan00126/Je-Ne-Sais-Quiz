import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import type { IconName } from '../../components/lesson/stages';
import { Body, Screen, tap } from '../../components/ui';
import type { Skill } from '../../lib/db';
import { makeStyles, useTheme } from '../../theme/ThemeProvider';

type Item = { title: string; detail: string; skill: Skill; icon: IconName; href: Href };

// Grouped by what you want: build the basics, train one skill, or face the exam's own tasks.
const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: 'Les bases',
    items: [
      { title: 'Vocabulaire', detail: 'Vos cartes à revoir', skill: 'vocab', icon: 'albums-outline', href: '/practice/cards' },
      { title: 'Grammaire', detail: 'Les règles, par thème', skill: 'writing', icon: 'library-outline', href: '/grammar' },
      { title: 'Mes erreurs', detail: 'Ce qu’il reste à comprendre', skill: 'speaking', icon: 'refresh-outline', href: '/mistakes' },
    ],
  },
  {
    title: 'Comprendre',
    items: [
      { title: 'Écouter', detail: 'Documents audio et dictée de nombres', skill: 'listening', icon: 'headset-outline', href: '/practice/listening' },
      { title: 'Lire', detail: 'Un texte, puis des questions', skill: 'reading', icon: 'book-outline', href: '/practice/reading' },
    ],
  },
  {
    title: 'Parler',
    items: [
      { title: 'Répéter', detail: 'Phrase par phrase, après le modèle', skill: 'speaking', icon: 'repeat-outline', href: '/practice/shadowing' },
      { title: 'Dialogue guidé', detail: 'Répondez, avec des indices', skill: 'speaking', icon: 'chatbubbles-outline', href: '/practice/dialogue' },
    ],
  },
  {
    title: 'Comme au TCF',
    items: [
      { title: 'Expression écrite', detail: 'Tâches 1, 2 et 3 avec minuterie', skill: 'writing', icon: 'create-outline', href: '/practice/writing' },
      { title: 'Expression orale', detail: 'Tâches 1, 2 et 3 enregistrées', skill: 'speaking', icon: 'mic-outline', href: '/practice/speaking' },
    ],
  },
];

export default function Practice() {
  const t = useTheme();
  const s = useStyles();
  return (
    <Screen>
      <Body muted>Pour travailler un point précis, en plus de la leçon du jour.</Body>
      {GROUPS.map((g) => (
        <View key={g.title} style={{ gap: 8 }}>
          <Text style={s.group} accessibilityRole="header">
            {g.title}
          </Text>
          <View style={s.list}>
            {g.items.map((x, i) => (
              <Pressable
                key={x.title}
                accessibilityRole="button"
                onPress={() => {
                  tap();
                  router.push(x.href);
                }}
                style={({ pressed }) => [s.row, i > 0 && s.sep, pressed && { opacity: 0.6 }]}
              >
                <View style={[s.icon, { backgroundColor: t.skills[x.skill].bg }]}>
                  <Ionicons name={x.icon} size={22} color={t.id === 'cahier' ? t.colors.ink : t.skills[x.skill].color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.title}>{x.title}</Text>
                  <Text style={s.detail}>{x.detail}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={t.colors.muted} />
              </Pressable>
            ))}
          </View>
        </View>
      ))}
    </Screen>
  );
}

const useStyles = makeStyles((t) => {
  const brutal = t.button === 'brutal';
  return {
    group: { fontFamily: t.headUpper ? 'body' : 'head', fontWeight: '700', fontSize: 19, color: t.colors.ink },
    list: {
      backgroundColor: t.colors.card, borderRadius: t.radius.card, borderWidth: t.card.borderWidth, borderColor: t.card.borderColor,
      ...(t.card.boxShadow ? { boxShadow: t.card.boxShadow } : null),
    },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 11, paddingHorizontal: 14 },
    sep: { borderTopWidth: 1, borderTopColor: t.colors.border },
    icon: { width: 42, height: 42, borderRadius: brutal ? 10 : 21, alignItems: 'center', justifyContent: 'center', borderWidth: brutal ? 2 : 0, borderColor: t.colors.ink },
    title: { fontSize: 17, lineHeight: 22, fontWeight: '700', color: t.colors.ink },
    detail: { fontSize: 14, lineHeight: 19, fontWeight: '500', color: t.colors.muted },
  };
});

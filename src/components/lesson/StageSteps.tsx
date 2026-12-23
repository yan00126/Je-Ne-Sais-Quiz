import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect } from 'react';
import { Text, View } from 'react-native';
import { stageContent, stageProgress, type Lesson, type Stage } from '../../lib/lesson';
import { answerFeedback } from '../../lib/feedback';
import { makeStyles, useTheme } from '../../theme/ThemeProvider';
import { Mimi } from '../Mimi';
import { Button, Card, Footer, H1 } from '../ui';
import { STAGE_LOOK } from './stages';

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n > 1 ? many : one}`;

// What a stage holds, in a few words: « 10 mots à revoir · 2 questions ».
export function stageDetail(l: Lesson, stage: Stage, titles: string[] = []): string {
  const c = stageContent(l, stage);
  const parts = {
    review: [c.words && plural(c.words, 'mot'), c.questions && plural(c.questions, 'question')],
    discover: [c.words && plural(c.words, 'nouveau mot', 'nouveaux mots'), c.rules && '1 règle'],
    understand: titles,
    express: [c.speaking && `${c.speaking} à l’oral`, c.writing && `${c.writing} à l’écrit`],
    recap: [c.words && plural(c.words, 'mot'), 'vos erreurs du jour'],
  }[stage];
  return parts.filter(Boolean).join(' · ');
}

// Opens a stage: where you are, what you are about to do, and why it helps.
export function IntroStep({ lesson, stage, onNext }: { lesson: Lesson; stage: Stage; onNext: () => void }) {
  const t = useTheme();
  const s = useStyles();
  const look = STAGE_LOOK[stage];
  const skill = t.skills[look.skill];
  const stages = stageProgress(lesson);
  const n = stages.findIndex((x) => x.stage === stage) + 1;
  return (
    <>
      <View style={s.intro}>
        <Mimi size={132} moving />
        <View style={[s.badge, { backgroundColor: skill.bg }]}>
          <Ionicons name={look.icon} size={18} color={t.id === 'cahier' ? t.colors.ink : skill.color} />
          <Text style={[s.badgeText, { color: skill.ink }]}>
            Étape {n} sur {stages.length}
          </Text>
        </View>
        <H1>{look.title}</H1>
        <Text style={s.goal}>{look.goal}</Text>
        <Text style={s.why}>{look.why}</Text>
      </View>
      <Footer>
        <Button title={n === 1 ? 'C’est parti' : 'Continuer'} onPress={onNext} />
      </Footer>
    </>
  );
}

// The end: what was done, what comes back tomorrow, and one way out.
export function DoneStep({ lesson, minutes, onClose }: { lesson: Lesson; minutes: number; onClose: () => void }) {
  const t = useTheme();
  const s = useStyles();
  useEffect(() => answerFeedback('correct'), []);
  const words = lesson.steps.filter((x) => x.kind === 'learn').length;
  const pct = lesson.answered ? Math.round((100 * lesson.right) / lesson.answered) : null;
  const stats = [
    words ? { v: String(words), l: words > 1 ? 'mots appris' : 'mot appris' } : null,
    // A low percentage says nothing useful at the end of an effort: then the number of right answers.
    pct === null ? null : pct >= 50 ? { v: `${pct} %`, l: 'juste du premier coup' } : { v: String(lesson.right), l: lesson.right > 1 ? 'réponses justes' : 'réponse juste' },
    { v: `${minutes} min`, l: 'de français' },
  ].filter((x) => x !== null);
  return (
    <>
      <View style={s.intro}>
        <Mimi size={120} mood="cheer" moving />
        <H1>Leçon terminée !</H1>
      </View>
      <View style={s.stats}>
        {stats.map((x) => (
          <View key={x.l} style={s.stat}>
            <Text style={s.statValue} numberOfLines={1} adjustsFontSizeToFit>
              {x.v}
            </Text>
            <Text style={s.statLabel}>{x.l}</Text>
          </View>
        ))}
      </View>
      {lesson.missed.length > 0 ? (
        <Card>
          <Text style={s.cardTitle}>À consolider</Text>
          {lesson.missed.slice(0, 5).map((m) => (
            <View key={m} style={s.missed}>
              <Ionicons name="refresh" size={16} color={t.colors.accentText} />
              <Text style={s.missedText} numberOfLines={2}>
                {m}
              </Text>
            </View>
          ))}
          <Text style={s.small}>{lesson.missed.length > 5 ? `Et ${lesson.missed.length - 5} de plus. ` : ''}Mimi vous les redemandera dans les prochaines leçons.</Text>
        </Card>
      ) : (
        <Text style={s.why}>Aucune erreur à consolider. À demain !</Text>
      )}
      <Footer>
        <Button title="Terminer" onPress={onClose} />
      </Footer>
    </>
  );
}

const useStyles = makeStyles((t) => {
  const brutal = t.button === 'brutal';
  return {
    intro: { alignItems: 'center', gap: 10, paddingTop: 20, paddingHorizontal: 12 },
    badge: { flexDirection: 'row', gap: 6, alignItems: 'center', borderRadius: brutal ? 8 : 999, paddingHorizontal: 14, paddingVertical: 6, marginTop: 6, ...(brutal ? { borderWidth: 2, borderColor: t.colors.ink } : null) },
    badgeText: { fontSize: 14, fontWeight: '800' },
    goal: { fontSize: 20, lineHeight: 27, fontWeight: '700', textAlign: 'center', color: t.colors.ink },
    why: { fontSize: 16, lineHeight: 24, fontWeight: '500', textAlign: 'center', color: t.colors.muted },
    stats: { flexDirection: 'row', gap: 10 },
    stat: {
      flex: 1, alignItems: 'center', gap: 2, paddingVertical: 14, paddingHorizontal: 6, backgroundColor: t.colors.soft, borderRadius: brutal ? 10 : 20,
      ...(brutal ? { borderWidth: 2, borderColor: t.colors.ink } : null),
    },
    statValue: { fontFamily: 'head', fontWeight: '800', fontSize: 25, color: t.colors.ink },
    statLabel: { fontSize: 13, lineHeight: 17, fontWeight: '600', textAlign: 'center', color: brutal ? t.colors.ink : t.colors.muted },
    cardTitle: { fontFamily: brutal ? 'body' : 'head', fontWeight: '700', fontSize: 18, color: t.colors.ink },
    missed: { flexDirection: 'row', gap: 8, alignItems: 'center' },
    missedText: { flex: 1, fontSize: 16, lineHeight: 22, fontWeight: '500', color: t.colors.ink },
    small: { fontSize: 14, lineHeight: 20, fontWeight: '500', color: t.colors.muted },
  };
});

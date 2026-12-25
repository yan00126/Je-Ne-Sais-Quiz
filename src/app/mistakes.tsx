import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { RuleSheet } from '../components/GrammarViews';
import { SourceLine } from '../components/lesson/parts';
import { Body, Button, Card, Footer, H2, Screen, Sheet, tap } from '../components/ui';
import { LISTENING, READING } from '../data/comprehension';
import { RULE_BY_ID, type GrammarRule } from '../data/grammar';
import { STARTER_VOCAB } from '../data/vocab';
import { addCustomWord, getOpenMistakes, getWordMistakes, markMistakeReviewed, type Mistake } from '../lib/db';
import { ERROR_LABEL, weakPoints, type WeakPoint } from '../lib/wordMistakes';
import { makeStyles, useTheme } from '../theme/ThemeProvider';

const ITEMS = new Map([...READING, ...LISTENING].map((i) => [i.id, i]));

// Wrong answers from listening and reading, kept until marked as understood.
export default function Mistakes() {
  const t = useTheme();
  const styles = useStyles();
  const db = useSQLiteContext();
  const [mistakes, setMistakes] = useState<Mistake[] | null>(null);
  const [weak, setWeak] = useState<WeakPoint[]>([]);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    getOpenMistakes(db).then(setMistakes);
    getWordMistakes(db)
      .then((rows) => setWeak(weakPoints(rows, 3, 2, (id) => WORDS.has(id))))
      .catch(() => {});
  }, [db]);

  if (!mistakes) return null;

  async function understood(id: number) {
    await markMistakeReviewed(db, id);
    setMistakes((m) => m!.filter((x) => x.id !== id));
  }

  return (
    <Screen>
      <WeakPoints points={weak} />
      {mistakes.length > 0 ? (
        <Body muted>Votre leçon du jour vous redemande deux de ces questions à la fois. « Compris » les retire de la liste.</Body>
      ) : (
        <Body muted>Aucune question à revoir. Bravo !</Body>
      )}
      {mistakes.map((m) => {
        const item = ITEMS.get(m.item_id);
        const q = item?.questions[m.question];
        if (!item || !q) return null;
        return (
          <Card key={m.id}>
            <Body muted>
              {m.skill === 'listening' ? 'Écouté' : 'Lu'} · {item.title}
            </Body>
            <H2>{q.prompt}</H2>
            {[{ text: q.choices[m.picked], ok: false }, { text: q.choices[q.answer], ok: true }].map((x) => (
              <View key={String(x.ok)} style={styles.answerRow}>
                <Ionicons name={x.ok ? 'checkmark-circle' : 'close-circle'} size={20} color={x.ok ? t.colors.greenText : t.colors.redText} />
                <Text style={[styles.answer, { color: x.ok ? t.colors.greenText : t.colors.redText }]}>{x.text}</Text>
              </View>
            ))}
            {q.explanation && <Body>{q.explanation}</Body>}
            {item.source && <SourceLine source={item.source} />}
            <Body muted>{item.text}</Body>
            <Button title="Compris" variant="outline" onPress={() => understood(m.id)} />
          </Card>
        );
      })}
      <Footer>
        <Button title="Ajouter un mot" icon="add" variant="outline" onPress={() => setAdding(true)} />
      </Footer>
      <Sheet visible={adding} title="Ajouter un mot inconnu" onClose={() => setAdding(false)}>
        <AddWord />
      </Sheet>
    </Screen>
  );
}

const WORDS = new Map(STARTER_VOCAB.map((v) => [v.id, v]));
const times = (n: number) => `${n} fois`;

// What a weak point says: a kind of mistake (with its grammar card), two words mixed up, or one word that slips.
function describe(p: WeakPoint): { title: string; detail: string; rule: GrammarRule | null } | null {
  if (p.kind === 'type') {
    const rule = p.ruleId ? (RULE_BY_ID.get(p.ruleId) ?? null) : null;
    return { title: ERROR_LABEL[p.type], detail: `${times(p.count)}${rule ? ' · voir la règle' : ''}`, rule };
  }
  if (p.kind === 'pair') {
    const [a, b] = p.ids.map((id) => WORDS.get(id));
    if (!a || !b) return null;
    return { title: `${a.fr} ↔ ${b.fr}`, detail: `Confondus ${times(p.count)} · ${a.en} / ${b.en}`, rule: null };
  }
  const w = WORDS.get(p.id);
  return w ? { title: w.fr, detail: `Raté ${times(p.count)} · ${w.en}`, rule: null } : null;
}

// The three mistakes that come back most in the vocabulary of the last 30 days, worked out on the phone.
// A kind of mistake opens its grammar rule card.
function WeakPoints({ points }: { points: WeakPoint[] }) {
  const t = useTheme();
  const styles = useStyles();
  const [rule, setRule] = useState<GrammarRule | null>(null);
  const rows = points.flatMap((p) => {
    const d = describe(p);
    return d ? [d] : [];
  });
  return (
    <Card>
      <H2>Mes points faibles</H2>
      {rows.length === 0 ? (
        <Body muted>Pas encore de tendance : elle apparaît quand la même erreur revient au moins deux fois en vocabulaire.</Body>
      ) : (
        rows.map((r, i) => (
          <Pressable
            key={r.title}
            accessibilityRole={r.rule ? 'button' : undefined}
            disabled={!r.rule}
            onPress={() => {
              tap();
              setRule(r.rule);
            }}
            style={({ pressed }) => [styles.weak, i > 0 && styles.weakSep, pressed && { opacity: 0.7 }]}
          >
            <Text style={styles.rank}>{i + 1}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.weakTitle}>{r.title}</Text>
              <Text style={styles.weakDetail}>{r.detail}</Text>
            </View>
            {r.rule && <Ionicons name="book-outline" size={20} color={t.colors.accentText} />}
          </Pressable>
        ))
      )}
      <RuleSheet rule={rule} onClose={() => setRule(null)} />
    </Card>
  );
}

// Lets the learner turn an unknown word from a text into a flashcard.
function AddWord() {
  const styles = useStyles();
  const db = useSQLiteContext();
  const [fr, setFr] = useState('');
  const [meaning, setMeaning] = useState('');
  const [added, setAdded] = useState<string | null>(null);

  async function add() {
    await addCustomWord(db, fr.trim(), meaning.trim());
    setAdded(fr.trim());
    setFr('');
    setMeaning('');
  }

  return (
    <>
      <TextInput style={styles.input} placeholder="Mot ou expression en français" value={fr} onChangeText={setFr} autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Sens (anglais ou chinois)" value={meaning} onChangeText={setMeaning} />
      <View>
        <Button title="Ajouter aux cartes" disabled={!fr.trim() || !meaning.trim()} onPress={add} />
      </View>
      {added && <Body muted>« {added} » ajouté : il arrive dans votre prochaine leçon.</Body>}
    </>
  );
}

const useStyles = makeStyles((t) => ({
  answerRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  answer: { flex: 1, fontSize: 16, fontWeight: '600' },
  weak: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 },
  weakSep: { borderTopWidth: 1, borderTopColor: t.colors.border },
  rank: { width: 22, fontSize: 18, fontWeight: '800', color: t.colors.accentText, textAlign: 'center' },
  weakTitle: { fontSize: 16, fontWeight: '700', color: t.colors.ink },
  weakDetail: { fontSize: 13, fontWeight: '600', color: t.colors.muted },
  input: { borderWidth: t.line.frame, borderColor: t.colors.border, backgroundColor: t.colors.card, borderRadius: t.radius.field, padding: 12, fontSize: 16, color: t.colors.ink },
}));

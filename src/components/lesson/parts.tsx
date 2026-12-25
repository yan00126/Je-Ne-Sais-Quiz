import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useRef, type ReactNode } from 'react';
import { Animated, Easing, Linking, Pressable, Text, TextInput, View, useWindowDimensions } from 'react-native';
import type { Source } from '../../data/comprehension';
import { REAL_EXAMPLES, WORD_AUDIO, type Recording } from '../../data/recordings';
import { STARTER_VOCAB, TOPICS } from '../../data/vocab';
import { markActive } from '../../lib/activity';
import { headword, makeCloze } from '../../lib/answer';
import { play } from '../../lib/audio';
import type { ReviewCard } from '../../lib/db';
import { makePool } from '../../lib/distractors';
import { answerFeedback, type Outcome } from '../../lib/feedback';
import { makeStyles, useTheme } from '../../theme/ThemeProvider';
import { outcomeColor, ResultBanner } from '../ResultBanner';
import { Button, Footer, QuietButton, shade, tap, textColor, tint, useCompact, useScrollToEnd } from '../ui';
import type { IconName } from './stages';

// Building blocks shared by every step of the lesson, so all exercises look and behave the same:
// one instruction at the top, the material in the middle, one main button at the bottom.

// What a step can do. `answer` saves the result at once; `next` shows the following step.
export type StepApi = {
  answer: (right?: boolean, label?: string) => void;
  next: () => void;
};

export const POOL = makePool(STARTER_VOCAB, TOPICS);
export const sayWord = (card: { id: string; fr: string }, onDone?: () => void) => play(card.fr, WORD_AUDIO[card.id]?.url, onDone);

// Keeps « ? » and « 10 h 30 » from being cut at the end of a line.
export const nb = (text: string) => text.replace(/ ([?!:;»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) h\b( (?=\d))?/g, (_, d, more) => `${d}\u00a0h${more ? '\u00a0' : ''}`);

// The one thing to do on this screen.
export function Prompt({ icon, children, tag }: { icon: IconName; children: ReactNode; tag?: string }) {
  const t = useTheme();
  const s = useStyles();
  const compact = useCompact();
  return (
    <View style={s.prompt}>
      {!compact && <View style={s.promptIcon}>
        <Ionicons name={icon} size={20} color={t.colors.onSoft} />
      </View>}
      <View style={{ flex: 1 }}>
        {tag && !compact ? <Text style={s.tag}>{tag}</Text> : null}
        <Text style={[s.promptText, compact && { fontSize: 16, lineHeight: 20 }]} accessibilityRole="header">
          {typeof children === 'string' ? nb(children) : children}
        </Text>
      </View>
    </View>
  );
}

// A round play button. While `playing`, rings spread from it.
export function PlayButton({ onPress, playing, size = 88, label = 'Réécouter', disabled }: { onPress: () => void; playing?: boolean; size?: number; label?: string; disabled?: boolean }) {
  const t = useTheme();
  const s = useStyles();
  const ring = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!playing) return ring.setValue(0);
    const loop = Animated.loop(Animated.timing(ring, { toValue: 1, duration: 1300, easing: Easing.out(Easing.quad), useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [playing, ring]);
  const brutal = t.button === 'brutal';
  return (
    <View style={{ alignSelf: 'center', width: size, height: size, margin: size * 0.16 }}>
      <Animated.View
        pointerEvents="none"
        style={[
          s.ring,
          { borderRadius: size, opacity: ring.interpolate({ inputRange: [0, 0.05, 1], outputRange: [0, 0.35, 0] }), transform: [{ scale: ring.interpolate({ inputRange: [0, 1], outputRange: [1, 1.5] }) }] },
        ]}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={() => {
          tap();
          onPress();
        }}
        style={({ pressed }) => [
          s.play,
          { borderRadius: size },
          brutal && { borderWidth: 3, borderColor: t.colors.ink, boxShadow: `4px 4px 0px ${t.colors.ink}` },
          pressed && { transform: [{ scale: 0.95 }] },
          disabled && { opacity: 0.4 },
        ]}
      >
        <Ionicons name={playing ? 'volume-high' : 'play'} size={size * 0.42} color={t.colors.onColor} style={playing ? undefined : { marginLeft: size * 0.05 }} />
      </Pressable>
    </View>
  );
}

// Sound bars under a document being read: moving while it plays, flat when it is silent.
export function Waves({ playing }: { playing: boolean }) {
  const s = useStyles();
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!playing) return v.setValue(0);
    const loop = Animated.loop(Animated.timing(v, { toValue: 1, duration: 900, easing: Easing.linear, useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [playing, v]);
  return (
    <View style={s.waves} accessible={false}>
      {Array.from({ length: 15 }, (_, i) => {
        // Each bar goes up and down with its own delay, so a wave runs across them.
        const at = Array.from({ length: 9 }, (_, k) => k / 8);
        const height = at.map((x) => (playing ? 0.25 + 0.75 * Math.abs(Math.sin(Math.PI * (x + i / 5))) : 0.15));
        return <Animated.View key={i} style={[s.wave, { transform: [{ scaleY: v.interpolate({ inputRange: at, outputRange: height }) }] }]} />;
      })}
    </View>
  );
}

// Gender colour of a noun's article: seeing un/une in a colour each time helps the gender stick with the word.
export function WordTitle({ fr, size = 34 }: { fr: string; size?: number }) {
  const t = useTheme();
  const s = useStyles();
  const m = /^(une|la|un|le)(\s+)(.*)$/i.exec(fr);
  const style = [s.word, { fontSize: fr.length > 22 ? size * 0.76 : size, lineHeight: size * 1.22 }];
  if (!m || fr.includes('/')) return <Text style={style}>{fr}</Text>;
  const feminine = /^(une|la)$/i.test(m[1]);
  // Cahier's skill colours are pale fills: use its text colours.
  const [f, masculine] = t.id === 'cahier' ? [t.colors.redText, t.colors.accentText] : [t.skills.listening.color, t.skills.writing.color];
  return (
    <Text style={style}>
      <Text style={{ color: feminine ? f : masculine }}>{m[1]}</Text>
      {m[2]}
      {m[3]}
    </Text>
  );
}

// The example sentence with the word in it marked. Tap to hear it; a human recording is used when there is one.
export function Example({ card }: { card: ReviewCard }) {
  const t = useTheme();
  const s = useStyles();
  const real = REAL_EXAMPLES[card.id];
  const text = real?.fr ?? card.example;
  if (!text) return null;
  const cloze = makeCloze(card.fr, text);
  const at = cloze ? cloze.sentence.indexOf('____') : -1;
  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Écouter : ${text}`}
        onPress={() => {
          tap();
          play(text, real?.audio.url);
        }}
        style={({ pressed }) => [s.example, pressed && { opacity: 0.7 }]}
      >
        <Ionicons name={real ? 'mic' : 'volume-medium'} size={20} color={t.colors.accentText} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={s.exampleText}>
            {cloze ? (
              <>
                {text.slice(0, at)}
                <Text style={s.mark}>{cloze.answer}</Text>
                {text.slice(at + cloze.answer.length)}
              </>
            ) : (
              text
            )}
          </Text>
          {real?.en ? <Text style={s.exampleEn}>{real.en}</Text> : null}
        </View>
      </Pressable>
      {real && <Credit rec={real.audio} />}
    </View>
  );
}

// Who recorded it and under which licence, linking to the source page. The licences require this.
function Credit({ rec }: { rec: Recording }) {
  return (
    <Text style={useStyles().credit} onPress={() => Linking.openURL(rec.page)} accessibilityRole="link">
      Voix : {rec.author} · {rec.source} · {rec.license}
    </Text>
  );
}

// Credit for a text adapted from a published article: the author, the story, its licence, and that it was changed.
export function SourceLine({ source }: { source: Source }) {
  const s = useStyles();
  return (
    <View style={s.source}>
      <Text style={s.sourceText} onPress={() => Linking.openURL(source.url)} accessibilityRole="link">
        D’après {source.author}
        {source.translator ? ` (trad. ${source.translator})` : ''}, Global Voices. <Text style={s.sourceLink}>Lire l’article original</Text>
      </Text>
      <Text style={s.sourceText} onPress={() => Linking.openURL(LICENCE)} accessibilityRole="link">
        Texte raccourci et reformulé · <Text style={s.sourceLink}>CC BY 3.0</Text>
      </Text>
    </View>
  );
}
const LICENCE = 'https://creativecommons.org/licenses/by/3.0/deed.fr';

export type Option = { key: string; text: string; note?: string; correct: boolean };

// Answers to choose from. One tap answers; then the right one turns green, a wrong pick turns red, and each
// option can show a note (what the other words mean).
export function Options({ options, picked, onPick }: { options: Option[]; picked: string | null; onPick: (o: Option) => void }) {
  const t = useTheme();
  const s = useStyles();
  const answered = picked !== null;
  const toEnd = useScrollToEnd();
  // The result panel makes the page shorter: keep the answers in view above it.
  useEffect(() => {
    if (!answered) return;
    const timer = setTimeout(toEnd, 120);
    return () => clearTimeout(timer);
  }, [answered, toEnd]);
  // Two columns only for short answers at a normal text size: larger text would break words in the middle.
  const { fontScale } = useWindowDimensions();
  const grid = fontScale <= 1.1 && options.length > 2 && options.every((o) => o.text.length <= 14);
  const brutal = t.button === 'brutal';
  return (
    <View style={[s.options, grid && s.optionGrid]}>
      {options.map((o) => {
        const mark = !answered ? null : o.correct ? t.colors.green : o.key === picked ? t.colors.red : null;
        const dim = answered && !mark;
        return (
          <Pressable
            key={o.key}
            testID="option"
            accessibilityRole="button"
            accessibilityLabel={o.text}
            accessibilityState={{ disabled: answered }}
            disabled={answered}
            onPress={() => {
              markActive();
              onPick(o);
            }}
            style={({ pressed }) => [
              s.option,
              grid && s.optionHalf,
              brutal
                ? [s.optionBrutal, { backgroundColor: mark ?? t.colors.card }, (pressed || answered) && s.optionBrutalDown]
                : {
                    backgroundColor: mark ? tint(mark, 0.14) : t.colors.card,
                    borderColor: mark ?? t.colors.border,
                    borderBottomColor: mark ? mark : pressed ? t.colors.border : shade(t.colors.border, 0.08),
                  },
              pressed && !brutal && { transform: [{ translateY: 2 }], borderBottomWidth: 2 },
              dim && s.optionDim,
            ]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[s.optionText, dim && s.optionTextDim, mark && !brutal ? { color: textColor(t, mark) } : null]}>{o.text}</Text>
              {answered && o.note ? <Text style={s.optionNote}>{o.note}</Text> : null}
            </View>
            {mark && <Ionicons name={o.correct ? 'checkmark-circle' : 'close-circle'} size={22} color={brutal ? t.colors.ink : textColor(t, mark)} />}
          </Pressable>
        );
      })}
    </View>
  );
}

// « Continuer » comes up where the finger just was: a double tap must not skip the correction.
const TOO_SOON_MS = 300;

// The panel after an answer: right or not, why, and the way on. `quick`: right, and nothing to read. One line only,
// so the page hardly moves, while the next question comes by itself (see autoNext.ts).
export function Result({
  outcome, title, detail, onListen, onNext, next = 'Continuer', disabled, quick, children,
}: {
  outcome: Outcome; title?: string; detail?: string; onListen?: () => void; onNext: () => void; next?: string; disabled?: boolean; quick?: boolean; children?: ReactNode;
}) {
  const t = useTheme();
  const s = useStyles();
  const since = useRef(Date.now()).current;
  const go = () => {
    if (Date.now() - since >= TOO_SOON_MS) onNext();
  };
  useEffect(() => {
    if (quick) answerFeedback(outcome);
  }, []);
  if (quick) {
    return (
      <Footer>
        <View style={s.quick} accessibilityLiveRegion="polite">
          <Ionicons name="checkmark-circle" size={28} color={t.colors.greenText} />
          <Text style={s.quickText}>{title ?? 'Correct !'}</Text>
          <QuietButton title={next} disabled={disabled} onPress={go} />
        </View>
      </Footer>
    );
  }
  return (
    <Footer>
      <ResultBanner outcome={outcome} title={title ?? { correct: 'Correct !', almost: 'Presque !', wrong: 'Pas tout à fait' }[outcome]} detail={detail} onListen={onListen}>
        {children}
        <Button title={next} disabled={disabled} color={outcomeColor(t, outcome)} onPress={go} />
      </ResultBanner>
    </Footer>
  );
}

// The text field of every typed exercise.
export function Field({
  value, onChange, onSubmit, editable = true, outcome, multiline, placeholder = 'Tapez votre réponse',
}: {
  value: string; onChange: (v: string) => void; onSubmit?: () => void; editable?: boolean; outcome?: Outcome | null; multiline?: boolean; placeholder?: string;
}) {
  const t = useTheme();
  const s = useStyles();
  const compact = useCompact();
  return (
    <TextInput
      style={[s.field, multiline && s.fieldTall, multiline && compact && { minHeight: 58, paddingVertical: 6 }, outcome && { borderColor: outcomeColor(t, outcome) }]}
      value={value}
      onChangeText={(v) => {
        markActive();
        onChange(v);
      }}
      editable={editable}
      autoFocus
      autoCapitalize={multiline ? 'sentences' : 'none'}
      autoCorrect={false}
      spellCheck={false}
      multiline={multiline}
      submitBehavior="submit"
      returnKeyType="done"
      onSubmitEditing={onSubmit}
      placeholder={placeholder}
      placeholderTextColor={tint(t.colors.ink, 0.62)}
    />
  );
}

// A sentence with a blank; once answered, the blank holds the answer.
export function Blank({ sentence, answer, outcome }: { sentence: string; answer?: string | null; outcome?: Outcome | null }) {
  const t = useTheme();
  const s = useStyles();
  const m = /_{3,}/.exec(sentence);
  if (!m) return <Text style={s.sentence}>{sentence}</Text>;
  return (
    <Text style={s.sentence}>
      {sentence.slice(0, m.index)}
      {answer ? <Text style={[s.filled, outcome && { color: textColor(t, outcomeColor(t, outcome)) }]}>{answer}</Text> : <Text style={s.blank}>{'      '}</Text>}
      {sentence.slice(m.index + m[0].length)}
    </Text>
  );
}

export const shortLabel = (fr: string) => fr.split('/')[0].replace(/\(.*?\)/g, '').trim();
export const cannotType = (fr: string) => headword(fr).split(' ').length >= 4 || /…|\.{3}/.test(fr);

const useStyles = makeStyles((t) => {
  const brutal = t.button === 'brutal';
  return {
    prompt: { flexDirection: 'row', gap: 12, alignItems: 'center' },
    promptIcon: {
      width: 40, height: 40, borderRadius: t.radius.tile, alignItems: 'center', justifyContent: 'center', backgroundColor: t.colors.soft,
      borderWidth: t.line.outline, borderColor: t.colors.ink,
    },
    promptText: { fontFamily: t.titleFont, fontWeight: '700', fontSize: 21, lineHeight: 26, color: t.colors.ink },
    tag: { fontSize: 13, fontWeight: '700', color: t.colors.accentText },
    ring: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: t.colors.accent },
    play: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: t.colors.accent },
    waves: { flexDirection: 'row', gap: 5, height: 44, alignItems: 'center', justifyContent: 'center' },
    wave: { width: 6, height: 40, borderRadius: t.radius.bar, backgroundColor: t.colors.accent },
    word: { fontFamily: 'head', fontWeight: '800', textTransform: 'none', textAlign: 'center', color: t.colors.ink },
    example: { flexDirection: 'row', gap: 10, alignItems: 'flex-start', padding: 12, borderRadius: t.radius.box, backgroundColor: t.colors.soft },
    exampleText: { fontSize: 17, lineHeight: 24, fontWeight: '500', color: t.colors.ink },
    exampleEn: { fontSize: 14, lineHeight: 20, color: t.colors.muted },
    mark: { fontSize: 17, fontWeight: '800', color: t.colors.onSoft },
    source: { gap: 6 },
    sourceText: { fontSize: 13, lineHeight: 18, fontWeight: '500', color: t.colors.muted },
    sourceLink: { textDecorationLine: 'underline' },
    credit: { fontSize: 11, color: t.colors.muted, textAlign: 'center', marginTop: 4 },
    // Just above the bottom bar, where the thumb is, whatever the length of the question.
    options: { marginTop: 'auto', gap: 10 },
    optionGrid: { flexDirection: 'row', flexWrap: 'wrap' },
    // The other answers step back but stay readable: they say what each word means.
    optionDim: { backgroundColor: 'transparent', borderColor: brutal ? tint(t.colors.ink, 0.35) : t.colors.border },
    optionTextDim: { color: t.colors.muted, fontWeight: '500' },
    option: {
      flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 56, paddingVertical: 10, paddingHorizontal: 16,
      borderRadius: brutal ? t.radius.field : 18, borderWidth: 2, borderBottomWidth: 4,
    },
    optionHalf: { flexBasis: '45%', flexGrow: 1, paddingHorizontal: 12 },
    optionBrutal: { borderWidth: 2.5, borderBottomWidth: 2.5, borderColor: t.colors.ink, boxShadow: `3px 3px 0px ${t.colors.ink}` },
    optionBrutalDown: { boxShadow: `0px 0px 0px ${t.colors.ink}`, transform: [{ translateX: 3 }, { translateY: 3 }] },
    optionText: { fontSize: 17, lineHeight: 22, fontWeight: '700', color: t.colors.ink },
    optionNote: { fontSize: 14, lineHeight: 18, fontWeight: '500', color: brutal ? t.colors.ink : t.colors.muted },
    quick: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44 },
    quickText: { flex: 1, fontFamily: t.titleFont, fontSize: 19, fontWeight: '700', color: t.colors.greenText },
    field: {
      borderWidth: t.line.frame, borderColor: t.colors.border, backgroundColor: t.colors.card, borderRadius: brutal ? t.radius.field : 18,
      paddingHorizontal: 16, paddingVertical: 14, fontSize: 20, fontWeight: '500', color: t.colors.ink,
    },
    fieldTall: { minHeight: 92, fontSize: 18, textAlignVertical: 'top' },
    sentence: { fontSize: 21, lineHeight: 31, fontWeight: '500', textAlign: 'center', color: t.colors.ink },
    blank: { fontSize: 21, textDecorationLine: 'underline', color: t.colors.accentText },
    filled: { fontSize: 21, fontWeight: '800' },
  };
});

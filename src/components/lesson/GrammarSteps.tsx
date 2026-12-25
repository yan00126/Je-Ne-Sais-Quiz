import { useSQLiteContext } from 'expo-sqlite';
import { useMemo, useState } from 'react';
import { RULE_BY_ID } from '../../data/grammar';
import { drillAt } from '../../data/grammar/drills';
import { play } from '../../lib/audio';
import { logGrammarAnswer } from '../../lib/db';
import { seeded } from '../../lib/distractors';
import type { LessonStep } from '../../lib/lesson';
import { RuleContent, RuleSheet } from '../GrammarViews';
import { Body, Button, Card, Footer, H2, QuietButton } from '../ui';
import { Blank, Options, Prompt, Result, type Option, type StepApi } from './parts';

// The grammar point of the day: the rule in a few lines, examples to hear, the usual mistake.
export function RuleStep({ step, api }: { step: Extract<LessonStep, { kind: 'rule' }>; api: StepApi }) {
  const rule = RULE_BY_ID.get(step.ruleId);
  return (
    <>
      <Prompt icon="library" tag="Point de grammaire">
        Lisez la règle, écoutez les exemples
      </Prompt>
      {rule && (
        <Card>
          <H2>{rule.title}</H2>
          <RuleContent rule={rule} hideMeta />
        </Card>
      )}
      <Footer>
        <Button title="À moi d’essayer" onPress={api.next} />
      </Footer>
    </>
  );
}

export function DrillStep({ step, api }: { step: Extract<LessonStep, { kind: 'drill' }>; api: StepApi }) {
  const db = useSQLiteContext();
  const drill = drillAt(step.ruleId, step.drill);
  const rule = RULE_BY_ID.get(step.ruleId);
  const [picked, setPicked] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const options = useMemo((): Option[] => {
    const list = (drill?.choices ?? []).map((text, i) => ({ key: String(i), text, correct: i === 0 }));
    const rand = seeded(`${step.ruleId}:${step.drill}:${step.tries ?? 0}`);
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }, [drill]);
  if (!drill || !rule) return null;
  const right = picked === '0';
  const blank = drill.prompt.includes('___');

  function pick(o: Option) {
    if (picked !== null) return;
    setPicked(o.key);
    logGrammarAnswer(db, step.ruleId, step.drill, o.correct).catch(() => {});
    api.answer(o.correct, rule!.title);
  }

  return (
    <>
      <Prompt icon="git-compare" tag={step.tries ? 'Encore une fois' : rule.title}>
        {blank ? 'Quel mot va dans la phrase ?' : 'Choisissez la bonne réponse'}
      </Prompt>
      <Card style={{ flexGrow: 1, maxHeight: 220, minHeight: 112, justifyContent: 'center' }}>
        <Blank sentence={drill.prompt} answer={picked === null ? null : drill.choices[0]} outcome={picked === null ? null : right ? 'correct' : 'wrong'} />
      </Card>
      <Options options={options} picked={picked} onPick={pick} />
      {picked === null ? (
        <Footer>
          <QuietButton title="Revoir la règle" icon="library-outline" onPress={() => setOpen(true)} />
        </Footer>
      ) : (
        <Result outcome={right ? 'correct' : 'wrong'} onNext={api.next}>
          <Body>{drill.note}</Body>
          {blank && <QuietButton title="Écouter la phrase" icon="volume-medium" onPress={() => play(drill.prompt.replace('___', drill.choices[0] === '—' ? '' : drill.choices[0]).replace(/[’'] /g, '’'))} />}
        </Result>
      )}
      <RuleSheet rule={open ? rule : null} onClose={() => setOpen(false)} />
    </>
  );
}

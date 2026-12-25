import { useState } from 'react';
import { ComprehensionSession } from '../../components/ComprehensionSession';
import { ModeTabs } from '../../components/ModeTabs';
import { READING } from '../../data/comprehension';

type Mode = 'all' | 'articles';
const MODES = [
  { id: 'all', title: 'Tous' },
  { id: 'articles', title: 'Presse (B2)' },
] as const;
const ARTICLES = READING.filter((i) => i.source);

// Every text, or only those adapted from published articles.
export default function Reading() {
  const [mode, setMode] = useState<Mode>('all');
  return (
    <ComprehensionSession
      key={mode}
      skill="reading"
      items={mode === 'articles' ? ARTICLES : READING}
      header={<ModeTabs modes={MODES} current={mode} onPick={setMode} />}
    />
  );
}

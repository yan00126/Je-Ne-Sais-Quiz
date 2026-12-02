import { useLocalSearchParams } from 'expo-router';
import { Storage } from 'expo-sqlite/kv-store';
import { useState } from 'react';
import { View } from 'react-native';
import { ComprehensionSession } from '../../components/ComprehensionSession';
import { NumberDictation } from '../../components/NumberDictation';
import { Button } from '../../components/ui';
import { LISTENING } from '../../data/comprehension';
import { CATEGORY_BY_ID, type CategoryId } from '../../lib/numbers';

type Mode = 'documents' | 'numbers';
const MODE_KEY = 'listeningMode';

function savedMode(): Mode {
  try {
    return Storage.getItemSync(MODE_KEY) === 'numbers' ? 'numbers' : 'documents';
  } catch {
    return 'documents';
  }
}

// Listening has two exercises: TCF-style documents with questions, and number dictation.
// The screen opens on the one used last.
// `?numbers=time` (or `time:2` for a tier) opens number dictation on one category (used by the fold check).
export default function Listening() {
  const { numbers } = useLocalSearchParams<{ numbers?: string }>();
  const [cat, tier] = (numbers ?? '').split(':');
  const only = CATEGORY_BY_ID.has(cat as CategoryId) ? (cat as CategoryId) : undefined;
  const onlyTier = only && /^[0-2]$/.test(tier ?? '') ? Number(tier) : undefined;
  const [mode, setMode] = useState<Mode>(() => (only ? 'numbers' : savedMode()));

  function choose(m: Mode) {
    setMode(m);
    try {
      Storage.setItemSync(MODE_KEY, m);
    } catch {}
  }

  const tabs = (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      <View style={{ flex: 1 }}>
        <Button title="Documents" variant={mode === 'documents' ? 'solid' : 'outline'} onPress={() => choose('documents')} />
      </View>
      <View style={{ flex: 1 }}>
        <Button title="Nombres" variant={mode === 'numbers' ? 'solid' : 'outline'} onPress={() => choose('numbers')} />
      </View>
    </View>
  );

  return mode === 'numbers' ? (
    <NumberDictation key="numbers" header={tabs} only={only} onlyTier={onlyTier} />
  ) : (
    <ComprehensionSession key="documents" skill="listening" items={LISTENING} header={tabs} />
  );
}

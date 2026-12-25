import { View } from 'react-native';
import { Button } from './ui';

// Side-by-side choices at the top of a practice screen. The chosen one is filled.
export function ModeTabs<T extends string>({ modes, current, onPick }: { modes: readonly { id: T; title: string }[]; current: T; onPick: (id: T) => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {modes.map((m) => (
        <View key={m.id} style={{ flex: 1 }}>
          <Button title={m.title} variant={m.id === current ? 'solid' : 'outline'} onPress={() => onPick(m.id)} />
        </View>
      ))}
    </View>
  );
}

import type { ReactNode } from 'react';
import type { useRecording } from '../lib/useRecording';
import { useTheme } from '../theme/ThemeProvider';
import { Button, QuietButton, Row } from './ui';

// The bottom bar of every speaking exercise: speak → stop → compare with the model → go on.
// One main button at each moment. `help` is what can be done before speaking (hint, hear again, skip).
export function SpeakBar({
  rec, start, nextTitle = 'Continuer', help, onStop, onModel, onNext,
}: {
  rec: ReturnType<typeof useRecording>;
  start: string;
  nextTitle?: string;
  help?: ReactNode;
  onStop: () => void;
  onModel: () => void;
  onNext: () => void;
}) {
  const t = useTheme();
  if (rec.isRecording) return <Button title={`J’ai fini · ${Math.round(rec.seconds)} s`} icon="stop" color={t.colors.red} onPress={onStop} />;
  // Opening the microphone can take a moment the first time: say so, or it looks as if nothing happened.
  if (rec.starting) return <Button title="Le micro s’allume…" icon="mic" disabled onPress={() => {}} />;
  if (rec.uri) {
    return (
      <>
        <Row>
          <Button title="Ma voix" icon="play" variant="outline" onPress={rec.playMine} />
          <Button title="Le modèle" icon="volume-medium" variant="outline" onPress={onModel} />
        </Row>
        <Button title={nextTitle} onPress={onNext} />
        <QuietButton title="Recommencer" icon="refresh" onPress={rec.start} />
      </>
    );
  }
  return (
    <>
      <Button title={start} icon="mic" onPress={rec.start} />
      {help}
    </>
  );
}

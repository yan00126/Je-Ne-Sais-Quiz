import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioPlayer,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { useSQLiteContext } from 'expo-sqlite';
import { useRef, useState } from 'react';
import { Alert } from 'react-native';
import { saveRecording, type RecordingMeta } from './recordings';
import { stopSpeech } from './speech';

// Record yourself, then play it back. Used by shadowing and the guided dialogues.
// Each take is kept in « Mes enregistrements » so you can hear your progress later.
export function useRecording() {
  const db = useSQLiteContext();
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const state = useAudioRecorderState(recorder, 250);
  const player = useAudioPlayer(null);
  const [uri, setUri] = useState<string | null>(null);
  // Bumped on every new take or reset, so a late save doesn't bring back a cleared take.
  const take = useRef(0);

  const [starting, setStarting] = useState(false);
  const busy = useRef(false);

  // A second tap while the microphone is opening does nothing.
  async function start() {
    if (busy.current || state.isRecording) return;
    busy.current = true;
    setStarting(true);
    try {
      await open();
    } catch {
      Alert.alert('Micro indisponible', 'L’enregistrement n’a pas pu commencer. Fermez les autres applis qui utilisent le micro, puis réessayez.');
    } finally {
      busy.current = false;
      setStarting(false);
    }
  }

  async function open() {
    const { granted } = await requestRecordingPermissionsAsync();
    if (!granted) {
      Alert.alert('Micro non autorisé', 'Autorisez le micro dans Réglages pour vous enregistrer.');
      return;
    }
    stopSpeech(); // the microphone must not hear the model
    player.pause();
    take.current++;
    setUri(null);
    await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
    await recorder.prepareToRecordAsync();
    recorder.record();
  }

  async function stop(meta: RecordingMeta) {
    const seconds = state.durationMillis / 1000;
    await recorder.stop();
    // Back to playback mode so recordings play through the loudspeaker, not the earpiece.
    await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
    const temp = recorder.uri;
    if (!temp) return;
    setUri(temp);
    // Saving must never lose the take: if it fails, it still plays from the cache.
    const mine = take.current;
    saveRecording(db, temp, seconds, meta).then((saved) => take.current === mine && setUri(saved), () => {});
  }

  function playMine() {
    if (!uri) return;
    stopSpeech();
    player.replace({ uri });
    player.play();
  }

  function reset() {
    take.current++;
    setUri(null);
  }

  return { isRecording: state.isRecording, starting, seconds: state.durationMillis / 1000, uri, start, stop, playMine, reset };
}

export { speakFr } from './speech';

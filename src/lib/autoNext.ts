import { Storage } from 'expo-sqlite/kv-store';
import { useEffect, useRef } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

// After a right answer on a word there is nothing to read: the word is said, then the next question comes by itself.
// « Continuer » stays on screen for who wants to go faster. It can be turned off in Progrès → Réglages, and is off
// with a screen reader, where a page that changes by itself loses the place.
const KEY = 'autoNext';
export const AFTER_WORD_MS = 350; // a breath once the word has been said
export const LONGEST_MS = 3500; // no end reported (no voice, slow network): go on anyway

export function autoNextEnabled() {
  try {
    return Storage.getItemSync(KEY) !== 'off';
  } catch {
    return true;
  }
}

export function setAutoNextEnabled(on: boolean) {
  try {
    Storage.setItemSync(KEY, on ? 'on' : 'off');
  } catch {}
}

let screenReader = false;
// The web version always answers « on ».
if (Platform.OS !== 'web') {
  AccessibilityInfo.isScreenReaderEnabled().then((on) => (screenReader = on), () => {});
  AccessibilityInfo.addEventListener('screenReaderChanged', (on) => (screenReader = on));
}

// Returns `arm`, to call on a right answer, and `said`, to call when the word has been read out.
// Leaving the page cancels it, and `next` is called at most once per page.
export function useAutoNext(next: () => void) {
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const armed = useRef(false);
  const latest = useRef(next);
  latest.current = next;
  useEffect(() => () => {
    armed.current = false;
    clearTimeout(timer.current);
  }, []);
  function go(ms: number) {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (!armed.current) return;
      armed.current = false;
      latest.current();
    }, ms);
  }
  return {
    arm() {
      if (!autoNextEnabled() || screenReader) return;
      armed.current = true;
      go(LONGEST_MS);
    },
    said() {
      if (armed.current) go(AFTER_WORD_MS);
    },
  };
}

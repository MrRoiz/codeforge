import { keyboardCapturedAtom } from '@app/store';
import { useInput } from 'ink';
import { useSetAtom } from 'jotai';
import { useEffect } from 'react';

type InputHandler = Parameters<typeof useInput>[0];

/**
 * Ink's `useInput` for something that owns the keyboard while it is on screen,
 * like a text field or a modal: the app-wide keys stay off until it is gone.
 */
export function useCapturedInput(onInput: InputHandler) {
  const setKeyboardCaptured = useSetAtom(keyboardCapturedAtom);

  useEffect(() => {
    setKeyboardCaptured(true);
    return () => setKeyboardCaptured(false);
  }, [setKeyboardCaptured]);

  useInput(onInput);
}

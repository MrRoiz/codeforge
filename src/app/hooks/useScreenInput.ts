import { quitPromptOpenAtom } from '@app/store';
import { useInput } from 'ink';
import { useAtomValue } from 'jotai';

type InputHandler = Parameters<typeof useInput>[0];

/**
 * Ink's `useInput` for everything inside a screen: it goes quiet while the quit
 * prompt waits for an answer, so a key never does two things at once.
 */
export function useScreenInput(
  onInput: InputHandler,
  { isActive = true }: { isActive?: boolean } = {},
) {
  const isQuitPromptOpen = useAtomValue(quitPromptOpenAtom);

  useInput(onInput, { isActive: isActive && !isQuitPromptOpen });
}

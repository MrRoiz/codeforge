import { keyboardCapturedAtom, quitPromptOpenAtom } from '@app/store';
import { openRepo } from '@utils/open';
import { useInput } from 'ink';
import { useAtomValue, useSetAtom } from 'jotai';

/**
 * App-wide shortcuts that work on any screen: `q` asks whether to quit and `p`
 * opens the project repo. Renders nothing (`ScreenFrame` draws the quit modal)
 * and stays off while a text field or a modal owns the keyboard.
 */
export function GlobalKeys() {
  const isKeyboardCaptured = useAtomValue(keyboardCapturedAtom);
  const setIsQuitPromptOpen = useSetAtom(quitPromptOpenAtom);

  useInput(
    (input) => {
      if (input === 'q') {
        setIsQuitPromptOpen(true);
      }
      if (input === 'p') {
        openRepo();
      }
    },
    { isActive: !isKeyboardCaptured },
  );

  return null;
}

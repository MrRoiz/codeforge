import { confirmAtom, quitPromptOpenAtom, searchActiveAtom } from '@app/store';
import { readAnswer } from '@components/keys';
import { openRepo } from '@utils/open';
import { useApp, useInput } from 'ink';
import { useAtom, useAtomValue } from 'jotai';

/**
 * App-wide shortcuts that work on any screen: `q` asks whether to quit and `p`
 * opens the project repo. Renders nothing (`ScreenFrame` draws the quit prompt)
 * and stays off while a screen is capturing text (settings, search, confirmations).
 */
export function GlobalKeys() {
  const { exit } = useApp();
  const confirm = useAtomValue(confirmAtom);
  const searchActive = useAtomValue(searchActiveAtom);
  const [isQuitPromptOpen, setIsQuitPromptOpen] = useAtom(quitPromptOpenAtom);

  useInput(
    (input) => {
      if (input === 'q') {
        setIsQuitPromptOpen(true);
      }
      if (input === 'p') {
        openRepo();
      }
    },
    { isActive: !searchActive && !confirm && !isQuitPromptOpen },
  );

  useInput(
    (input, key) => {
      const answer = readAnswer(input, key);
      if (answer === 'yes') {
        exit();
      }
      if (answer === 'no') {
        setIsQuitPromptOpen(false);
      }
    },
    { isActive: isQuitPromptOpen },
  );

  return null;
}

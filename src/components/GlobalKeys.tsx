import { confirmAtom, quitPromptOpenAtom, searchActiveAtom } from '@app/store';
import { openRepo } from '@utils/open';
import { useInput } from 'ink';
import { useAtom, useAtomValue } from 'jotai';

/**
 * App-wide shortcuts that work on any screen: `q` asks whether to quit and `p`
 * opens the project repo. Renders nothing (`ScreenFrame` draws the quit modal)
 * and stays off while a screen is capturing text or a modal is open.
 */
export function GlobalKeys() {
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

  return null;
}

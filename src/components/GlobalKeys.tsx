import { confirmAtom, searchActiveAtom } from '@app/store';
import { openRepo } from '@utils/open';
import { useApp, useInput } from 'ink';
import { useAtomValue } from 'jotai';

/**
 * App-wide shortcuts that work on any screen: `q` quits and `p` opens the
 * project repo. Renders nothing — it only registers input handling, and stays
 * off while a screen is capturing text (settings, search, confirmations).
 */
export function GlobalKeys() {
  const { exit } = useApp();
  const confirm = useAtomValue(confirmAtom);
  const searchActive = useAtomValue(searchActiveAtom);

  useInput(
    (input) => {
      if (input === 'q') {
        exit();
      }
      if (input === 'p') {
        openRepo();
      }
    },
    { isActive: !searchActive && !confirm },
  );

  return null;
}

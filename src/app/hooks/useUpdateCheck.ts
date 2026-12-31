import { configAtom, updateInfoAtom } from '@app/store';
import { checkForUpdates } from '@utils/updates';
import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect } from 'react';

/** Fire-and-forget update check at startup; never blocks or breaks the app. */
export function useUpdateCheck(): void {
  const isEnabled = useAtomValue(configAtom).updateCheck !== false;
  const setUpdateInfo = useSetAtom(updateInfoAtom);

  useEffect(() => {
    if (isEnabled) {
      void checkForUpdates().then(setUpdateInfo);
    }
  }, [isEnabled, setUpdateInfo]);
}

import { useUpdateCheck } from '@app/hooks/useUpdateCheck';
import { Layout } from '@app/Layout';
import { ExerciseList } from '@app/screens/ExerciseList';
import { ExerciseView } from '@app/screens/ExerciseView';
import { MainMenu } from '@app/screens/MainMenu';
import { ResultsView } from '@app/screens/ResultsView';
import { RunningView } from '@app/screens/RunningView';
import { SettingsView } from '@app/screens/SettingsView';
import { screenAtom } from '@app/store';
import { GlobalKeys } from '@components/GlobalKeys';
import { useAtomValue } from 'jotai';

/**
 * The app shell: global shortcuts, the startup update check and the router.
 * Each screen owns its own state via atoms and draws itself in a `ScreenFrame`.
 */
export function App() {
  const screen = useAtomValue(screenAtom);
  useUpdateCheck();

  return (
    <Layout>
      <GlobalKeys />

      {screen === 'menu' ? <MainMenu /> : null}
      {screen === 'settings' ? <SettingsView /> : null}
      {screen === 'list' ? <ExerciseList /> : null}
      {screen === 'exercise' ? <ExerciseView /> : null}
      {screen === 'running' ? <RunningView /> : null}
      {screen === 'results' ? <ResultsView /> : null}
    </Layout>
  );
}

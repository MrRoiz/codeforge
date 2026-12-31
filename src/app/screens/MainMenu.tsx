import { useExerciseActions } from '@app/hooks/useExerciseActions';
import { PAGE_PADDING_COLUMNS, useFrameSize } from '@app/hooks/useFrameSize';
import { screenAtom, statusAtom, updateInfoAtom } from '@app/store';
import { KeyBar, type KeyHint } from '@components/keys';
import { LOGO_COLUMNS, Logo } from '@components/Logo';
import { ProgressOverview } from '@components/ProgressOverview';
import { ScreenFrame } from '@components/ScreenFrame';
import { Select, type SelectItem } from '@components/Select';
import { getRandomExercise } from '@exercises';
import { VERSION } from '@utils/cli';
import { pickWelcome } from '@utils/welcome';
import { Box, Text } from 'ink';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useState } from 'react';

type MenuAction = 'train' | 'random' | 'settings';

const MENU_LABEL_COLUMNS = 20;
// Enough rows to separate the blocks with two blank lines instead of one.
const ROOMY_CONTENT_ROWS = 20;

const MENU_ITEMS: SelectItem<MenuAction>[] = [
  {
    key: 'train',
    label: 'Train',
    value: 'train',
    trailing: <Text dimColor>browse by difficulty or pattern</Text>,
  },
  {
    key: 'random',
    label: 'Random challenge',
    value: 'random',
    trailing: <Text dimColor>let codeforge choose</Text>,
  },
  {
    key: 'settings',
    label: 'Settings',
    value: 'settings',
    trailing: <Text dimColor>exercises folder, reset progress</Text>,
  },
];

const KEYS: KeyHint[] = [
  ['enter', 'select'],
  ['↑↓', 'move'],
  ['p', 'github'],
];

function VersionLine() {
  const updateInfo = useAtomValue(updateInfoAtom);

  return (
    <Box width="100%" justifyContent="space-between">
      <Text dimColor>{VERSION}</Text>
      {updateInfo ? <Text color="green">v{updateInfo.latest} available</Text> : null}
    </Box>
  );
}

export function MainMenu() {
  const { columns, contentRows } = useFrameSize();
  const [status, setStatus] = useAtom(statusAtom);
  const setScreen = useSetAtom(screenAtom);
  const { openExercise } = useExerciseActions();
  const [welcome] = useState(() => pickWelcome());

  const width = Math.min(LOGO_COLUMNS, columns - PAGE_PADDING_COLUMNS * 2);

  const onSelect = (action: MenuAction) => {
    setStatus(undefined);

    if (action === 'train') {
      setScreen('list');
    }
    if (action === 'random') {
      void openExercise(getRandomExercise());
    }
    if (action === 'settings') {
      setScreen('settings');
    }
  };

  return (
    <ScreenFrame header={<VersionLine />} footer={<KeyBar hints={KEYS} />}>
      <Box
        flexDirection="column"
        flexGrow={1}
        alignSelf="center"
        justifyContent="center"
        width={width}
        rowGap={contentRows >= ROOMY_CONTENT_ROWS ? 2 : 1}
      >
        <Box flexDirection="column" flexShrink={0} rowGap={1}>
          <Logo />
          <Text dimColor={!status} color={status ? 'green' : undefined} wrap="truncate-end">
            {status ?? welcome}
          </Text>
        </Box>
        <Select<MenuAction>
          items={MENU_ITEMS}
          labelColumns={MENU_LABEL_COLUMNS}
          onSelect={onSelect}
        />
        <ProgressOverview columns={width} />
      </Box>
    </ScreenFrame>
  );
}

import { useAppPersistedState } from '@app/hooks/useAppPersistedState';
import { useConfigActions } from '@app/hooks/useConfigActions';
import { useScreenInput } from '@app/hooks/useScreenInput';
import {
  defaultDirAtom,
  exercisesDirAtom,
  screenAtom,
  searchActiveAtom,
  statusAtom,
} from '@app/store';
import { ConfirmPrompt, KeyBar, type KeyHint, KeyRow, readAnswer } from '@components/keys';
import { Breadcrumbs, ScreenFrame } from '@components/ScreenFrame';
import { MARKER_COLUMNS, SELECTED_MARKER } from '@components/Select';
import { Field, TextInput } from '@components/TextInput';
import { Prose } from '@components/ui';
import { expandPath, homeRelative } from '@utils/config';
import { backupsDirLabel } from '@utils/state';
import { Box, Text } from 'ink';
import { useAtomValue, useSetAtom } from 'jotai';
import { type ReactNode, useEffect, useState } from 'react';

type Setting = 'folder' | 'reset';

/** What the keyboard does: move between settings, type a path, or answer a prompt. */
type Mode = 'browsing' | 'editing' | 'confirming';

const BROWSE_KEYS: Record<Setting, KeyHint[]> = {
  folder: [
    ['enter', 'edit'],
    ['↑↓', 'move'],
    ['esc', 'back'],
  ],
  reset: [
    ['enter', 'reset'],
    ['↑↓', 'move'],
    ['esc', 'back'],
  ],
};

const EDIT_KEYS: KeyHint[] = [
  ['enter', 'save'],
  ['ctrl+u', 'clear'],
  ['esc', 'cancel'],
];

function SettingItem({
  title,
  description,
  isSelected,
  children,
}: {
  title: string;
  description: string;
  isSelected: boolean;
  children?: ReactNode;
}) {
  return (
    <Box flexShrink={0}>
      <Box width={MARKER_COLUMNS} flexShrink={0}>
        <Text color="cyan">{isSelected ? SELECTED_MARKER : ' '}</Text>
      </Box>
      <Box flexDirection="column" flexGrow={1} flexShrink={1}>
        <Text bold={isSelected} color={isSelected ? 'cyan' : undefined}>
          {title}
        </Text>
        <Prose dimColor>{description}</Prose>
        {children}
      </Box>
    </Box>
  );
}

export function SettingsView() {
  const currentDir = useAtomValue(exercisesDirAtom);
  const defaultDir = useAtomValue(defaultDirAtom);
  const setScreen = useSetAtom(screenAtom);
  const setStatus = useSetAtom(statusAtom);
  const setSearchActive = useSetAtom(searchActiveAtom);
  const persistedState = useAppPersistedState();
  const { saveDir } = useConfigActions();

  const [selected, setSelected] = useState<Setting>('folder');
  const [mode, setMode] = useState<Mode>('browsing');
  const [draft, setDraft] = useState('');

  // Typing a path or answering the prompt must not trigger the app-wide keys.
  useEffect(() => {
    setSearchActive(mode !== 'browsing');
    return () => setSearchActive(false);
  }, [mode, setSearchActive]);

  const goHome = () => setScreen('menu');

  const editFolder = () => {
    setDraft(homeRelative(currentDir));
    setMode('editing');
  };

  const submitFolder = async () => {
    const resolved = draft.trim() === '' ? defaultDir : expandPath(draft);
    await saveDir(resolved);
    goHome();
  };

  const resetProgress = () => {
    persistedState.resetAll();
    setStatus(`Progress reset. The backup is in ${backupsDirLabel()}`);
    goHome();
  };

  useScreenInput(
    (input, key) => {
      const answer = readAnswer(input, key);
      if (answer === 'yes') {
        resetProgress();
      }
      if (answer === 'no') {
        setMode('browsing');
      }
    },
    { isActive: mode === 'confirming' },
  );

  useScreenInput(
    (input, key) => {
      const isMove = key.upArrow || key.downArrow || input === 'k' || input === 'j';

      if (isMove) {
        setSelected(selected === 'folder' ? 'reset' : 'folder');
      } else if (key.escape) {
        goHome();
      } else if (key.return && selected === 'folder') {
        editFolder();
      } else if (key.return) {
        setMode('confirming');
      }
    },
    { isActive: mode === 'browsing' },
  );

  const renderFooter = () => {
    if (mode === 'confirming') {
      return (
        <ConfirmPrompt
          title="Reset all your progress?"
          description={`Clears every attempt, solve, best time and note. Your solutions stay. A backup goes to ${backupsDirLabel()} first.`}
          hints={[
            ['y', 'reset everything'],
            ['n', 'cancel'],
          ]}
        />
      );
    }
    if (mode === 'editing') {
      return <KeyRow hints={EDIT_KEYS} />;
    }
    return <KeyBar hints={BROWSE_KEYS[selected]} />;
  };

  return (
    <ScreenFrame header={<Breadcrumbs path={['Settings']} />} footer={renderFooter()}>
      <Box flexDirection="column" rowGap={2}>
        <SettingItem
          title="Exercises folder"
          description="Where codeforge creates each exercise."
          isSelected={selected === 'folder'}
        >
          <Box marginTop={1} flexDirection="column">
            {mode === 'editing' ? (
              <>
                <Field>
                  <TextInput
                    value={draft}
                    onChange={setDraft}
                    onSubmit={() => void submitFolder()}
                    onCancel={() => setMode('browsing')}
                    placeholder={homeRelative(defaultDir)}
                  />
                </Field>
                <Prose dimColor>Leave it empty to use the default. ~ is your home folder.</Prose>
              </>
            ) : (
              <Text>{homeRelative(currentDir)}</Text>
            )}
          </Box>
        </SettingItem>

        <SettingItem
          title="Reset progress"
          description="Clears attempts, solves, best times and notes. Keeps your solutions."
          isSelected={selected === 'reset'}
        />
      </Box>
    </ScreenFrame>
  );
}

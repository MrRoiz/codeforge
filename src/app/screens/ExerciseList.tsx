import { useExerciseActions } from '@app/hooks/useExerciseActions';
import { useFrameSize } from '@app/hooks/useFrameSize';
import { useScreenInput } from '@app/hooks/useScreenInput';
import {
  appStateAtom,
  difficultyAtom,
  filteredExercisesAtom,
  screenAtom,
  searchActiveAtom,
} from '@app/store';
import { DifficultyTabs, neighborChoice } from '@components/DifficultyTabs';
import { ExercisePreview } from '@components/exercise';
import { KeyBar, type KeyHint, KeyRow } from '@components/keys';
import { Breadcrumbs, ScreenFrame } from '@components/ScreenFrame';
import { Select, type SelectItem } from '@components/Select';
import { TextInput } from '@components/TextInput';
import { DifficultyLabel } from '@components/ui';
import { exercises } from '@exercises';
import type { Exercise } from '@exercises/types';
import { Box, Text } from 'ink';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useState } from 'react';

const SOLVED_COLUMNS = 2;
const DIFFICULTY_COLUMNS = 9;
const TIME_COLUMNS = 9;
// the tabs or the search box, and the blank row under them
const FILTER_ROWS = 2;

const BROWSE_KEYS: KeyHint[] = [
  ['enter', 'open'],
  ['↑↓', 'move'],
  ['←→', 'difficulty'],
  ['/', 'search'],
  ['esc', 'back'],
];

const SEARCH_KEYS: KeyHint[] = [
  ['enter', 'open'],
  ['↑↓', 'move'],
  ['ctrl+u', 'clear'],
  ['esc', 'close search'],
];

/** The exercises whose name or type contains the query; all of them when it is blank. */
function searchExercises(query: string): Exercise[] {
  const needle = query.trim().toLowerCase();

  return exercises.filter(
    ({ name, type }) => name.toLowerCase().includes(needle) || type.toLowerCase().includes(needle),
  );
}

function SearchBox({
  query,
  matches,
  onChange,
  onClose,
}: {
  query: string;
  matches: number;
  onChange: (query: string) => void;
  onClose: () => void;
}) {
  return (
    <Box flexShrink={0} columnGap={1}>
      <Text bold color="cyan">
        /
      </Text>
      <Box flexGrow={1}>
        <TextInput
          value={query}
          onChange={onChange}
          onCancel={onClose}
          placeholder="name or pattern, in every difficulty"
        />
      </Box>
      <Text dimColor>
        {matches} {matches === 1 ? 'match' : 'matches'}
      </Text>
    </Box>
  );
}

export function ExerciseList() {
  const [difficulty, setDifficulty] = useAtom(difficultyAtom);
  const difficultyExercises = useAtomValue(filteredExercisesAtom);
  const state = useAtomValue(appStateAtom);
  const setSearchActive = useSetAtom(searchActiveAtom);
  const setScreen = useSetAtom(screenAtom);
  const { openExercise } = useExerciseActions();
  const { contentRows } = useFrameSize();

  const [highlighted, setHighlighted] = useState<Exercise>(difficultyExercises[0]);
  const [isSearching, setIsSearching] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSearchActive(isSearching);
    return () => setSearchActive(false);
  }, [isSearching, setSearchActive]);

  const shown = isSearching ? searchExercises(query) : difficultyExercises;
  const hasMixedDifficulties = isSearching || difficulty === 'all';

  const closeSearch = () => {
    setIsSearching(false);
    setQuery('');
  };

  useScreenInput(
    (input, key) => {
      if (key.escape) {
        setScreen('menu');
      } else if (key.leftArrow || input === 'h') {
        setDifficulty(neighborChoice(difficulty, -1));
      } else if (key.rightArrow || input === 'l') {
        setDifficulty(neighborChoice(difficulty, 1));
      } else if (input === '/') {
        setIsSearching(true);
      }
    },
    { isActive: !isSearching },
  );

  const toItem = (exercise: Exercise): SelectItem<Exercise> => ({
    key: exercise.id,
    label: exercise.name,
    value: exercise,
    leading: (
      <Box width={SOLVED_COLUMNS} flexShrink={0}>
        <Text color="green">{state.exercises[exercise.id]?.solves ? '✓' : ' '}</Text>
      </Box>
    ),
    trailing: (
      <Box flexShrink={0} marginLeft={2}>
        {hasMixedDifficulties ? (
          <Box width={DIFFICULTY_COLUMNS}>
            <DifficultyLabel difficulty={exercise.difficulty} />
          </Box>
        ) : null}
        <Box width={TIME_COLUMNS} justifyContent="flex-end">
          <Text dimColor>{exercise.time}</Text>
        </Box>
      </Box>
    ),
  });

  return (
    <ScreenFrame
      header={<Breadcrumbs path={['Train']} />}
      footer={isSearching ? <KeyRow hints={SEARCH_KEYS} /> : <KeyBar hints={BROWSE_KEYS} />}
      aside={
        shown.length === 0 ? null : (
          <ExercisePreview exercise={highlighted} stat={state.exercises[highlighted.id]} />
        )
      }
    >
      <Box flexDirection="column" rowGap={1}>
        {isSearching ? (
          <SearchBox
            query={query}
            matches={shown.length}
            onChange={setQuery}
            onClose={closeSearch}
          />
        ) : (
          <DifficultyTabs active={difficulty} />
        )}

        {shown.length === 0 ? (
          <Text dimColor>No exercises match “{query}”.</Text>
        ) : (
          <Select<Exercise>
            // a new list starts from its first row
            key={isSearching ? `search:${query}` : difficulty}
            items={shown.map(toItem)}
            onSelect={(exercise) => void openExercise(exercise)}
            onHighlight={setHighlighted}
            isTyping={isSearching}
            maxRows={contentRows - FILTER_ROWS}
          />
        )}
      </Box>
    </ScreenFrame>
  );
}

import { type DifficultyChoice, difficultyCountsAtom } from '@app/store';
import { difficultyName } from '@components/ui';
import { DIFFICULTIES } from '@exercises/types';
import { Box, Text } from 'ink';
import { useAtomValue } from 'jotai';

const CHOICES: DifficultyChoice[] = ['all', ...DIFFICULTIES];

/** The choice `step` tabs away from `current`, wrapping around at the ends. */
export function neighborChoice(current: DifficultyChoice, step: number): DifficultyChoice {
  const index = CHOICES.indexOf(current) + step;
  return CHOICES[(index + CHOICES.length) % CHOICES.length];
}

/** The exercise list's difficulty filter, with how many exercises each tab holds. */
export function DifficultyTabs({ active }: { active: DifficultyChoice }) {
  const counts = useAtomValue(difficultyCountsAtom);

  return (
    <Box columnGap={4} flexShrink={0}>
      {CHOICES.map((choice) => {
        const isActive = choice === active;
        return (
          <Text key={choice}>
            <Text bold={isActive} underline={isActive} color={isActive ? 'cyan' : undefined}>
              {choice === 'all' ? 'All' : difficultyName(choice)}
            </Text>
            <Text dimColor> {counts[choice]}</Text>
          </Text>
        );
      })}
    </Box>
  );
}

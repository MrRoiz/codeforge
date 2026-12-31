import { progressSummaryAtom } from '@app/store';
import { difficultyColor, difficultyName, ProgressBar } from '@components/ui';
import { DIFFICULTIES } from '@exercises/types';
import { Box, Text } from 'ink';
import { useAtomValue } from 'jotai';

const LABEL_COLUMNS = 9;
const COUNT_COLUMNS = 8;

/** Home-screen summary: how much of the catalog is solved, by difficulty. */
export function ProgressOverview({ columns }: { columns: number }) {
  const { solved, total, attempts, byDifficulty } = useAtomValue(progressSummaryAtom);
  const barColumns = columns - LABEL_COLUMNS - COUNT_COLUMNS;

  return (
    <Box flexDirection="column" flexShrink={0} width={columns}>
      <Box justifyContent="space-between" marginBottom={1}>
        <Text>
          <Text bold>{solved}</Text> of {total} solved
        </Text>
        <Text dimColor>
          {attempts} {attempts === 1 ? 'attempt' : 'attempts'}
        </Text>
      </Box>

      {DIFFICULTIES.map((difficulty) => {
        const progress = byDifficulty[difficulty];
        return (
          <Box key={difficulty}>
            <Box width={LABEL_COLUMNS}>
              <Text>{difficultyName(difficulty)}</Text>
            </Box>
            <ProgressBar
              done={progress.solved}
              total={progress.total}
              columns={barColumns}
              color={difficultyColor(difficulty)}
            />
            <Box width={COUNT_COLUMNS} justifyContent="flex-end">
              <Text dimColor>
                {progress.solved}/{progress.total}
              </Text>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}

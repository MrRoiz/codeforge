import { DifficultyLabel, type FactRow, Facts, Prose, truncateNote } from '@components/ui';
import type { Exercise } from '@exercises/types';
import type { ExerciseStat } from '@utils/state';
import { formatDate, formatDateTime, formatDuration } from '@utils/time';
import { Box, Text } from 'ink';

// About eight lines of the side panel.
const PREVIEW_DESCRIPTION_LENGTH = 220;

/** One line with the exercise's difficulty, technique and expected time. */
export function ExerciseMeta({ exercise }: { exercise: Exercise }) {
  return (
    <Box columnGap={2} flexShrink={0}>
      <DifficultyLabel difficulty={exercise.difficulty} />
      <Text dimColor>{exercise.type}</Text>
      <Text dimColor>{exercise.time}</Text>
    </Box>
  );
}

/** What we have recorded for an exercise, for the side panel. */
export function ExerciseFacts({ exercise, stat }: { exercise: Exercise; stat?: ExerciseStat }) {
  const bestTimeMs = stat?.bestTimeAttempt?.timeMs;
  const bestComplexity = stat?.bestComplexityAttempt?.complexity?.label;

  const rows: FactRow[] = [{ label: 'attempts', value: String(stat?.attempts || 'none yet') }];
  if (stat?.solves) {
    rows.push({ label: 'solves', value: String(stat.solves) });
  }
  if (bestTimeMs != null) {
    rows.push({ label: 'best time', value: formatDuration(bestTimeMs) });
  }
  if (bestComplexity) {
    rows.push({ label: 'best Big-O', value: bestComplexity, color: 'magenta' });
  }
  if (stat?.lastAttempt) {
    rows.push({ label: 'last run', value: formatDateTime(stat.lastAttempt) });
  }
  rows.push({ label: 'added', value: formatDate(exercise.createdAt) });

  return <Facts rows={rows} />;
}

function clipDescription(description: string): string {
  if (description.length <= PREVIEW_DESCRIPTION_LENGTH) {
    return description;
  }
  return `${description.slice(0, PREVIEW_DESCRIPTION_LENGTH).trimEnd()}…`;
}

/** The side panel of the exercise list: a preview of the highlighted exercise. */
export function ExercisePreview({ exercise, stat }: { exercise: Exercise; stat?: ExerciseStat }) {
  return (
    <>
      <Box flexDirection="column" flexShrink={0}>
        <Text bold>{exercise.name}</Text>
        <Text>
          <DifficultyLabel difficulty={exercise.difficulty} />
          <Text dimColor>
            {'  '}
            {exercise.type}
          </Text>
        </Text>
      </Box>

      {/* the description gives up rows first when the panel is short */}
      <Box marginTop={1} flexShrink={1} minHeight={0} overflowY="hidden" flexDirection="column">
        <Box flexShrink={0}>
          <Prose>{clipDescription(exercise.description)}</Prose>
        </Box>
      </Box>

      <Box marginTop={1} flexShrink={0}>
        <ExerciseFacts exercise={exercise} stat={stat} />
      </Box>

      {stat?.note ? (
        <Box marginTop={1} flexDirection="column" flexShrink={0}>
          <Text dimColor>note</Text>
          <Prose>{truncateNote(stat.note)}</Prose>
        </Box>
      ) : null}
    </>
  );
}

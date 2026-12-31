import { Clock } from '@components/Clock';
import { ExerciseFacts } from '@components/exercise';
import { KeyLabel } from '@components/keys';
import { formatDuration, Prose, truncateNote } from '@components/ui';
import type { Exercise } from '@exercises/types';
import type { ExerciseStat } from '@utils/state';
import { Box, Text } from 'ink';

/**
 * Where the clock stands: not started yet, off because a solution already
 * exists, running, or stopped by a passing run.
 */
export type ClockStatus = 'idle' | 'blocked' | 'running' | 'solved';

export interface ClockReading {
  status: ClockStatus;
  timeMs: number;
}

const STATUS_COLORS = { running: 'cyan', solved: 'green' } as const;
const STATUS_CAPTIONS = { running: 'on the clock', solved: 'solved' } as const;

const RESET_LABEL = 'reset stats and note';

function hasStats(stat?: ExerciseStat): boolean {
  return Boolean(stat?.attempts || stat?.note);
}

function ClockPanel({ clock }: { clock: ClockReading }) {
  const { status, timeMs } = clock;

  if (status === 'blocked') {
    return <Prose>You already have a solution here, so the clock is off.</Prose>;
  }
  if (status === 'idle') {
    return (
      <>
        <Text bold>Not started</Text>
        <Prose dimColor>Reading is free. The clock starts when you do.</Prose>
      </>
    );
  }
  return <Clock timeMs={timeMs} caption={STATUS_CAPTIONS[status]} color={STATUS_COLORS[status]} />;
}

/** The side panel of an exercise: the clock, its stats, and its note. */
export function ExercisePanel({
  exercise,
  stat,
  clock,
}: {
  exercise: Exercise;
  stat?: ExerciseStat;
  clock: ClockReading;
}) {
  return (
    <Box flexDirection="column" flexShrink={0} rowGap={1}>
      <Box flexDirection="column">
        <ClockPanel clock={clock} />
      </Box>

      <ExerciseFacts exercise={exercise} stat={stat} />

      <Box flexDirection="column">
        <KeyLabel hint={['n', stat?.note ? 'note' : 'add a note']} />
        {stat?.note ? <Prose>{truncateNote(stat.note)}</Prose> : null}
      </Box>

      {hasStats(stat) ? <KeyLabel hint={['x', RESET_LABEL]} /> : null}
    </Box>
  );
}

function ClockSummary({ clock }: { clock: ClockReading }) {
  const { status, timeMs } = clock;

  if (status === 'blocked') {
    return <Text>You already have a solution, so the clock is off</Text>;
  }
  if (status === 'idle') {
    return <Text>Not started</Text>;
  }
  return (
    <Text>
      <Text bold color={STATUS_COLORS[status]}>
        {formatDuration(timeMs)}
      </Text>
      <Text dimColor> {STATUS_CAPTIONS[status]}</Text>
    </Text>
  );
}

/** The essentials of the panel in one line, for terminals too narrow for it. */
export function ExerciseSummaryLine({ stat, clock }: { stat?: ExerciseStat; clock: ClockReading }) {
  const attempts = stat?.attempts ?? 0;
  const bestTimeMs = stat?.bestTimeAttempt?.timeMs;

  return (
    <Box columnGap={3} flexWrap="wrap" flexShrink={0}>
      <ClockSummary clock={clock} />
      {attempts > 0 ? (
        <Text dimColor>
          {attempts} {attempts === 1 ? 'attempt' : 'attempts'}
        </Text>
      ) : null}
      {bestTimeMs == null ? null : <Text dimColor>best {formatDuration(bestTimeMs)}</Text>}
      {hasStats(stat) ? <KeyLabel hint={['x', 'reset']} /> : null}
    </Box>
  );
}

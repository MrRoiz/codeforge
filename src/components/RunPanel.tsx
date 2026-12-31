import { useElapsed } from '@app/hooks/useElapsed';
import {
  complexityAtom,
  elapsedMsAtom,
  newBestAtom,
  sessionAttemptsAtom,
  startedAtAtom,
} from '@app/store';
import { Clock } from '@components/Clock';
import { GrowthCurve } from '@components/GrowthCurve';
import { type FactRow, Facts, Prose } from '@components/ui';
import { formatDuration } from '@utils/time';
import { Box, Text } from 'ink';
import { useAtomValue } from 'jotai';

interface RunClock {
  timeMs: number;
  caption: string;
  color: string;
  isHighlighted: boolean;
}

/** The clock after a run: stopped by a pass, still going after a failure, or never on. */
function useRunClock(): RunClock | null {
  const startedAt = useAtomValue(startedAtAtom);
  const solvedInMs = useAtomValue(elapsedMsAtom);
  const newBest = useAtomValue(newBestAtom);
  const runningMs = useElapsed(startedAt);

  if (solvedInMs !== null) {
    const caption = newBest.time ? 'new best time' : 'solved';
    return { timeMs: solvedInMs, caption, color: 'green', isHighlighted: newBest.time };
  }
  if (startedAt !== null) {
    return {
      timeMs: runningMs,
      caption: 'still on the clock',
      color: 'cyan',
      isHighlighted: false,
    };
  }
  return null;
}

/** The headline facts of a run: how many tries it took and the solution's Big-O. */
function useRunFacts(): FactRow[] {
  const complexity = useAtomValue(complexityAtom);
  const attempts = useAtomValue(sessionAttemptsAtom);
  const newBest = useAtomValue(newBestAtom);

  const rows: FactRow[] = [];
  if (attempts > 0) {
    rows.push({ label: 'attempts', value: String(attempts) });
  }
  if (complexity) {
    const suffix = newBest.complexity ? ', new best' : '';
    rows.push({ label: 'complexity', value: `${complexity.label}${suffix}`, color: 'magenta' });
  }
  return rows;
}

/** The side panel of the results: the clock and what the run says about the solution. */
export function RunPanel() {
  const clock = useRunClock();
  const facts = useRunFacts();
  const complexity = useAtomValue(complexityAtom);

  return (
    <Box flexDirection="column" rowGap={1}>
      {clock ? <Clock {...clock} /> : <Text dimColor>Untimed run</Text>}
      <Facts rows={facts} />
      {complexity ? (
        <Box flexDirection="column">
          <GrowthCurve label={complexity.label} />
          <Text dimColor>{complexity.confidence} confidence</Text>
          <Prose dimColor>{complexity.detail}</Prose>
        </Box>
      ) : null}
    </Box>
  );
}

/** The panel in one line, for terminals too narrow for it. */
export function RunSummaryLine() {
  const clock = useRunClock();
  const facts = useRunFacts();
  const complexity = useAtomValue(complexityAtom);

  return (
    <Box columnGap={3} flexWrap="wrap" flexShrink={0}>
      {clock ? (
        <Text>
          <Text bold color={clock.color}>
            {formatDuration(clock.timeMs)}
          </Text>
          <Text dimColor> {clock.caption}</Text>
        </Text>
      ) : (
        <Text dimColor>Untimed run</Text>
      )}
      {facts.map(({ label, value, color }) => (
        <Text key={label}>
          <Text dimColor>{label} </Text>
          <Text color={color}>{value}</Text>
        </Text>
      ))}
      {complexity ? (
        <Text dimColor>
          {complexity.confidence} confidence, {complexity.detail}
        </Text>
      ) : null}
    </Box>
  );
}

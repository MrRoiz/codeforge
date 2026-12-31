import { useElapsed } from '@app/hooks/useElapsed';
import { useExerciseActions } from '@app/hooks/useExerciseActions';
import { useFrameSize } from '@app/hooks/useFrameSize';
import { useScreenInput } from '@app/hooks/useScreenInput';
import {
  complexityAtom,
  elapsedMsAtom,
  exerciseAtom,
  newBestAtom,
  resultAtom,
  screenAtom,
  sessionAttemptsAtom,
  startedAtAtom,
} from '@app/store';
import { Clock } from '@components/Clock';
import { GrowthCurve } from '@components/GrowthCurve';
import { KeyBar, type KeyHint } from '@components/keys';
import { Breadcrumbs, ScreenFrame } from '@components/ScreenFrame';
import { ScrollView } from '@components/ScrollView';
import { FailedCase, gradedCases, PassedCase, PassedSummary } from '@components/testCases';
import { type FactRow, Facts, formatDuration, ProgressBar, Prose } from '@components/ui';
import type { Exercise } from '@exercises/types';
import { pickQuote } from '@utils/quotes';
import type { TestRunResult } from '@utils/runTests';
import { Box, Text } from 'ink';
import { useAtomValue, useSetAtom } from 'jotai';
import { useState } from 'react';

const PASSED_KEYS: KeyHint[] = [
  ['esc', 'back to exercise'],
  ['o', 'open editor'],
  ['t', 'run again'],
];

const FAILED_KEYS: KeyHint[] = [
  ['o', 'open editor'],
  ['t', 'run again'],
  ['↑↓', 'scroll'],
  ['esc', 'back'],
];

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

function RunPanel({ clock, facts }: { clock: RunClock | null; facts: FactRow[] }) {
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
function RunSummaryLine({ clock, facts }: { clock: RunClock | null; facts: FactRow[] }) {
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

function Verdict({ result }: { result: TestRunResult }) {
  const { passed, numPassed, numTotal } = result;
  const { contentColumns } = useFrameSize();

  if (numTotal === 0) {
    return (
      <Text bold color="red">
        ✗ The tests could not run
      </Text>
    );
  }
  return (
    <>
      <Text bold color={passed ? 'green' : 'red'}>
        {passed
          ? `✓ All ${numTotal} tests passed`
          : `✗ ${numTotal - numPassed} of ${numTotal} tests failed`}
      </Text>
      <ProgressBar
        done={numPassed}
        total={numTotal}
        columns={contentColumns}
        color="green"
        restColor="red"
      />
    </>
  );
}

/** The reward for a pass: a filled block, so it stands out in every terminal theme. */
function Celebration({ message }: { message: string }) {
  return (
    <Box marginTop={1} alignSelf="flex-start" paddingX={1} backgroundColor="green">
      <Prose color="black">{message}</Prose>
    </Box>
  );
}

function CaseList({ exercise, result }: { exercise: Exercise; result: TestRunResult }) {
  if (result.rawError) {
    return <Text wrap="wrap">{result.rawError}</Text>;
  }

  const cases = gradedCases(exercise, result.cases);
  if (result.passed) {
    return cases.map((graded) => <PassedCase key={graded.number} graded={graded} />);
  }
  return (
    <>
      {cases
        .filter(({ result: { passed } }) => !passed)
        .map((graded) => (
          <FailedCase key={graded.number} graded={graded} />
        ))}
      <PassedSummary passed={cases.filter(({ result: { passed } }) => passed)} />
    </>
  );
}

export function ResultsView() {
  const exercise = useAtomValue(exerciseAtom);
  const result = useAtomValue(resultAtom);
  const setScreen = useSetAtom(screenAtom);
  const { run, openEditor } = useExerciseActions();
  const { hasAside } = useFrameSize();
  const clock = useRunClock();
  const facts = useRunFacts();
  const [quote] = useState(() => pickQuote());

  useScreenInput((input, key) => {
    if (!exercise) {
      return;
    }
    if (key.escape) {
      setScreen('exercise');
    }
    if (input === 't') {
      void run(exercise);
    }
    if (input === 'o') {
      void openEditor(exercise);
    }
  });

  if (!exercise || !result) {
    return null;
  }

  return (
    <ScreenFrame
      header={<Breadcrumbs path={['Train', exercise.name, 'Results']} />}
      footer={<KeyBar hints={result.passed ? PASSED_KEYS : FAILED_KEYS} />}
      aside={<RunPanel clock={clock} facts={facts} />}
    >
      <Box flexDirection="column" flexShrink={0}>
        <Verdict result={result} />
        {hasAside ? null : <RunSummaryLine clock={clock} facts={facts} />}
        {result.passed ? <Celebration message={quote} /> : null}
      </Box>

      <Box marginTop={1} flexDirection="column" flexGrow={1} flexShrink={1} minHeight={0}>
        <ScrollView>
          <CaseList exercise={exercise} result={result} />
        </ScrollView>
      </Box>
    </ScreenFrame>
  );
}

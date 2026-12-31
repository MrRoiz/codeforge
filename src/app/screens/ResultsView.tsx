import { useExerciseActions } from '@app/hooks/useExerciseActions';
import { useFrameSize } from '@app/hooks/useFrameSize';
import { useScreenInput } from '@app/hooks/useScreenInput';
import { exerciseAtom, resultAtom, screenAtom } from '@app/store';
import { KeyBar, type KeyHint } from '@components/keys';
import { RunPanel, RunSummaryLine } from '@components/RunPanel';
import { Breadcrumbs, ScreenFrame } from '@components/ScreenFrame';
import { ScrollView } from '@components/ScrollView';
import { FailedCase, gradedCases, PassedCase, PassedSummary } from '@components/testCases';
import { ProgressBar, Prose } from '@components/ui';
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
      aside={<RunPanel />}
    >
      <Box flexDirection="column" flexShrink={0}>
        <Verdict result={result} />
        {hasAside ? null : <RunSummaryLine />}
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

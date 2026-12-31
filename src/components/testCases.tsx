import type { Exercise, ExerciseTest } from '@exercises/types';
import { ANSI_PATTERN, type TestCaseResult } from '@utils/runTests';
import { Box, Text } from 'ink';

const MAX_MESSAGE_LINES = 8;
const MAX_VALUE_LENGTH = 240;
const LABEL_COLUMNS = 10;

/** A test result with the definition it ran, when codeforge generated the suite. */
export interface GradedCase {
  number: number;
  result: TestCaseResult;
  /** missing for hand-written suites, whose cases only have a name */
  definition?: ExerciseTest;
}

/** Pair each result with its definition; generated suites keep the catalog's order. */
export function gradedCases(exercise: Exercise, results: TestCaseResult[]): GradedCase[] {
  const definitions = exercise.tests.fileBody ? [] : exercise.tests.cases;

  return results.map((result, i) => ({ number: i + 1, result, definition: definitions[i] }));
}

/** The arguments of a case as they would be written in a call. */
function describeInput({ input }: ExerciseTest): string {
  return input.map((argument) => JSON.stringify(argument)).join(', ');
}

function clip(value: string): string {
  return value.length > MAX_VALUE_LENGTH ? `${value.slice(0, MAX_VALUE_LENGTH)}…` : value;
}

function cleanMessage(messages: string[]): string {
  const lines = messages
    .join('\n')
    .replace(ANSI_PATTERN, '')
    .split('\n')
    .filter((line) => line.trim().length > 0);

  if (lines.length <= MAX_MESSAGE_LINES) {
    return lines.join('\n');
  }
  const kept = lines.slice(0, MAX_MESSAGE_LINES - 1);
  return [...kept, `… ${lines.length - kept.length} more lines`].join('\n');
}

function Detail({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <Box>
      <Box width={LABEL_COLUMNS} flexShrink={0}>
        <Text dimColor>{label}</Text>
      </Box>
      <Text color={color} wrap="wrap">
        {clip(value)}
      </Text>
    </Box>
  );
}

/** A failed case: what went in, what should come out, and what did. */
export function FailedCase({ graded }: { graded: GradedCase }) {
  const { number, result, definition } = graded;
  const { comparison, failureMessages } = result;

  return (
    <Box flexDirection="column" marginBottom={1}>
      <Text bold wrap="wrap">
        <Text color="red">✗</Text> {definition ? `Case ${number}` : result.name}
      </Text>
      <Box flexDirection="column" marginLeft={2}>
        {definition ? <Detail label="input" value={describeInput(definition)} /> : null}
        {comparison ? (
          <>
            <Detail label="expected" value={comparison.expected} color="green" />
            <Detail label="got" value={comparison.actual} color="red" />
          </>
        ) : (
          <Text dimColor wrap="wrap">
            {cleanMessage(failureMessages)}
          </Text>
        )}
      </Box>
    </Box>
  );
}

/** A passed case on one line. */
export function PassedCase({ graded }: { graded: GradedCase }) {
  const { number, result, definition } = graded;

  return (
    <Text wrap="truncate-end">
      <Text color="green">✓</Text>{' '}
      {definition ? (
        <>
          <Text dimColor>{`Case ${number}  `}</Text>
          {describeInput(definition)}
          <Text dimColor>{'  →  '}</Text>
          {JSON.stringify(definition.expected)}
        </>
      ) : (
        result.name
      )}
    </Text>
  );
}

/** The passed cases of a failed run, folded into one line. */
export function PassedSummary({ passed }: { passed: GradedCase[] }) {
  if (passed.length === 0) {
    return null;
  }
  return (
    <Text wrap="wrap">
      <Text color="green">✓</Text> {passed.length} passed
      <Text dimColor>
        {passed.length === 1 ? '   case ' : '   cases '}
        {passed.map(({ number }) => number).join(', ')}
      </Text>
    </Text>
  );
}

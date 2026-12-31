import { KeyLabel } from '@components/keys';
import { Prose } from '@components/ui';
import type { Exercise } from '@exercises/types';
import { formatExample } from '@utils/format';
import { Box, Text } from 'ink';
import type { ReactNode } from 'react';

const HINT_NUMBER_COLUMNS = 3;
const SECTION_INDENT_COLUMNS = 2;

function Rule() {
  return (
    <Box
      flexGrow={1}
      height={1}
      borderStyle="single"
      borderColor="gray"
      borderDimColor
      borderBottom={false}
      borderLeft={false}
      borderRight={false}
    />
  );
}

/**
 * A titled block of the statement; `toggleKey` is the key that hides it. The rule
 * and the indent set it apart, since not every terminal theme shows bold text.
 */
function Section({
  title,
  toggleKey,
  children,
}: {
  title: string;
  toggleKey?: string;
  children: ReactNode;
}) {
  return (
    <Box marginTop={1} flexDirection="column">
      <Box columnGap={2}>
        <Text bold>{title}</Text>
        {toggleKey ? <KeyLabel hint={[toggleKey, 'hide']} /> : null}
        <Rule />
      </Box>
      <Box flexDirection="column" marginLeft={SECTION_INDENT_COLUMNS}>
        {children}
      </Box>
    </Box>
  );
}

function Example({ example }: { example: Exercise['examples'][number] }) {
  const input = formatExample(example.input);
  const output = formatExample(example.output);
  const isMultiLine = input.includes('\n') || output.includes('\n');

  return (
    <Box flexDirection="column">
      <Text wrap="wrap">
        {input}
        <Text dimColor>{isMultiLine ? '\n→ ' : '  →  '}</Text>
        <Text bold color="green">
          {output}
        </Text>
      </Text>
      {example.explanation ? <Prose dimColor>{example.explanation}</Prose> : null}
    </Box>
  );
}

function TestCaseList({ exercise }: { exercise: Exercise }) {
  if (exercise.tests.fileBody) {
    return <Text dimColor>Graded by a custom validator that accepts any correct answer.</Text>;
  }

  return (
    <>
      {exercise.tests.cases.map((testCase, i) => (
        <Text key={JSON.stringify(testCase.input)} wrap="wrap">
          <Text dimColor>{`${i + 1}  `}</Text>
          {JSON.stringify(testCase.input)}
          <Text dimColor>{'  →  '}</Text>
          {JSON.stringify(testCase.expected)}
          {testCase.sorted ? <Text dimColor> in any order</Text> : null}
        </Text>
      ))}
    </>
  );
}

function HintList({ hints }: { hints: string[] }) {
  return (
    <>
      {hints.map((hint, i) => (
        <Box key={hint}>
          <Box width={HINT_NUMBER_COLUMNS} flexShrink={0}>
            <Text color="magenta">{i + 1}</Text>
          </Box>
          <Prose>{hint}</Prose>
        </Box>
      ))}
    </>
  );
}

function testCasesLabel(exercise: Exercise): string {
  return exercise.tests.fileBody ? 'test cases' : `${exercise.tests.cases.length} test cases`;
}

/**
 * The problem statement. Purely presentational: the container owns the reveal
 * state of the `h`/`c` sections. A revealed section goes right under the
 * description, so it shows up without scrolling.
 */
export function ExerciseDetails({
  exercise,
  showTests,
  showHints,
  solutionPath,
}: {
  exercise: Exercise;
  showTests: boolean;
  showHints: boolean;
  /** where the user's solution is, once its file exists */
  solutionPath?: string;
}) {
  return (
    <Box flexDirection="column">
      <Prose>{exercise.description}</Prose>

      {showHints ? (
        <Section title="Hints" toggleKey="h">
          <HintList hints={exercise.hints} />
        </Section>
      ) : null}
      {showTests ? (
        <Section title="Test cases" toggleKey="c">
          <TestCaseList exercise={exercise} />
        </Section>
      ) : null}

      <Section title="Examples">
        <Box flexDirection="column" rowGap={1}>
          {exercise.examples.map((example) => (
            <Example key={example.input} example={example} />
          ))}
        </Box>
      </Section>

      <Section title="Constraints">
        {exercise.constraints.map((constraint) => (
          <Text key={constraint} wrap="wrap">
            {constraint}
          </Text>
        ))}
      </Section>

      {showHints && showTests ? null : (
        <Box marginTop={1} columnGap={4}>
          {showHints ? null : <KeyLabel hint={['h', `${exercise.hints.length} hints`]} />}
          {showTests ? null : <KeyLabel hint={['c', testCasesLabel(exercise)]} />}
        </Box>
      )}

      {solutionPath ? (
        <Section title="Your solution">
          <Text dimColor wrap="wrap">
            {solutionPath}
          </Text>
        </Section>
      ) : null}
    </Box>
  );
}

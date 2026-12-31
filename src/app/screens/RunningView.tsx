import { useElapsed } from '@app/hooks/useElapsed';
import { useFrameSize } from '@app/hooks/useFrameSize';
import { exerciseAtom, type RunPhase, runPhaseAtom, startedAtAtom } from '@app/store';
import { Clock } from '@components/Clock';
import { ExerciseMeta } from '@components/exercise';
import { Breadcrumbs, ScreenFrame } from '@components/ScreenFrame';
import { Prose } from '@components/ui';
import type { Exercise } from '@exercises/types';
import { formatDuration } from '@utils/time';
import { Box, Text } from 'ink';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';

const SPINNER_FRAMES = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
const SPINNER_FRAME_MS = 80;

// The stages of a run, in the order `useExerciseActions.run` performs them.
const STEPS: { phase: RunPhase; label: string }[] = [
  { phase: 'preparing', label: 'prepare the files' },
  { phase: 'testing', label: 'run the test suite' },
  { phase: 'analyzing', label: 'estimate the complexity' },
];

const TIMED_CAPTION = 'this run counts';
const UNTIMED_NOTICE = 'Untimed run. Press s on the exercise to start the clock.';

function Spinner() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setFrame((f) => (f + 1) % SPINNER_FRAMES.length),
      SPINNER_FRAME_MS,
    );
    return () => clearInterval(id);
  }, []);

  return <Text color="cyan">{SPINNER_FRAMES[frame]}</Text>;
}

function Step({ label, position }: { label: string; position: 'done' | 'active' | 'pending' }) {
  if (position === 'active') {
    return (
      <Text>
        <Spinner /> {label}
      </Text>
    );
  }
  return (
    <Text dimColor>
      {position === 'done' ? <Text color="green">✓</Text> : ' '} {label}
    </Text>
  );
}

function runTitle({ tests }: Exercise): string {
  return tests.fileBody ? 'Running the tests' : `Running ${tests.cases.length} tests`;
}

export function RunningView() {
  const exercise = useAtomValue(exerciseAtom);
  const startedAt = useAtomValue(startedAtAtom);
  const phase = useAtomValue(runPhaseAtom);
  const { hasAside } = useFrameSize();
  const elapsedMs = useElapsed(startedAt);

  if (!exercise) {
    return null;
  }

  const isTimed = startedAt !== null;
  const activeIndex = STEPS.findIndex((step) => step.phase === phase);

  const stepPosition = (index: number) => {
    if (index === activeIndex) {
      return 'active';
    }
    return index < activeIndex ? 'done' : 'pending';
  };

  return (
    <ScreenFrame
      header={<Breadcrumbs path={['Train', exercise.name]} />}
      aside={
        isTimed ? (
          <Clock timeMs={elapsedMs} caption={TIMED_CAPTION} color="cyan" />
        ) : (
          <Prose dimColor>{UNTIMED_NOTICE}</Prose>
        )
      }
    >
      <ExerciseMeta exercise={exercise} />

      <Box marginTop={1} flexDirection="column" flexShrink={0}>
        <Text bold>{runTitle(exercise)}</Text>
        <Box marginTop={1} flexDirection="column">
          {STEPS.map((step, i) => (
            <Step key={step.phase} label={step.label} position={stepPosition(i)} />
          ))}
        </Box>
      </Box>

      {hasAside ? null : (
        <Box marginTop={1} flexShrink={0}>
          <Prose dimColor>
            {isTimed
              ? `${formatDuration(elapsedMs)} on the clock, ${TIMED_CAPTION}`
              : UNTIMED_NOTICE}
          </Prose>
        </Box>
      )}
    </ScreenFrame>
  );
}

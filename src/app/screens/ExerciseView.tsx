import { useElapsed } from '@app/hooks/useElapsed';
import { useExerciseActions } from '@app/hooks/useExerciseActions';
import { useFrameSize } from '@app/hooks/useFrameSize';
import { useScreenInput } from '@app/hooks/useScreenInput';
import {
  appStateAtom,
  confirmAtom,
  elapsedMsAtom,
  exerciseAtom,
  hasContentAtom,
  pathsAtom,
  screenAtom,
  searchActiveAtom,
  startedAtAtom,
  startedAtom,
} from '@app/store';
import {
  type ClockReading,
  type ClockStatus,
  ExercisePanel,
  ExerciseSummaryLine,
} from '@components/ExercisePanel';
import { ExerciseDetails, ExerciseMeta } from '@components/exercise';
import { ConfirmPrompt, KeyBar, type KeyHint, readAnswer } from '@components/keys';
import { NoteEditor } from '@components/NoteEditor';
import { Breadcrumbs, ScreenFrame } from '@components/ScreenFrame';
import { ScrollView } from '@components/ScrollView';
import { homeRelative } from '@utils/config';
import { backupsDirLabel } from '@utils/state';
import { Box } from 'ink';
import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useState } from 'react';

const START: KeyHint = ['s', 'start'];
const RESET_AND_START: KeyHint = ['s', 'reset and start'];
const RUN_TESTS: KeyHint = ['t', 'run tests'];
const OPEN_EDITOR: KeyHint = ['o', 'open editor'];
const RESTART_CLOCK: KeyHint = ['r', 'restart clock'];
const NOTE: KeyHint = ['n', 'note'];
const BACK: KeyHint = ['esc', 'back'];

// The first key is the natural next step for where the clock stands.
const KEYS: Record<ClockStatus, KeyHint[]> = {
  idle: [START, OPEN_EDITOR, RUN_TESTS],
  blocked: [OPEN_EDITOR, RUN_TESTS, RESET_AND_START],
  running: [RUN_TESTS, OPEN_EDITOR, RESTART_CLOCK],
  solved: [RESTART_CLOCK, OPEN_EDITOR, RUN_TESTS],
};

/** Where the open exercise's clock stands, ticking while it runs. */
function useClockReading(): ClockReading {
  const startedAt = useAtomValue(startedAtAtom);
  const solvedInMs = useAtomValue(elapsedMsAtom);
  const hasContent = useAtomValue(hasContentAtom);
  const runningMs = useElapsed(startedAt);

  if (startedAt !== null) {
    return { status: 'running', timeMs: runningMs };
  }
  // a stopped clock with a recorded time means the exercise was just solved
  if (solvedInMs !== null) {
    return { status: 'solved', timeMs: solvedInMs };
  }
  return { status: hasContent ? 'blocked' : 'idle', timeMs: 0 };
}

export function ExerciseView() {
  const exercise = useAtomValue(exerciseAtom);
  const paths = useAtomValue(pathsAtom);
  const started = useAtomValue(startedAtom);
  const confirm = useAtomValue(confirmAtom);
  const state = useAtomValue(appStateAtom);
  const setScreen = useSetAtom(screenAtom);
  const setSearchActive = useSetAtom(searchActiveAtom);
  const actions = useExerciseActions();
  const { hasAside } = useFrameSize();
  const clock = useClockReading();

  const [showHints, setShowHints] = useState(false);
  const [showTests, setShowTests] = useState(false);
  const [editingNote, setEditingNote] = useState(false);

  // While typing, let TextInput own the keyboard: block the app-wide `q`/`p`
  // shortcuts, exactly like the exercise-list search does.
  useEffect(() => {
    setSearchActive(editingNote);
    return () => setSearchActive(false);
  }, [editingNote, setSearchActive]);

  const isBrowsing = !editingNote && confirm === null;

  useScreenInput(
    (input, key) => {
      const answer = readAnswer(input, key);
      if (!answer) {
        return;
      }

      const decision = answer === 'yes' ? 'reset' : 'cancel';
      if (confirm === 'solution') {
        actions.answerReset(decision);
      } else {
        actions.answerResetExercise(decision);
      }
    },
    { isActive: confirm !== null },
  );

  useScreenInput(
    (input, key) => {
      if (!exercise) {
        return;
      }
      if (key.escape) {
        setScreen('list');
        return;
      }
      if (input === 's') {
        void actions.requestStart(exercise);
      }
      if (input === 't') {
        void actions.run(exercise);
      }
      if (input === 'o') {
        void actions.openEditor(exercise);
      }
      if (input === 'r' && started) {
        actions.restartTimer();
      }
      if (input === 'x') {
        actions.requestResetExercise();
      }
      if (input === 'n') {
        setEditingNote(true);
      }
      if (input === 'h') {
        setShowHints((v) => !v);
      }
      if (input === 'c') {
        setShowTests((v) => !v);
      }
    },
    { isActive: isBrowsing },
  );

  if (!exercise || !paths) {
    return null;
  }

  const stat = state.exercises[exercise.id];

  const renderFooter = () => {
    if (confirm === 'solution') {
      return (
        <ConfirmPrompt
          title="Reset your previous solution?"
          description="exercise.ts goes back to the starter stub, then the clock starts."
          hints={[
            ['y', 'reset and start'],
            ['n', 'cancel'],
          ]}
        />
      );
    }
    if (confirm === 'exercise') {
      return (
        <ConfirmPrompt
          title="Reset this exercise?"
          description={`Clears its attempts, solves, best times and note. Your solution stays. A backup goes to ${backupsDirLabel()} first.`}
          hints={[
            ['y', 'reset'],
            ['n', 'cancel'],
          ]}
        />
      );
    }
    if (editingNote) {
      return (
        <NoteEditor
          note={stat?.note ?? ''}
          onSave={(note) => {
            actions.saveNote(note);
            setEditingNote(false);
          }}
          onCancel={() => setEditingNote(false)}
        />
      );
    }
    // the panel shows the note key when there is room for it
    const noteKeys = hasAside ? [] : [NOTE];
    return <KeyBar hints={[...KEYS[clock.status], ...noteKeys, BACK]} />;
  };

  return (
    <ScreenFrame
      header={<Breadcrumbs path={['Train', exercise.name]} />}
      footer={renderFooter()}
      aside={<ExercisePanel exercise={exercise} stat={stat} clock={clock} />}
    >
      <ExerciseMeta exercise={exercise} />
      {hasAside ? null : <ExerciseSummaryLine stat={stat} clock={clock} />}

      <Box marginTop={1} flexDirection="column" flexGrow={1} flexShrink={1} minHeight={0}>
        <ScrollView isActive={isBrowsing}>
          <ExerciseDetails
            exercise={exercise}
            showTests={showTests}
            showHints={showHints}
            solutionPath={started ? homeRelative(paths.exerciseFile) : undefined}
          />
        </ScrollView>
      </Box>
    </ScreenFrame>
  );
}

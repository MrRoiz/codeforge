import {
  ASIDE_COLUMNS,
  ASIDE_GAP_COLUMNS,
  PAGE_PADDING_COLUMNS,
  PAGE_PADDING_ROWS,
  useFrameSize,
} from '@app/hooks/useFrameSize';
import { progressSummaryAtom, quitPromptOpenAtom } from '@app/store';
import { ErrorBanner } from '@components/ErrorBanner';
import { ConfirmPrompt } from '@components/keys';
import { Box, Text } from 'ink';
import { useAtomValue } from 'jotai';
import type { ReactNode } from 'react';

/** The app name, the path to the current screen, and the overall progress. */
export function Breadcrumbs({ path }: { path: string[] }) {
  const { solved, total } = useAtomValue(progressSummaryAtom);
  const parents = path.slice(0, -1);
  const current = path[path.length - 1];

  return (
    <Box width="100%" justifyContent="space-between" columnGap={2}>
      <Text wrap="truncate-middle">
        <Text bold color="cyan">
          codeforge
        </Text>
        <Text dimColor>
          {'  /  '}
          {parents.map((parent) => `${parent}  /  `).join('')}
        </Text>
        <Text bold>{current}</Text>
      </Text>
      <Box flexShrink={0}>
        <Text dimColor>
          {solved}/{total} solved
        </Text>
      </Box>
    </Box>
  );
}

function Aside({ children }: { children: ReactNode }) {
  return (
    <Box
      flexDirection="column"
      flexShrink={0}
      width={ASIDE_COLUMNS}
      minHeight={0}
      overflow="hidden"
      marginLeft={ASIDE_GAP_COLUMNS}
      paddingLeft={2}
      borderStyle="single"
      borderColor="gray"
      borderDimColor
      borderTop={false}
      borderRight={false}
      borderBottom={false}
    >
      {children}
    </Box>
  );
}

function QuitPrompt() {
  return (
    <ConfirmPrompt
      title="Quit codeforge?"
      description="Your progress is saved. A running clock is not."
      hints={[
        ['y', 'quit'],
        ['n', 'stay'],
      ]}
    />
  );
}

/**
 * The one layout every screen shares: a header line, the content with an
 * optional side panel, and a footer for the keys. The panel is hidden on narrow
 * terminals, so a screen must repeat anything essential in its content. The quit
 * prompt takes the footer's place on any screen.
 */
export function ScreenFrame({
  header,
  footer,
  aside,
  children,
}: {
  header: ReactNode;
  footer?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  const { columns, rows, hasAside } = useFrameSize();
  const isQuitPromptOpen = useAtomValue(quitPromptOpenAtom);

  return (
    <Box
      flexDirection="column"
      width={columns}
      height={rows}
      paddingX={PAGE_PADDING_COLUMNS}
      paddingY={PAGE_PADDING_ROWS}
    >
      <Box flexShrink={0}>{header}</Box>
      <ErrorBanner />

      <Box marginTop={1} flexGrow={1} flexShrink={1} minHeight={0}>
        <Box
          flexDirection="column"
          flexGrow={1}
          flexShrink={1}
          flexBasis={0}
          minHeight={0}
          overflow="hidden"
        >
          {children}
        </Box>
        {aside && hasAside ? <Aside>{aside}</Aside> : null}
      </Box>

      <Box marginTop={1} flexDirection="column" flexShrink={0}>
        {isQuitPromptOpen ? <QuitPrompt /> : footer}
      </Box>
    </Box>
  );
}

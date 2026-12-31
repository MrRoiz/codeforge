import {
  ASIDE_COLUMNS,
  ASIDE_GAP_COLUMNS,
  PAGE_PADDING_COLUMNS,
  PAGE_PADDING_ROWS,
  useFrameSize,
} from '@app/hooks/useFrameSize';
import { progressSummaryAtom, quitPromptOpenAtom } from '@app/store';
import { ConfirmModal } from '@components/ConfirmModal';
import { ErrorBanner } from '@components/ErrorBanner';
import { Box, Text, useApp } from 'ink';
import { useAtomValue, useSetAtom } from 'jotai';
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

function QuitModal() {
  const { exit } = useApp();
  const setIsQuitPromptOpen = useSetAtom(quitPromptOpenAtom);

  return (
    <ConfirmModal
      title="Quit codeforge?"
      description="Your progress is saved. A running clock is not."
      acceptLabel="quit"
      declineLabel="stay"
      onAccept={() => exit()}
      onDecline={() => setIsQuitPromptOpen(false)}
    />
  );
}

/**
 * The one layout every screen shares: a header line, the content with an
 * optional side panel, and a footer for the keys. The panel is hidden on narrow
 * terminals, so a screen must repeat anything essential in its content. A modal is
 * drawn over the middle of the screen, and the quit one goes before a screen's own.
 */
export function ScreenFrame({
  header,
  footer,
  aside,
  modal,
  children,
}: {
  header: ReactNode;
  footer?: ReactNode;
  aside?: ReactNode;
  modal?: ReactNode;
  children: ReactNode;
}) {
  const { columns, rows, hasAside } = useFrameSize();
  const isQuitPromptOpen = useAtomValue(quitPromptOpenAtom);
  const openModal = isQuitPromptOpen ? <QuitModal /> : modal;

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
        {footer}
      </Box>

      {openModal ? (
        <Box
          position="absolute"
          top={0}
          left={0}
          width={columns}
          height={rows}
          alignItems="center"
          justifyContent="center"
        >
          {openModal}
        </Box>
      ) : null}
    </Box>
  );
}

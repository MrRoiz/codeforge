import { useTerminalSize } from '@app/hooks/useTerminalSize';
import { Box } from 'ink';
import type { ReactNode } from 'react';

/** Fills the terminal and centers the current screen's frame in it. */
export function Layout({ children }: { children: ReactNode }) {
  const { columns, rows } = useTerminalSize();

  return (
    <Box width={columns} height={rows} justifyContent="center">
      {children}
    </Box>
  );
}

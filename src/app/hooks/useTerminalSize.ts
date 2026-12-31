import { useStdout } from 'ink';
import { useEffect, useState } from 'react';

interface TerminalSize {
  columns: number;
  rows: number;
}

// For a terminal that doesn't report its size.
const FALLBACK_SIZE: TerminalSize = { columns: 80, rows: 24 };

function readSize(stdout: NodeJS.WriteStream): TerminalSize {
  return {
    columns: stdout.columns || FALLBACK_SIZE.columns,
    rows: stdout.rows || FALLBACK_SIZE.rows,
  };
}

export function useTerminalSize(): TerminalSize {
  const { stdout } = useStdout();
  const [size, setSize] = useState(() => readSize(stdout));

  useEffect(() => {
    const onResize = () => setSize(readSize(stdout));
    stdout.on('resize', onResize);
    return () => {
      stdout.off('resize', onResize);
    };
  }, [stdout]);

  return size;
}

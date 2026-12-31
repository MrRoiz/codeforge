import fs from 'node:fs';
import { inspect, isDeepStrictEqual } from 'node:util';
import type { TestCaseResult, TestComparison, TestRunResult } from './runTests';

// Assertions whose `expected` and `actual` are the two values being compared.
const EQUALITY_OPERATORS = new Set(['strictEqual', 'deepStrictEqual']);

interface ReporterEvent {
  type: string;
  data: {
    name?: string;
    /** the text of a `test:stderr` event */
    message?: string;
    details?: {
      type?: string;
      error?: unknown;
    };
  };
}

function errorMessage(error: unknown): string | null {
  if (!error) {
    return null;
  }
  if (typeof error === 'object' && 'message' in error) {
    return String((error as { message: unknown }).message);
  }
  return String(error);
}

/** A value as JSON, or as Node prints it when JSON would lose something (NaN, undefined…). */
function describeValue(value: unknown): string {
  const json = JSON.stringify(value);
  const isFaithful = json !== undefined && isDeepStrictEqual(JSON.parse(json), value);
  return isFaithful ? json : inspect(value, { depth: null, breakLength: Number.POSITIVE_INFINITY });
}

/** The compared values behind a failure; node:test wraps the assertion as `cause`. */
function equalityComparison(error: unknown): TestComparison | undefined {
  const cause = (error as { cause?: Record<string, unknown> } | undefined)?.cause;
  if (!cause || !EQUALITY_OPERATORS.has(String(cause.operator))) {
    return undefined;
  }
  return { expected: describeValue(cause.expected), actual: describeValue(cause.actual) };
}

/**
 * Aggregates node:test events into the JSON payload the TUI consumes. Loaded by
 * the built-in runner via `--test-reporter`; writes to CODEFORGE_TEST_OUT.
 */
export default async function* reporter(source: AsyncIterable<ReporterEvent>) {
  const cases: TestCaseResult[] = [];
  const testFile = process.env.CODEFORGE_TEST_FILE;
  const stderr: string[] = [];
  let suiteError: string | null = null;

  for await (const event of source) {
    if (event.type === 'test:stderr') {
      const { message } = event.data;
      if (message) {
        stderr.push(message);
      }
      continue;
    }

    if (event.type !== 'test:pass' && event.type !== 'test:fail') {
      continue;
    }

    const { name, details } = event.data;
    const message = errorMessage(details?.error);

    // score only leaf `it(...)` cases. Suites aggregate their children, and a
    // file that fails to load surfaces as a single test named after the file.
    const isLeaf = details?.type === 'test' && name !== testFile;
    if (!isLeaf) {
      if (event.type === 'test:fail' && suiteError === null && message) {
        suiteError = message;
      }
      continue;
    }

    cases.push({
      name: name ?? 'unknown',
      passed: event.type === 'test:pass',
      failureMessages: message ? [message] : [],
      comparison: equalityComparison(details?.error),
    });
  }

  const numPassed = cases.filter((c) => c.passed).length;
  const payload: TestRunResult = {
    passed: cases.length > 0 && numPassed === cases.length,
    numPassed,
    numTotal: cases.length,
    cases,
  };
  // a file that fails to load produces no leaf cases — surface why
  if (cases.length === 0) {
    const detail = stderr.join('').trim() || suiteError;
    if (detail) {
      payload.rawError = detail;
    }
  }

  const out = process.env.CODEFORGE_TEST_OUT;
  if (out) {
    fs.writeFileSync(out, JSON.stringify(payload));
  }
}

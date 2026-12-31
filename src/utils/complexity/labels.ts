// Big-O labels: how they are written, and how they compare.

const SUPERSCRIPTS: Record<number, string> = {
  2: '²',
  3: '³',
  4: '⁴',
  5: '⁵',
  6: '⁶',
};

/** Canonical growth classes the analyzer emits. */
export const BIG_O = {
  constant: 'O(1)',
  logarithmic: 'O(log n)',
  linear: 'O(n)',
  linearithmic: 'O(n log n)',
  unknown: 'O(?)',
} as const;

export const BIG_O_PREFIX = 'O(';
export const BIG_O_SUFFIX = ')';

/** Separator between dimensions in a product label, e.g. `n·m`. */
export const DIMENSION_SEPARATOR = '·';

/** Wrap an inner term in Big-O notation: `n²·m` → `O(n²·m)`. */
export function formatBigO(inner: string): string {
  return `${BIG_O_PREFIX}${inner}${BIG_O_SUFFIX}`;
}

/** Superscript glyph for an exponent: 2 → `²`. */
export function superscript(exponent: number): string {
  return SUPERSCRIPTS[exponent] ?? `^${exponent}`;
}

/** Label for a power of n: 2 → `O(n²)`. */
export function powerOfN(exponent: number): string {
  return formatBigO(`n${superscript(exponent)}`);
}

/** Inverse of `SUPERSCRIPTS`: a superscript glyph back to its exponent. */
export function superscriptExponent(glyph: string): number | undefined {
  for (const [exponent, symbol] of Object.entries(SUPERSCRIPTS)) {
    if (symbol === glyph) {
      return Number(exponent);
    }
  }
  return undefined;
}

// lower is better; single-variable labels the analyzer can emit (unknown labels rank as null)
const COMPLEXITY_RANK: Record<string, number> = {
  [BIG_O.constant]: 0,
  [BIG_O.logarithmic]: 1,
  [BIG_O.linear]: 2,
  [BIG_O.linearithmic]: 3,
  [powerOfN(2)]: 4,
  [powerOfN(3)]: 5,
  [powerOfN(4)]: 6,
  [powerOfN(5)]: 7,
  [powerOfN(6)]: 8,
};

const PRODUCT_TERM = /^([a-z])(.*)$/;

/**
 * Total degree of a product of dimension symbols: `O(n)` → 1, `O(n·m)` → 2,
 * `O(n²·m)` → 3. Returns null for anything else, like `O(n log n)`.
 */
export function productDegree(label: string): number | null {
  if (!label.startsWith(BIG_O_PREFIX) || !label.endsWith(BIG_O_SUFFIX)) {
    return null;
  }
  const inner = label.slice(BIG_O_PREFIX.length, -BIG_O_SUFFIX.length);
  let degree = 0;
  for (const term of inner.split(DIMENSION_SEPARATOR)) {
    const match = PRODUCT_TERM.exec(term);
    if (!match) {
      return null;
    }
    const [, , glyph] = match;
    if (!glyph) {
      degree += 1;
      continue;
    }
    const exponent = superscriptExponent(glyph);
    if (exponent === undefined) {
      return null;
    }
    degree += exponent;
  }
  return degree;
}

/**
 * Rank a multi-variable product like `O(n·m)` by its total degree, placed just
 * better than the single-variable label of the same degree (`O(n·m)` < `O(n²)`).
 * Returns null for anything that isn't a product of several dimension symbols.
 */
function multiVarRank(label: string): number | null {
  const degree = label.includes(DIMENSION_SEPARATOR) ? productDegree(label) : null;
  if (degree === null) {
    return null;
  }
  // single-var anchors: O(n)=2, O(n²)=4, O(n³)=5, ... O(nᵈ)=d+2 for d>=2
  const single = degree === 2 ? 4 : degree + 2;
  return single - 0.5;
}

/** Rank a complexity label, or null when it can't be ordered. */
export function complexityRank(label: string): number | null {
  const rank = COMPLEXITY_RANK[label];
  if (rank !== undefined) {
    return rank;
  }
  return multiVarRank(label);
}

# Contributing to codeforge

Contributions are very welcome. The best part of this project is the exercise
library, and it gets better with every real problem people add.

## Add an exercise

1. Create `src/exercises/<kebab-case-id>.ts` using the shared interface:

   ```ts
   import type { Exercise } from '@exercises/types';

   export const myExercise: Exercise = {
     id: 'my-exercise',
     name: 'My Exercise',
     createdAt: '2026-09-14', // ISO date (YYYY-MM-DD) — shown in the TUI as "added"
     difficulty: 'medium', // 'easy' | 'medium' | 'hard'
     type: 'Arrays + Hashing',
     time: '20-30 min',
     description: '...', // plain text; the generator writes it into the file header
     examples: [{ input: '...', output: '...', explanation: '...' }],
     constraints: ['...'],
     // NOTE: include `export` — the generated tests import this function
     functionSignature: 'export function myFn(nums: number[]): number',
     hints: ['...'],
     tests: {
       // optional: set to true if the solution mutates its input instead of returning (e.g. reverse-string)
       mutatesInput: false,
       cases: [
         { input: [[1, 2, 3]], expected: 6 },
         // optional: set `sorted: true` when the answer is an array in any order
         { input: [[3, 1, 2]], expected: [1, 2, 3], sorted: true },
       ],
     },
   };
   ```

2. Register it in the barrel `src/exercises/index.ts`: a named `export`, a named
   `import`, and an entry in the `exercises` array.

That's it — the TUI, the generator, and the test suite all pick it up
automatically.

## Guidelines

- **Skill relevance over novelty.** Prefer problems that train a transferable
  pattern (arrays, two pointers, intervals, graphs, DP, design) over one-off
  puzzles. Problems that show up in real coding rounds are especially welcome —
  this is a forge for skills, not a puzzle dump.
- **Correct, unambiguous tests.** Every case must have exactly one valid
  answer (or mark `sorted: true` when order doesn't matter). Add edge cases:
  empty input, duplicates, negatives, boundaries.
- **Respect the stated constraints.** Don't add tests that violate your own
  `constraints` (e.g. testing `n = 0` when the constraint says `1 <= n`).
- **Keep dependencies minimal.** The runtime is `ink` + `react` (+ `typescript`
  for the complexity estimate); the test runner is built into Node. Please don't
  add libraries — or a test framework — for things the standard library already
  does.
- **No solution in the TUI.** codeforge generates the problem and checks the
  output — solving happens in the user's own editor. Keep it that way.
- **TypeScript-first**, formatted with the project's existing style.

## Development

You need Node.js 22.18 or newer and pnpm. Run it straight from source, no build
needed:

```bash
pnpm install
pnpm dev            # runs the TUI from src
```

Before opening a pull request, run the same checks as CI:

```bash
pnpm lint           # pnpm lint:fix also formats
pnpm typecheck
pnpm test
```

The unit tests cover the shared utilities and the confirmation modal, not the rest of the
TUI or the individual exercises.
To verify an exercise, generate it, implement the reference solution, and confirm the
suite goes green (and red when you break it).

To build and run the distributable CLI:

```bash
pnpm build          # tsup → dist/index.js, dist/lib.js, dist/testReporter.js
node dist/index.js
```

`src/lib.ts` is the programmatic API (`exercises`, `ensureGenerated`, `runTests`, …).

## Project layout

```
src/
  exercises/         one file per exercise + a barrel (index.ts)
    types.ts         the Exercise interface
    two-sum.ts
    number-of-islands.ts
    ...
  utils/
    generate.ts      renders exercise.ts + the test file
    runTests.ts      spawns an isolated node:test run, returns JSON results
    testReporter.ts  collects node:test results into the JSON the TUI reads
    state/           progress + notes persistence (state.json)
    complexity/      the Big-O estimate (analyze.ts) and its labels (labels.ts)
    clockDigits/     the large clock digits
    growthCurve/     the Big-O curve on the results screen
  app/               TUI screens (Ink + React)
    hooks/           action hooks (exercise flow, config) and the frame size
    store/           Jotai atoms (screen, config, session, progress)
  components/        shared UI; ScreenFrame is the layout every screen uses
  lib.ts             programmatic API (packaged as dist/lib.js)
  index.tsx          TUI entry / bin (packaged as dist/index.js)
tsup.config.ts       bundler config (entry points, ESM, Node target)
```

## Path aliases

Imports use `@` aliases with **no file extensions** — no more `../../` chains:

| Alias          | Points to           |
| -------------- | ------------------- |
| `@app/*`       | `src/app/*`         |
| `@components/*`| `src/components/*`  |
| `@exercises`   | the exercise barrel |
| `@exercises/*` | `src/exercises/*`   |
| `@utils/*`     | `src/utils/*`       |

They are declared once in `tsconfig.json` (`paths`) and resolved natively by the
**tsup**/esbuild build (`tsup.config.ts`), which bundles the source into
`dist/index.js` and `dist/lib.js` (plus the `testReporter` support module the
runner loads by path). `tsx` resolves the same aliases in dev. No
extension-rewriting step, no runtime loader. (Node's native subpath imports only
accept `#`, and `tsc` never rewrites `paths`, so a bundler is the clean way to
keep `@` aliases extensionless.)

## Pull requests

- One exercise or one focused change per PR, please.
- In the PR description, note the source/context for any exercise you add
  (e.g. "seen in a senior backend live session") and confirm you verified both
  a passing and a failing run.

## Releases

Releases are automated with [semantic-release](https://semantic-release.gitbook.io)
on every push to `main`. Commit messages must follow
[Conventional Commits](https://www.conventionalcommits.org); the next version is
derived from them:

| Commit                                   | Release |
| ---------------------------------------- | ------- |
| `fix: …`, `perf: …`, `refactor: …`, etc. | patch   |
| `feat: …`                                | minor   |
| `feat!: …` or a `BREAKING CHANGE:` footer | major   |

semantic-release then bumps `package.json`, updates `CHANGELOG.md`, and creates
the git tag and GitHub Release. Instead of publishing directly, it **stages** the
package on npm (`npm stage publish`); a maintainer must approve the staged
version with 2FA before it becomes public.

The workflow lives in `.github/workflows/release.yml` and uses an `NPM_TOKEN`
repository secret (a granular access token **without** 2FA bypass — it can
stage, not publish). It needs npm CLI ≥ 11.15.0, which the workflow installs.

Approve or reject a staged version (2FA required):

```bash
npm stage list                  # find the stage id
npm stage view <stage-id>       # inspect
npm stage approve <stage-id>    # publish it
npm stage reject <stage-id>     # discard it
```

> **Bootstrap:** staged publishing can only target a package that already
> exists. The first version (`@mr_roiz/codeforge@1.0.0`) must be published
> directly with 2FA before the automated staging flow can take over:
>
> ```bash
> npm publish --access public
> ```

To preview a release locally (no publish, requires a `GITHUB_TOKEN`):

```bash
pnpm release --dry-run
```

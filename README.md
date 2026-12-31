# codeforge

![codeforge: coding-interview exercises in your terminal. A blank function, a failing run, then all tests passed.](https://raw.githubusercontent.com/MrRoiz/codeforge/main/docs/hero.png)

[![npm version](https://img.shields.io/npm/v/@mr_roiz/codeforge?color=cb3837&label=npm)](https://www.npmjs.com/package/@mr_roiz/codeforge)
[![npm downloads](https://img.shields.io/npm/dm/@mr_roiz/codeforge?color=blue)](https://www.npmjs.com/package/@mr_roiz/codeforge)
[![checks](https://github.com/MrRoiz/codeforge/actions/workflows/release.yml/badge.svg)](https://github.com/MrRoiz/codeforge/actions/workflows/release.yml)
[![license](https://img.shields.io/github/license/MrRoiz/codeforge)](LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](CONTRIBUTING.md)

**codeforge drops a coding problem into your editor, starts a clock, and tells you
the truth about your solution.** No browser tab, no sign-up.

```bash
npx @mr_roiz/codeforge
```

Shipping features with AI is one skill. Sitting in front of a blank function and
reasoning your way out is another, and it fades when you stop using it. codeforge
is the gym for that second one: short reps, honest feedback, and a clock that
doesn't care about your excuses.

## Pick your problem

70+ curated exercises, from FizzBuzz to Minimum Window Substring. They cover the
patterns that keep coming back: two pointers, sliding windows, intervals, graphs,
dynamic programming, and design problems like LRU Cache. There are practical ones
too, like a rate limiter, a promise pool or a spreadsheet with formulas.

Press `/` to filter by name or pattern, or take a **Random challenge**. Read the
statement, peek at the hints, even open the full list of test cases. Nothing is
written and no clock runs until you start.

![The exercise list filtered by "two pointers"](https://raw.githubusercontent.com/MrRoiz/codeforge/main/docs/browse.png)

## Solve it in your own editor

Press `s` to start the clock and `o` to open the file. Vim, Neovim, VS Code,
Cursor, Zed, Helix: whatever you use, with your plugins and your keybindings.
codeforge never tries to be your IDE. **It only checks the output.**

![A solution open in an editor while codeforge keeps the time](https://raw.githubusercontent.com/MrRoiz/codeforge/main/docs/editor.png)

## Get an honest answer

Press `t` and see which cases broke and what your code returned instead. The test
file is regenerated on every run, so editing the tests won't save you. Fix it, run
it again, and enjoy the green.

![A failing run with the broken cases, then all tests passing](https://raw.githubusercontent.com/MrRoiz/codeforge/main/docs/results.png)

## Then find out if it's any good

Two solutions can both pass while one of them falls over at scale. After every run
codeforge reads your code and estimates its Big-O, with a confidence level, the
reason behind it and a curve of how the work grows. It's a heuristic, not a proof,
and it says so when it can't tell.

![Two passing solutions: nested loops at O(n²) and a sliding window at O(n)](https://raw.githubusercontent.com/MrRoiz/codeforge/main/docs/complexity.png)

## Watch yourself improve

- **Progress:** what you've solved, overall and per difficulty, on the home screen.
- **Personal bests:** your fastest and your cleanest solve of every exercise.
- **Notes:** press `n` to leave yourself a line about the insight, or the trap you
  fell into.

Your progress stays on your machine, in `~/.codeforge`.

## Install

Run it with `npx` as above, or install it globally:

```bash
npm install -g @mr_roiz/codeforge
codeforge
```

You need **Node.js 22.18 or newer** and a real terminal (it's interactive, so it
can't be piped).

## Your first rep

1. Launch `codeforge` and choose **Train**.
2. Open an exercise and read it. `h` shows hints, `c` shows the test cases.
3. Press `s`. codeforge creates two files and starts the clock:

   ```
   ~/.codeforge/exercises/two-sum/
     exercise.ts        ← your solution
     exercise.test.ts   ← the test suite (regenerated, don't edit)
   ```

4. Press `o`, write your solution and save it.
5. Press `t`. If it's red, read the failing cases and go again. If it's green, the
   clock stops and your time is recorded.

## Keys

| Key | Action |
| --- | --- |
| `↑` `↓` or `j` `k` | Navigate, scroll |
| `↵` | Select, open |
| `←` `→` or `h` `l` | Switch difficulty in the exercise list |
| `gg` `G` | Jump to the first or last exercise |
| `/` | Search every exercise by name or pattern |
| `s` | Start the clock |
| `r` | Restart the clock |
| `t` | Run the tests |
| `o` | Open in your editor |
| `h` | Show or hide hints |
| `c` | Show or hide the test cases |
| `n` | Add or edit your note |
| `x` | Reset this exercise's stats and note |
| `p` | Open the project on GitHub |
| `esc` | Back |
| `q` | Quit, after asking |

## Good to know

<details>
<summary><b>Will it ever overwrite my solution?</b></summary>

Only if you say yes. `exercise.ts` is created when it's missing, and `t` and `o`
never touch an existing one. Pressing `s` on an exercise that already has a solution
asks before putting the starter stub back.

</details>

<details>
<summary><b>What counts as an attempt or a solve?</b></summary>

An *attempt* is a test run made while the clock is running, and a *solve* is an
attempt that passes. Runs with the clock stopped aren't recorded, so checking an old
solution again never inflates your numbers.

</details>

<details>
<summary><b>How does it choose my editor?</b></summary>

1. `$EDITOR`, which may include arguments: `EDITOR="code --wait"`
2. `$VISUAL`
3. The first of `code`, `cursor`, `zed`, `windsurf`, `subl`, `nvim`, `vim`, `nano`,
   `hx`, `emacs` or `micro` found on your `PATH`
4. Your system's default app for the file

Terminal editors take over the terminal and codeforge returns when you quit them. GUI
editors open beside it.

</details>

<details>
<summary><b>Can I change where exercises are saved?</b></summary>

Yes, in **Settings**. The first of these wins:

1. The `CODEFORGE_DIR` environment variable
2. The directory saved in Settings
3. The default, `~/.codeforge/exercises`

`~` is expanded, and relative paths start from the current directory. The setting is
saved here:

| Platform      | Config file                              |
| ------------- | ---------------------------------------- |
| Linux / macOS | `$XDG_CONFIG_HOME/codeforge/config.json` (defaults to `~/.config/…`) |
| Windows       | `%APPDATA%\codeforge\config.json`         |

</details>

<details>
<summary><b>Where is my progress, and how do I reset it?</b></summary>

Attempts, solves, best times and notes live in `~/.codeforge/state.json`, whichever
exercises directory you use. Press `x` to reset one exercise, or choose **Reset
progress** in Settings. Both ask first and save a backup in
`~/.codeforge/backups`. Your solution files are left alone.

</details>

<details>
<summary><b>What can the complexity estimate see?</b></summary>

It looks at the shape of your code: how deeply loops and array methods nest, whether
they walk the same collection, whether you sort, recurse or halve the search space.
That covers `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)` and products like
`O(n·m)`. It can't see through data structures or amortized costs.

</details>

<details>
<summary><b>Are there limits on the TypeScript I can write?</b></summary>

Node runs your file directly by stripping its types, so avoid syntax that has to be
compiled: `enum`, `namespace` and constructor parameter properties
(`constructor(private x)`). You can also run a suite yourself with
`node --test exercise.test.ts`.

</details>

## Contributing

Seen a good problem in a real interview? **Add it.** An exercise is one new file plus
its entry in the barrel, and [CONTRIBUTING.md](CONTRIBUTING.md) walks you through it.

## License

[MIT](LICENSE)

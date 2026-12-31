# [2.6.0](https://github.com/MrRoiz/codeforge/compare/v2.5.0...v2.6.0) (2026-12-31)


### Bug Fixes

* **exercises:** reject wrong solutions the tests let through ([6754cae](https://github.com/MrRoiz/codeforge/commit/6754cae6e7e7b5fd15641525df86b8caeb5c864e))
* **tests:** fail a case that waits forever ([12b5093](https://github.com/MrRoiz/codeforge/commit/12b50939120a50192e547c9b64edd4c3e9dce894))


### Features

* **exercises:** add 17 exercises, seven of them hard ([69d481a](https://github.com/MrRoiz/codeforge/commit/69d481ab63f6a2abce557405cdfa3b2fa9f17b14))

# [2.5.0](https://github.com/MrRoiz/codeforge/compare/v2.4.0...v2.5.0) (2026-12-31)


### Features

* **tui:** ask for confirmation in a modal ([b25ecb3](https://github.com/MrRoiz/codeforge/commit/b25ecb3e9e8ba9ae0786232eb2985be71ac30d48))

# [2.4.0](https://github.com/MrRoiz/codeforge/compare/v2.3.1...v2.4.0) (2026-12-31)


### Features

* **tui:** ask before quitting ([c0760cf](https://github.com/MrRoiz/codeforge/commit/c0760cff62bd54573f4ade93553cf847d9e88c26))

## [2.3.1](https://github.com/MrRoiz/codeforge/compare/v2.3.0...v2.3.1) (2026-12-31)


### Bug Fixes

* **results:** make the message for a pass stand out ([5eefcbd](https://github.com/MrRoiz/codeforge/commit/5eefcbd2f9f6c27f2ae57c7b99695fe5ccfa27d1))

# [2.3.0](https://github.com/MrRoiz/codeforge/compare/v2.2.0...v2.3.0) (2026-12-31)


### Features

* **results:** draw how the solution's Big-O grows ([d7a8036](https://github.com/MrRoiz/codeforge/commit/d7a8036442cdcd96ae4bd3507aa25c594cdabf7d))

# [2.2.0](https://github.com/MrRoiz/codeforge/compare/v2.1.1...v2.2.0) (2026-12-31)


### Bug Fixes

* **docs:** rewrite the README with new images ([67951b3](https://github.com/MrRoiz/codeforge/commit/67951b303d6c46333ca022437e2a41bc32c9e2c7))


### Features

* **tui:** redesign every screen around a shared layout ([ae954f0](https://github.com/MrRoiz/codeforge/commit/ae954f001b3ddfea38b2979a0429f8e044e93edf))

## [2.1.1](https://github.com/MrRoiz/codeforge/compare/v2.1.0...v2.1.1) (2026-11-24)


### Bug Fixes

* **results:** show the assert diff for failed cases ([f14b655](https://github.com/MrRoiz/codeforge/commit/f14b655b863905ae647886f5f32cf3752ff38aff))

# [2.1.0](https://github.com/MrRoiz/codeforge/compare/v2.0.1...v2.1.0) (2026-10-07)


### Features

* **cli:** add --version flag ([42883cd](https://github.com/MrRoiz/codeforge/commit/42883cdd8ea58148cd5aa4a526526b22b9db0c29))

## [2.0.1](https://github.com/MrRoiz/codeforge/compare/v2.0.0...v2.0.1) (2026-10-07)


### Bug Fixes

* **docs:** refresh README screenshots for the 2.0 UI ([6f93941](https://github.com/MrRoiz/codeforge/commit/6f9394173424572701f175ee00354fca2b4c7e15))

# [2.0.0](https://github.com/MrRoiz/codeforge/compare/v1.23.1...v2.0.0) (2026-10-06)


* refactor(test)!: run generated suites on Node's built-in test runner ([256a711](https://github.com/MrRoiz/codeforge/commit/256a711ee73b449aa808e8d92f62a1851d97dd36))


### BREAKING CHANGES

* requires Node >= 22.18 (native type stripping). Solutions must be erasable TypeScript (no enum, namespace, or constructor parameter properties), and multi-file imports must use the .ts extension rather than ts-jest's .js -> .ts mapping.

## [1.23.1](https://github.com/MrRoiz/codeforge/compare/v1.23.0...v1.23.1) (2026-09-25)


### Bug Fixes

* **list:** make the exercise list scrollable ([39bfece](https://github.com/MrRoiz/codeforge/commit/39bfecea712dab776a1fec66f52f958877d08091))

# [1.23.0](https://github.com/MrRoiz/codeforge/compare/v1.22.0...v1.23.0) (2026-09-24)


### Features

* **state:** back up progress to backups/ before resetting ([0c01518](https://github.com/MrRoiz/codeforge/commit/0c01518411cc8a574e9f1a5f3c6c801dd3145511))

# [1.22.0](https://github.com/MrRoiz/codeforge/compare/v1.21.0...v1.22.0) (2026-09-24)


### Features

* **exercises:** add course schedule and invert binary tree ([0cabda4](https://github.com/MrRoiz/codeforge/commit/0cabda40660d92d68b6fc4134bd055a91711d7c8))
* **exercise:** write and show a per-exercise note ([ed5e80d](https://github.com/MrRoiz/codeforge/commit/ed5e80dbd816def6f6d6c6efeb0ad02dbe281e36))
* **home:** rename reset actions to reset exercise/everything ([fd3b479](https://github.com/MrRoiz/codeforge/commit/fd3b479f18e86f82f0013ed0d94c59195717026c))
* **input:** add maxLength and block typing at the cap ([fd5e51a](https://github.com/MrRoiz/codeforge/commit/fd5e51a66d238d21cf8639b0eab6b9e13b2c4266))
* **list:** show the note in the exercise preview ([80369f5](https://github.com/MrRoiz/codeforge/commit/80369f53bf38746c3761e76b71931702eafba252))
* **notes:** truncate long notes and show a character counter ([7ae0d67](https://github.com/MrRoiz/codeforge/commit/7ae0d6748ee27aee8a4f097e68eae0bf9a354266))
* **state:** cap saved notes at 120 characters ([68daf5d](https://github.com/MrRoiz/codeforge/commit/68daf5d7211b20d5dbea7eb2322f4933d373309b))
* **state:** persist a per-exercise note ([c67a7e1](https://github.com/MrRoiz/codeforge/commit/c67a7e1d00022fe2d1bc1f2c0133a095b8f43263))

# [1.21.0](https://github.com/MrRoiz/codeforge/compare/v1.20.0...v1.21.0) (2026-09-23)


### Features

* **exercises:** add representative lead assignment exercise ([af40a08](https://github.com/MrRoiz/codeforge/commit/af40a08d8c70bb0e5584589fabba4fbfc7e3713e))

# [1.20.0](https://github.com/MrRoiz/codeforge/compare/v1.19.0...v1.20.0) (2026-09-22)


### Features

* **exercises:** add ten data-structure practice exercises ([5d9fe82](https://github.com/MrRoiz/codeforge/commit/5d9fe82b651737f2ab40cd28edb2b8c43e2201b1))

# [1.19.0](https://github.com/MrRoiz/codeforge/compare/v1.18.0...v1.19.0) (2026-09-18)


### Features

* **exercises:** add chainable calculator exercise ([05e3308](https://github.com/MrRoiz/codeforge/commit/05e3308e6d71ec3f69bb201a772a2da5e7bf9770))

# [1.18.0](https://github.com/MrRoiz/codeforge/compare/v1.17.0...v1.18.0) (2026-09-18)


### Features

* **complexity:** estimate multi-variable growth like O(n·m) ([d590914](https://github.com/MrRoiz/codeforge/commit/d590914842bd556a75c919827d57ee07abdfa885))

# [1.17.0](https://github.com/MrRoiz/codeforge/compare/v1.16.0...v1.17.0) (2026-09-17)


### Features

* **home:** align progress rows with space-between and move attempts up ([ce94ad2](https://github.com/MrRoiz/codeforge/commit/ce94ad25ca6e8916fc55074245df96b4ccdcfef5))
* **results:** flag new best time and complexity on a solve ([29c72b4](https://github.com/MrRoiz/codeforge/commit/29c72b41b1ae1b5d4726afab65661943623c9c61))
* **results:** rework run and result screens with attempt tracking ([7685bf7](https://github.com/MrRoiz/codeforge/commit/7685bf773f098670af0d2a4b0e658b8c88b03624))

# [1.16.0](https://github.com/MrRoiz/codeforge/compare/v1.15.0...v1.16.0) (2026-09-16)


### Features

* **home:** reset all progress from the menu with confirmation ([93c157c](https://github.com/MrRoiz/codeforge/commit/93c157c7ae229eb2368b20b8b67682b77f5d30d3))
* **home:** show progress overview and a random welcome ([4f2bd18](https://github.com/MrRoiz/codeforge/commit/4f2bd18848b8d8179e16ecc58d23d485e99184a9))

# [1.15.0](https://github.com/MrRoiz/codeforge/compare/v1.14.0...v1.15.0) (2026-09-16)


### Features

* **exercises:** add ten easy classic exercises ([0cf0b90](https://github.com/MrRoiz/codeforge/commit/0cf0b900102cb2e3e110cc3ff96c0ff53e257958))

# [1.14.0](https://github.com/MrRoiz/codeforge/compare/v1.13.0...v1.14.0) (2026-09-16)


### Features

* **exercises:** add string-compression example and test cases ([d6c4d4b](https://github.com/MrRoiz/codeforge/commit/d6c4d4b00f8adaee748e5fb0419b5927782ed3b2))

# [1.13.0](https://github.com/MrRoiz/codeforge/compare/v1.12.0...v1.13.0) (2026-09-16)


### Features

* estimate a solution's time complexity after a run ([36abf60](https://github.com/MrRoiz/codeforge/commit/36abf60359c04d0a90a85c4e56af1f762b31fa1c))
* **state:** rework progress into v2 solve snapshots ([304ba84](https://github.com/MrRoiz/codeforge/commit/304ba84964752142ad566d009084abe351e3efbc))

# [1.12.0](https://github.com/MrRoiz/codeforge/compare/v1.11.0...v1.12.0) (2026-09-15)


### Features

* reset an exercise's stats with x ([464efda](https://github.com/MrRoiz/codeforge/commit/464efda12a580d32b204e082cfe83482f42ab3ca))

# [1.11.0](https://github.com/MrRoiz/codeforge/compare/v1.10.0...v1.11.0) (2026-09-15)


### Features

* **config:** store exercises under ~/.codeforge/exercises ([386c998](https://github.com/MrRoiz/codeforge/commit/386c998033633f21fc5c93c6bc8087705aa2f66a))
* **state:** add progress state store ([d1b5885](https://github.com/MrRoiz/codeforge/commit/d1b588547f7966f23f2e2f89e9c4323234770db4))
* timed practice tracking with progress display and reset prompt ([e860e04](https://github.com/MrRoiz/codeforge/commit/e860e0433f74dd412dc5f6e4b80cd8b6ee9744f3))

# [1.10.0](https://github.com/MrRoiz/codeforge/compare/v1.9.3...v1.10.0) (2026-09-15)


### Features

* add steps-to-make-array-non-decreasing exercise ([7c9a2f6](https://github.com/MrRoiz/codeforge/commit/7c9a2f6496582704898d1564f4f6eb797def4b7d))

## [1.9.3](https://github.com/MrRoiz/codeforge/compare/v1.9.2...v1.9.3) (2026-09-15)


### Bug Fixes

* keep the editor from reopening after it closes ([9b274bc](https://github.com/MrRoiz/codeforge/commit/9b274bcc69acb165886f33738ea5f5afe4e04da3))
* show the p shortcut for GitHub in the logo ([661ccf6](https://github.com/MrRoiz/codeforge/commit/661ccf63e1b8cb5ca89e5a6b94fda06cefc31af2))

## [1.9.2](https://github.com/MrRoiz/codeforge/compare/v1.9.1...v1.9.2) (2026-09-15)


### Bug Fixes

* group exercise test config under tests for readability ([627d70f](https://github.com/MrRoiz/codeforge/commit/627d70fd80c8fb2e48df407f352a1976a38d3fdd))

## [1.9.1](https://github.com/MrRoiz/codeforge/compare/v1.9.0...v1.9.1) (2026-09-15)


### Bug Fixes

* clarify misleading exercise examples ([66935e9](https://github.com/MrRoiz/codeforge/commit/66935e9d3e2d8da15902fca22be4d0f3b509b080))

# [1.9.0](https://github.com/MrRoiz/codeforge/compare/v1.8.0...v1.9.0) (2026-09-14)


### Features

* celebrate a passing run with a border glow and a quip ([0bcc5b0](https://github.com/MrRoiz/codeforge/commit/0bcc5b0b57468f88a8f922fcf2dc33726e05a6f6))

# [1.8.0](https://github.com/MrRoiz/codeforge/compare/v1.7.0...v1.8.0) (2026-09-14)


### Features

* open the exercise in your editor with o ([b7e8019](https://github.com/MrRoiz/codeforge/commit/b7e8019e80ccfa826855bc2c71653c3c5044da9b))

# [1.7.0](https://github.com/MrRoiz/codeforge/compare/v1.6.0...v1.7.0) (2026-09-14)


### Features

* pretty-print JSON literals in generated exercise headers ([1c5a3ca](https://github.com/MrRoiz/codeforge/commit/1c5a3ca9c7e38088506b8e0ef1d4062942de2aec))
* scroll overflowing exercise and result views ([007101f](https://github.com/MrRoiz/codeforge/commit/007101fcb83174c09f0d110c1d142657770d0848))

# [1.6.0](https://github.com/MrRoiz/codeforge/compare/v1.5.1...v1.6.0) (2026-09-14)


### Features

* add package transportation exercise ([27c3fc7](https://github.com/MrRoiz/codeforge/commit/27c3fc75241e30172ab3b730df90f973867d8372))
* show when each exercise was added ([ef1b19b](https://github.com/MrRoiz/codeforge/commit/ef1b19bf5f927904e46d30d9aea0c12c3c868552))

## [1.5.1](https://github.com/MrRoiz/codeforge/compare/v1.5.0...v1.5.1) (2026-09-14)


### Bug Fixes

* compare installed version against published npm version ([22c13c0](https://github.com/MrRoiz/codeforge/commit/22c13c0d9b303e8df8556c90b389a34576974bbe))

# [1.5.0](https://github.com/MrRoiz/codeforge/compare/v1.4.0...v1.5.0) (2026-09-14)


### Features

* add update notification and open repo in browser ([f6ae71a](https://github.com/MrRoiz/codeforge/commit/f6ae71a5998e468526d00f153504b52c14067afb))

# [1.4.0](https://github.com/MrRoiz/codeforge/compare/v1.3.0...v1.4.0) (2026-09-14)


### Features

* add search to exercise list ([815b117](https://github.com/MrRoiz/codeforge/commit/815b11771fe4fadc7683174a75b651265c2cd71e))

# [1.3.0](https://github.com/MrRoiz/codeforge/compare/v1.2.0...v1.3.0) (2026-09-14)


### Features

* add most used route per courier exercise ([c8c5635](https://github.com/MrRoiz/codeforge/commit/c8c5635a6607fe32fddf90a3c117e9f2fd4b4751))
* add vim-style navigation to menus ([5d88718](https://github.com/MrRoiz/codeforge/commit/5d887185b2a0e39ab97d043ed7d4980243fb6ad9))

# [1.2.0](https://github.com/MrRoiz/codeforge/compare/v1.1.0...v1.2.0) (2026-09-14)


### Features

* display app version in logo ([016e757](https://github.com/MrRoiz/codeforge/commit/016e7574a93ce313672052c38c28ccddb9ad3ab3))

# [1.1.0](https://github.com/MrRoiz/codeforge/compare/v1.0.0...v1.1.0) (2026-09-14)


### Features

* **exercises:** add container with most water ([974d6bb](https://github.com/MrRoiz/codeforge/commit/974d6bb0cb0abf4b8e4a5972cb420bf7aaa25f08))

# 1.0.0 (2026-09-14)


### Bug Fixes

* **tests:** run jest runner in dev mode ([9e6f789](https://github.com/MrRoiz/codeforge/commit/9e6f789d663f8667737088007eb145cafd148d40))
* **tui:** make t always run tests without touching the timer ([acb1fa5](https://github.com/MrRoiz/codeforge/commit/acb1fa5f59995e89be01a3ec1c3bc95b89fc634d))


### Features

* **api:** programmatic API surface ([6257f42](https://github.com/MrRoiz/codeforge/commit/6257f42573d27d647d2fff5cbd8b567a7f9a1f5b))
* **cli:** TUI entry point with alternate-screen buffer ([b79f3be](https://github.com/MrRoiz/codeforge/commit/b79f3bea76bb5d9495aa8a997e7cfa5083875c55))
* **core:** config, exercise generation, isolated Jest runner, fullscreen helpers ([d2213f3](https://github.com/MrRoiz/codeforge/commit/d2213f3fe1721e75de0299da2c2559bf2bb7c3e7))
* **exercises:** add barrel with lookup and random helpers ([9b392f8](https://github.com/MrRoiz/codeforge/commit/9b392f8741e13197c9d29fbbddd0b19f21bd98a7))
* **exercises:** add easy algorithmic exercises ([4154476](https://github.com/MrRoiz/codeforge/commit/41544760821d2530d045fb1bf3bbf0307c82d07c))
* **exercises:** add Exercise model, test options and provenance types ([9d87ae1](https://github.com/MrRoiz/codeforge/commit/9d87ae13620aa1f279d2729ad5426bf9e7792250))
* **exercises:** add medium and hard algorithmic exercises ([320a809](https://github.com/MrRoiz/codeforge/commit/320a809619907e45151b4316aa1c45ca7a3b0909))
* **tui:** add exercise solve timer ([ce236c1](https://github.com/MrRoiz/codeforge/commit/ce236c1c1765a462c12b27bff9584ba28b7b2a53))
* **tui:** layout, screens and app state machine ([5675ea6](https://github.com/MrRoiz/codeforge/commit/5675ea6527228132250b771b1253daf55ddb96f3))
* **tui:** rerun tests with t from the results screen ([71ba84b](https://github.com/MrRoiz/codeforge/commit/71ba84bd108c2f765f24c3f257b25a809bfe387f))
* **tui:** shared components (logo, selector, text input, ui helpers) ([8ca2047](https://github.com/MrRoiz/codeforge/commit/8ca2047c9b49228447296b85229bcab3bb42c75c))

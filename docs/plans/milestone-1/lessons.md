# Milestone 1 lessons

What I (Claude) learned while building, for the retro and for later sessions.

## Tools

- Node 24 runs TypeScript directly, so packages export their source and need no build step. Imports must end in `.ts`, and `enum` and parameter properties aren't allowed.
- `pnpm -v` can start a download through Corepack. This repo uses npm.
- Run `npm audit` after adding a package. It changed a choice here (decision 23).
- Browser runs use the installed Chrome through `playwright-core`, so no browser download is needed.

## Code

- `Math.log2("2")` is 1, so a tile saved as text passed the first check. Test parsers with the wrong *type*, not only wrong values.
- Measure simulated players before trusting them. My first judges never reached 1024, which would have made every rating 0%.
- When a test on behaviour fails, check the behaviour first. The "judges in order of skill" test was right, and the beginner was too strong.

## Working together

- Plans get their own commit, after the guidelines and skills and before any code.
- After rewriting git history, compare the file trees and read each commit. One step failed silently in a script, and only the check showed it.

## Boards

- Look at a few real results before a long run. A 5 minute trial showed that three difficulty levels were nearly equal.
- The slow part is the expert judge, not making the boards.

## Offline

- Test offline by stopping the server. The service worker looked fine until then: `Vary: Origin` hid the cached scripts, and `ignoreVary` fixed it.

## Screens

- Look at screenshots for what's wrong, not only for what's there. A merged tile sat above the win screen in my own screenshot, and I missed it until the user hit it.
- Boards set up in a test must work for every possible new tile. One of mine passed only when a 4 appeared.
- In browser runs, wait for the screen before pressing keys, and repeat a run several times before trusting it.

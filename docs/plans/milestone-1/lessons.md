# Milestone 1 lessons

What I (Claude) learned while building, for the retro and for later sessions.

## Tools

- Node 24 runs TypeScript directly, so packages export their source and need no build step. Imports must end in `.ts`, and `enum` and parameter properties aren't allowed.
- `pnpm -v` can start a download through Corepack. This repo uses npm.
- Run `npm audit` after adding a package. It changed a choice here (decision 23).
- Browser runs use the installed Chrome through `playwright-core`, so no browser download is needed.

## Code

- `Math.log2("2")` is 1, so a tile saved as text passed the first check. Test parsers with the wrong *type*, not only wrong values.

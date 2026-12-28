# Milestone 1 lessons

What I (Claude) learned while building, for the retro and for later sessions.

## Tools

- Node 24 runs TypeScript directly, so packages export their source and need no build step. Imports must end in `.ts`, and `enum` and parameter properties aren't allowed.
- `pnpm -v` can start a download through Corepack. This repo uses npm.

# Overview

2048++ is a 2048 web game where you can start in the middle of a game. It works on phones and offline.

## How it fits together

    while building                          on the player's device

    players ──> boardgen ──> library.json ──> apps/web
       │           │                             │
       └───────────┴──────────> core <───────────┘

| Folder | Job | Good first file |
|---|---|---|
| `packages/core` | Game rules as pure functions on plain JSON | `src/game.ts` |
| `packages/players` | Simulated players as data: strategy, look-ahead, randomness, flaws | `src/roster.ts` |
| `packages/boards` | The saved board format, and the library itself | `src/index.ts` |
| `packages/boardgen` | Makes boards, rates them, writes the library | `src/fillSlot.ts` |
| `apps/web` | The React app | `src/App.tsx` |

## Rules to keep

- `core` has no UI, timers, storage or browser types. Any client can use it.
- 2048 is only `DEFAULT_TARGET`. Rules always travel with the game state.
- Saved shapes are the library, the saved session and player ids. Raise their version when they change.
- The app doesn't import `players` or `boardgen`. It only reads the library.

## How to extend

| To add | Change |
|---|---|
| A target | `TARGETS` in `boards`, then generate the library again |
| A simulated player | An entry in `ROSTER` |
| A flaw | A function in `flaws.ts` |
| Visible personalities | A file in the client with names and bios by player id. Each board already lists its `makers`. |
| Another client | Use `core` and `library.json` directly |

## Making the library

    npm run generate -w @2048/boardgen

It uses every CPU core for a while (see the time in `docs/plans/milestone-1/decisions.md`). The same code and player versions always give the same file.

To see how strong each player is:

    node packages/players/measure.ts 100

## Current state

Milestone 1 is built. What's left is the retro.

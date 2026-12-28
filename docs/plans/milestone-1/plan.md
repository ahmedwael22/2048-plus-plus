# Milestone 1: Web game with mid-game starts

## Goal

Play 2048 from a realistic mid-game board, at a progress and difficulty you choose.

**Done when:** on a phone-size browser, I can pick a progress and difficulty, see the odds, play to the target, then keep going or take a next challenge. It also works offline.

## Where we are

No code yet. The decisions are in `decisions.md`.

## Structure

    apps/web ───uses──> packages/core <──uses── packages/players
       │                      ^                       ^
       │                      └──── packages/boardgen ┘
       │                                  │
       └──reads──> packages/boards <─makes┘

| Folder | Job |
|---|---|
| `packages/core` | Moves, merges, spawns, score, win and lose |
| `packages/players` | Simulated players: strategy, skill, randomness, flaws |
| `packages/boardgen` | Script that makes boards and rates them |
| `packages/boards` | The finished board library and its types |
| `apps/web` | React app: screens, input, animation, saving |

## Key shapes

**Rules** are data. 2048 appears once, as the default target.

    Rules = { size, target, spawns: [{ value, weight }] }

**Game state** is plain JSON: rules, cells, score, random state, status. A move returns the new state and a list of events (`moved`, `merged`, `spawned`, `targetReached`, `gameOver`) that the client animates.

**A saved board** records how it was made and how it was rated, per target.

    { id, cells, seed,
      makers:  [{ player, version, moves }],
      ratings: [{ target, judge, version, games, wins }] }

## Tasks

Each task ends with the checklist in `docs/process.md`, then a commit. Times are Claude's own working time.

### 1. Setup (3 min)
- npm workspaces, strict TypeScript, Vitest, README with a "Testing" section
- `core` can't use browser types

### 2. Core rules (5 min)
- Move, merge, spawn, score, seeded randomness, keep going after the target
- Start from any board, on any grid size

### 3. Classic game in the browser (8 min)
- Board, animations, keys and swipes, light and dark
- Save after every move, and restore on reload

### 4. Simulated players (6 min)
- Strategies, look-ahead, randomness, and flaws: greedy, tunnel vision, panic, autopilot, stubborn
- Check that stronger settings really score higher

### 5. Board generator and library (10 min, plus up to 20 min of computing)
- Makers play to a target progress. A strong player can hand over to a flawed one.
- Fixed weak, average and strong judges rate each board for each target
- Sort boards into Tidy, Lived-in, Messy and Dire

### 6. Start screen and challenges (8 min)
- Target, progress slider, difficulty, preview, reroll, odds
- Retry, keep going, next challenge

### 7. Offline and final checks (5 min)
- Works offline, usable by keyboard and screen reader, `docs/overview.md`

### 8. Retro
- The user holds the retro. The milestone isn't done before it.

**Total: about 45 to 65 minutes.** The board computing is the least certain part.

## How it's checked

- Unit tests for `core`, `players` and `boardgen`
- A test that locks the saved board and saved game formats
- Real runs in Chrome at phone size, with scripts kept in `docs/runs/`

## Out of scope

Phone app, undo, hints, share links, daily challenge, accounts, leaderboards, visible personalities, and a grid size choice in the UI.

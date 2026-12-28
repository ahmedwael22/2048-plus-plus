# 2048++

A 2048 game where you can start in the middle of a game. You choose how far along the board is and how hard it is.

## Setup

Needs Node 24 or later.

    npm install
    npm run dev

## Testing

    npm run check

This runs the type checks and the unit tests. To try the real app in Chrome, see `docs/runs/README.md`.

## Publishing

Every push to `main` runs the checks and publishes the game to GitHub Pages. If a check fails, the live game stays as it was. The steps are in `.github/workflows/publish.yml`.

## Folders

| Folder | Job |
|---|---|
| `packages/core` | Game rules, with no UI code |
| `packages/players` | Simulated players |
| `packages/boards` | The board library and its format |
| `packages/boardgen` | Makes and rates the boards |
| `apps/web` | The React app |

Start with `docs/overview.md` for how it works, and `docs/plans/` for the plan.

# Milestone 1 flows

## Task 1: Setup

    npm run check
       ├── typecheck: tsc in each package (core has no browser types)
       └── test: vitest runs every packages/*/src and apps/*/src test

## Task 2: Core rules

    newGame(rules, seed) ──┐
                           ├──> GameState (plain JSON)
    startFrom(rules, cells, seed)
                           │
                           v
    move(state, "left")
       ├── slide      tiles move and merge
       ├── spawnTile  uses the random state saved in the game
       ├── status     target reached? stuck?
       └──> { state, events }
              events: moved, merged, spawned, targetReached, gameOver

    keepGoing(state): targetReached ──> endless (or over, if stuck)

## Task 3: Classic game in the browser

    key or swipe ──> useMoveInput ──> dispatch({ type: "move", direction })
                                            │
                                            v
                                updateSession (pure)
                                   ├── core.move ──> new game + events
                                   └── applyEvents ──> tiles with stable ids
                                            │
                        ┌───────────────────┴──────────┐
                        v                              v
                   Board draws                    saveGame
              CSS slides, pops, fades           (localStorage)

    page load: loadGame ──> parseGame ──> resume, or a new game if broken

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

## Task 4: Simulated players

    Player(spec, seed).choose(cells)
       │
       ├── act     autopilot may move without looking ──────────> direction
       ├── see     tunnel vision may hide a column
       ├── nerves  panic raises the randomness on a crowded board
       │
       ├── for each legal move:
       │      look ahead ──> strategy.evaluate ──> value
       │      judge   greedy and stubborn change the value
       │      noise   randomness is added
       └── the highest value ───────────────────────────────────> direction

## Task 5: Board generator and library

    generate.ts ──> one job per target and progress ──> worker threads
                                                            │
                                                        fillSlot
       recipeFor   opener, then usually a flawed finisher   │
       makeBoard   play until the tile sum is reached       │  120 candidates
       rate        quick look by three judges               │
       spreadGroups   four groups at even steps of odds     │  40 boards
       rate        full rating, then rank again             │
                                                            v
                                          packages/boards/data/library.json

## Task 6: Start screen and challenges

    StartScreen: new game or filled board, target, progress, board level
         │ each change
         v
    pickStart ──> library board, turned at random ──> odds (preview on request)
         │ Play
         v
    PlayScreen
       ├── target reached ──> Next challenge ──> nextChallenge ──> pickStart
       │                └──> Keep going ──> endless
       ├── no moves left ──> Try this board again (new spawns)
       │                └──> New board ──> StartScreen
       └── every move ──> saveSession { challenge, boardId, startCells, game }

## Task 7: Offline

    build:       offlinePlugin ──> sw.js (version + list of built files)
    first visit: register ──> install ──> all files cached
    later:       request ──> cache ──> (only if missing) network
    new build:   new cache, used after the old tabs close

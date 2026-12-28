import {
  canMove,
  checkCells,
  largestTile,
  slide,
  spawnTile,
  type Cells,
  type Direction,
  type Merge,
  type Slide,
} from "./board.ts";
import { seedRandom, type RandomState } from "./random.ts";
import { checkRules, type Rules } from "./rules.ts";

/**
 * - playing: the target isn't reached yet
 * - targetReached: waiting for the player to keep going or stop
 * - endless: playing on after the target
 * - over: no moves left
 */
export type GameStatus = "playing" | "targetReached" | "endless" | "over";

/** Plain JSON, so it can be saved, sent and replayed. */
export type GameState = {
  rules: Rules;
  cells: Cells;
  score: number;
  moves: number;
  random: RandomState;
  status: GameStatus;
};

export type GameEvent =
  | ({ type: "moved" } & Slide)
  | ({ type: "merged" } & Merge)
  | { type: "spawned"; at: number; value: number }
  | { type: "targetReached" }
  | { type: "gameOver" };

export type MoveResult = { state: GameState; events: GameEvent[] };

const FIRST_TILES = 2;

export function newGame(rules: Rules, seed: number): GameState {
  checkRules(rules);
  let cells: Cells = new Array<number>(rules.size * rules.size).fill(0);
  let random = seedRandom(seed);
  for (let count = 0; count < FIRST_TILES; count++) {
    const spawned = spawnTile(cells, rules, random);
    cells = spawned.cells;
    random = spawned.random;
  }
  return startFrom(rules, cells, random);
}

/** The score starts at 0: only points earned after the start count. */
export function startFrom(rules: Rules, cells: Cells, seed: number): GameState {
  checkRules(rules);
  checkCells(cells, rules.size);
  if (largestTile(cells) >= rules.target) {
    throw new Error("The starting board already has the target tile");
  }
  if (!canMove(cells, rules.size)) {
    throw new Error("The starting board has no moves");
  }
  return { rules, cells, score: 0, moves: 0, random: seedRandom(seed), status: "playing" };
}

/** A move that changes nothing returns the same state and no events. */
export function move(state: GameState, direction: Direction): MoveResult {
  if (state.status !== "playing" && state.status !== "endless") {
    return { state, events: [] };
  }
  const { rules } = state;
  const slid = slide(state.cells, rules.size, direction);
  if (slid.moved.length === 0 && slid.merged.length === 0) {
    return { state, events: [] };
  }

  const spawned = spawnTile(slid.cells, rules, state.random);
  const events: GameEvent[] = [
    ...slid.moved.map((slide) => ({ type: "moved" as const, ...slide })),
    ...slid.merged.map((merge) => ({ type: "merged" as const, ...merge })),
    { type: "spawned", at: spawned.at, value: spawned.value },
  ];

  let status: GameStatus = state.status;
  if (status === "playing" && largestTile(spawned.cells) >= rules.target) {
    status = "targetReached";
    events.push({ type: "targetReached" });
  } else if (!canMove(spawned.cells, rules.size)) {
    status = "over";
    events.push({ type: "gameOver" });
  }

  return {
    state: {
      rules,
      cells: spawned.cells,
      score: state.score + slid.gained,
      moves: state.moves + 1,
      random: spawned.random,
      status,
    },
    events,
  };
}

/** Plays on after the target. The board may already be stuck. */
export function keepGoing(state: GameState): GameState {
  if (state.status !== "targetReached") return state;
  const stuck = !canMove(state.cells, state.rules.size);
  return { ...state, status: stuck ? "over" : "endless" };
}

import type { Maker } from "@2048/boards";
import { DEFAULT_RULES, move, newGame, tileSum, type GameState } from "@2048/core";
import { Player, ROSTER, type PlayerId } from "@2048/players";
import { seedFrom } from "./seeds.ts";

/** Who plays, and at which tile sum each one stops. */
export type Recipe = Array<{ player: PlayerId; untilSum: number }>;

export type MadeBoard = { cells: number[]; seed: number; makers: Maker[] };

const OPENERS: PlayerId[] = ["expert", "snaky", "steady"];
const FINISHERS: PlayerId[] = ["beginner", "greedy", "tunnel", "panicky", "autopilot", "stubborn"];
const SUM_PER_MOVE = 2.2;

/**
 * A good player opens. Usually a flawed one takes over for the last stretch,
 * because flawed players rarely reach late boards on their own.
 */
export function recipeFor(goalSum: number, roll: (name: string) => number): Recipe {
  const opener = pick(OPENERS, roll("opener"));
  if (roll("alone") < 0.15) return [{ player: opener, untilSum: goalSum }];

  const longest = Math.min(80, goalSum / SUM_PER_MOVE / 2);
  const lastMoves = 5 + roll("stretch") * (longest - 5);
  const handover = Math.round(goalSum - lastMoves * SUM_PER_MOVE);
  return [
    { player: opener, untilSum: handover },
    { player: pick(FINISHERS, roll("finisher")), untilSum: goalSum },
  ];
}

/** Returns null when the game ends before the goal. */
export function makeBoard(recipe: Recipe, target: number, seed: number): MadeBoard | null {
  let state = newGame({ ...DEFAULT_RULES, target }, seed);
  const makers: Maker[] = [];
  recipe.forEach(({ player, untilSum }, index) => {
    const before = state.moves;
    state = playUntil(state, player, playerSeed(seed, index), (now) => tileSum(now.cells) >= untilSum);
    makers.push({ player, version: ROSTER[player].version, moves: state.moves - before });
  });
  if (state.status !== "playing") return null;
  return { cells: [...state.cells], seed, makers };
}

/** Plays the recorded game again. It works while the makers keep their versions. */
export function remakeBoard(target: number, seed: number, makers: Maker[]): number[] {
  let state = newGame({ ...DEFAULT_RULES, target }, seed);
  makers.forEach((maker, index) => {
    const lastMove = state.moves + maker.moves;
    state = playUntil(state, maker.player as PlayerId, playerSeed(seed, index), (now) => now.moves >= lastMove);
  });
  return [...state.cells];
}

function playUntil(start: GameState, id: PlayerId, seed: number, done: (state: GameState) => boolean): GameState {
  const player = new Player(ROSTER[id], seed);
  let state = start;
  while (state.status === "playing" && !done(state)) {
    state = move(state, player.choose(state.cells)).state;
  }
  return state;
}

function playerSeed(seed: number, index: number): number {
  return seedFrom(seed, "maker", index);
}

function pick<T>(items: T[], roll: number): T {
  return items[Math.floor(roll * items.length)]!;
}

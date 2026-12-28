import type { Library, Rating } from "@2048/boards";
import { DEFAULT_RULES, newGame, nextRandom, seedRandom, startFrom, tileSum, type Cells, type GameState } from "@2048/core";
import { CLASSIC, type Challenge } from "./challenge.ts";
import { turnBoard, TURNS } from "./turnBoard.ts";

/** A ready-to-play board for a challenge. */
export type Start = {
  challenge: Challenge;
  boardId: string | null;
  game: GameState;
  ratings: Rating[];
};

/** Picks a board, turned or mirrored at random, so each one gives 8 different starts. */
export function pickStart(library: Library, challenge: Challenge, seed: number, avoidId: string | null): Start {
  const rules = { ...DEFAULT_RULES, target: challenge.target };
  if (challenge.progress === CLASSIC) {
    const ratings = library.newGames.find(({ target }) => target === challenge.target)?.ratings ?? [];
    return { challenge, boardId: null, game: newGame(rules, seed), ratings };
  }

  const fitting = library.boards.filter(
    (board) =>
      board.target === challenge.target &&
      board.progress === challenge.progress &&
      board.difficulty === challenge.difficulty,
  );
  const fresh = fitting.filter((board) => board.id !== avoidId);
  const which = nextRandom(seedRandom(seed));
  const turn = nextRandom(which.state);
  const board = fresh[Math.floor(which.value * fresh.length)];
  if (!board) throw new Error(`No board for ${JSON.stringify(challenge)}`);

  const cells = turnBoard(board.cells, rules.size, Math.floor(turn.value * TURNS));
  return { challenge, boardId: board.id, game: startFrom(rules, cells, turn.state), ratings: board.ratings };
}

/** Same board, new spawns, so the odds still hold. */
export function retryStart(target: number, cells: Cells, seed: number): GameState {
  return startFrom({ ...DEFAULT_RULES, target }, cells, seed);
}

/** Merging keeps the tile sum, so the missing sum tells how many tiles must still appear. */
export function movesLeft(game: GameState): number {
  const spawns = game.rules.spawns;
  const weight = spawns.reduce((sum, spawn) => sum + spawn.weight, 0);
  const sumPerMove = spawns.reduce((sum, spawn) => sum + spawn.value * spawn.weight, 0) / weight;
  const left = (game.rules.target - tileSum(game.cells)) / sumPerMove;
  return Math.max(10, Math.round(left / 10) * 10);
}

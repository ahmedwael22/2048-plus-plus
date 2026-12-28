// The saved format of the board library. Changing it breaks the generated file,
// so raise LIBRARY_VERSION and generate again.
export const LIBRARY_VERSION = 1;

export type Library = {
  version: typeof LIBRARY_VERSION;
  boards: Board[];
  /** Ratings of a classic new game, per target. */
  newGames: Array<{ target: number; ratings: Rating[] }>;
};

export type Board = {
  id: string;
  target: number;
  /** Tile sum as a percentage of the target. */
  progress: number;
  /** Compared with other boards at the same target and progress. */
  difficulty: Difficulty;
  cells: number[];
  /** With the makers, this recreates the board. */
  seed: number;
  makers: Maker[];
  ratings: Rating[];
};

/** A simulated player that played part of the game that led to this board. */
export type Maker = { player: string; version: number; moves: number };

/** How often a simulated player reached the target from here. */
export type Rating = { judge: string; version: number; games: number; wins: number };

export type Difficulty = "tidy" | "livedIn" | "messy" | "dire";

/** Easiest first. */
export const DIFFICULTIES: readonly Difficulty[] = ["tidy", "livedIn", "messy", "dire"];
export const TARGETS: readonly number[] = [1024, 2048, 4096];
export const PROGRESS_STEPS: readonly number[] = [10, 20, 30, 40, 50, 60, 70, 80, 90];

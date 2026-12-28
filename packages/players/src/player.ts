import {
  DIRECTIONS,
  nextRandom,
  seedRandom,
  slide,
  type Cells,
  type Direction,
} from "@2048/core";
import { FLAWS, type FlawName, type Option } from "./flaws.ts";
import { pack, sameBoard, slidePacked, type PackedBoard } from "./packedBoard.ts";
import { STRATEGIES, type Strategy, type StrategyName } from "./strategies.ts";

/** Plain data. Raise the version when a change makes the player choose differently. */
export type PlayerSpec = {
  id: string;
  version: number;
  strategy: StrategyName;
  /** Moves it looks ahead, after the one it is choosing. */
  lookAhead: number;
  /** 0 always picks its best move. Around 1, clear differences are often missed. */
  randomness: number;
  flaws: Array<{ type: FlawName; strength: number }>;
};

/** Plays one game. It counts its own turns and rolls its own seeded dice. */
export class Player {
  readonly spec: PlayerSpec;
  #random: number;
  #turn = 0;

  constructor(spec: PlayerSpec, seed: number) {
    this.spec = spec;
    this.#random = seedRandom(seed);
  }

  /** Always returns a legal move. The board must have one. */
  choose(cells: Cells): Direction {
    const turn = this.#turn++;
    const legal = DIRECTIONS.filter((direction) => changes(cells, direction));
    if (legal.length === 0) throw new Error("No legal move to choose from");

    const habit = this.#moveWithoutLooking(turn);
    if (habit && legal.includes(habit)) return habit;

    const seen = this.#look(cells);
    const randomness = this.#nerves(cells);
    let best: Option | null = null;
    for (const direction of legal) {
      const option = this.#weigh(seen, direction);
      option.value += randomness * this.#noise();
      if (best === null || option.value > best.value) best = option;
    }
    return best!.direction;
  }

  #moveWithoutLooking(turn: number): Direction | null {
    for (const { type, strength } of this.spec.flaws) {
      const direction = FLAWS[type].act?.(turn, strength, this.#roll());
      if (direction) return direction;
    }
    return null;
  }

  #look(cells: Cells): Cells {
    let seen = cells;
    for (const { type, strength } of this.spec.flaws) {
      seen = FLAWS[type].see?.(seen, strength, this.#roll()) ?? seen;
    }
    return seen;
  }

  #nerves(cells: Cells): number {
    let randomness = this.spec.randomness;
    for (const { type, strength } of this.spec.flaws) {
      randomness = FLAWS[type].nerves?.(cells, strength, randomness) ?? randomness;
    }
    return randomness;
  }

  #weigh(seen: Cells, direction: Direction): Option {
    const strategy = STRATEGIES[this.spec.strategy];
    const slid = slide(seen, 4, direction);
    const value = valueAfterSlide(pack(slid.cells), strategy, this.spec.lookAhead) / strategy.scale;
    const option: Option = { direction, value, gained: slid.gained };
    for (const { type, strength } of this.spec.flaws) {
      option.value = FLAWS[type].judge?.(option, strength) ?? option.value;
    }
    return option;
  }

  /** Gumbel noise: close calls are often mixed up, big blunders are rare. */
  #noise(): number {
    const roll = Math.max(this.#roll(), 1e-12);
    return -Math.log(-Math.log(roll));
  }

  #roll(): number {
    const { value, state } = nextRandom(this.#random);
    this.#random = state;
    return value;
  }
}

const STUCK_PENALTY = 100;

/** Average over where the next tile may appear. It assumes a 2, the most common tile. */
function valueAfterSlide(board: PackedBoard, strategy: Strategy, lookAhead: number): number {
  if (lookAhead === 0) return strategy.evaluate(board);
  let total = 0;
  let places = 0;
  for (let row = 0; row < 4; row++) {
    for (let shift = 0; shift < 16; shift += 4) {
      if ((board[row]! >> shift) & 15) continue;
      const next: [number, number, number, number] = [board[0], board[1], board[2], board[3]];
      next[row]! |= 1 << shift;
      total += bestValue(next, strategy, lookAhead);
      places++;
    }
  }
  return places === 0 ? strategy.evaluate(board) : total / places;
}

function bestValue(board: PackedBoard, strategy: Strategy, lookAhead: number): number {
  let best = -Infinity;
  for (const direction of DIRECTIONS) {
    const next = slidePacked(board, direction);
    if (sameBoard(next, board)) continue;
    best = Math.max(best, valueAfterSlide(next, strategy, lookAhead - 1));
  }
  return best === -Infinity ? strategy.evaluate(board) - STUCK_PENALTY * strategy.scale : best;
}

function changes(cells: Cells, direction: Direction): boolean {
  const { moved, merged } = slide(cells, 4, direction);
  return moved.length > 0 || merged.length > 0;
}


import type { Cells, Direction } from "@2048/core";

/** One legal move, as the player sees it. Values are in units of the strategy's scale. */
export type Option = { direction: Direction; value: number; gained: number };

/** A repeated, human-like mistake. Each flaw changes one part of how a move is chosen. */
export type Flaw = {
  /** Which board the player notices. */
  see?: (cells: Cells, strength: number, roll: number) => Cells;
  /** How sloppy the player is right now. */
  nerves?: (cells: Cells, strength: number, randomness: number) => number;
  /** How much the player likes a move. */
  judge?: (option: Option, strength: number) => number;
  /** A move made without looking, or null to think as usual. */
  act?: (turn: number, strength: number, roll: number) => Direction | null;
};

export type FlawName = "greedy" | "tunnelVision" | "panic" | "autopilot" | "stubborn";

const CROWDED = 4;

export const FLAWS: Record<FlawName, Flaw> = {
  // Takes a big merge now, even if it hurts the board.
  greedy: {
    judge: (option, strength) => option.value + (option.gained > 0 ? strength * Math.log2(option.gained) : 0),
  },
  // Often misses the last column.
  tunnelVision: {
    see: (cells, strength, roll) => (roll < strength ? cells.map((value, cell) => (cell % 4 === 3 ? 0 : value)) : cells),
  },
  // Gets sloppy when the board is nearly full.
  panic: {
    nerves: (cells, strength, randomness) => {
      const empty = cells.filter((value) => value === 0).length;
      return empty < CROWDED ? randomness + strength : randomness;
    },
  },
  // Repeats left, down, left, down without looking.
  autopilot: {
    act: (turn, strength, roll) => {
      if (roll >= strength) return null;
      return turn % 2 === 0 ? "left" : "down";
    },
  },
  // Avoids moving up, even when it should.
  stubborn: {
    judge: (option, strength) => (option.direction === "up" ? option.value - 10 * strength : option.value),
  },
};

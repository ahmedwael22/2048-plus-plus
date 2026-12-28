import { LINE_COUNT, transpose, unpackLine, type PackedBoard } from "./packedBoard.ts";

/** What a player thinks a good board is. */
export type Strategy = {
  /** Higher is better. */
  evaluate: (board: PackedBoard) => number;
  /** A clear difference between two moves. It puts noise and flaws on the same scale. */
  scale: number;
};

export type StrategyName = "corner" | "snake" | "space";

export const STRATEGIES: Record<StrategyName, Strategy> = {
  corner: { evaluate: cornerStrategy(), scale: 2000 },
  snake: { evaluate: snakeStrategy(), scale: 0.1 },
  space: { evaluate: spaceStrategy(), scale: 1 },
};

/** Ordered lines, empty cells and easy merges. Weights follow a well-known public 2048 solver. */
function cornerStrategy(): Strategy["evaluate"] {
  const scores = lineTable((powers) => {
    let sum = 0;
    let falling = 0;
    let rising = 0;
    for (let index = 0; index < powers.length; index++) {
      const power = powers[index]!;
      sum += power ** 3.5;
      if (index === 0) continue;
      const step = powers[index - 1]! ** 4 - power ** 4;
      if (step > 0) falling += step;
      else rising -= step;
    }
    return 270 * countEmpty(powers) + 700 * countPairs(powers) - 47 * Math.min(falling, rising) - 11 * sum;
  });
  return (board) => sumLines(board, scores) + sumLines(transpose(board), scores);
}

/** Biggest tiles along a snake path from the top left corner. */
function snakeStrategy(): Strategy["evaluate"] {
  const rows = [0, 1, 2, 3].map((row) =>
    lineTable((powers) => {
      let score = 0;
      powers.forEach((power, column) => {
        const step = row * 4 + (row % 2 === 0 ? column : 3 - column);
        if (power > 0) score += 2 ** power * 0.6 ** step;
      });
      return score;
    }),
  );
  const empties = lineTable(countEmpty);
  const totals = lineTable((powers) => powers.reduce((sum, power) => sum + (power > 0 ? 2 ** power : 0), 0));
  return (board) => {
    const path = rows[0]![board[0]]! + rows[1]![board[1]]! + rows[2]![board[2]]! + rows[3]![board[3]]!;
    return path / sumLines(board, totals) + 0.04 * sumLines(board, empties);
  };
}

/** Empty cells and pairs, with no plan for the big tiles. */
function spaceStrategy(): Strategy["evaluate"] {
  const empties = lineTable(countEmpty);
  const pairs = lineTable(countPairs);
  return (board) => sumLines(board, empties) + 0.5 * (sumLines(board, pairs) + sumLines(transpose(board), pairs));
}

function lineTable(score: (powers: number[]) => number): Float64Array {
  return Float64Array.from({ length: LINE_COUNT }, (_, line) => score(unpackLine(line)));
}

function sumLines(board: PackedBoard, table: Float64Array): number {
  return table[board[0]]! + table[board[1]]! + table[board[2]]! + table[board[3]]!;
}

function countEmpty(powers: number[]): number {
  return powers.filter((power) => power === 0).length;
}

function countPairs(powers: number[]): number {
  const tiles = powers.filter((power) => power > 0);
  return tiles.filter((power, index) => index > 0 && power === tiles[index - 1]).length;
}

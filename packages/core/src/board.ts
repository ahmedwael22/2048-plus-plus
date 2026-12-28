import { nextRandom, type RandomState } from "./random.ts";
import { isTileValue, type Rules } from "./rules.ts";

export type Direction = "left" | "right" | "up" | "down";
export const DIRECTIONS: readonly Direction[] = ["left", "down", "right", "up"];

/** Row by row, from the top left. 0 is an empty cell. */
export type Cells = readonly number[];

export type Slide = { from: number; to: number };
export type Merge = { from: [number, number]; to: number; value: number };

export type SlideResult = {
  cells: number[];
  moved: Slide[];
  merged: Merge[];
  gained: number;
};

export function slide(cells: Cells, size: number, direction: Direction): SlideResult {
  const result: SlideResult = {
    cells: new Array<number>(cells.length).fill(0),
    moved: [],
    merged: [],
    gained: 0,
  };
  for (let index = 0; index < size; index++) {
    const line = lineIndexes(size, direction, index);
    slideLine(cells, line, result);
  }
  return result;
}

export function canMove(cells: Cells, size: number): boolean {
  return DIRECTIONS.some((direction) => {
    const { moved, merged } = slide(cells, size, direction);
    return moved.length > 0 || merged.length > 0;
  });
}

export function spawnTile(
  cells: Cells,
  rules: Rules,
  random: RandomState,
): { cells: number[]; at: number; value: number; random: RandomState } {
  const empty = emptyIndexes(cells);
  if (empty.length === 0) {
    throw new Error("No empty cell to spawn a tile in");
  }
  const place = nextRandom(random);
  const kind = nextRandom(place.state);
  const at = empty[Math.floor(place.value * empty.length)]!;
  const value = pickSpawnValue(rules, kind.value);

  const next = [...cells];
  next[at] = value;
  return { cells: next, at, value, random: kind.state };
}

export function emptyIndexes(cells: Cells): number[] {
  const indexes: number[] = [];
  cells.forEach((value, index) => {
    if (value === 0) indexes.push(index);
  });
  return indexes;
}

export function largestTile(cells: Cells): number {
  return Math.max(0, ...cells);
}

/** Merging keeps this total, so it measures how far along a game is. */
export function tileSum(cells: Cells): number {
  return cells.reduce((sum, value) => sum + value, 0);
}

export function checkCells(cells: Cells, size: number): void {
  if (cells.length !== size * size) {
    throw new Error(`Expected ${size * size} cells, got ${cells.length}`);
  }
  for (const value of cells) {
    if (value !== 0 && !isTileValue(value)) {
      throw new Error(`Not a tile value: ${value}`);
    }
  }
}

/** Cell indexes of one line, starting at the wall the tiles slide towards. */
function lineIndexes(size: number, direction: Direction, index: number): number[] {
  const line: number[] = [];
  for (let step = 0; step < size; step++) {
    const back = size - 1 - step;
    if (direction === "left") line.push(index * size + step);
    if (direction === "right") line.push(index * size + back);
    if (direction === "up") line.push(step * size + index);
    if (direction === "down") line.push(back * size + index);
  }
  return line;
}

function slideLine(cells: Cells, line: number[], result: SlideResult): void {
  const tiles = line.filter((index) => cells[index] !== 0);
  let target = 0;
  let next = 0;
  while (next < tiles.length) {
    const first = tiles[next]!;
    const second = tiles[next + 1];
    const to = line[target]!;
    const value = cells[first]!;

    if (second !== undefined && cells[second] === value) {
      result.cells[to] = value * 2;
      result.merged.push({ from: [first, second], to, value: value * 2 });
      result.gained += value * 2;
      next += 2;
    } else {
      result.cells[to] = value;
      if (first !== to) result.moved.push({ from: first, to });
      next += 1;
    }
    target += 1;
  }
}

function pickSpawnValue(rules: Rules, roll: number): number {
  const total = rules.spawns.reduce((sum, spawn) => sum + spawn.weight, 0);
  let left = roll * total;
  for (const spawn of rules.spawns) {
    left -= spawn.weight;
    if (left < 0) return spawn.value;
  }
  return rules.spawns.at(-1)!.value;
}

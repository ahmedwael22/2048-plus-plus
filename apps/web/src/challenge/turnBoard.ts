import type { Cells } from "@2048/core";

/** 4 rotations, each with or without a mirror. */
export const TURNS = 8;

export function turnBoard(cells: Cells, size: number, turn: number): number[] {
  let turned = [...cells];
  for (let count = 0; count < turn % 4; count++) turned = rotate(turned, size);
  return turn >= 4 ? mirror(turned, size) : turned;
}

function rotate(cells: number[], size: number): number[] {
  return cells.map((_, index) => {
    const row = Math.floor(index / size);
    const column = index % size;
    return cells[(size - 1 - column) * size + row]!;
  });
}

function mirror(cells: number[], size: number): number[] {
  return cells.map((_, index) => {
    const row = Math.floor(index / size);
    const column = index % size;
    return cells[row * size + (size - 1 - column)]!;
  });
}

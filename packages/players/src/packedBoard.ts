import { slide, type Cells, type Direction } from "@2048/core";

/**
 * A 4x4 board as four 16-bit rows, 4 bits per cell (the power of two).
 * Players look at millions of boards, so slides are looked up in a table.
 * The table is built with core's own slide, so the rules live in one place.
 */
export type PackedBoard = readonly [number, number, number, number];

export const SIZE = 4;
export const LINE_COUNT = 1 << 16;

const slideToStart = new Uint16Array(LINE_COUNT);
const slideToEnd = new Uint16Array(LINE_COUNT);
fillSlideTables();

export function pack(cells: Cells): PackedBoard {
  if (cells.length !== SIZE * SIZE) {
    throw new Error("Simulated players only know the 4x4 board");
  }
  return [packLine(cells, 0), packLine(cells, 4), packLine(cells, 8), packLine(cells, 12)];
}

export function slidePacked(board: PackedBoard, direction: Direction): PackedBoard {
  switch (direction) {
    case "left":
      return slideRows(board, slideToStart);
    case "right":
      return slideRows(board, slideToEnd);
    case "up":
      return transpose(slideRows(transpose(board), slideToStart));
    case "down":
      return transpose(slideRows(transpose(board), slideToEnd));
  }
}

export function sameBoard(a: PackedBoard, b: PackedBoard): boolean {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3];
}

export function transpose(board: PackedBoard): PackedBoard {
  return [column(board, 0), column(board, 4), column(board, 8), column(board, 12)];
}

/** The four powers of two in a line. 0 is an empty cell. */
export function unpackLine(line: number): number[] {
  return [line & 15, (line >> 4) & 15, (line >> 8) & 15, (line >> 12) & 15];
}

function slideRows(board: PackedBoard, table: Uint16Array): PackedBoard {
  return [table[board[0]]!, table[board[1]]!, table[board[2]]!, table[board[3]]!];
}

function column(board: PackedBoard, shift: number): number {
  return (
    ((board[0] >> shift) & 15) |
    (((board[1] >> shift) & 15) << 4) |
    (((board[2] >> shift) & 15) << 8) |
    (((board[3] >> shift) & 15) << 12)
  );
}

function packLine(cells: Cells, start: number): number {
  let line = 0;
  for (let index = 0; index < SIZE; index++) {
    const value = cells[start + index]!;
    // 4 bits hold up to 2^15. Bigger tiles are out of reach for these players.
    const power = value === 0 ? 0 : Math.min(15, Math.log2(value));
    line |= power << (index * 4);
  }
  return line;
}

function fillSlideTables(): void {
  const rest = new Array<number>(SIZE * (SIZE - 1)).fill(0);
  for (let line = 0; line < LINE_COUNT; line++) {
    const cells = [...unpackLine(line).map((power) => (power === 0 ? 0 : 2 ** power)), ...rest];
    slideToStart[line] = packLine(slide(cells, SIZE, "left").cells, 0);
    slideToEnd[line] = packLine(slide(cells, SIZE, "right").cells, 0);
  }
}

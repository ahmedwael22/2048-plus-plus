// Checks the generated file that ships with the app.
import { DIFFICULTIES, LIBRARY_VERSION, PROGRESS_STEPS, TARGETS, type Library } from "@2048/boards";
import libraryFile from "@2048/boards/library.json" with { type: "json" };
import { DEFAULT_RULES, startFrom, tileSum } from "@2048/core";
import { ROSTER } from "@2048/players";
import { expect, it } from "vitest";
import { remakeBoard } from "./makeBoard.ts";
import { ease } from "./rate.ts";

const library = libraryFile as unknown as Library;

it("locks the saved format", () => {
  expect(library.version).toBe(LIBRARY_VERSION);
  const [board] = library.boards;
  expect(Object.keys(board!).sort()).toEqual(
    ["cells", "difficulty", "id", "makers", "progress", "ratings", "seed", "target"],
  );
  expect(Object.keys(board!.makers[0]!).sort()).toEqual(["moves", "player", "version"]);
  expect(Object.keys(board!.ratings[0]!).sort()).toEqual(["games", "judge", "version", "wins"]);
});

it("has only playable boards at the right progress", () => {
  for (const board of library.boards) {
    startFrom({ ...DEFAULT_RULES, target: board.target }, board.cells, 1);
    expect(Math.abs(tileSum(board.cells) - (board.target * board.progress) / 100)).toBeLessThanOrEqual(4);
  }
});

it("gets harder with each level", () => {
  for (const target of TARGETS) {
    for (const progress of PROGRESS_STEPS) {
      const levels = DIFFICULTIES.map((difficulty) => {
        const boards = library.boards.filter(
          (board) => board.target === target && board.progress === progress && board.difficulty === difficulty,
        );
        return boards.reduce((sum, board) => sum + ease(board.ratings), 0) / boards.length;
      });
      expect(levels).toEqual([...levels].sort((a, b) => b - a));
    }
  }
});

// Fails when a player changed without a new version, or the library is out of date.
it("matches today's players", () => {
  for (const board of library.boards) {
    for (const maker of board.makers) {
      expect(maker.version).toBe(ROSTER[maker.player as keyof typeof ROSTER].version);
    }
  }
  for (const board of library.boards.filter((_, index) => index % 90 === 0)) {
    expect(remakeBoard(board.target, board.seed, board.makers)).toEqual(board.cells);
  }
});

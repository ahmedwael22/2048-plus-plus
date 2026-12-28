import { DIFFICULTIES, TARGETS, type Library } from "@2048/boards";
import libraryFile from "@2048/boards/library.json" with { type: "json" };
import { tileSum } from "@2048/core";
import { describe, expect, it } from "vitest";
import { DEFAULT_CHALLENGE, nextChallenge, parseChallenge, PROGRESS_CHOICES } from "./challenge.ts";
import { movesLeft, pickStart, retryStart } from "./start.ts";
import { turnBoard, TURNS } from "./turnBoard.ts";

const library = libraryFile as unknown as Library;

describe("pickStart", () => {
  it("finds a board for every choice on the start screen", () => {
    for (const target of TARGETS) {
      for (const progress of PROGRESS_CHOICES) {
        for (const difficulty of DIFFICULTIES) {
          const start = pickStart(library, { target, progress, difficulty }, 1, null);
          expect(start.game.rules.target).toBe(target);
          expect(start.game.status).toBe("playing");
          expect(start.ratings).toHaveLength(3);
        }
      }
    }
  });

  it("never repeats the board it should avoid", () => {
    const first = pickStart(library, DEFAULT_CHALLENGE, 1, null);
    for (let seed = 0; seed < 60; seed++) {
      expect(pickStart(library, DEFAULT_CHALLENGE, seed, first.boardId).boardId).not.toBe(first.boardId);
    }
  });
});

it("retries the same board with a score of 0", () => {
  const { game } = pickStart(library, DEFAULT_CHALLENGE, 4, null);
  const retry = retryStart(game.rules.target, game.cells, 99);
  expect(retry.cells).toEqual(game.cells);
  expect(retry.score).toBe(0);
});

it("estimates the moves left from the tile sum", () => {
  const { game } = pickStart(library, { ...DEFAULT_CHALLENGE, progress: 50 }, 4, null);
  expect(movesLeft(game)).toBeCloseTo((2048 - tileSum(game.cells)) / 2.2, -2);
});

describe("nextChallenge", () => {
  it("goes one level harder, and stays at Dire", () => {
    expect(nextChallenge(DEFAULT_CHALLENGE).difficulty).toBe("messy");
    const dire = { ...DEFAULT_CHALLENGE, difficulty: "dire" as const };
    expect(nextChallenge(dire)).toEqual(dire);
  });

  it("starts halfway after a classic game", () => {
    expect(nextChallenge({ ...DEFAULT_CHALLENGE, progress: 0 }).progress).toBe(50);
  });
});

it("turns a board 8 different ways and keeps its tiles", () => {
  const cells = Array.from({ length: 16 }, (_, index) => index);
  const boards = Array.from({ length: TURNS }, (_, turn) => turnBoard(cells, 4, turn));
  expect(new Set(boards.map((board) => board.join())).size).toBe(TURNS);
  for (const board of boards) expect([...board].sort((a, b) => a - b)).toEqual(cells);
  expect(turnBoard([1, 2, 3, 4], 2, 1)).toEqual([3, 1, 4, 2]);
});

it("rejects broken saved challenges", () => {
  expect(parseChallenge(DEFAULT_CHALLENGE)).toEqual(DEFAULT_CHALLENGE);
  expect(parseChallenge({ ...DEFAULT_CHALLENGE, target: "2048" })).toBeNull();
  expect(parseChallenge({ ...DEFAULT_CHALLENGE, progress: 15 })).toBeNull();
  expect(parseChallenge({ ...DEFAULT_CHALLENGE, difficulty: "easy" })).toBeNull();
  expect(parseChallenge(null)).toBeNull();
});

import { DIFFICULTIES } from "@2048/boards";
import { tileSum } from "@2048/core";
import { describe, expect, it } from "vitest";
import { spreadGroups } from "./fillSlot.ts";
import { makeBoard, recipeFor, remakeBoard } from "./makeBoard.ts";
import { ease } from "./rate.ts";

describe("makeBoard", () => {
  const recipe = [
    { player: "steady" as const, untilSum: 200 },
    { player: "panicky" as const, untilSum: 256 },
  ];

  it("stops at the goal and records who played", () => {
    const made = makeBoard(recipe, 1024, 5)!;
    const sum = tileSum(made.cells);
    expect(sum).toBeGreaterThanOrEqual(256);
    expect(sum).toBeLessThanOrEqual(258);
    expect(made.makers.map((maker) => maker.player)).toEqual(["steady", "panicky"]);
  });

  it("can be recreated from its record", () => {
    const made = makeBoard(recipe, 1024, 5)!;
    expect(remakeBoard(1024, made.seed, made.makers)).toEqual(made.cells);
  });

  it("gives up when the game ends too early", () => {
    expect(makeBoard([{ player: "autopilot", untilSum: 3900 }], 4096, 1)).toBeNull();
  });

  it("hands over before the goal", () => {
    const [opener, finisher] = recipeFor(1000, () => 0.5);
    expect(opener!.untilSum).toBeLessThan(finisher!.untilSum);
    expect(finisher!.untilSum).toBe(1000);
  });
});

describe("spreadGroups", () => {
  it("spaces groups by ease, not by rank", () => {
    const items = [...new Array<number>(20).fill(0.9), 0.6, 0.6, 0.3, 0.3, 0, 0];
    const groups = spreadGroups(items, (item) => item, DIFFICULTIES.length, 2);
    expect(groups).toEqual([0.9, 0.9, 0.6, 0.6, 0.3, 0.3, 0, 0]);
  });

  it("never takes an item twice", () => {
    const items = Array.from({ length: 9 }, (_, index) => index);
    const groups = spreadGroups(items, () => 0.5, 4, 2);
    expect(new Set(groups).size).toBe(8);
  });

  it("needs enough items", () => {
    expect(() => spreadGroups([1, 2], (item) => item, 4, 2)).toThrow("Need 8 items");
  });
});

it("ease counts every judge the same", () => {
  const rating = { judge: "x", version: 1 };
  expect(ease([{ ...rating, games: 100, wins: 100 }, { ...rating, games: 10, wins: 0 }])).toBe(0.5);
});

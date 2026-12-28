import { describe, expect, it } from "vitest";
import { DEFAULT_RULES, newGame, parseGame } from "./index.ts";

describe("parseGame", () => {
  const game = newGame(DEFAULT_RULES, 5);

  it("accepts a saved game", () => {
    expect(parseGame(JSON.parse(JSON.stringify(game)))).toEqual(game);
  });

  it.each([
    null,
    "text",
    {},
    { ...game, cells: [1, 2, 3] },
    { ...game, cells: ["2", ...game.cells.slice(1)] },
    { ...game, score: -1 },
    { ...game, status: "winning" },
    { ...game, rules: { ...game.rules, target: 1000 } },
    { ...game, rules: { ...game.rules, spawns: [null] } },
  ])("rejects a broken one (%#)", (input) => {
    expect(parseGame(input)).toBeNull();
  });
});

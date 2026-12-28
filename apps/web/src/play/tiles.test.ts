import { DEFAULT_RULES, DIRECTIONS, move, newGame } from "@2048/core";
import { expect, it } from "vitest";
import { applyEvents, tilesFrom } from "./tiles.ts";

it("always shows the same board as the core", () => {
  let game = newGame(DEFAULT_RULES, 11);
  let set = tilesFrom(game.cells, 1);
  for (let turn = 0; turn < 400 && game.status === "playing"; turn++) {
    const result = move(game, DIRECTIONS[(turn * 7 + (turn >> 2)) % 4]!);
    game = result.state;
    set = applyEvents(set, result.events);

    const shown = new Array<number>(16).fill(0);
    const visible = set.tiles.filter((tile) => tile.look !== "leaving");
    for (const tile of visible) shown[tile.cell] = tile.value;
    if (result.events.length > 0) {
      expect(shown).toEqual(game.cells);
      expect(visible).toHaveLength(game.cells.filter((value) => value > 0).length);
      expect(new Set(set.tiles.map((tile) => tile.id)).size).toBe(set.tiles.length);
    }
  }
  expect(game.moves).toBeGreaterThan(30);
});

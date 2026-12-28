import { DEFAULT_RULES, newGame } from "@2048/core";
import { expect, it } from "vitest";
import { DEFAULT_CHALLENGE } from "./challenge/challenge.ts";
import { parseSession, parseWonTargets } from "./storage.ts";

const game = newGame(DEFAULT_RULES, 2);

// The format players have on their devices. If this test must change, raise SAVE_VERSION.
const saved = { version: 1, challenge: DEFAULT_CHALLENGE, boardId: "2048-70-3", startCells: game.cells, game };

it("reads the saved format", () => {
  const { version, ...session } = saved;
  expect(parseSession(JSON.parse(JSON.stringify(saved)))).toEqual(session);
});

it.each([null, {}, { ...saved, version: 0 }, { ...saved, startCells: [1] }, { ...saved, game: null }])(
  "ignores a broken save (%#)",
  (input) => {
    expect(parseSession(input)).toBeNull();
  },
);

it("reads won targets and drops anything else", () => {
  expect(parseWonTargets([2048, 4096])).toEqual([2048, 4096]);
  expect(parseWonTargets([2048, "1024", null, 1000])).toEqual([2048]);
  expect(parseWonTargets("2048")).toEqual([]);
});

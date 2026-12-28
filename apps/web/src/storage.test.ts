import { DEFAULT_RULES, newGame } from "@2048/core";
import { expect, it } from "vitest";
import { DEFAULT_CHALLENGE } from "./challenge/challenge.ts";
import { parseSession } from "./storage.ts";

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

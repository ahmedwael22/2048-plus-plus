import { DEFAULT_RULES, startFrom } from "@2048/core";
import { expect, it } from "vitest";
import { NEW_GAME } from "../challenge/challenge.ts";
import { openSession, updateSession } from "./session.ts";

const { target } = DEFAULT_RULES;
const almostWon = startFrom(DEFAULT_RULES, [target / 2, target / 2, ...new Array<number>(14).fill(0)], 1);
const session = openSession({ challenge: NEW_GAME, boardId: null, startCells: almostWon.cells, game: almostWon });

it("asks at the target the first time", () => {
  const won = updateSession(session, { type: "move", direction: "left", pauseAtTarget: true })!;
  expect(won.game.status).toBe("targetReached");
});

it("plays straight on when the target was won before", () => {
  const won = updateSession(session, { type: "move", direction: "left", pauseAtTarget: false })!;
  expect(won.game.status).toBe("endless");
  expect(won.game.cells).toContain(target);
});

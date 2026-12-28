import { DEFAULT_RULES, DIRECTIONS, move, newGame, slide, tileSum, type GameState } from "@2048/core";
import { describe, expect, it } from "vitest";
import { FLAWS } from "./flaws.ts";
import { Player, ROSTER, type PlayerSpec } from "./index.ts";
import { pack, slidePacked } from "./packedBoard.ts";

const RULES = { ...DEFAULT_RULES, target: 32768 };

function playOut(spec: PlayerSpec, seed: number): GameState {
  const player = new Player(spec, seed);
  let state = newGame(RULES, seed);
  while (state.status === "playing") {
    const next = move(state, player.choose(state.cells)).state;
    if (next === state) throw new Error(`${spec.id} chose an illegal move`);
    state = next;
  }
  return state;
}

function averageSum(spec: PlayerSpec, games: number): number {
  let total = 0;
  for (let seed = 0; seed < games; seed++) total += tileSum(playOut(spec, seed).cells);
  return total / games;
}

describe("packed board", () => {
  it("slides exactly like core", () => {
    let state = newGame(RULES, 3);
    const player = new Player(ROSTER.steady, 3);
    for (let turn = 0; turn < 300 && state.status === "playing"; turn++) {
      for (const direction of DIRECTIONS) {
        const expected = pack(slide(state.cells, 4, direction).cells);
        expect(slidePacked(pack(state.cells), direction)).toEqual(expected);
      }
      state = move(state, player.choose(state.cells)).state;
    }
  });
});

describe("players", () => {
  it.each(Object.values(ROSTER))("$id finishes a game with legal moves", (spec) => {
    expect(playOut(spec, 1).status).toBe("over");
  });

  it("plays the same game for the same seed", () => {
    expect(playOut(ROSTER.beginner, 8)).toEqual(playOut(ROSTER.beginner, 8));
  });

  it("keeps the three judges in order of skill", () => {
    const beginner = averageSum(ROSTER.beginner, 40);
    const steady = averageSum(ROSTER.steady, 40);
    const expert = averageSum(ROSTER.expert, 15);
    expect(steady).toBeGreaterThan(beginner * 1.15);
    expect(expert).toBeGreaterThan(steady * 1.15);
  }, 30_000);
});

describe("flaws", () => {
  const cells = [2, 4, 8, 16, ...new Array<number>(12).fill(0)];
  const full = new Array<number>(16).fill(2);

  it("greedy likes merges more", () => {
    const judge = FLAWS.greedy.judge!;
    expect(judge({ direction: "left", value: 0, gained: 64 }, 1)).toBeGreaterThan(0);
    expect(judge({ direction: "left", value: 0, gained: 0 }, 1)).toBe(0);
  });

  it("tunnel vision hides the last column", () => {
    expect(FLAWS.tunnelVision.see!(cells, 0.5, 0.1)[3]).toBe(0);
    expect(FLAWS.tunnelVision.see!(cells, 0.5, 0.9)[3]).toBe(16);
  });

  it("panic starts when the board is crowded", () => {
    expect(FLAWS.panic.nerves!(cells, 2, 0.5)).toBe(0.5);
    expect(FLAWS.panic.nerves!(full, 2, 0.5)).toBe(2.5);
  });

  it("autopilot alternates left and down", () => {
    expect(FLAWS.autopilot.act!(0, 1, 0.5)).toBe("left");
    expect(FLAWS.autopilot.act!(1, 1, 0.5)).toBe("down");
    expect(FLAWS.autopilot.act!(1, 0.4, 0.5)).toBeNull();
  });

  it("stubborn avoids up", () => {
    expect(FLAWS.stubborn.judge!({ direction: "up", value: 1, gained: 0 }, 1)).toBeLessThan(0);
    expect(FLAWS.stubborn.judge!({ direction: "left", value: 1, gained: 0 }, 1)).toBe(1);
  });
});

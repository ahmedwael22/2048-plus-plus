import { describe, expect, it } from "vitest";
import {
  DEFAULT_RULES,
  keepGoing,
  move,
  newGame,
  slide,
  spawnTile,
  startFrom,
  tileSum,
  type Direction,
  type GameState,
  type Rules,
} from "./index.ts";

const E = 0;

function row(cells: number[], direction: Direction = "left"): number[] {
  const size = cells.length;
  const board = [...cells, ...new Array<number>(size * (size - 1)).fill(0)];
  return slide(board, size, direction).cells.slice(0, size);
}

function rulesWith(changes: Partial<Rules>): Rules {
  return { ...DEFAULT_RULES, ...changes };
}

describe("slide", () => {
  it("merges each tile once per move", () => {
    expect(row([2, 2, 2, 2])).toEqual([4, 4, E, E]);
    expect(row([4, 2, 2, E])).toEqual([4, 4, E, E]);
  });

  it("merges the pair nearest the wall first", () => {
    expect(row([2, 2, 2, E], "left")).toEqual([4, 2, E, E]);
    expect(row([2, 2, 2, E], "right")).toEqual([E, E, 2, 4]);
  });

  it("closes gaps before merging", () => {
    expect(row([2, E, E, 2])).toEqual([4, E, E, E]);
  });

  it("slides up and down", () => {
    const cells = [2, E, 2, 4];
    expect(slide(cells, 2, "up").cells).toEqual([4, 4, E, E]);
    expect(slide(cells, 2, "down").cells).toEqual([E, E, 4, 4]);
  });

  it("reports where tiles came from and what was gained", () => {
    const result = slide([E, 2, 2, E], 2, "left");
    expect(result.moved).toEqual([{ from: 1, to: 0 }]);
    const merged = slide([2, 2, E, E], 2, "right");
    expect(merged.merged).toEqual([{ from: [1, 0], to: 1, value: 4 }]);
    expect(merged.gained).toBe(4);
  });
});

describe("spawnTile", () => {
  it("follows the weights in the rules", () => {
    let random = 1;
    let fours = 0;
    const runs = 5000;
    for (let run = 0; run < runs; run++) {
      const spawned = spawnTile([E, E, E, E], DEFAULT_RULES, random);
      random = spawned.random;
      if (spawned.value === 4) fours++;
    }
    expect(fours / runs).toBeGreaterThan(0.08);
    expect(fours / runs).toBeLessThan(0.12);
  });
});

describe("game", () => {
  it("starts with two tiles and gives the same game for the same seed", () => {
    const play = () => {
      let state = newGame(DEFAULT_RULES, 42);
      for (const direction of ["left", "down", "right", "up", "left"] as const) {
        state = move(state, direction).state;
      }
      return state;
    };
    expect(newGame(DEFAULT_RULES, 42).cells.filter((value) => value > 0)).toHaveLength(2);
    expect(play()).toEqual(play());
  });

  it("does nothing when no tile can move that way", () => {
    const state = startFrom(rulesWith({ size: 2 }), [2, E, E, E], 1);
    const result = move(state, "left");
    expect(result.state).toBe(state);
    expect(result.events).toEqual([]);
  });

  it("keeps the tile sum when merging, plus the spawned tile", () => {
    const state = startFrom(DEFAULT_RULES, [2, 2, 4, 4, ...new Array<number>(12).fill(0)], 7);
    const result = move(state, "left");
    const spawned = result.events.find((event) => event.type === "spawned");
    expect(tileSum(result.state.cells)).toBe(12 + (spawned?.type === "spawned" ? spawned.value : 0));
    expect(result.state.score).toBe(12);
  });

  it.each([8, 64, 2048, 8192])("stops at a target of %i, then plays on", (target) => {
    const rules = rulesWith({ size: 2, target });
    const state = startFrom(rules, [target / 2, target / 2, E, E], 3);
    const reached = move(state, "left");
    expect(reached.state.status).toBe("targetReached");
    expect(reached.events.at(-1)).toEqual({ type: "targetReached" });
    expect(move(reached.state, "right").state).toBe(reached.state);

    const endless = keepGoing(reached.state);
    expect(endless.status).toBe("endless");
    expect(move(endless, "right").state.status).toBe("endless");
  });

  it("ends when no move is left", () => {
    const rules = rulesWith({ size: 2, spawns: [{ value: 2, weight: 1 }] });
    const state = startFrom(rules, [E, 4, 4, 8], 1);
    const result = move(state, "left");
    expect(result.state.cells).toEqual([4, 2, 4, 8]);
    expect(result.state.status).toBe("playing");
    const stuck = startFrom(rules, [E, 16, 4, 8], 1);
    const over = move(stuck, "left");
    expect(over.state.cells).toEqual([16, 2, 4, 8]);
    expect(over.state.status).toBe("over");
    expect(over.events.at(-1)).toEqual({ type: "gameOver" });
  });

  it("keeps going into game over when the board is already stuck", () => {
    const stuck: GameState = {
      ...startFrom(rulesWith({ size: 2, target: 16 }), [2, E, E, E], 1),
      cells: [16, 2, 4, 8],
      status: "targetReached",
    };
    expect(keepGoing(stuck).status).toBe("over");
  });

  it("plays on other grid sizes", () => {
    const state = newGame(rulesWith({ size: 5 }), 9);
    expect(state.cells).toHaveLength(25);
  });

  it("rejects bad starts", () => {
    const rules = rulesWith({ size: 2 });
    expect(() => startFrom(rules, [2, 4], 1)).toThrow("Expected 4 cells");
    expect(() => startFrom(rules, [3, 0, 0, 0], 1)).toThrow("Not a tile value");
    expect(() => startFrom(rules, [2, 4, 8, 16], 1)).toThrow("no moves");
    expect(() => startFrom(rules, [2048, 0, 0, 0], 1)).toThrow("target tile");
    expect(() => newGame(rulesWith({ target: 1000 }), 1)).toThrow("power of two");
  });

  it("locks the saved game format", () => {
    const state = newGame(DEFAULT_RULES, 1);
    expect(Object.keys(state).sort()).toEqual(["cells", "moves", "random", "rules", "score", "status"]);
    expect(JSON.parse(JSON.stringify(state))).toEqual(state);
  });
});

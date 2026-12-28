import { checkCells } from "./board.ts";
import type { GameState, GameStatus } from "./game.ts";
import { checkRules, type Rules } from "./rules.ts";

const STATUSES: readonly GameStatus[] = ["playing", "targetReached", "endless", "over"];

/** Checks a game read from storage. Returns null when it can't be trusted. */
export function parseGame(input: unknown): GameState | null {
  if (!isRecord(input)) return null;
  const { rules, cells, score, moves, random, status } = input;
  if (!isRules(rules) || !Array.isArray(cells)) return null;
  if (!isCount(score) || !isCount(moves) || !isCount(random)) return null;
  if (!STATUSES.includes(status as GameStatus)) return null;
  try {
    checkRules(rules);
    checkCells(cells, rules.size);
  } catch {
    return null;
  }
  return { rules, cells, score, moves, random, status: status as GameStatus };
}

function isRules(input: unknown): input is Rules {
  return (
    isRecord(input) &&
    typeof input.size === "number" &&
    typeof input.target === "number" &&
    Array.isArray(input.spawns) &&
    input.spawns.every(
      (spawn) => isRecord(spawn) && typeof spawn.value === "number" && typeof spawn.weight === "number",
    )
  );
}

function isCount(input: unknown): input is number {
  return typeof input === "number" && Number.isInteger(input) && input >= 0;
}

function isRecord(input: unknown): input is Record<string, unknown> {
  return typeof input === "object" && input !== null;
}

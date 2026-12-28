import { checkCells, isTileValue, parseGame } from "@2048/core";
import { parseChallenge } from "./challenge/challenge.ts";
import type { SavedSession } from "./play/session.ts";

const SAVE_KEY = "2048.save";
const SAVE_VERSION = 1;
const WON_KEY = "2048.wonTargets";

export function loadSession(): SavedSession | null {
  return parseSession(read(SAVE_KEY));
}

export function saveSession({ challenge, boardId, startCells, game }: SavedSession): void {
  write(SAVE_KEY, { version: SAVE_VERSION, challenge, boardId, startCells, game });
}

/** Kept apart from the saved game, so a new game or a broken save doesn't lose it. */
export function loadWonTargets(): number[] {
  return parseWonTargets(read(WON_KEY));
}

export function saveWonTargets(targets: number[]): void {
  write(WON_KEY, targets);
}

export function parseWonTargets(input: unknown): number[] {
  return Array.isArray(input) ? input.filter(isTileValue) : [];
}

/** Returns null for anything that can't be trusted. */
export function parseSession(input: unknown): SavedSession | null {
  if (typeof input !== "object" || input === null) return null;
  const saved = input as Record<string, unknown>;
  const challenge = parseChallenge(saved.challenge);
  const game = parseGame(saved.game);
  if (saved.version !== SAVE_VERSION || !challenge || !game) return null;
  if (!Array.isArray(saved.startCells)) return null;
  try {
    checkCells(saved.startCells, game.rules.size);
  } catch {
    return null;
  }
  const boardId = typeof saved.boardId === "string" ? saved.boardId : null;
  return { challenge, boardId, startCells: saved.startCells, game };
}

export function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

export function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked. The game still works without saving.
  }
}

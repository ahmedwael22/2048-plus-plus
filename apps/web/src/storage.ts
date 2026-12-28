import { checkCells, parseGame } from "@2048/core";
import { parseChallenge } from "./challenge/challenge.ts";
import type { SavedSession } from "./play/session.ts";

const SAVE_KEY = "2048.save";
const SAVE_VERSION = 1;

export function loadSession(): SavedSession | null {
  return parseSession(read(SAVE_KEY));
}

export function saveSession({ challenge, boardId, startCells, game }: SavedSession): void {
  write(SAVE_KEY, { version: SAVE_VERSION, challenge, boardId, startCells, game });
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

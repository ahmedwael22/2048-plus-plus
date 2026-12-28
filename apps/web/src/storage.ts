import { parseGame, type GameState } from "@2048/core";

const SAVE_KEY = "2048.save";
const SAVE_VERSION = 1;

export function loadGame(): GameState | null {
  const saved = read(SAVE_KEY);
  if (typeof saved !== "object" || saved === null) return null;
  const { version, game } = saved as Record<string, unknown>;
  return version === SAVE_VERSION ? parseGame(game) : null;
}

export function saveGame(game: GameState): void {
  write(SAVE_KEY, { version: SAVE_VERSION, game });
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

import { DIFFICULTIES, PROGRESS_STEPS, TARGETS, type Difficulty } from "@2048/boards";
import { DEFAULT_TARGET } from "@2048/core";

/** What the player picks. At progress 0 it is a classic new game, and difficulty is ignored. */
export type Challenge = {
  target: number;
  progress: number;
  difficulty: Difficulty;
};

export const CLASSIC = 0;
export const PROGRESS_CHOICES: readonly number[] = [CLASSIC, ...PROGRESS_STEPS];

export const DEFAULT_CHALLENGE: Challenge = {
  target: DEFAULT_TARGET,
  progress: 70,
  difficulty: "livedIn",
};

/** What the "New game" choice in the menu starts. */
export const NEW_GAME: Challenge = { ...DEFAULT_CHALLENGE, progress: CLASSIC };

export function isNewGame({ target, progress }: Challenge): boolean {
  return target === NEW_GAME.target && progress === NEW_GAME.progress;
}

export const DIFFICULTY_NAMES: Record<Difficulty, string> = {
  tidy: "Tidy",
  livedIn: "Lived-in",
  messy: "Messy",
  dire: "Dire",
};

/** One level harder. After a classic game, it starts halfway. */
export function nextChallenge(challenge: Challenge): Challenge {
  if (challenge.progress === CLASSIC) {
    return { ...challenge, progress: 50, difficulty: "tidy" };
  }
  const level = DIFFICULTIES.indexOf(challenge.difficulty);
  const harder = DIFFICULTIES[Math.min(level + 1, DIFFICULTIES.length - 1)]!;
  return { ...challenge, difficulty: harder };
}

export function describeChallenge({ target, progress, difficulty }: Challenge): string {
  if (progress === CLASSIC) return `Classic game to ${target}`;
  return `${DIFFICULTY_NAMES[difficulty]}, ${progress}% of the way to ${target}`;
}

/** Checks a challenge read from storage. */
export function parseChallenge(input: unknown): Challenge | null {
  if (typeof input !== "object" || input === null) return null;
  const { target, progress, difficulty } = input as Record<string, unknown>;
  if (!TARGETS.includes(target as number)) return null;
  if (!PROGRESS_CHOICES.includes(progress as number)) return null;
  if (!DIFFICULTIES.includes(difficulty as Difficulty)) return null;
  return { target, progress, difficulty } as Challenge;
}

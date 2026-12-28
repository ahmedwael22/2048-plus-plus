import { DIFFICULTIES, type Board } from "@2048/boards";
import { DEFAULT_RULES, nextRandom, startFrom } from "@2048/core";
import { makeBoard, recipeFor, type MadeBoard } from "./makeBoard.ts";
import { ease, FULL_RATING, QUICK_LOOK, rate, type JudgePlan } from "./rate.ts";
import { seedFrom } from "./seeds.ts";

/** One target and progress. */
export type Slot = { target: number; progress: number };
export type SlotSize = { candidates: number; perDifficulty: number };

const TRIES_PER_CANDIDATE = 30;

/** Makes many boards, keeps an even spread from easy to hard, then rates those fully. */
export function fillSlot(slot: Slot, size: SlotSize): Board[] {
  const rated = makeCandidates(slot, size.candidates)
    .map((made) => ({ made, ratings: rateBoard(slot, made, QUICK_LOOK) }))
    .filter(({ ratings }) => ease(ratings) > 0)
    .sort((a, b) => ease(b.ratings) - ease(a.ratings));

  // Rank again after the full rating: the quick look is noisy.
  const chosen = spreadGroups(rated, ({ ratings }) => ease(ratings), DIFFICULTIES.length, size.perDifficulty)
    .map(({ made }) => ({ made, ratings: rateBoard(slot, made, FULL_RATING) }))
    .sort((a, b) => ease(b.ratings) - ease(a.ratings));

  return chosen.map(({ made, ratings }, rank) => ({
    id: `${slot.target}-${slot.progress}-${rank}`,
    ...slot,
    difficulty: DIFFICULTIES[Math.floor(rank / size.perDifficulty)]!,
    ...made,
    ratings,
  }));
}

/**
 * Takes the easiest and hardest boards, and groups in between at even steps of ease.
 * Spacing by rank would make the middle levels nearly equal, because most boards have similar odds.
 * Items must be sorted from easy to hard.
 */
export function spreadGroups<T>(items: T[], easeOf: (item: T) => number, groups: number, perGroup: number): T[] {
  if (items.length < groups * perGroup) {
    throw new Error(`Need ${groups * perGroup} items, got ${items.length}`);
  }
  const groupEase = (start: number) => {
    const group = items.slice(start, start + perGroup);
    return group.reduce((sum, item) => sum + easeOf(item), 0) / perGroup;
  };
  const easiest = groupEase(0);
  const hardest = groupEase(items.length - perGroup);

  const chosen: T[] = [];
  let firstFree = 0;
  for (let group = 0; group < groups; group++) {
    const goal = easiest + ((hardest - easiest) * group) / (groups - 1);
    const lastStart = items.length - (groups - group) * perGroup;
    let best = group === groups - 1 ? lastStart : firstFree;
    for (let start = best + 1; start <= lastStart; start++) {
      if (Math.abs(groupEase(start) - goal) < Math.abs(groupEase(best) - goal)) best = start;
    }
    chosen.push(...items.slice(best, best + perGroup));
    firstFree = best + perGroup;
  }
  return chosen;
}

function makeCandidates(slot: Slot, count: number): MadeBoard[] {
  const goalSum = Math.round((slot.target * slot.progress) / 100);
  const boards = new Map<string, MadeBoard>();
  for (let attempt = 0; attempt < count * TRIES_PER_CANDIDATE && boards.size < count; attempt++) {
    const seed = seedFrom(slot.target, slot.progress, attempt);
    const roll = (name: string) => nextRandom(seedFrom(seed, name)).value;
    const made = makeBoard(recipeFor(goalSum, roll), slot.target, seed);
    if (made) boards.set(made.cells.join(), made);
  }
  return [...boards.values()];
}

function rateBoard(slot: Slot, made: MadeBoard, plan: JudgePlan) {
  const rules = { ...DEFAULT_RULES, target: slot.target };
  return rate((seed) => startFrom(rules, made.cells, seed), plan, made.cells.join());
}

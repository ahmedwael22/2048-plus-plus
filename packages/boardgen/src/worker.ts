import { DEFAULT_RULES, newGame } from "@2048/core";
import { parentPort } from "node:worker_threads";
import { fillSlot, type Slot, type SlotSize } from "./fillSlot.ts";
import { FULL_RATING, rate } from "./rate.ts";

/** Progress 0 is a classic new game: it needs ratings, but no boards. */
export type Job = { slot: Slot; size: SlotSize };

parentPort!.on("message", ({ slot, size }: Job) => {
  if (slot.progress === 0) {
    const rules = { ...DEFAULT_RULES, target: slot.target };
    const ratings = rate((seed) => newGame(rules, seed), FULL_RATING, `new-${slot.target}`);
    parentPort!.postMessage({ slot, boards: [], ratings });
  } else {
    parentPort!.postMessage({ slot, boards: fillSlot(slot, size), ratings: [] });
  }
});

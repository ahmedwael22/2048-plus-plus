// Makes the board library: npm run generate -w @2048/boardgen
import { LIBRARY_VERSION, PROGRESS_STEPS, TARGETS, type Board, type Library, type Rating } from "@2048/boards";
import { writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { fileURLToPath } from "node:url";
import { Worker } from "node:worker_threads";
import type { Slot, SlotSize } from "./fillSlot.ts";
import type { Job } from "./worker.ts";

type Result = { slot: Slot; boards: Board[]; ratings: Rating[] };

const SIZE: SlotSize = { candidates: 120, perDifficulty: 10 };
const LIBRARY_FILE = fileURLToPath(new URL("../../boards/data/library.json", import.meta.url));

const started = Date.now();
const slots = TARGETS.flatMap((target) => [0, ...PROGRESS_STEPS].map((progress) => ({ target, progress })));
const results = await runJobs(slots);
writeFileSync(LIBRARY_FILE, toJson(buildLibrary(results)));
console.log(`Wrote ${LIBRARY_FILE} in ${seconds()}s`);

/** Longest jobs first, so no worker is left with one at the end. */
async function runJobs(slots: Slot[]): Promise<Result[]> {
  const waiting = [...slots].sort((a, b) => movesLeft(b) - movesLeft(a));
  const results: Result[] = [];

  const runWorker = () =>
    new Promise<void>((resolve, reject) => {
      const worker = new Worker(new URL("./worker.ts", import.meta.url));
      const next = () => {
        const slot = waiting.shift();
        if (slot) worker.postMessage({ slot, size: SIZE } satisfies Job);
        else worker.terminate().then(() => resolve(), reject);
      };
      worker.on("error", reject);
      worker.on("message", (result: Result) => {
        results.push(result);
        console.log(`${results.length}/${slots.length} target ${result.slot.target}, ${result.slot.progress}% (${seconds()}s)`);
        next();
      });
      next();
    });

  await Promise.all(Array.from({ length: availableParallelism() }, runWorker));
  return results;
}

function buildLibrary(results: Result[]): Library {
  const inOrder = [...results].sort((a, b) => a.slot.target - b.slot.target || a.slot.progress - b.slot.progress);
  return {
    version: LIBRARY_VERSION,
    newGames: inOrder
      .filter(({ slot }) => slot.progress === 0)
      .map(({ slot, ratings }) => ({ target: slot.target, ratings })),
    boards: inOrder.flatMap(({ boards }) => boards),
  };
}

/** One board per line, so changes are easy to read in git. */
function toJson({ version, newGames, boards }: Library): string {
  const lines = boards.map((board) => JSON.stringify(board)).join(",\n");
  return `{"version":${version},"newGames":${JSON.stringify(newGames)},"boards":[\n${lines}\n]}\n`;
}

function movesLeft({ target, progress }: Slot): number {
  return target * (100 - progress);
}

function seconds(): number {
  return Math.round((Date.now() - started) / 1000);
}

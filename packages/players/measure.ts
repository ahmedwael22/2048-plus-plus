// Prints how far each player gets from a new game: node packages/players/measure.ts [games]
import { DEFAULT_RULES, largestTile, move, newGame } from "@2048/core";
import { Player, ROSTER } from "./src/index.ts";

const games = Number(process.argv[2] ?? 100);
const milestones = [256, 512, 1024, 2048, 4096];

for (const spec of Object.values(ROSTER)) {
  const reached = milestones.map(() => 0);
  let moves = 0;
  const started = performance.now();
  for (let seed = 0; seed < games; seed++) {
    const player = new Player(spec, seed);
    let state = newGame({ ...DEFAULT_RULES, target: 32768 }, seed);
    while (state.status === "playing") {
      state = move(state, player.choose(state.cells)).state;
    }
    moves += state.moves;
    const largest = largestTile(state.cells);
    milestones.forEach((tile, index) => {
      if (largest >= tile) reached[index]!++;
    });
  }
  const speed = Math.round(moves / (performance.now() - started));
  const shares = milestones.map((tile, index) => `${tile}: ${Math.round((100 * reached[index]!) / games)}%`);
  console.log(`${spec.id.padEnd(10)} ${shares.join("  ")}  (${Math.round(moves / games)} moves, ${speed}k moves/s)`);
}

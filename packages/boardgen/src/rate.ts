import type { Rating } from "@2048/boards";
import { move, type GameState } from "@2048/core";
import { Player, ROSTER, type PlayerId } from "@2048/players";
import { seedFrom } from "./seeds.ts";

/** Games per judge. The expert is much slower, so it plays fewer. */
export type JudgePlan = Partial<Record<PlayerId, number>>;

export const QUICK_LOOK: JudgePlan = { beginner: 40, steady: 40, expert: 12 };
export const FULL_RATING: JudgePlan = { beginner: 200, steady: 200, expert: 60 };

/** Each game gets its own start, so the judges face different spawns. */
export function rate(startGame: (seed: number) => GameState, plan: JudgePlan, name: string): Rating[] {
  return Object.entries(plan).map(([judge, games]) => {
    const spec = ROSTER[judge as PlayerId];
    let wins = 0;
    for (let game = 0; game < games; game++) {
      const seed = seedFrom(name, judge, game);
      if (reachesTarget(startGame(seed), new Player(spec, seed))) wins++;
    }
    return { judge, version: spec.version, games, wins };
  });
}

/** 0 to 1. Every judge counts the same, so boards still differ when one judge always or never wins. */
export function ease(ratings: Rating[]): number {
  const shares = ratings.map((rating) => rating.wins / rating.games);
  return shares.reduce((sum, share) => sum + share, 0) / shares.length;
}

function reachesTarget(start: GameState, player: Player): boolean {
  let state = start;
  while (state.status === "playing") {
    state = move(state, player.choose(state.cells)).state;
  }
  return state.status === "targetReached";
}

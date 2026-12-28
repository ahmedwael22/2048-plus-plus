import type { PlayerSpec } from "./player.ts";

/**
 * Every simulated player. To add a personality, add an entry.
 * Names and bios for the UI don't belong here: a client links them by id.
 */
export const ROSTER = {
  expert: { id: "expert", version: 1, strategy: "corner", lookAhead: 2, randomness: 0, flaws: [] },
  steady: {
    id: "steady",
    version: 1,
    strategy: "corner",
    lookAhead: 1,
    randomness: 1,
    flaws: [{ type: "panic", strength: 1 }],
  },
  snaky: { id: "snaky", version: 1, strategy: "snake", lookAhead: 1, randomness: 0.2, flaws: [] },
  beginner: {
    id: "beginner",
    version: 1,
    strategy: "corner",
    lookAhead: 1,
    randomness: 3.5,
    flaws: [
      { type: "greedy", strength: 0.5 },
      { type: "panic", strength: 3 },
    ],
  },
  greedy: {
    id: "greedy",
    version: 1,
    strategy: "space",
    lookAhead: 0,
    randomness: 0.3,
    flaws: [{ type: "greedy", strength: 1 }],
  },
  tunnel: {
    id: "tunnel",
    version: 1,
    strategy: "corner",
    lookAhead: 0,
    randomness: 0.3,
    flaws: [{ type: "tunnelVision", strength: 0.6 }],
  },
  panicky: {
    id: "panicky",
    version: 1,
    strategy: "corner",
    lookAhead: 0,
    randomness: 0.3,
    flaws: [{ type: "panic", strength: 3 }],
  },
  autopilot: {
    id: "autopilot",
    version: 1,
    strategy: "space",
    lookAhead: 0,
    randomness: 0.5,
    flaws: [{ type: "autopilot", strength: 0.8 }],
  },
  stubborn: {
    id: "stubborn",
    version: 1,
    strategy: "corner",
    lookAhead: 0,
    randomness: 0.5,
    flaws: [{ type: "stubborn", strength: 1 }],
  },
} satisfies Record<string, PlayerSpec>;

export type PlayerId = keyof typeof ROSTER;

// The generator's whole state is one number, so it can be saved with the game.
export type RandomState = number;

export function seedRandom(seed: number): RandomState {
  return seed >>> 0;
}

/** Mulberry32. Returns a number in [0, 1) and the next state. */
export function nextRandom(state: RandomState): { value: number; state: RandomState } {
  const next = (state + 0x6d2b79f5) >>> 0;
  let mixed = Math.imul(next ^ (next >>> 15), next | 1);
  mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
  const value = ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32;
  return { value, state: next };
}

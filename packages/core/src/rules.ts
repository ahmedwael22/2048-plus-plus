export type Spawn = { value: number; weight: number };

export type Rules = {
  size: number;
  target: number;
  spawns: Spawn[];
};

export const DEFAULT_TARGET = 2048;

export const DEFAULT_RULES: Rules = {
  size: 4,
  target: DEFAULT_TARGET,
  spawns: [
    { value: 2, weight: 9 },
    { value: 4, weight: 1 },
  ],
};

export function checkRules(rules: Rules): void {
  if (!Number.isInteger(rules.size) || rules.size < 2) {
    throw new Error(`Grid size must be a whole number of 2 or more, got ${rules.size}`);
  }
  if (!isTileValue(rules.target)) {
    throw new Error(`Target must be a power of two, got ${rules.target}`);
  }
  if (rules.spawns.length === 0) {
    throw new Error("Rules need at least one spawn");
  }
  for (const spawn of rules.spawns) {
    if (!isTileValue(spawn.value) || !(spawn.weight > 0)) {
      throw new Error(`Bad spawn: value ${spawn.value}, weight ${spawn.weight}`);
    }
  }
}

export function isTileValue(value: number): boolean {
  return Number.isInteger(value) && value >= 2 && Number.isInteger(Math.log2(value));
}

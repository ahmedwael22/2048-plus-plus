import type { Cells, GameEvent } from "@2048/core";

/** A tile on screen. Its id stays the same while it slides, so CSS can animate it. */
export type TileView = {
  id: number;
  value: number;
  cell: number;
  look: "still" | "spawned" | "merged" | "leaving";
};

export type TileSet = { tiles: TileView[]; nextId: number };

export function tilesFrom(cells: Cells, firstId: number): TileSet {
  const tiles: TileView[] = [];
  let nextId = firstId;
  cells.forEach((value, cell) => {
    if (value > 0) tiles.push({ id: nextId++, value, cell, look: "spawned" });
  });
  return { tiles, nextId };
}

export function applyEvents(before: TileSet, events: GameEvent[]): TileSet {
  const current = before.tiles.filter((tile) => tile.look !== "leaving");
  const byCell = new Map(current.map((tile) => [tile.cell, { ...tile, look: "still" as TileView["look"] }]));
  const added: TileView[] = [];
  let nextId = before.nextId;

  // Moves are looked up by their old cell, so change tiles only after all lookups.
  const steps: Array<{ tile: TileView; cell: number; look: TileView["look"] }> = [];
  for (const event of events) {
    if (event.type === "moved") {
      steps.push({ tile: byCell.get(event.from)!, cell: event.to, look: "still" });
    }
    if (event.type === "merged") {
      for (const from of event.from) {
        steps.push({ tile: byCell.get(from)!, cell: event.to, look: "leaving" });
      }
      added.push({ id: nextId++, value: event.value, cell: event.to, look: "merged" });
    }
    if (event.type === "spawned") {
      added.push({ id: nextId++, value: event.value, cell: event.at, look: "spawned" });
    }
  }
  for (const { tile, cell, look } of steps) {
    tile.cell = cell;
    tile.look = look;
  }
  return { tiles: [...byCell.values(), ...added], nextId };
}

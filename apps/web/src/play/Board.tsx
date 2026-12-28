import type { CSSProperties } from "react";
import type { TileView } from "./tiles.ts";

type Props = { size: number; tiles: TileView[]; label: string };

// Bigger tiles share one colour.
const LAST_COLOR = 4096;

export function Board({ size, tiles, label }: Props) {
  return (
    <div className="board" role="img" aria-label={label} style={{ "--size": size } as CSSProperties}>
      {Array.from({ length: size * size }, (_, cell) => (
        <div key={`cell-${cell}`} className="cell" style={place(cell, size)} />
      ))}
      {tiles.map((tile) => (
        <div key={tile.id} className={`tile ${tile.look}`} style={place(tile.cell, size)}>
          <div
            className="face"
            data-value={Math.min(tile.value, LAST_COLOR)}
            style={{ "--digits": Math.max(2, String(tile.value).length) } as CSSProperties}
          >
            {tile.value}
          </div>
        </div>
      ))}
    </div>
  );
}

export function describeBoard(cells: readonly number[], size: number): string {
  const rows: string[] = [];
  for (let start = 0; start < cells.length; start += size) {
    const row = cells.slice(start, start + size);
    rows.push(row.map((value) => value || "empty").join(", "));
  }
  return `Board. ${rows.join("; ")}`;
}

function place(cell: number, size: number): CSSProperties {
  return { "--column": cell % size, "--row": Math.floor(cell / size) } as CSSProperties;
}

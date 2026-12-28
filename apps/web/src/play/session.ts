import { keepGoing, move, type Cells, type Direction, type GameState } from "@2048/core";
import type { Challenge } from "../challenge/challenge.ts";
import { retryStart, type Start } from "../challenge/start.ts";
import { applyEvents, tilesFrom, type TileSet } from "./tiles.ts";

/** Everything needed to come back to a game later. */
export type SavedSession = {
  challenge: Challenge;
  boardId: string | null;
  /** For trying the same board again. */
  startCells: Cells;
  game: GameState;
};

export type Session = SavedSession & { tileSet: TileSet };

export type SessionAction =
  | { type: "start"; start: Start }
  | { type: "retry"; seed: number }
  | { type: "move"; direction: Direction; pauseAtTarget: boolean }
  | { type: "keepGoing" };

export function openSession(saved: SavedSession): Session {
  return { ...saved, tileSet: tilesFrom(saved.game.cells, 1) };
}

export function updateSession(session: Session | null, action: SessionAction): Session | null {
  if (action.type === "start") {
    const { challenge, boardId, game } = action.start;
    return withNewTiles({ challenge, boardId, startCells: game.cells, game }, session);
  }
  if (!session) return null;

  switch (action.type) {
    case "retry": {
      const game = retryStart(session.challenge.target, session.startCells, action.seed);
      return withNewTiles({ ...session, game }, session);
    }
    case "move": {
      const { state, events } = move(session.game, action.direction);
      if (events.length === 0) return session;
      const game = action.pauseAtTarget ? state : keepGoing(state);
      return { ...session, game, tileSet: applyEvents(session.tileSet, events) };
    }
    case "keepGoing":
      return { ...session, game: keepGoing(session.game) };
  }
}

/** Fresh ids make React draw new tiles instead of sliding the old ones. */
function withNewTiles(saved: SavedSession, before: Session | null): Session {
  return { ...saved, tileSet: tilesFrom(saved.game.cells, before?.tileSet.nextId ?? 1) };
}

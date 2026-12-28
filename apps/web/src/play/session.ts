import { keepGoing, move, type Direction, type GameState } from "@2048/core";
import { applyEvents, tilesFrom, type TileSet } from "./tiles.ts";

export type Session = {
  game: GameState;
  tileSet: TileSet;
};

export type SessionAction =
  | { type: "open"; game: GameState }
  | { type: "move"; direction: Direction }
  | { type: "keepGoing" };

export function openSession(game: GameState, firstTileId = 1): Session {
  return { game, tileSet: tilesFrom(game.cells, firstTileId) };
}

export function updateSession(session: Session, action: SessionAction): Session {
  switch (action.type) {
    case "open":
      // Fresh ids make React draw new tiles instead of sliding the old ones.
      return openSession(action.game, session.tileSet.nextId);
    case "move": {
      const { state, events } = move(session.game, action.direction);
      if (events.length === 0) return session;
      return { game: state, tileSet: applyEvents(session.tileSet, events) };
    }
    case "keepGoing":
      return { ...session, game: keepGoing(session.game) };
  }
}

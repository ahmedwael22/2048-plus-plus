import type { Direction } from "@2048/core";
import { useCallback, useRef, type Dispatch } from "react";
import { Board, describeBoard } from "./Board.tsx";
import type { Session, SessionAction } from "./session.ts";
import { useMoveInput } from "./useMoveInput.ts";

type Props = {
  session: Session;
  dispatch: Dispatch<SessionAction>;
  onNewGame: () => void;
};

export function PlayScreen({ session, dispatch, onNewGame }: Props) {
  const { game, tileSet } = session;
  const area = useRef<HTMLDivElement>(null);
  const onMove = useCallback((direction: Direction) => dispatch({ type: "move", direction }), [dispatch]);
  useMoveInput(area, onMove);

  return (
    <main className="play">
      <div className="scores">
        <Score name="Score" value={game.score} />
        <Score name="Target" value={game.rules.target} />
        <button onClick={onNewGame}>New game</button>
      </div>
      <div className="board-area" ref={area}>
        <Board size={game.rules.size} tiles={tileSet.tiles} label={describeBoard(game.cells, game.rules.size)} />
        {game.status === "targetReached" && (
          <div className="overlay" role="alertdialog" aria-label="Target reached">
            <h2>You made {game.rules.target}!</h2>
            <button onClick={() => dispatch({ type: "keepGoing" })}>Keep going</button>
          </div>
        )}
        {game.status === "over" && (
          <div className="overlay" role="alertdialog" aria-label="Game over">
            <h2>Game over</h2>
            <button onClick={onNewGame}>New game</button>
          </div>
        )}
      </div>
    </main>
  );
}

function Score({ name, value }: { name: string; value: number }) {
  return (
    <div className="score">
      <span>{name}</span>
      <strong>{value}</strong>
    </div>
  );
}

import type { Direction } from "@2048/core";
import { useCallback, useRef, type Dispatch, type ReactNode } from "react";
import { describeChallenge } from "../challenge/challenge.ts";
import { newSeed } from "../seed.ts";
import { Board, describeBoard } from "./Board.tsx";
import type { Session, SessionAction } from "./session.ts";
import { useMoveInput } from "./useMoveInput.ts";

type Props = {
  session: Session;
  dispatch: Dispatch<SessionAction>;
  onNextChallenge: () => void;
  onNewBoard: () => void;
};

export function PlayScreen({ session, dispatch, onNextChallenge, onNewBoard }: Props) {
  const { challenge, game, tileSet } = session;
  const area = useRef<HTMLDivElement>(null);
  const onMove = useCallback((direction: Direction) => dispatch({ type: "move", direction }), [dispatch]);
  useMoveInput(area, onMove);
  const retry = () => dispatch({ type: "retry", seed: newSeed() });

  return (
    <main className="play">
      <div className="scores">
        <Score name="Score" value={game.score} />
        <Score name="Moves" value={game.moves} />
        <Score name="Target" value={game.rules.target} />
      </div>
      <p className="note">{describeChallenge(challenge)}</p>

      <div className="board-area" ref={area}>
        <Board size={game.rules.size} tiles={tileSet.tiles} label={describeBoard(game.cells, game.rules.size)} />
        {game.status === "targetReached" && (
          <Overlay title={`You made ${game.rules.target}!`}>
            <button onClick={onNextChallenge}>Next challenge</button>
            <button className="quiet" onClick={() => dispatch({ type: "keepGoing" })}>
              Keep going
            </button>
          </Overlay>
        )}
        {game.status === "over" && (
          <Overlay title="No moves left">
            <button onClick={retry}>Try this board again</button>
            <button className="quiet" onClick={onNewBoard}>
              New board
            </button>
          </Overlay>
        )}
      </div>

      {(game.status === "playing" || game.status === "endless") && (
        <div className="actions">
          <button className="quiet" onClick={retry}>
            Restart
          </button>
          <button className="quiet" onClick={onNewBoard}>
            New board
          </button>
          {game.status === "endless" && <button onClick={onNextChallenge}>Next challenge</button>}
        </div>
      )}
      <p className="sr-only" role="status">
        Score {game.score}. {describeBoard(game.cells, game.rules.size)}
      </p>
    </main>
  );
}

function Overlay({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="overlay" role="group" aria-label={title}>
      <h2 role="alert">{title}</h2>
      {children}
    </div>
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

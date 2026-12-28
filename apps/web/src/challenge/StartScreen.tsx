import { DIFFICULTIES, TARGETS, type Library, type Rating } from "@2048/boards";
import { useState } from "react";
import { Board, describeBoard } from "../play/Board.tsx";
import { tilesFrom } from "../play/tiles.ts";
import { newSeed } from "../seed.ts";
import { CLASSIC, DIFFICULTY_NAMES, PROGRESS_CHOICES, type Challenge } from "./challenge.ts";
import { movesLeft, pickStart, type Start } from "./start.ts";

type Props = {
  library: Library;
  firstChallenge: Challenge;
  onPlay: (start: Start) => void;
  /** Null when there is no game to go back to. */
  onResume: (() => void) | null;
};

const JUDGE_NAMES: Record<string, string> = {
  beginner: "Beginner",
  steady: "Average",
  expert: "Strong",
};

export function StartScreen({ library, firstChallenge, onPlay, onResume }: Props) {
  const [start, setStart] = useState(() => pickStart(library, firstChallenge, newSeed(), null));
  const { challenge, game } = start;

  const show = (changes: Partial<Challenge>) => {
    setStart(pickStart(library, { ...challenge, ...changes }, newSeed(), start.boardId));
  };

  return (
    <main className="start">
      <div className="preview">
        <Board
          size={game.rules.size}
          tiles={tilesFrom(game.cells, 1).tiles.map((tile) => ({ ...tile, look: "still" }))}
          label={describeBoard(game.cells, game.rules.size)}
        />
      </div>

      <Choices
        name="Target"
        options={TARGETS.map((target) => ({ value: target, label: String(target) }))}
        chosen={challenge.target}
        onChoose={(target) => show({ target })}
      />

      <label className="progress">
        <span className="row">
          <span>How far along</span>
          <strong>{challenge.progress === CLASSIC ? "New game" : `${challenge.progress}%`}</strong>
        </span>
        <input
          type="range"
          min={0}
          max={PROGRESS_CHOICES.length - 1}
          value={PROGRESS_CHOICES.indexOf(challenge.progress)}
          aria-valuetext={challenge.progress === CLASSIC ? "New game" : `${challenge.progress}%`}
          onChange={(event) => show({ progress: PROGRESS_CHOICES[Number(event.target.value)]! })}
        />
        <span className="note">About {movesLeft(game)} moves to go</span>
      </label>

      <Choices
        name="Board"
        options={DIFFICULTIES.map((difficulty) => ({ value: difficulty, label: DIFFICULTY_NAMES[difficulty] }))}
        chosen={challenge.difficulty}
        disabled={challenge.progress === CLASSIC}
        onChoose={(difficulty) => show({ difficulty })}
      />

      <Odds target={challenge.target} ratings={start.ratings} />

      <div className="actions">
        <button className="quiet" onClick={() => show({})}>
          Other board
        </button>
        <button onClick={() => onPlay(start)}>Play</button>
      </div>
      {onResume && (
        <button className="quiet wide" onClick={onResume}>
          Back to my game
        </button>
      )}
    </main>
  );
}

type ChoicesProps<T> = {
  name: string;
  options: Array<{ value: T; label: string }>;
  chosen: T;
  disabled?: boolean;
  onChoose: (value: T) => void;
};

function Choices<T extends string | number>({ name, options, chosen, disabled = false, onChoose }: ChoicesProps<T>) {
  return (
    <fieldset className="choices" disabled={disabled}>
      <legend>{name}</legend>
      <div>
        {options.map(({ value, label }) => (
          <label key={value}>
            <input type="radio" name={name} checked={value === chosen} onChange={() => onChoose(value)} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Odds({ target, ratings }: { target: number; ratings: Rating[] }) {
  return (
    <section className="odds" aria-label={`Estimated odds of reaching ${target}`}>
      <p>Estimated odds of reaching {target}, by player</p>
      <dl>
        {ratings.map((rating) => (
          <div key={rating.judge}>
            <dt>{JUDGE_NAMES[rating.judge] ?? rating.judge}</dt>
            <dd>{showShare(rating)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** A few hundred games can't prove 0% or 100%. */
function showShare({ wins, games }: Rating): string {
  const percent = Math.round((100 * wins) / games);
  if (percent < 1) return "<1%";
  if (percent > 99) return ">99%";
  return `${percent}%`;
}

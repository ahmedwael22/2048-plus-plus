import { DEFAULT_RULES, newGame } from "@2048/core";
import { useEffect, useReducer } from "react";
import { PlayScreen } from "./play/PlayScreen.tsx";
import { openSession, updateSession } from "./play/session.ts";
import { newSeed } from "./seed.ts";
import { loadGame, saveGame } from "./storage.ts";
import { useTheme } from "./theme.ts";

export function App() {
  const [theme, toggleTheme] = useTheme();
  const [session, dispatch] = useReducer(updateSession, null, () =>
    openSession(loadGame() ?? newGame(DEFAULT_RULES, newSeed())),
  );
  useEffect(() => saveGame(session.game), [session.game]);

  return (
    <div className="app">
      <header>
        <h1>2048</h1>
        <button className="quiet" onClick={toggleTheme}>
          {theme === "dark" ? "Light" : "Dark"}
        </button>
      </header>
      <PlayScreen
        session={session}
        dispatch={dispatch}
        onNewGame={() => dispatch({ type: "open", game: newGame(DEFAULT_RULES, newSeed()) })}
      />
    </div>
  );
}

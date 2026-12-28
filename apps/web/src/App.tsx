import type { Library } from "@2048/boards";
import { largestTile } from "@2048/core";
import { useEffect, useReducer, useState } from "react";
import { DEFAULT_CHALLENGE, nextChallenge, type Challenge } from "./challenge/challenge.ts";
import { loadLibrary } from "./challenge/library.ts";
import { pickStart, type Start } from "./challenge/start.ts";
import { StartScreen } from "./challenge/StartScreen.tsx";
import { PlayScreen } from "./play/PlayScreen.tsx";
import { openSession, updateSession } from "./play/session.ts";
import { newSeed } from "./seed.ts";
import { loadSession, loadWonTargets, saveSession, saveWonTargets } from "./storage.ts";
import { useTheme } from "./theme.ts";

export function App() {
  const [theme, toggleTheme] = useTheme();
  const [library, setLibrary] = useState<Library | null>(null);
  const [libraryFailed, setLibraryFailed] = useState(false);
  const [session, dispatch] = useReducer(updateSession, null, () => {
    const saved = loadSession();
    return saved && openSession(saved);
  });
  const [wonTargets, setWonTargets] = useState(loadWonTargets);
  const [screen, setScreen] = useState<"start" | "play">(session ? "play" : "start");

  useEffect(() => {
    loadLibrary().then(setLibrary, () => setLibraryFailed(true));
  }, []);
  useEffect(() => {
    if (session) saveSession(session);
  }, [session]);

  const game = session?.game;
  const justWon = game && largestTile(game.cells) >= game.rules.target ? game.rules.target : null;
  useEffect(() => {
    if (justWon === null || wonTargets.includes(justWon)) return;
    const next = [...wonTargets, justWon];
    saveWonTargets(next);
    setWonTargets(next);
  }, [justWon, wonTargets]);

  const play = (start: Start) => {
    dispatch({ type: "start", start });
    setScreen("play");
  };
  const playNext = (current: Challenge, boardId: string | null) => {
    if (library) play(pickStart(library, nextChallenge(current), newSeed(), boardId));
  };

  return (
    <div className="app">
      <header>
        <h1>2048++</h1>
        <button className="quiet" onClick={toggleTheme}>
          {theme === "dark" ? "Light" : "Dark"}
        </button>
      </header>
      {screen === "play" && session && (
        <PlayScreen
          session={session}
          dispatch={dispatch}
          pauseAtTarget={!wonTargets.includes(session.challenge.target)}
          onNextChallenge={() => playNext(session.challenge, session.boardId)}
          onNewBoard={() => setScreen("start")}
        />
      )}
      {screen === "start" && library && (
        <StartScreen
          library={library}
          firstChallenge={session?.challenge ?? DEFAULT_CHALLENGE}
          onPlay={play}
          onResume={session && session.game.status !== "over" ? () => setScreen("play") : null}
        />
      )}
      {screen === "start" && !library && (
        <p role="status">{libraryFailed ? "The boards didn't load. Check your connection and reload." : "Loading boards…"}</p>
      )}
    </div>
  );
}

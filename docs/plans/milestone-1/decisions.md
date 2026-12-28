# Milestone 1 decisions

## Chosen by the user

1. **Language:** TypeScript, with a client-agnostic core.
2. **Clients:** web first, phones later.
3. **Web framework:** React. Svelte was the other option. React keeps React Native possible.
4. **Purpose:** quick sessions now. Practice and competing later.
5. **Starting boards:** show estimated odds, instead of only offering boards that are often won.
6. **Start screen:** progress slider, four difficulty levels, preview and reroll.
7. **Target:** 2048 is only a default value. Other targets are supported.
8. **After the target:** keep going on the same board, or take a next challenge.
9. **Simulated players:** they have skill, randomness and flaws. Hidden for now, but easy to show later.
10. **Scope:** web game, players and boards. No phone app yet.
11. **Approval:** one approval of the full plan, then build to the end. This replaces "wait before each task" in `docs/process.md` for this milestone only.
12. **Git:** commit after each task.
13. **Look:** classic 2048 style, with a dark option.

## Proposed, approved with the plan

14. **Packages:** add each one when its task starts. All five exist by the end.
15. **Difficulty is relative to progress.** Boards at the same progress and target are ranked by odds, then split into four levels. Fixed odds limits would leave some levels empty: early boards are rarely Dire. The real odds are always shown.
16. **Targets offered:** 1024, 2048 and 4096. The code accepts any power of two, but odds exist only for rated targets.
17. **Progress:** tile sum divided by the target, from 0% (a classic new game) to about 90%.
18. **Next challenge:** a new board at the same progress, one level harder. At Dire, another Dire board.
19. **Real runs:** done in a browser for UI tasks, since there is no network.

## Made while building

20. **npm workspaces, no build step for packages.** Node and Vite both read the TypeScript source. Building each package first would add a step with no gain yet.
21. **`targetReached` is its own status.** The game waits there until the player keeps going or leaves. A flag next to `status` would allow wrong combinations, such as "over and waiting".
22. **Saved games are checked by `core`** (`parseGame`), because it owns the format. A broken save starts a new game.
23. **No PWA plugin.** `vite-plugin-pwa` brings in packages with known security warnings. A small service worker of our own replaces it in task 7.
24. **Judges:** `beginner`, `steady` and `expert`. From a new game they reach 2048 about 3%, 18% and 66% of the time. A judge that never wins would rate every board 0%, so even the weak one looks one move ahead.
25. **Players use lookup tables for slides,** built with `core`'s own slide. Faster, and the rules still live in one place. It limits players to the 4x4 board.
26. **Each board belongs to one target,** so its ratings don't repeat the target. The plan had a target per rating. Progress and difficulty depend on the target too, so sharing boards between targets gained nothing.
27. **Difficulty groups are spaced by odds, not by rank.** By rank, the three easier levels came out nearly equal.
28. **Library size:** 1080 boards: 3 targets, 9 progress steps, 4 levels, 10 boards each. It took 10 minutes to make and is about 40 KB when compressed.
29. **Boards are ranked by the average of all three judges.** With one judge, most 4096 boards would tie at 0%.
30. **Odds are shown for three players:** beginner, average and strong. One number would hide that some boards reward skill.
31. **Trying a board again uses new spawns,** so the shown odds still hold. Same spawns would let you memorise the answer. Exact replays stay possible, because the game state holds the seed.
32. **Boards are turned or mirrored at random,** so each one gives 8 starts.
33. **After a classic game,** the next challenge is a Tidy board at 50%, since a classic game has no level to raise.
34. **Offline updates wait** until all open tabs of the old version are closed. Switching at once could mix old and new files.


## From playtesting

35. **Menu (user):** first choose "New game" or "Filled board". A filled board still allows 0%.
36. **Preview (user):** the board is hidden until the player asks for it. "Other board" sits with the preview, because it means little without seeing the board.
37. **Win and game over messages sit on a card,** so tiles never show through the text.
38. **New game has no target choice (user).** It always aims for the default target. Filled boards keep the choice.
39. **The win prompt shows once per target (user asked for 2048).** After that, games play straight on, and "Next challenge" sits below the board. Won targets are saved apart from the game, so starting over doesn't lose them. `core` still pauses at the target, and the client decides whether to ask.
40. **Name (user):** 2048++. The default target stays 2048. Package names and saved data keys keep "2048", because players don't see them.
41. **Publishing (user):** GitHub Pages from a public repo, on each push to `main`.

## Tasks

- [x] 1. Setup
- [x] 2. Core rules
- [x] 3. Classic game in the browser
- [x] 4. Simulated players
- [x] 5. Board generator and library
- [x] 6. Start screen and challenges
- [x] 7. Offline and final checks
- [ ] 8. Retro

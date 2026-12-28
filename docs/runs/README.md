# Runs

Scripts that try the real app in Chrome at phone size. They need Google Chrome installed.

    npm run build
    node docs/runs/task6_challenges.mjs

Each script prints `ok` or `FAIL` per check. Screenshots go to `docs/runs/output/` (not in git).

| Script | What it tries |
|---|---|
| `task3_classic.mjs` | A classic game: swipes, keys, saving, dark mode |
| `task6_challenges.mjs` | Start screen, restart, target, next challenge, game over |
| `task7_offline.mjs` | Stops the server, then loads and plays from the cache |

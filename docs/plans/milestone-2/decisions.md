# Milestone 2 decisions

## Chosen

### 1. Where boards live: many small files in the app (B)

One file per target and progress. The app loads only what it needs, and still works offline.

| Option | Picked by |
|---|---|
| A. One file in the app | YAGNI: the file is still small |
| **B. Many small files in the app** | SOLID: the app depends only on the boards it needs. Hexagonal: fine too, behind one lookup |
| C. A server with a database | Hexagonal: fine too, behind one lookup |
| D. Made on the device | None: too slow to rate boards |

**Roadmap:** a server (C) might come later, for daily challenges. So the app asks for a board through one async lookup, and doesn't know where boards come from. No server code now.

### 2. Who owns the lookup and levels: the `boards` package (E)

It owns the format, ids, levels and lookup. `boardgen` only adds boards, and clients only ask for one.

| Option | Picked by |
|---|---|
| **E. The `boards` package** | SOLID and Hexagonal: one owner, and every client gets the same lookup |
| F. Split between `web` and `boardgen`, as in milestone 1 | YAGNI: there is only one client today |

**Roadmap:** a phone app is planned, and boards may move to a server. With E, only `boards` changes.

### 3. How many boards: 100 per choice (H)

10,800 boards, about 100 minutes to make if it scales like the first library. The other options were G (50 per choice) and I (more levels or progress steps, which wouldn't reduce repeats).

## Tasks

- [ ] 1. Stable ids and fixed level limits
- [ ] 2. Move the lookup into `boards`, with one file per target and progress
- [ ] 3. Add boards without making the old ones again
- [ ] 4. Make and rate the 10,800 boards
- [ ] 5. Offline and size checks in the browser
- [ ] 6. Retro

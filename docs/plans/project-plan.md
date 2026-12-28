# Project plan

2048++ is a 2048 game where you can start in the middle of a game. You choose how far along the board is and how hard it is.

## Milestone 1: Web game with mid-game starts

- Core rules with no UI code, so any client can use them
- React web app, playable on phones and computers
- Simulated players that make and rate starting boards
- Start screen: progress slider, four difficulty levels, preview, reroll, estimated odds

**Done when:** on a phone-size browser, I can pick a progress and difficulty, see the odds, play to the target, then keep going or take a next challenge. It also works offline.

## Milestone 2: More boards, and where they live

- Boards in small files, loaded as needed, with room for a server later
- 100 boards per menu choice, all owned by the `boards` package
- Board ids that never change, so saves and later share links keep working
- Add boards without making the whole library again
- Fixed limits for each difficulty level, so new boards don't move old ones to another level
- Make and rate the new boards

**Done when:** I can add boards with one command, existing boards keep their id and level, players see far fewer repeats, and the game still works offline.

## Later (order not decided)

- **Phone app:** wrap the web app with Capacitor
- **Practice:** undo, retry stats, hints from the simulated players
- **Competing:** share links, daily challenge, leaderboards
- **Personalities:** show who played the board before you
- **More modes:** other grid sizes, timed play, special tiles

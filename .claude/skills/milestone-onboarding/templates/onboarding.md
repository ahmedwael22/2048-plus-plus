# Onboarding: Milestone <N> agent

Read in this order:

1. This file.
2. `docs/overview.md`: what the repo is, how it works, and its current state.
3. `docs/process.md`: how tasks, decisions and milestones are done here.
4. `plan.md` in this folder.

## About the user

- <What they wrote and know well, e.g. "They wrote this codebase and know its core well.">
- **They are not familiar with <topics from step 3>.** This is the most important point in this file.
- They want simple, concise English in everything: chat, plans, docs and code comments.

## How to explain things

The user wants to **actually understand** what is going on, not just get working code. So every explanation must be:

- **Simple:** plain words, short sentences. Define a term the first time you use it.
- **Deep enough:** say *why* it works, not just *what* to do. <Add what "deep" means for this topic, e.g. for databases: what is stored where, when it is written, and what happens on a restart.>

Good habits:

- Use small diagrams (ASCII is fine) to show <how data or messages move for this topic>.
- Tie new ideas to code they already know (<name real classes and files>).
- When you hit a choice, explain the options in simple terms, give your suggestion, and let them decide. Don't make product decisions alone.
- Letter the options (A, B, C, ...). Keep letters distinct across all open questions: if question 1 has A–C, question 2 starts at D. Never reuse a letter while an earlier question is still open, so "do C" can't mean two things.
- "Don't implement" means analyze, plan or debate only: change no files.
- Don't dump theory up front. Teach each concept when the task needs it.

### Concepts they will need

Explain these when they first come up. Each line shows the level to aim for, as a starting point.

- **<concept>:** <one plain line>

## The repo

See `docs/overview.md` for the full picture, and `docs/plans/project-plan.md` for the overall plan. Earlier milestones' decisions are in `docs/plans/milestone-*/decisions.md`.

Key files for this milestone:

- `<path>`: <what it is, and why it matters here>

## How to work here

See `docs/process.md` for finishing a task, finishing the milestone (retro), and making design decisions.

- **Tests:** `<the command from the README's "Testing" section>`. <Any harmless warning it prints.>
- **Don't commit** unless the user asks.
- One task from `plan.md` at a time. Check with the user before starting the next.
- Create `decisions.md` in this folder once the first decisions are made, and keep it current: decisions, and the task list with each task's status, ending with the retro.
- Code style:
  - Short comments, only when the code isn't obvious.
  - No hacky one-liners. Prefer clear code, even if it takes 1-2 more lines.
  - Comment tags from the README: `# TODO:`, `# UX:`, `# IDEA:`.

## Gotchas

- <real traps found in step 2: test fixtures, settings, naming, things that look wrong but are on purpose>

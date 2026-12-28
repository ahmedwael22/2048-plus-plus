# Guidelines v1

How I work: code style, design, method, and how I work with Claude. Plus the skills and docs layout that go with it, ready to install in a new project.

- **Version:** 1
- **Date:** 2026-12-28
- **Built from:** one project, mostly one milestone of it. Many entries are still under "Trying out".

## What's here

| File | What it holds |
|---|---|
| `code-style.md` | Readability, order, naming, types, tests. A Python section at the end. |
| `design.md` | How to weigh design choices, structure, future-proofing. |
| `methodology.md` | Planning, doing and closing tasks and milestones, git. |
| `working-with-me.md` | For the agent: sessions, decisions, explanations, reviews. |
| `docs-layout.md` | The standard docs layout, and which skill reads or writes each file. |
| `starter/docs/process.md` | A starting process doc for the new repo. |
| `skills/` | Project skills for `.claude/skills/`. |

Each file ends with a "Trying out" section: guidelines that aren't settled yet. Follow them, but expect them to change.

Language-specific parts sit under a heading that names the language. Skip them in another stack. Skills ending in `-python` are the Python parts of a general skill; the general skill picks the variant that fits the repo.

## Skills

| Skill | What it does |
|---|---|
| `milestone-onboarding` | Writes a milestone's `plan.md` and `onboarding.md`, and a prompt to start its session. |
| `finish-task` (+ `-python`) | Runs the end-of-task checklist. |
| `architecture-review` (+ `-python`) | A structure review between tasks, with lettered options. |
| `open-questions` | Lists what's waiting for my decision. |
| `scoped-commit` | Commits only the right files when several agents share the folder. |
| `principles-reflect` | Distills docs, history and past sessions into `docs/principles/`. |
| `principles-retro` | The same, from a milestone's retro and decisions. |
| `principles-export` | Exports a kit like this one. |

`principles-reflect` includes a script that reads Claude Code session logs from `~/.claude/projects/`. It reads local files only.

## Install in a new repo

1. Copy `skills/` into the new repo's `.claude/skills/`.
2. Copy `starter/docs/process.md` to `docs/process.md`, and adapt it. Create the rest of the layout as it's needed (see `docs-layout.md`). Add a "Testing" section with the test command to the README: the skills read it there.
3. Copy the guidelines files (this folder, without `skills/` and `starter/`) to a folder sessions can read, such as `docs/guidelines/`.

## Start prompt

Paste this at the start of a session. Replace `<path>` with the folder from step 3.

```
Before you start, read the guidelines in <path>/ (README.md first). They describe how I work: code style, design, method, and how I work with Claude. Follow them unless this repo's own docs say otherwise; when the two conflict, ask me. If a guideline doesn't fit this project, tell me instead of silently dropping it.
```

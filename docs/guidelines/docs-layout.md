# Docs layout

Every project uses this layout. The skills rely on it.

```
README.md                      setup, a "Testing" section, how to run
docs/
├── overview.md                what the repo is, how it works, its current state
├── process.md                 how tasks, decisions and milestones are done
├── plans/
│   ├── project-plan.md        all milestones, each with bullets and "Done when"
│   └── milestone-<N>/
│       ├── plan.md            goal, where we are, what's missing, decisions to make, tasks with estimates
│       ├── onboarding.md      what the agent must know: about me, concepts, key files, gotchas
│       ├── decisions.md       decisions as they're made, and the task list with status, ending with the retro
│       ├── flows.md           an ASCII flow chart per finished task
│       └── architecture-review-<n>.md   reasons behind a structure review
├── runs/                      scripts for real runs, and a README on how to run them
├── principles/                my principles as they show in this project (see below)
├── guidelines/                exported kits like this one, versioned
├── protocol.md                (optional) the wire protocol, when there is one
└── divergence/                (optional) agents building alone, to compare with mine
.claude/skills/                project skills
```

## Who reads and writes what

| File | Read by | Written by |
|---|---|---|
| README "Testing" | `finish-task`, `architecture-review`, `milestone-onboarding` | me, when the test command changes |
| `docs/overview.md` | every new session | `milestone-onboarding` checks it; agents update it |
| `docs/process.md` | every session, `finish-task`, `architecture-review` | me (agents propose changes) |
| `docs/plans/project-plan.md` | `milestone-onboarding`, `architecture-review` | me, with agents |
| `milestone-<N>/plan.md`, `onboarding.md` | the milestone's session | `milestone-onboarding` |
| `milestone-<N>/decisions.md` | `finish-task`, `open-questions`, `principles-retro` | the milestone's session, as decisions happen |
| `milestone-<N>/flows.md` | me, for review | `finish-task` |
| `milestone-<N>/architecture-review-<n>.md` | later reviews, `principles-reflect` | `architecture-review` |
| `docs/runs/` | `finish-task` (re-runs older scripts) | `finish-task` |
| `docs/principles/` | `principles-export` | `principles-reflect`, `principles-retro` |
| `docs/guidelines/` | sessions in new projects | `principles-export` |

## `docs/principles/`

Created by the first `principles-reflect` run: `code-style.md`, `design.md`, `methodology.md`, `working-with-claude.md`, `reviews.md` (evidence log), `sources.md` (what has been reflected on). The format is in `.claude/skills/principles-reflect/references/layout.md`.

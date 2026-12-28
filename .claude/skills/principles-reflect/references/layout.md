# Layout of `docs/principles/`

Three skills share these files: `principles-reflect`, `principles-retro` and `principles-export`. Keep to this layout so each skill can build on the others' work without repeating it.

```
docs/principles/
├── README.md               what this folder is, and the file list
├── code-style.md           how code is written: naming, order, comments, tests
├── design.md               design patterns, structure, layering, how options are weighed
├── methodology.md          how work is planned, done, checked and finished
├── working-with-claude.md  how the user works with Claude: prompts, control, reviews
├── reviews.md              evidence log: the user's reviews and corrections, dated
└── sources.md              ledger: what has been reflected on, and up to when
```

If a file would be empty, leave it out. Create `README.md` on the first run.

## Principle entries

`code-style.md`, `design.md`, `methodology.md` and `working-with-claude.md` hold principles. Each file is a list of entries, grouped under `##` headings that fit its content:

```markdown
### <short descriptive name>

<The principle, in one or two plain lines.>

**Why:** <the reason, as the user gave it or as the evidence shows>
**Seen in:** <evidence: decision 14 (M2), review 2026-12-26, commit 2b4b38f, retro M2>
**Status:** stable | emerging | changed | retired
```

- **stable:** seen several times, or the user stated it as a rule.
- **emerging:** seen once or twice, not yet confirmed.
- **changed:** the principle moved. Keep the old version under **Was:**, with a date and what made it change. Don't delete it: how principles change over time is part of what the user reflects on.
- **retired:** no longer followed. Keep it, with why.

Optional lines, when they help: **Example:** (a short real one), **Not:** (what it rules out), **Tension:** (another principle it pulls against).

## Repo rules vs principles

`docs/process.md` and other repo docs are rules the agents follow. `docs/principles/` describes the user's principles behind them, and how those principles formed. When a principle is already a repo rule, link to the rule and give a one-line summary. Don't copy the rule.

## `reviews.md`

A dated log of the user's reviews and corrections of agents: the evidence for many principles. One entry each:

```markdown
### 2026-12-27: <what it was about>

> <the user's words, short, exact quote>

**Context:** <what the agent had done>
**Lesson:** <what it shows> → <principle name(s)>
```

Keep quotes short. Leave out personal details (emails, names of other people, private information).

## `sources.md`

The ledger that stops two runs, or two skills, from counting the same evidence twice. One row per source:

```markdown
| Source | Reflected up to | By | Date |
|---|---|---|---|
| docs/plans/milestone-2/decisions.md | commit 2b4b38f | principles-reflect | 2026-12-28 |
| session transcripts | 2026-12-28T02:00 | principles-reflect | 2026-12-28 |
| milestone 2 retro | docs/plans/milestone-2/retro.md @ abc1234 | principles-retro | 2027-01-05 |
| git history | commit 2b4b38f | principles-reflect | 2026-12-28 |
```

Before reading a source, check its row. Read only what came after "Reflected up to" (`git diff <commit> -- <file>`, `git log <commit>..`, transcripts with `--since`). After the run, update the rows.

## Merging, not appending

When new evidence matches an existing principle, add to its **Seen in** and update its status (for example, emerging → stable). Don't add a second entry that says the same thing. When evidence contradicts a principle, mark it **changed** or note a **Tension**, and say so in the report.

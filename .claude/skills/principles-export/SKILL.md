---
name: principles-export
description: Export the user's principles (docs/principles/), project skills (.claude/skills/), standard docs layout and a starter process doc as a versioned, project-independent kit that a Claude session in a new, unrelated project can read and install before starting work. Use whenever the user wants to export, package, carry over, publish or reuse their principles, style, skills, way of working or guidelines in another project or session ("export my guidelines", "make a v2 of the guidelines", "I'm starting a new repo, give me something sessions can read").
---

# Export guidelines

Turn `docs/principles/` and the project skills into a kit for a **new project**: guidelines a session reads, skills it installs, and the docs layout those skills expect, plus a prompt that starts the session. Each export is a new version. Old versions never change, so the user can compare how their guidelines evolve.

Write everything in simple, concise English.

Read `.claude/skills/principles-reflect/references/layout.md` first, to know how the source files are structured.

## 1. Check the source

- If `docs/principles/` doesn't exist, stop and suggest running `principles-reflect` first.
- Read `docs/principles/sources.md`. If the newest mark is far behind `main` (many commits, or a milestone or retro since), tell the user, and ask whether to refresh first with `principles-reflect` or `principles-retro`, or export as is.
- Note whether `docs/principles/` or `.claude/skills/` have uncommitted changes. The changelog records the commit the export was built from, so suggest committing first. Export as is if the user wants, and record "uncommitted, on top of <commit>".

## 2. Pick the version

Exports live in `docs/guidelines/`:

```
docs/guidelines/
├── CHANGELOG.md   one entry per version: date, source commit, what changed
├── v1/
└── v2/
```

The new version is the next number after the highest existing folder. Never edit an existing version folder: a fix is a new version.

## 3. What a version holds

```
docs/guidelines/v<N>/
├── README.md            what this is, how to install and use it, the start prompt
├── code-style.md        from docs/principles/code-style.md
├── design.md            from docs/principles/design.md
├── methodology.md       from docs/principles/methodology.md
├── working-with-me.md   from docs/principles/working-with-claude.md, written to the agent
├── docs-layout.md       the standard docs layout the skills expect
├── starter/
│   └── docs/process.md  a starting process doc for the new repo
└── skills/              copies of the project skills, ready for .claude/skills/
```

Leave out a file when it would be empty.

## 4. The guidelines files

- **Stable** principles go in the main body.
- **Emerging** principles go in a short "Trying out" section at the end of each file, marked as not settled.
- **Changed** principles: only the current version. **Retired** ones: leave out.
- **Repo rules** the principles link to (like `docs/process.md`): include the substance of the rule, written generally.
- Each guideline keeps its **why**. A new agent follows a rule better when it knows the reason.
- `working-with-me.md` speaks to the agent: "I want ...", "Don't ...".

**Repo-unaware means:** no source paths, module names, project names, domain terms, milestone numbers or decision numbers from this repo, and nothing the agent must look up here. A guideline must make sense in a project with a different language and domain. **Allowed:** the standard docs layout paths (`docs/process.md`, `docs/plans/...`, `docs/principles/`, `.claude/skills/`), because every project uses the same layout.

**Examples are allowed** when they make a guideline clearer. Generalize them, and mark them, like this:

> *Example (from a past project):* a server kept a map from player id to connection id inside the networking layer, so the game logic never saw connection details.

Keep examples short. One per guideline at most.

**Language-specific guidelines** (Python, pytest, Pydantic and so on) go under a heading that names the language or tool, so a session in another stack can skip them.

**Leave out** anything only true for this project, and anything private: no personal details, no quotes from session transcripts. `reviews.md` is evidence, not a guideline: don't export it.

## 5. `docs-layout.md` and the starter

**`docs-layout.md`** describes the standard layout, from this repo's real structure: the README's "Testing" section (the skills read the test command there), `docs/overview.md`, `docs/process.md`, `docs/plans/project-plan.md`, each milestone folder (`plan.md`, `onboarding.md`, `decisions.md`, `flows.md`, `architecture-review-<n>.md`), `docs/runs/`, `docs/principles/`, and optional folders like `docs/protocol.md` and `docs/divergence/`. One line each on what the file holds, and which skill reads or writes it.

**`starter/docs/process.md`** is this repo's `docs/process.md` with the repo specifics taken out: no source paths, project names or domain examples. Language-specific parts go under a language heading. The new repo copies it as its `docs/process.md` and adapts it.

## 6. The skills

Copy each skill folder from `.claude/skills/` into `skills/`, leaving out `evals/` and any `*-workspace/` folders. Include the stack variants (like `finish-task-python`): the general skill picks the variant that fits the new repo.

Skills should already be project-independent: the docs layout is shared, and language details live in `-<stack>` variants. **Check each one before copying:** search it for source paths, project names and domain terms. If you find any, don't fix the copy. Tell the user, and propose the fix to the repo's own skill, so the repo stays the single source. Export after the fix, or leave the skill out of this version and say so.

## 7. The README and start prompt

`README.md` says what the kit holds, the version and date, and how to install it in a new repo:
1. Copy `skills/` into the new repo's `.claude/skills/`.
2. Copy `starter/docs/process.md` to `docs/process.md`, and create the rest of the layout as needed (see `docs-layout.md`).
3. Copy the guidelines files to a folder the sessions can read, such as `docs/guidelines/`.

Then the start prompt, in a code block. Fill in the folder the user plans to copy the guidelines to; if you don't know it, use `<path>`:

```
Before you start, read the guidelines in <path>/ (README.md first). They describe how I work: code style, design, method, and how I work with Claude. Follow them unless this repo's own docs say otherwise; when the two conflict, ask me. If a guideline doesn't fit this project, tell me instead of silently dropping it.
```

## 8. Changelog and report

1. Add an entry to `docs/guidelines/CHANGELOG.md`: the version, the date, the commit it was built from (`git log -1 --format=%h -- docs/principles .claude/skills`), and what changed since the previous version: guidelines added, changed, removed or moved out of "Trying out", and skills added, changed or removed (compare with the previous version's `skills/`).
2. In your reply: the version folder, what's in it, the changes since the last version, anything left out on purpose and why, and the start prompt.

Don't commit unless the user asks.

The kit is meant to be copied out of this repo. If the user names a target folder, offer to copy the version folder there, and only copy after they agree.

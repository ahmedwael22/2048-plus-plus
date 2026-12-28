---
name: milestone-onboarding
description: Prepare the docs a new Claude session needs to work on a milestone of this project (docs/plans/milestone-N/plan.md and onboarding.md), then give the user a ready-to-paste prompt to start that session. Use this whenever the user wants to onboard, prep, brief or set up an agent or session for a milestone ("set up ms 3", "onboard an agent for milestone 4", "get the next milestone ready", "I'll spin up a new session for M5"), even if they don't say "onboarding".
---

# Milestone onboarding

Prepare a milestone so a fresh Claude session can start on it with the right context, and give the user the prompt to begin.

The output is two files in `docs/plans/milestone-<N>/` (`plan.md` and `onboarding.md`), plus a start prompt in your reply. If an earlier milestone has these files, read them as the example to follow.

Write everything in simple, concise English. The user cares about this a lot.

## Why this matters

The new session starts with no memory of past work. These files are all it gets. If they're stale or vague, the agent will rebuild things that exist, redo decisions that were made, or work in a way the user has already corrected. So the files must be **true to the code and the git history**, not just to older docs.

## Steps

### 1. Pick the milestone

Use the number the user gave. If none, use the first milestone in `docs/plans/project-plan.md` that has no finished `docs/plans/milestone-<N>/decisions.md`. Say which one you picked.

Check that the previous milestone is finished. `docs/process.md` says a milestone isn't done until it has had a retro. If it isn't finished, tell the user and ask whether to go on anyway.

If `docs/plans/milestone-<N>/` already exists, show what's there and ask before replacing anything.

### 2. Learn the current state

Read, and check what you read against the code:

- `docs/plans/project-plan.md`: this milestone's bullets and its "Done when".
- `docs/overview.md` and `docs/process.md`. `process.md` is the shared way of working for every milestone. Point to it, and don't copy it.
- Every earlier `docs/plans/milestone-*/` folder: `decisions.md`, `architecture-review-*.md`, `flows.md` and any retro notes. Look for decisions that affect this milestone, and for work deferred to it. Search the repo for `Milestone <N>`, `M<N>` and `# IDEA:` notes too.
- `git log --stat` since the previous milestone's docs were written, and the diffs of recent commits. Earlier agents often did more than the docs say.
- The code this milestone will touch. Run the tests (the command is in the README's "Testing" section) and note the result.

Keep a list of mismatches between the docs and the code. You'll report them at the end. Don't fix other docs unless the user asks.

### 3. Ask the user

Ask in one round (use AskUserQuestion if available):

- **What they're new to.** Suggest the topics this milestone needs (e.g. for persistence: databases, SQL, ORMs, migrations), and ask which they're not familiar with. (For example, for a networking milestone: socket programming.) This decides how the onboarding tells the agent to explain things.
- **Anything already decided, added or out of scope.**

Don't ask what you can find out from the repo.

### 4. Write `plan.md`

Follow `templates/plan.md`.

- "Where we are" and "What's missing" must name real files and real behaviour, found in step 2.
- Each decision gets options and a suggested default. The agent must still ask the user. `docs/process.md` says how options are weighed.
- Tasks are in order, each with a rough size in days, and a total.

### 5. Write `onboarding.md`

Follow `templates/onboarding.md`.

- "About the user" says what they're new to, from step 3. That's the most important line in the file.
- "Concepts they will need" lists the concepts for those topics, each with one plain line showing the level to aim for.
- "Key files" and "Gotchas" come from step 2: the real current file names, test quirks and traps. Check each one against the code.

### 6. Report and give the start prompt

In your reply:

1. List the files you wrote, with a few lines each on what's in them.
2. List the doc/code mismatches you found, and anything you weren't sure of.
3. Give the start prompt, filled in from `templates/start-prompt.md`, in a code block ready to paste.

Don't commit unless the user asks.

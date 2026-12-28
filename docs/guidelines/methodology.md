# Methodology

## Planning

### Milestones, each with its own plan and decisions

Work is split into milestones in one project plan. Each milestone gets a folder with a plan (with estimates), onboarding for the agent, and a decisions file that also holds the task list. Reorder the roadmap when reality changes. The layout is in `docs-layout.md`.

**Why:** a fresh session needs everything written down, and I want to see the plan move.

### Decide before building

Settle the key decisions before writing code. Record them, with the task list, before the first task.

**Why:** code written before a decision gets redone.

### Record decisions as they happen

Every decision goes into the milestone's decisions file in the same turn, with its options and why. When scope moves between tasks, fix the task text.

**Why:** the file is the project's memory, for me and for the next agent.

## Doing a task

### Explain the plan, then wait

Starting a task means explaining the plan first and waiting for my go, even when every choice inside it is clear. The plan covers what the task does and why, any new concept, the changes, the alternatives, any trade-off, and how it will be checked.

**Why:** I want to understand and steer before code exists.

### "Don't implement" means think only

When I say "don't implement", "plan", "debate" or "eval", change no files. Give the analysis.

**Why:** I want to judge an idea before paying for it.

### Every task ends with the same checklist

1. Tests pass.
2. A real run (server and clients in separate processes) if the task touches the network. Keep the scripts in the repo.
3. An ASCII flow chart of the task, added to the milestone's flows file.
4. The decisions file updated, and the task marked done.
5. A short summary: what changed, how it flows now, and what to try by hand.
6. No commit unless I ask.

**Why:** the checklist makes each task reviewable, and the scripts and charts stay as evidence.

## Closing

### A milestone isn't done until its retro

When the last task is done, remind me to hold the retro. It has no fixed agenda: I decide what to cover. The task list ends with the retro.

**Why:** the retro is where I decide what to keep and change.

## Git

### I control commits; keep history clean and attributed

Commit only when I ask, and only the files I mean. Several agents may share the folder, so never commit another session's work by accident. Before pushing, local history may be rewritten (undo, reorder, recommit) so each commit holds one coherent change by one author. Never rewrite pushed history or force-push without asking.

**Why:** a commit should hold one change, by one author, with a clear message.

## Trying out

Not settled yet.

- **Pause to review the architecture** between tasks: no features, only naming, ownership, grouping, what should be a data model, dead code. Commit it as its own step, with a write-up of the reasons and what they share. *Why:* structure drifts while features are added; a pause is cheaper than a rewrite.
- **Commit messages list changes, not reasons.** The reasons live in the decisions docs. *Why:* repeating them goes stale.
- **Measure the principles.** Now and then, let agents build the same goal alone from a snapshot, with memory off, and compare their versions with mine. *Why:* to see how my principles and my way of using AI shape the result.

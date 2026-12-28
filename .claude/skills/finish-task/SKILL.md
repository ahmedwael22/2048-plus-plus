---
name: finish-task
description: Run the end-of-task checklist from docs/process.md when a milestone task is done: tests, a real run for network changes, an ASCII flow chart in flows.md, decisions.md updated, and a short summary for the user. Works in any language; calls a stack variant such as finish-task-python for the language-specific steps. Use whenever a milestone task's code is done, or the user says "finish task N", "wrap up the task", "is task N done?", "close the task", even if they don't name the checklist.
---

# Finish a task

`docs/process.md` ("Finishing a task") defines what a finished task is. Agents have skipped steps of it before. This skill runs every step, in order, and reports each one.

Read `docs/process.md` first. It is the rule. If it differs from this skill, follow `process.md` and tell the user this skill is out of date.

Write in simple, concise English.

## Stack variant

The steps here hold for any language. The language-specific parts (the test command, test conventions, how to run a server) live in a variant skill named `finish-task-<stack>`.

Find the stack from the repo's files: `pyproject.toml`, `requirements.txt` or `setup.py` → `python`; `package.json` → `node`; `go.mod` → `go`; `Cargo.toml` → `rust`. If the matching variant (for example `finish-task-python`) is available, invoke it and follow it for steps 1 and 2. If the repo has several stacks, use each one's variant for its part.

If there's no variant for the stack, use the commands in the README's "Testing" section, and tell the user a `finish-task-<stack>` skill is missing.

## 0. Is it a task?

A task is one item from the milestone's task list in `docs/plans/milestone-<N>/decisions.md`. Cleanups and reviews between tasks don't count, unless the user says so. If it isn't a task, say so and stop.

## 1. Tests

Run the test suite (the variant gives the command). All must pass. Check that the task's new behaviour has tests, and that no test was deleted without a reason the user knows about.

## 2. A real run, if the task touches the network

Run the server and clients in separate processes. Keep the scripts in `docs/runs/` (named `task<N>_<what>.<ext>`), and add them to `docs/runs/README.md`. Re-run the earlier task scripts that still apply, to catch regressions.

If the task doesn't touch the network, say so and skip this step.

## 3. A flow chart

Draw an ASCII flow chart of how the new code runs, and how messages flow if there are any. Add it to the milestone's `flows.md` under the task's heading. Keep it small enough to read in one screen.

## 4. `decisions.md`

- Add each decision made during the task, with its options, each school's pick, the roadmap reason, and what was chosen (see `process.md`).
- Mark the task done, and fix its text if the scope moved (work moved to or from other tasks).
- Check that other docs the task changed (`docs/protocol.md`, `docs/overview.md`) are up to date.

## 5. Summary for the user

Short:
- **What changed,** by file or area.
- **How it flows now:** the flow chart.
- **What to try by hand:** the exact commands.
- **Open items:** anything left, any accepted gap, any doc that's still stale.

If this was the **last task** of the milestone, remind the user to hold the retro. The milestone isn't done until it happens.

## 6. Don't commit

Unless the user asks. Then use the `scoped-commit` skill if it's available.

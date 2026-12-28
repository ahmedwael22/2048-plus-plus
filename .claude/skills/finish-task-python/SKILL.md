---
name: finish-task-python
description: Python steps for finish-task: how to run the tests and the real runs in a Python repo (uv, pytest). Invoked by finish-task when the repo is Python; use it directly only when the user asks for the Python test steps of a finished task.
---

# Finish a task: Python

The language-specific part of `finish-task`. Do the rest of the checklist from `finish-task`.

## Test command

1. Use the command in the README's "Testing" section if there is one. It may hold repo details (for example `PYTHONPATH=.`).
2. Otherwise: `uv run pytest` if there's a `uv.lock`, else `pytest` in the project's virtual environment.

If the README lists a harmless warning, don't report it as a problem.

## Test checks

- New behaviour has tests next to the code's own tests (same folder layout).
- Async code: check how the repo runs async tests (for example `asyncio_mode = "auto"` in `pyproject.toml`) and follow it, instead of adding markers by habit.
- If the repo has a pre-commit config, run `pre-commit run --all-files` too, if it's installed.

## Real runs

- Start servers with `python -u` (unbuffered), so their output shows up while they run.
- Use the same runner as the tests (`uv run python ...` when the repo uses uv).
- Name the scripts `docs/runs/task<N>_<what>.py`.

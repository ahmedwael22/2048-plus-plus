---
name: architecture-review
description: Pause feature work and review the code's structure (naming, ownership, grouping, coupling, I/O vs logic, data vs services, code order, dead code, consistency), propose changes as lettered options weighed by docs/process.md, and record the outcome in an architecture-review-N.md. Works in any language; calls a stack variant such as architecture-review-python for language checks. Use whenever the user wants to pause and evaluate the architecture, review the structure or layout, "go over the files", check naming or ownership across the code, or do a cleanup pass between tasks.
---

# Architecture review

A pause between tasks: no new features, only the structure. If the repo has an earlier review (`docs/plans/milestone-*/architecture-review-*.md`), read it as the example to follow.

Write in simple, concise English.

## Stack variant

The checks here hold for any language. Language-specific checks (tools that check code order, which classes should be data models) live in a variant skill named `architecture-review-<stack>`.

Find the stack from the repo's files: `pyproject.toml`, `requirements.txt` or `setup.py` → `python`; `package.json` → `node`; `go.mod` → `go`; `Cargo.toml` → `rust`. If the matching variant (for example `architecture-review-python`) is available, invoke it and add its checks to step 2. If there's none, do the general checks by reading, and tell the user a variant is missing.

## 1. Scope

Ask what to cover if the user didn't say: all the source code (tests excluded unless asked), one area, or one question (for example "is the folder layout right?"). Note what's uncommitted first, and keep the review's changes separate from task work.

## 2. Look

Read the code in scope, plus `docs/process.md`, the current milestone's `decisions.md` and `docs/plans/project-plan.md` (for the roadmap). Check each of these:

- **Names:** does each name say what the thing is, and which side it runs on? Long "does X and Y" names?
- **Ownership:** is each object created by the code that owns it? Any hidden wiring?
- **Grouping:** by concept, not by kind ("utils")? Does code that changes together live together?
- **Coupling and leaks:** does a module know more than it needs? Does a generic piece use one technology's terms?
- **I/O vs logic:** do rules or data wait on I/O or hold live objects?
- **Data vs services:** typed data models only for data that is validated, saved or sent; plain classes for services with live state.
- **Optional parameters** that every caller must give.
- **Consistency:** similar things built the same way?
- **Duplicated knowledge** (not just similar-looking code).
- **Code order:** most public first (`process.md` "Code order").
- **Dead code:** unused classes, functions, fields and placeholders.
- **Roadmap seams:** is the next 1–2 tasks' work cheap to add? Are `# IDEA:` notes in the right place?

## 3. Propose, don't change

List the findings. For each real choice, give options **lettered A, B, C, ...**, with letters distinct across all open questions (question 2 starts where question 1 ended). Weigh them as `docs/process.md` says: each school's pick with one line why, then the roadmap, then your recommendation. Clear fixes the schools agree on (dead code, order) can be grouped as "I'd just do these", still explained briefly.

Wait for the user. Don't change code until they pick.

## 4. Apply and record

When the user decides:
1. Make the changes. Tests must pass (the command is in the README's "Testing" section), and real runs too if the network code moved.
2. Add each decision to the milestone's `decisions.md`, noting it came from the review.
3. Write `docs/plans/milestone-<N>/architecture-review-<n>.md`: how options were judged, the **shared rationale** (reasons several decisions have in common, each pointing to its decisions), each decision, the conventions applied, and the follow-ups it created for later tasks.

## 5. Commit only when asked

The review is its own commit, separate from task work. The message lists the changes, without rationale. Use `scoped-commit` if available.

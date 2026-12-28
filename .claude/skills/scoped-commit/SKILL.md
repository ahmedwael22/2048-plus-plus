---
name: scoped-commit
description: Commit only the right files in a repo where several agents work at once, and redo unpushed commits cleanly. Use whenever the user asks to commit something specific or scoped ("commit project-plan only", "commit only ur mds", "commit the docs", "commit task 6 and the docs"), to undo and recommit ("reset and commit again with the readme", "revert the last commit, commit only X"), or to split or reorder commits by author or topic ("commit the other agent's work first, then yours").
---

# Scoped commit

Several Claude sessions work in this folder at once (a milestone agent, a docs session, sometimes others). A careless `git add -A` commits someone else's half-done work under the wrong message. This skill commits exactly what the user means, and nothing else.

Write in simple, concise English.

## 1. Look before staging

Run `git status --short`, `git diff --cached --name-only` and `git log --oneline -5`.

- **Already staged files** may belong to another session. Don't include them by accident: commit with a pathspec (`git commit -- <paths>`), which commits only those paths, whatever else is staged.
- **Know whose each change is.** Files you changed in this conversation are yours. Others are from the user or another agent. When unsure, look at the diff, and ask.

## 2. Pick the files

- **The user named files or a topic** ("project-plan only", "the docs"): commit only those.
- **"Only your work":** only files you changed in this conversation. If a file holds both your changes and someone else's, say so and ask.
- **"Commit all":** everything in `git status`, but still list what's included, and point out files that look like another session's work.

Never commit secrets (`.env`, credentials, `settings.local.json`). Warn the user if asked to.

## 3. Write the message

- A short subject that says what changed.
- A body that briefly lists the changes. **No rationale:** reasons live in the docs (`decisions.md`, reviews). The user asked for this.
- If the commit includes another session's work, say whose in the body.
- End with the attribution line the session's system prompt gives, if there is one.

Run the commit. The repo has a pre-commit hook. If it fails, fix the cause and make a new commit. Don't use `--no-verify`.

## 4. Undo, redo, reorder

For "reset and commit again", "revert the last commit", or "commit theirs first, then mine":

1. **Check that the commits aren't pushed:** compare with `git rev-parse origin/main` (or the branch's upstream), and run `git branch -r --contains <commit>`. If any are pushed, stop and ask: rewriting pushed history affects others.
2. Undo with `git reset --soft <commit>` so all changes stay in the working tree. Never `--hard`.
3. Unstage what doesn't belong (`git restore --staged <paths>`), then commit in the order the user asked, one group at a time, with a pathspec.
4. Never force-push. Pushing is the user's call.

When the user says "revert", check which they mean: undo an unpushed commit (reset) or add a commit that reverses it (`git revert`). Unpushed and recent usually means reset.

## 5. Report

Give the new commit ids and subjects, the files in each, and what's still uncommitted (and whose it is). Say if anything is pushed or not.

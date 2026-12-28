---
name: principles-reflect
description: Reflect on this repo's docs, git history, memory and past Claude sessions (one milestone, or everything so far), and create or update docs/principles/: the user's code style, preferences, methodology, design patterns, how they work with Claude, and their reviews of agents. Also proposes new or updated skills. Use whenever the user wants to reflect on, distill, extract, capture or write up their principles, style, preferences, patterns, way of working or AI usage ("what have I learned so far", "update my principles after ms 3", "document how I work with claude", "turn this into skills"), even if they don't say "principles".
---

# Principles reflect

Read what has happened in this project, find the principles behind it, and record them in `docs/principles/`. Then propose skills for workflows that keep repeating.

The user runs this to measure and reflect on their own coding and AI-usage principles, and how those principles influence agents (see `docs/divergence/README.md`). So the output must be **honest evidence**, not flattery: show where principles changed, where they conflict, and where the user's practice differs from their stated rules.

Write everything in simple, concise English.

Read `references/layout.md` first. It defines the files, the entry format and the `sources.md` ledger. `principles-retro` and `principles-export` use the same layout.

## 1. Scope

- **"milestone N":** that milestone's docs (`docs/plans/milestone-N/`), and the commits and sessions from its time.
- **"all" or no scope given:** everything so far.

Say which scope you're using. Then read `docs/principles/sources.md` if it exists. For each source, read only what came after its "Reflected up to" mark. If a milestone's retro is in scope, leave it to `principles-retro`, and tell the user to run that skill. It weighs the retro and decisions together.

## 2. Gather evidence

Read these, newest first within each:

1. **Repo docs:** `docs/process.md`, `docs/overview.md`, `docs/plans/project-plan.md`, every `docs/plans/milestone-*/` file (decisions, architecture reviews, flows, onboarding), `docs/divergence/README.md`, `README.md`. Decisions with options and "what was chosen" are strong evidence of design principles.
2. **The code:** how it's actually written. Check claimed style against real files. A rule in a doc that the code doesn't follow is a finding.
3. **Git history:** `git log --stat` and commit messages. Look for patterns: what gets committed together, what gets reverted or redone, what the commit messages stress.
4. **Memory and global instructions:** `~/.claude/CLAUDE.md` and the project memory folder (`~/.claude/projects/<repo-folder>/memory/`). Memories marked `feedback` are corrections the user gave.
5. **Session transcripts:** the user's own words to agents. These hold their reviews, corrections and how they direct Claude. Run:

   ```
   python3 .claude/skills/principles-reflect/scripts/user_messages.py --since <mark from sources.md> --context 400
   ```

   It prints each message the user typed, after the end of the reply it answered. Look for: corrections ("that's wrong", "revert"), approvals, repeated asks, how they start and scope sessions, what they ask agents to explain, when they commit, and what they never let agents do. The output is long. Read it in parts.

Divergence branches (`divergence/*`) are agents working without the user. Don't count their work as the user's principles. You may compare it, in the report, with how the user works.

## 3. Find principles

For each candidate principle, ask:
- **Is it the user's?** It must come from what the user said, chose, or corrected, or from code they kept. A default an agent picked and the user never looked at isn't evidence.
- **Is it general?** "Use library X for the network" is a project fact. "Pick the protocol shape early, because it's costly to change" is a principle. Keep project facts out, unless they are the example.
- **Is it already recorded?** Merge into the existing entry (see layout). Don't duplicate.

Sort each principle into its file: `code-style.md`, `design.md`, `methodology.md` or `working-with-claude.md`. Put each review or correction you used into `reviews.md`.

**Working with Claude** deserves care, because it's the least written down. Cover, where there's evidence: how the user scopes and starts sessions, what they delegate and what they keep, how they control commits and git, how they want explanations, how they review agent work, what they correct most often, and how they use memory, skills and docs to steer agents.

## 4. Propose skills

Look for workflows the user asked for several times, in similar words, with similar steps (for example "commit only my docs", "prepare onboarding for a milestone"). For each, propose: a skill name, when it would trigger, and what it would do. Also look at the existing skills in `.claude/skills/`: does the evidence show one should change?

**Ask before creating or changing a skill.** List the proposals, and create only the ones the user picks. Use the `skill-creator` skill to write them if it's available.

## 5. Write and report

1. Create or update the files in `docs/principles/`, following the layout. Update `sources.md` with what you read and up to where.
2. In your reply:
   - **New principles,** one line each, with their file.
   - **Changed principles:** what moved, and the evidence.
   - **Tensions:** principles that pull against each other, or rules the code or the user's own practice doesn't follow.
   - **Skill proposals,** waiting for the user's choice.
   - **What you skipped** and why (for example, transcripts too long, retro left to `principles-retro`).

Don't commit unless the user asks.

## Notes

- `docs/principles/` is part of the repo, so later divergence snapshots will include it, and those agents will read it. That changes what the agents see. Mention this when the folder is created for the first time.
- Transcripts are private. Quote only the user's short remarks about the work, never personal details.

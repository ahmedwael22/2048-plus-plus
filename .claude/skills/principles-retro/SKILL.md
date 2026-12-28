---
name: principles-retro
description: After a milestone's retro, distill the retro notes and the milestone's decisions (docs/plans/milestone-N/) into docs/principles/, and propose follow-ups for docs/process.md and the skills. Use whenever the user has held, finished or written up a milestone retro, or wants to learn from a milestone's decisions ("we did the ms 2 retro", "update principles from the retro", "what did milestone 3 teach us", "close out milestone 4").
---

# Principles from a milestone retro

Take one milestone's retro and its decisions, and update `docs/principles/` with what they show. The retro is the user's own judgment of the milestone, so it is the strongest evidence there is: it can confirm a principle, change it, or retire it.

Write everything in simple, concise English.

Read `.claude/skills/principles-reflect/references/layout.md` first. It defines the files, the entry format and the `sources.md` ledger. This skill shares them with `principles-reflect`, so the two must not count the same evidence twice.

> This skill was written before the user's first retro was held, so the retro's format isn't known yet. Expect to update this skill after that retro. If what you find doesn't fit these steps, follow the intent, and tell the user what should change here.

## 1. Pick the milestone and check the retro

Use the number the user gave, or the latest milestone with a finished task list.

`docs/process.md` says a milestone isn't done until its retro is held. Find the retro: a `retro*.md` file in `docs/plans/milestone-N/`, a retro section in its `decisions.md`, or notes the user points to. If there's none:
- Tell the user the retro hasn't been held or written down yet.
- Offer a **decisions-only pass**, and mark every principle it adds or changes as `(pre-retro)` in its **Seen in** line, so the real retro can confirm or change it later.

## 2. Check what's already been reflected

Read `docs/principles/sources.md`. If `principles-reflect` already went through this milestone's `decisions.md` or architecture reviews, read only what changed since its mark (`git diff <commit> -- <file>`). The retro itself is always new evidence.

If `docs/principles/` doesn't exist yet, say so, and suggest running `principles-reflect` for "all" first. The retro then has a base to compare against. Go on without it if the user wants.

## 3. Read the evidence

- **The retro:** what went well, what didn't, what the user would do differently, and any actions they agreed on.
- **`decisions.md`:** each decision's options, which school picked what, the roadmap reason, and what was chosen. Look for patterns across decisions: which school wins most often, when the user overrode the recommendation, which decisions were later changed (`changed by decision N`).
- **Architecture reviews** and **flows** in the milestone folder.
- **The plan vs what happened:** compare `plan.md` (estimates, task list, scope) with the final task list and the git history. Scope that moved, and estimates that were far off, are evidence of method.
- **Session transcripts** from the milestone's time, for the user's reviews during it:

  ```
  python3 .claude/skills/principles-reflect/scripts/user_messages.py --since <milestone start> --context 400
  ```

## 4. Update the principles

Follow the layout's merge rules. On top of them:
- **The retro outranks earlier evidence.** If the retro says a practice didn't work, mark the principle **changed** or **retired**, with the retro as the reason, even if many decisions showed it before.
- **Mark what the retro confirmed.** Add "retro M<N>" to **Seen in**. An emerging principle the retro confirms becomes stable.
- **Pre-retro marks:** if earlier entries carry `(pre-retro)` for this milestone, confirm, change or remove each one now.

## 5. Propose follow-ups

The retro may call for changes to the rules agents follow. **Propose them, don't apply them,** and wait for the user:
- Changes to `docs/process.md` (the shared way of working).
- Changes to skills in `.claude/skills/` (for example, `milestone-onboarding` for the next milestone, or this skill, once the retro format is known).
- Items for the next milestone's plan or `docs/plans/project-plan.md`.

## 6. Write and report

1. Update the files in `docs/principles/` and add a row for the retro to `sources.md`.
2. In your reply:
   - **What the retro confirmed, changed and retired,** one line each.
   - **Patterns across the decisions** (for example, "YAGNI won 6 of 9 contested decisions").
   - **Proposed follow-ups,** waiting for the user's choice.
   - **Whether this was a decisions-only pass.**

Don't commit unless the user asks.

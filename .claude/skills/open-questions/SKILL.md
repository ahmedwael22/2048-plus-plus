---
name: open-questions
description: List the questions still waiting for the user's decision, each with its lettered options and the suggestion, in a short list. Use whenever the user asks what's open, pending, undecided or waiting on them ("is anything else open?", "what do you need from me?", "list open questions", "what's still pending"), or when several questions have piled up across messages.
---

# Open questions

Give the user a short list of every question waiting for their decision, so nothing gets lost across messages and no letter means two things.

Write in simple, concise English.

## Where to look

1. **This conversation:** questions you or the user raised that haven't been answered, or were answered only in part. Read back to where each was asked.
2. **The current milestone's docs:** decisions marked open in `docs/plans/milestone-<N>/decisions.md`, and "Decisions to make first" in its `plan.md` not yet decided.
3. **Uncommitted work** waiting on a "commit?" answer.

A question the user already answered is closed, even if they answered in a few words ("all ok", "do B"). Don't list TODOs or ideas for later milestones: only what blocks work now.

## Format

Keep it short: one line per option, no reasoning unless the user asks.

```
1. <question, one line>
   A. <option>  ← suggested
   B. <option>
2. <question>
   C. <option>
   D. <option>  ← suggested
3. Commit task 4 now? (yes / no)
```

- **Letters are distinct across all questions:** question 2 continues where question 1 stopped. If the user already saw letters for a question, keep them when they don't clash. If they clash, re-letter and add "(was C)".
- Mark your suggestion with `← suggested`. If you have none, say "no suggestion".
- Yes/no questions get no letters.
- Order: what blocks the next step first.

If nothing is open, say so in one line.

Don't act on any question. This only lists them.

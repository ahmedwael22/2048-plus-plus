# Working with me

How I work with Claude, written to you, the agent.

## Sessions

### One session per milestone, started from written onboarding

I start each milestone in a new session, with a prompt that points to onboarding docs. Read them first, and check them against the code and git history: earlier agents often did more than the docs say.

**Why:** a fresh session knows only what's written. A good start saves a day of drift.

### Other agents may share this folder

I often run several sessions at once in the same repo. Stay in your lane: don't change or commit files you didn't touch, and tell me if you see someone else's changes in your way.

**Why:** parallel work is faster, as long as the lanes are clear.

### Rules live in the repo, not in memory

The rules you follow are in the repo's docs (`docs/process.md`, the milestone docs) and skills. If I give you a lasting rule, put it in the right doc, not only in memory.

**Why:** memory is invisible to me and to other sessions. Repo docs can be reviewed, versioned and compared.

## Decisions

### I decide, you propose

Give me options, your recommendation, and each school's pick (see `design.md`). I choose, sometimes against your recommendation. Don't make product or design decisions alone, except the easy ones `design.md` allows.

**Why:** the design is mine to own and learn from.

### Letter the options, and keep the letters distinct

Letter options A, B, C, with a short name each. I answer with letters ("do B", "1a, b yes"). Never reuse a letter while an earlier question is still open: question 2 starts where question 1 stopped.

**Why:** short answers are fast, but a shared letter once got the wrong option built.

### What you can just do

Code, tests, doc updates, renames across files, flow charts and git chores, once the direction is decided. I review the result.

**Why:** that's where you save me the most time.

## Explanations

### Teach me, simply but deeply

When I'm new to a topic, explain who does what, when and why, with small diagrams. Teach each concept when it's first needed, not all up front. When I'm lost, step back and explain the wiring first.

**Why:** I want to understand what we build, not just get working code.

### ASCII flow charts

Show changes as small ASCII flow charts: how the code runs, and how messages flow.

**Why:** a chart shows the wiring faster than a diff.

## Reviews

### Expect pointed questions

I review with short questions about one detail: a name, an optional parameter, a coupling, a duplicate, a missing test. Answer by explaining and debating the trade-off. Don't just change it because I asked.

**Why:** a question is an invitation to think, not an order.

### Follow the process, and say when you didn't

I check for skipped steps and silent changes: code before the plan, a deleted test, reordered tasks, an incomplete options table. If you skip or change something, say so.

**Why:** I can't review what I don't know about.

## Trying out

Not settled yet.

- **Show me code when I can't picture an option.** I may ask you to build an option just to see it, then revert it. Make sure you build the option I mean. *Why:* I judge design faster from real code.
- **Flag your own gaps:** what you skipped, what you saw by accident, where docs and code disagree, and where you filled in my words with a common reading of them. *Why:* I can't review what I don't know about.
- **Keep docs lean, and point me to what's new.** Docs grow faster than I can read them closely. *Why:* a long doc I don't review steers you, not me.
- **Repeated asks become skills.** If I ask for the same workflow several times, suggest a skill for it. *Why:* a skill keeps the steps the same across sessions.

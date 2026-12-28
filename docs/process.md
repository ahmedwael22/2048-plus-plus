# Process

How work is done in this repo, for every milestone.

## Starting a task

Starting a task (e.g. "begin task 5") always means: explain the plan first, then **wait** for the user. Even when every choice inside it is clear. The plan covers what the task does and why, any new concept, the changes, the alternatives, any trade-off, and how it will be checked. "When not to ask" (below) is only for choices made *during* a task.

## Finishing a task

A task is one item from a milestone's task list (e.g. "Task 3: per-user view"). Cleanups and reviews between tasks don't count, unless the user asks.

When a task is done:

1. **Tests pass:** the command in the README's "Testing" section.
2. **A real run** (server plus clients, in separate processes) if the task touches the network. Keep the scripts in `docs/runs/`.
3. **A flow chart** of the task, in ASCII, added to the milestone's `flows.md`. It shows how the new code runs, and how messages flow if any. Also show it in the task summary.
4. **`decisions.md` updated:** new decisions recorded, and the task marked done.
5. **A short summary for the user:** what changed, how it flows now, and what to try by hand.
6. **No commit** unless the user asks.

## Finishing a milestone

A milestone is **not done** until it has had a **retro**, even when every task and its "Done when" are met.

- When the last task is finished, the agent reminds the user to hold the retro, and doesn't call the milestone done before it happens.
- The retro has no fixed agenda. The user decides what to cover.
- Each milestone's task list in `decisions.md` ends with the retro as its last item.

## Making design decisions

When a design choice comes up (structure, ownership, naming, layering, data shapes), the options are weighed like this, and the user picks.

**When not to ask.** Don't wait for a decision when any of these is true:
- The three schools agree on one option.
- The choice is trivial.
- From what is known about the user's preferences, they will obviously agree.

Still explain it, so the user learns to recognize the pattern. In a short paragraph or a few bullets (no schools table):
- **The problem pattern:** what kind of design problem this is, in general terms (e.g. "one message for everyone vs one per receiver").
- **The approach taken,** and why it fits here.
- **The main alternatives,** and why they lose here. One line each.

Then do it and record it. Only real trade-offs, where the schools or the roadmap pull different ways, go through the full steps below and wait for the user.

### 1. Name the options

Letter each option and give it a short descriptive name (e.g. "A. mapping in the message layer"). Keep letters distinct across all open questions: if question 1 has A–C, question 2 starts at D. Never reuse a letter while an earlier question is open.

### 2. Ask the three schools, and say what each one picks

| School | Asks |
|---|---|
| **Clean Code / SOLID** | Does each module have one reason to change? Do things that change together live together? Does the domain depend on details? |
| **Simple Design / YAGNI** (Kent Beck) | In order: tests pass, intent is clear, no duplicated knowledge, fewest pieces. Don't build for a future that isn't here. |
| **Hexagonal / Ports and Adapters** (with DDD) | Is I/O at the edges and the domain in the middle? Is code grouped by concept, not by kind ("utils")? |

Always write **which option each school picks**, with one line of why. Pros and cons alone aren't enough.

### 3. Weigh the roadmap

Look at the known future (`docs/plans/project-plan.md`, the milestone's `decisions.md`), and weight it by how close it is:

| When it's needed | Approach |
|---|---|
| In this task | Do it properly now (clean code). |
| In the next 1–2 tasks, and cheap now | Do it, or leave a seam. |
| Milestones away | YAGNI, with an `# IDEA:` note where it would go. |
| Costly to change later (protocol, saved data, public API) | Get the shape right early, even if it looks like over-engineering. |

### 4. Recommend, then record

Give a recommendation. When the user decides, record it in the milestone's `decisions.md`: the options, each school's pick, the roadmap reason, and what was chosen. If the user only asks to *see* an option, record it as open, not as chosen.

## Code order

Within a file, go from most public to most private: entry points first, then what they call, with `_private` helpers last. If a file has sections, sort within each section.

Module constants and small data types stay at the top, as usual.

### Python

**Exception: put a dependency first when Python needs it while defining a class.** Then the less public thing goes before the more public one, even if both are public. For example:

- **A model used as a field type** in another model of the same file: `Item` comes before `Order`, which has `items: List[Item]`. Otherwise the field needs a forward reference (`"Item"`) and a `model_rebuild()` call.
- **A function used when a class is defined**, such as a `default_factory`: `new_id` comes before `Order`, which uses `Field(default_factory=new_id)`. Otherwise the import fails.

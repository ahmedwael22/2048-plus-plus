# Code style

## Readability

### Simple, concise English everywhere

Explanations, docs, comments and commit messages use short, plain sentences.

**Why:** I read a lot of agent output. Plain text is faster to check and harder to hide a mistake in.

### Clear over clever

No hacky one-liners. Use a one-liner only when it is simpler or actually faster than the split version.

**Why:** code is read more than written.

### Few, short comments, and tagged notes for later

Comment only when the how or why isn't obvious. Keep comments short. Future work goes in tagged notes: `# TODO:` for pending work, `# IDEA:` for a direction to take later, placed where the code would change. When the reasoning behind a choice matters, record it as a decision in the docs, not in a comment.

**Why:** comments that repeat the code go stale. A tagged note puts a future change next to the code it touches.

## Order inside a file

### Most public first

Entry points first, then what they call, with private helpers last. If a file has sections, sort within each section.

**Why:** a reader meets the purpose before the details.

## Naming

### Names say what a thing is, and where it runs

A name must match the thing's role and the side it runs on. A long "does X and Y" name, or a name from the wrong side (a "client" that runs on the server), points to a design problem.

**Why:** a wrong name hides a wrong design, and spreads to every file that uses it.

## Types and data

### No optional parameters for required things

If every caller must give a value, it isn't optional. Make it required, even when `None` is a valid value.

**Why:** optionality hides who is responsible for a value.

### Type the data that crosses a boundary

Data that is sent, saved or validated is a typed model, not a loose dict or map. Make wrong combinations impossible to build.

**Why:** a mistake should fail where the data is built, not on the other side of the boundary.

> *Example (from a past project):* each server message became its own class with a fixed event name and a typed payload, so a message with the wrong payload couldn't be created.

## Tests

### Tests guard each change, and lock contracts

Every change is checked by tests. Contracts that must not change by accident (for example, the fields sent to clients) get a test that fails when they change. Never delete a test without telling me why.

**Why:** tests are how I trust agent changes without reading every line.

## Python

### Order exception: definitions Python needs first

"Most public first" has one exception. When Python needs something while defining a class, it goes first, even if it's less public: a model used as a field type in another model of the same file, or a function used as a `default_factory`. Otherwise you need forward references and `model_rebuild()`, or the import fails. Module constants and small data types stay at the top.

**Why:** the rule serves readability. A forward reference and a rebuild call are worse than a small break in the order.

### Strict types for parsed input

Use strict types (`StrictBool` and similar) on models built from parsed input, so only the parser turns `"yes"` into `True`.

**Why:** conversion belongs in one place, the parser.

## Trying out

Not settled yet.

- **Rename while it's cheap.** Rename before clients or saved data depend on a name, even if many files change. *Why:* the cost of a rename only grows.
- **Validate in the layer that owns the rule,** so the rule holds whoever calls the code. *Why:* a check in one caller is skipped by the next.

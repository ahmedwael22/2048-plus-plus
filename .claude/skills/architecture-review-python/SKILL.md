---
name: architecture-review-python
description: Python checks for architecture-review: a script for the "most public first" code order, data models (Pydantic, dataclasses) vs plain service classes, and Python-specific order exceptions. Invoked by architecture-review when the repo is Python; use it directly only when the user asks for these Python checks.
---

# Architecture review: Python

The language-specific part of `architecture-review`. Add these to its step 2.

## Code order

Run, on the source folder (not the tests):

```
python3 .claude/skills/architecture-review-python/scripts/check_order.py <source folder>
```

It lists public functions and methods that come after a private (`_name`) one. Check each hit by hand before calling it a problem:

- A file may have sections, sorted within each. A hit across a section break is fine.
- **The allowed exception:** a dependency comes first when Python needs it while defining a class. A model used as a field type in another model of the same file goes first (otherwise it needs a forward reference and `model_rebuild()`). So does a function used as a `default_factory`.
- Module constants and small data types (`NamedTuple`, enums) stay at the top.

## Data models vs services

- **Pydantic** (or dataclasses) for data that is validated, saved or sent: state, untrusted input shapes, messages.
- **Plain classes** for services with live state: connections, handlers, parsers, lobbies.
- A live service inside a data model (it needs `arbitrary_types_allowed` or `exclude=True`) is a sign it should move out.

## Pydantic pitfalls to look for

- A field typed as a base class serializes only the base fields, even when it holds a subclass. Use a union of the concrete types, or make sure nothing is typed as the base.
- Data sent to clients built as plain dicts: suggest one typed model per message, so a wrong shape fails when it's built.
- Optional fields (`X | None = None`) that every caller must set.

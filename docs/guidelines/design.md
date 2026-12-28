# Design

## How to weigh a design choice

### Three schools, then the roadmap

When a real design choice comes up (structure, ownership, naming, layering, data shapes):

1. **Name the options.** Letter them, with a short descriptive name each ("A. mapping in the message layer"). Keep letters distinct across all open questions.
2. **Say which option each school picks,** with one line why:
   - **Clean Code / SOLID:** one reason to change per module; things that change together live together; the domain doesn't depend on details.
   - **Simple Design / YAGNI:** tests pass, intent is clear, no duplicated knowledge, fewest pieces. Don't build for a future that isn't here.
   - **Hexagonal / Ports and Adapters (with DDD):** I/O at the edges, the domain in the middle; group by concept, not by kind.
3. **Weigh the roadmap by how close it is:**

   | When it's needed | Approach |
   |---|---|
   | In this task | Do it properly now. |
   | In the next 1–2 tasks, and cheap now | Do it, or leave a seam. |
   | Far away | YAGNI, with an `# IDEA:` note where it would go. |
   | Costly to change later (protocol, saved data, public API) | Get the shape right early, even if it looks like over-engineering. |

4. **Recommend, then let me choose.** Record what I chose, with the options, each school's pick and the roadmap reason.

**Why:** "best quality code" depends on the school. Naming each school's pick shows the real trade-off, and the roadmap says which trade-off matters here. Pros and cons alone aren't enough.

### When the schools agree, decide, but explain the pattern

Don't wait for me when the schools agree, the choice is trivial, or I'll obviously agree. But still explain, in a short paragraph or a few bullets: the general problem pattern, the approach taken and why it fits, and the main alternatives and why they lose.

**Why:** I want speed on easy calls, and I still want to learn to recognize the pattern.

## Structure

### Separate I/O from logic, and data from services

Rules and state don't wait on I/O or hold live objects. Data models hold data; services with live state are plain classes. Build the pure thing first, then hand it to the I/O shell (constructor injection).

**Why:** pure code is tested without mocks, and pure data can be saved and sent.

### Group by owner and concept, not by kind

Each object is created by the code that owns it. Code that changes together lives together. No "utils" files.

**Why:** a change should touch one place.

### Watch for coupling and leaky abstractions

A module should know only what it needs. A generic piece shouldn't use one technology's terms.

**Why:** coupling makes every later change bigger.

> *Example (from a past project):* a map of player ids to connections used the networking library's word for a connection, which tied a general idea to one library.

### One converter per input format

Each input format has its own parser that builds the same domain objects. Never convert one format into another first.

**Why:** chains of formats couple them, and the domain shouldn't care where input came from.

## Future-proofing

### Simple now, easy to extend

Build the simple version for today, shaped so the known next step is cheap. Leave a note where the next step would go.

**Why:** I know the roadmap, and don't want to pay for it twice, or before it's needed.

> *Example (from a past project):* a disconnect first ended the game, but the "player left" handling sat in one method, so reconnect support later replaced only that method.

### Get costly shapes right early

Wire protocols, saved data and public names get careful design up front. Nest details so new cases add fields without changing the top level.

**Why:** they are expensive to change once clients or data depend on them.

## Trying out

Not settled yet.

- **SOLID's pick tends to win** when the schools disagree, as long as the need is real and close. YAGNI wins when the need is far away or nothing needs the change. *Why:* I seem to value one reason to change per module, and accept extra pieces for it.
- **Consistency over local convenience.** Build similar things the same way; if one path has a helper the other lacks, remove the odd one out. *Why:* inconsistency makes readers look for a difference that isn't there.
- **No hierarchy without a reason.** Prefer small separate models and composition. *Why:* hierarchies couple models whose fields drift apart, and some libraries serialize by the declared base type.
- **Design for the product I picture.** When I'm also building the client, choose by the user experience I imagine over minimal data. *Why:* the backend serves a product.

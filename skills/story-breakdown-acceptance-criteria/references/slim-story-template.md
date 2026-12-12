# Slim Story Template

Replace `<…>` placeholders; delete the quoted hints when filling in. Write the **first story of each pattern** (first maintenance page, first delete story, …) in full; **follow-up stories stay slim**: only fields, rules, and deviations, everything recurring via identifiers from the criteria catalog (see below).

```markdown
# <Story ID>: <Title>

- **Status:** Draft | Ready | In Progress | Done
- **Stage:** <stage name>
- **Priority:** Must | Should | Could – <one-sentence rationale>
- **Dependencies:** <story IDs> or none
- **Size:** small (backend and frontend in one assignment, about 25 minutes at most) | large (backend, frontend, and browser smoke test as separate assignments)
- **Parallelizable with:** <story IDs> or none (conflict points: shared translation file, routes, other shared registries)

## Story

As <role> I want <function> so that <benefit>.

## Scope

- IN: <…>
- OUT: <… (reference to the story or stage where it belongs)>

## Applies

> Name only the identifiers that apply to this story. Put a supplement (right, error code, domain text) in parentheses; larger deviations become their own criterion below.

`S-<…>` (<supplement>), `S-<…>`, …

## Own acceptance criteria (deviations and domain behavior only)

> Given/When/Then, observable and implementation-neutral, failure cases included. Number `AC1…`. For UI: express UX expectations as own criteria only where they go beyond the identifiers (structure without repetition, level, layout stability). No technical IDs in texts and fields.

- **AC1 – <Name>:** Given <…>, When <…>, Then <…>.

## Verification

> **One** table for all criteria, catalog identifiers included: one row per identifier with the concrete test (name), not just "see catalog". Result: verified | open | n/a (not verifiable, with reason). A UI story requires a browser smoke test against fresh state (`browser-smoke-testing`).

| Criterion | Test (name) | Result |
|---|---|---|
| S-<…> | <…> | |
| AC1 | <…> | |

## Assumptions and open questions (optional)

- <assumption / question for architecture, security, UX>

## History

> Status changes only, no running prose. The rows "Start" and "Commit" are mandatory (measurement). Do not write the commit hash into the story (it would force an extra commit); take the commit time from the version-control log and keep the hash in the stage log.

| Status | Date, time | Note |
|---|---|---|
| Draft / Ready | <date hh:mm> | <…> |
| In Progress (**Start**) | <date hh:mm> | <…> |
| Done (**Commit**) | <date hh:mm> | time from the log; measurement below filled in |

## Measurement

> Fill in at commit; evaluate after a defined number of comparable stories against a baseline.

| Measure | Value |
|---|---|
| Time to commit (commit minus start, without interruptions; note interruptions) | <minutes> |
| Lines of the story file | <n> |
| Own criteria | <n> |
| Catalog criteria (identifiers under "Applies") | <n> |
| Handovers (assignments and returns between roles) | <n> |
| Defects found in the browser (count, one keyword each) | <n: …> |
```

## Criteria catalog (the project's counterpart)

Recurring criteria live **once** in a catalog next to the stories, not in each story:
- Each entry has a fixed identifier (for example `S-AUTH`, `S-FOCUS-ERROR`), Given/When/Then, the responsible test type (unit, integration, browser), and **one example test per identifier** (file and test name).
- Mark an example without a test explicitly as **"evidence missing"**; it is an assignment for the first story that applies the identifier.
- Create an identifier only when at least two stories need the same criterion and an example test exists.
- A story applies an identifier only where it names it; deviations are own criteria.
- Changes to the catalog get a line in a change history at its end. Do not retrofit finished stories.

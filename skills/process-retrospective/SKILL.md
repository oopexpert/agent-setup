---
name: process-retrospective
description: "Use when evaluating the process of a finished stage or undertaking (how the work ran, not what was built): turn measured findings into results split into project-specific and cross-project, each with acceptance criterion and place. Not for turning one session's lessons into AGENTS.md; use session-reflection-agents-md for that."
---

# Process Retrospective

Evaluate how a finished stage or undertaking was worked, and decide which changes follow. Change nothing outside the retrospective document itself unless separately asked.

## 1. Findings with numbers
- Base every finding on a measurement (durations, counts, lengths, defects found and when), not on impressions.
- State how uncertain each measurement is and what was not measured. A rough baseline is acceptable if called rough.

## 2. Split the results
Assign each result to exactly one place by this test: understandable and applicable without project knowledge, without project, tool, or path references means cross-project; otherwise project-specific.
- **Project-specific:** belongs to the project (code, tests, scripts, concrete catalogs, project rules in `AGENTS.md`).
- **Cross-project:** belongs to the shared setup of skills, roles, and prompts.
- A result may act in both places: the procedure goes into the shared setup, its concrete form into the project (for example, how a catalog of standard criteria is structured versus the catalog with the project's identifiers).
- Nothing moves into the shared setup that needs a project name, path, error code, or library name.

## 3. Acceptance and place
For each result write the acceptance criterion (how to tell it is done and works) and the place where it will live. A result without both is only an idea; list it as open.

## 4. Measuring the effect
- Fix the baseline from the findings before changing anything.
- Evaluate after a defined number of comparable units of work (for example three stories) against that baseline: did duration drop without more defects surfacing late? If not, adjust.
- Set no numeric targets in advance.

## 5. Generalize only what is proven
- Move a procedure into the shared setup only after it was tried in practice; untried ideas stay in the project as hypotheses.
- Record the origin of each adoption (the number, finding, or work item that supports it), for example in the commit description, so third parties can trace it.

## 6. Optional methods
- **Independent rebuild:** have someone or something rebuild the result from the planning documents alone. It tests the specification: it shows where the documents suffice and where only tests or a smoke test secure the outcome.
- **Second tool:** cross-check a surprising finding with a second, independent tool before reporting it; a measurement artifact of the first tool is a common cause.

## 7. What may be shortened
Cut ceremony (duplicated records, repeated wording, documents nobody reads), not the checks that found real defects (such as spikes before design, real-browser smoke tests, integration tests with real infrastructure). Name for each cut the evidence that it carried no defect-finding value.

## Checklist
- [ ] Every finding has a number or is marked as unmeasured; uncertainty is stated.
- [ ] Each result is labeled project-specific or cross-project by the test in section 2.
- [ ] Each result has an acceptance criterion and a place.
- [ ] Baseline fixed; evaluation point named; no numeric targets set in advance.
- [ ] Only tried procedures are generalized; each carries its origin.
- [ ] No project names, paths, or error codes in cross-project results.
- [ ] Checks that found real defects are kept; only ceremony is cut.
- [ ] The retrospective states explicitly when nothing is to be adopted.

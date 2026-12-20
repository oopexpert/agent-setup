---
name: smoke-script-engineering
description: "Use when writing, extending, splitting or debugging a browser smoke script that has grown large or flaky: wait for the concrete element, structure sections in named steps with their own data, force transient states, quantify sporadic failures, run a complete run after any change of phase order, and decompose large scripts without changing behavior."
---

# Smoke Script Engineering

Craft rules for the checked-in browser smoke script described in `browser-smoke-testing`. That skill says *what* to verify; this one says how to keep the script maintainable and trustworthy. Combine with `db-snapshot-test-data` for data and `counter-test-discipline` for proving it can fail.

## Step and section design
- **Wait for the concrete element or state you act on,** not for the path or a generic heading. A page that has navigated but not rendered the target fails the wrong way otherwise.
- A section consists of several **named steps**. A step has one purpose, one assertion group and one `OK`/`FAIL` line with duration.
- **Each section creates its own client and its own objects** with a random suffix when it mutates state, so it runs the same as a partial run against a snapshot and as part of a full run.
- Where a section leaves state behind, document it at the end of the section.
- Use a hit test before pointer clicks (`elementFromPoint` at the target coordinates) and retry on layout shift instead of fixed pauses.
- Wait for network quiet with a helper (`settle`) when a click triggers requests; handle browser dialogs automatically; abort a run after several consecutive unanswered protocol commands.
- Keep a separate channel for hints that the script races (a `NOTE` line) so they do not look like application defects.
- Fail fast: a pre-test (first login) runs before the long phases.
- No `\/` or other needless escapes in template literals; they have broken selectors silently.
- **Take expected texts, counters and addresses from the running interface,** not from the plan or an older step. A counter carries its noun in the real grammatical form ("1 client", not the plural), which only a run shows.
- **Run a section after writing it,** before reporting it or starting the next one. In one project a part written as a whole without a run had to be rewritten five times.
- **A registration without use is a finding:** a section prefix without any step (about eighty were added to make a failing check pass) is as wrong as a step without prefix. The consistency check reports both directions.

## Transient and sporadic behavior
- **Force transient states** instead of waiting for them: delay the request by two seconds so "loading" and "disabled" are observable every time.
- **Quantify a sporadic red** before diagnosing: repeat the isolated section a fixed number of times (six). Record "n of 6 before, 6 of 6 after the fix".
- A sporadic red in different places of one section points to a shared cause.
- Time-dependent steps get at most four partial runs, then the slicing changes (see `orchestrator-guardrails`).
- Before blaming a change for a flaky step, run the last commit as a base comparison, three runs.

## Running
- Run in the background with output into a file and poll in short calls (see `dev-without-docker`); abort if no result line after a stated time.
- Partial runs (`--only "<section> "`, with trailing separator) while developing; a **complete run** once per wave and **always** after a change to phases, ordering or bracketing. A syntax check and partial runs do not verify the phase order.
- Search the script for old texts, selectors and names before declaring a rework done (expect zero hits).
- A new section uses the dataset instead of creating data itself.

## Converting and deleting
- When converting a section to another approach, **delete the old block** (do not comment it out) and search for zero remaining hits.
- When the dataset changes, regenerate the snapshot and run the dataset check.
- One task converts at most one section.
- Keep one-off wrapper scripts in a temporary directory, not in the repository.

## Decomposing a large script
A script that grew to thousands of lines is split into a small entry point, a `lib/` (browser, UI helpers, API client, state, step runner, configuration) and `sections/` modules. Prove that behavior did not change:
1. **Resolve identifiers symbol-exactly** with the language's type checker, not by name search; a shadowed parameter put two sections on the wrong profile in one case.
2. **Compare all top-level names** before and after (nothing lost, nothing duplicated).
3. **Verify the end of the program** by text search (the last statements and exit handling still exist).
4. **Shared mutable state is one object in its own module,** not module-level variables copied around.
5. **Do not overwrite reference copies;** the reference is the commit.
6. **Prove with an identical ordered step list** (same steps, same order, same results) from a complete run, plus a counter-test.
7. Beware encoding traps: redirecting with `>` in Windows PowerShell 5.1 writes UTF-16; check line endings and BOM of the files you rewrite.

## Measuring
Measure time per phase and per section, and note "defects found in the browser" (also zero). If a full run grows, find out where the time goes (for example slow password hashing in login steps) before cutting steps.

## Checklist
- [ ] Waits target the concrete element or state.
- [ ] Expected values taken from the running interface; each section run right after writing; no unused registrations.
- [ ] Sections are named steps with their own data (random suffix).
- [ ] Transient states forced; sporadic failures quantified before diagnosis.
- [ ] Complete run after any change of phases or order.
- [ ] Old text and selectors searched (zero hits); old blocks deleted.
- [ ] Decomposition proven by identical ordered step list and counter-test.
- [ ] Time per phase measured.

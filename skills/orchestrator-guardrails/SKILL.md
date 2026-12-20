---
name: orchestrator-guardrails
description: "Use when an orchestrator or agile manager delegates implementation work in waves of stories and wants to keep it fast and honest: measure time per task, stop on repeated budget overruns, diagnose red runs before fixing, run full verification once per wave and partial runs per story, bundle findings, scale review and quality gates to risk, and write task assignments that make developers decide and implement."
---

# Orchestrator Guardrails

Rules for the person coordinating developers and reviewers. They complement `agent-workflow-orchestration` (topology, artifacts, phase gates) and `evidence-based-reporting` (what counts as proof).

## 1. Measure, do not estimate
- Measure per task: start, end, number of handovers, number of runs. Take times from the clock and the version control log, never from memory.
- Measure the time of a test run per phase before deciding where the time goes. Hypotheses about the cause were refuted by measurement in several cases.
- Record a baseline first; set no numeric targets in advance (see `process-retrospective`).

## 2. Budget and abort rule
- Give every task a time budget (small story: about 30 minutes; delegated task orientation plus work at most about 25 minutes).
- On **double budget overrun** stop, name the cause, and change the slicing (smaller packages, different order, split by layer) instead of continuing. A script-only story took 145 minutes against a 60-minute budget before this rule existed.
- Time-dependent smoke steps get at most four partial runs; then change the slicing.

## 3. Diagnose before fixing
- A red run is first classified: real defect, script error, environment, or flakiness. State the classification with evidence before any fix is assigned.
- **Sporadic failure:** repeat it a fixed number of times in isolation (for example six) to quantify it before diagnosing. Different red places within one section suggest a common cause.
- **Flaky test after a change:** run a base comparison first (a copy of the last commit, three runs) before blaming the change.
- **Force transient states** (delay the request by two seconds) instead of waiting for them.
- If the evidence for a classification is missing, send the task back asking for evidence (`evidence-based-reporting`).

## 4. Full run once per wave
- One full run per wave (fresh environment, complete suite). Inside a wave, stories run only as partial runs.
- A change to the phases, order or bracketing of a multi-phase script is done only after a complete full run; partial runs and syntax checks do not test the order.
- A partial run can be green when the full run would be red; do not report a wave as green from partial runs.

## 5. Task shape
- Bundle findings: collect at least five independent ones before building and testing, if a rebuild is expensive.
- Order inside a task: implement first, then write tests, then run them; collect failures and fix them together. More than three runs per task need a justification. A limit in the assignment text alone does not hold (in one project more than a third of the assignments exceeded it); take expensive classes of runs out of the task instead: counter-tests (see `counter-test-discipline`), tests with real infrastructure and the complete suite belong to the orchestrator.
- A task never ends with code that does not compile or with changes made after the last test run; return such a report. When a predecessor gave up, continue in a fresh session with the instruction to judge the left-over state critically instead of trusting it.
- Use the formulation "decide yourself and implement"; do not ask developers for options when the decision is theirs.
- Frontend work starts only after the backend contract is covered by a test that does not need infrastructure (see `test-level-by-integration-risk`).
- Small UI stories get frontend and smoke section in one task; whoever writes a smoke section also runs it.
- A task changes at most one smoke section or one comparable unit.
- Maven-like build tools that write into the same directory must not run in parallel in that directory.
- Put rules that matter for later tasks into the project's `AGENTS.md`, not only into one task text; otherwise the next task does not know them.

## 6. Proportionate quality gates
- **Small stories:** one developer assignment, no independent review, budget.
- **Independent review** only for the first story of a pattern or for new contact with rights, security, sessions, migrations or concurrency.
- One review round. Fix only critical/high findings and "protection without test" in one assignment; medium and low go to the backlog. Developers may reject a finding with a reason.
- A medium/low finding deferred to the backlog is handled only when fixed, explicitly accepted, or captured as follow-up work with the condition that brings it back. Apply the same rule to out-of-scope observations a reviewer records. At stage close, review those open items once and record each disposition in the project's existing stage log or backlog; add no separate tracker or review round, and do not reopen settled items without new evidence.
- Cut ceremony (duplicated records, repeated wording), never the checks that found real defects. Name for each cut the evidence it carried no defect-finding value.

## 7. Acceptance
- A story is done after tests and a check of its acceptance criteria; then one commit per story, unless the project says otherwise.
- **Verify in tiers; do not run the complete suite after every delegation.** Per task the orchestrator only reads the evidence files (`evidence-based-reporting`) and checks that the code compiles. The **complete fast suite runs once per story before the commit** (acceptance gate). Tests with real infrastructure run only when the story touches persistence, migrations or security adapters. The complete suite including all infrastructure tests runs once per stage. Targeted runs of a developer miss breakage that an interface change causes in fixtures, fakes and other store implementations; that is why the gate runs the complete fast suite. Start these runs detached and let the next task work on something that does not use the same build directory; measure the wait per story. In one project three of six backend stories had defects that only the gate found, none that a per-task run would have found earlier; with about forty tasks, a suite after each would have added roughly an hour and a half.
- Write hand-over notes ("stumbling blocks") into the stage log for the next task or a resumed session: what was tried, what failed, what to avoid.

## Checklist
- [ ] Time, handovers and runs measured per task.
- [ ] Budget set; abort rule applied on double overrun.
- [ ] Red runs classified with evidence before fixes.
- [ ] Full run once per wave; partial runs per story.
- [ ] Tasks sized, findings bundled, "decide and implement".
- [ ] Expensive run classes assigned to the orchestrator; no task ends uncompiled or untested.
- [ ] Verification in tiers: evidence and compile per task, complete fast suite per story gate, infrastructure tests by risk, everything once per stage.
- [ ] Reviews only where risk demands them; one round.
- [ ] Deferred findings and out-of-scope observations revisited once at stage close; disposition recorded.
- [ ] Hand-over notes written to the stage log.

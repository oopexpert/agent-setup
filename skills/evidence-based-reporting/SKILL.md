---
name: evidence-based-reporting
description: "Use when an agent reports test runs, smoke runs, counter-tests or builds, or when an orchestrator accepts such reports from developers or reviewers: a run counts only with an output file and an exact result line, reports are checked against the evidence, claims of a real defect need proof, and the handover opens with what was not done."
---

# Evidence-Based Reporting

Reports of agents are claims. The evidence is the output file. Accept a result only when the evidence supports it.

## Rules for the one who reports
1. **A run counts only with an output file** and an exact result line in it (for example `Result: 12/12`, the build tool's summary, the test runner's totals). Write the output of every run that you will report into a file, and name the file in the report.
2. **State what was not built, not run or not checked first.** Open the report with it, then list the checks that ran, each with its result and its output file. Claim nothing that did not run.
3. **Counter-test results are part of the report** (see `counter-test-discipline`). A report without them is returned.
4. **Report the number of runs** against the allowed number. If the limit is exceeded, justify it.
5. **"Real defect" or "script error" needs evidence.** A claim that a red smoke step is a defect of the application, or of the script, requires browser evidence (screenshot, DOM state, a second tool). Without it the claim is not accepted; in one project such claims were wrong in three out of three cases.
6. **Do not weaken an assertion** or raise a time limit to get green; fix the cause.

## Rules for the one who accepts (orchestrator)
1. **Check reports against the files,** not against the wording. Use a script that prints only the decisive lines (test totals, build verdict, result line, failures) and the file's modification time; `references/result-lines.mjs` is an example. That keeps the check cheap enough to be done for every report.
2. A modification time older than the task, a missing result line or an incomplete output means the run did not happen as reported.
3. **Verify reviewer statements about the code** against the code before acting on them; sample at least those that would cause work. A considerable share can be wrong (for example a claimed gap that a central mechanism already closes). Plan only on confirmed claims and note the refuted ones.
4. **Search before declaring done:** for a rework of a script or a text, search for the old text, old selectors and old names and expect zero hits.
5. **Counting rules for limits:** a limit on runs (for example "at most three per task") holds only with an explicit rule of what counts as a run. Count only runs with an output file.
6. **Time stamps from the source,** never estimates: take commit times from the version control log and durations from the clock.
7. If evidence and report disagree, the evidence wins; record the disagreement in the stage log.

## Cross-check surprises
Verify a surprising result with a second, independent tool before reporting it. State that silently persists inside a tool session (for example headers kept by a scripting shell's web client) can fake a missing protection; a plain command-line client shows the true behavior.

## Reference
`references/result-lines.mjs` prints, per file, the last matching result lines (patterns for common build and test runners, plus a `Result:` line) and the file's modification time; it says explicitly when no result line exists. Adapt the patterns to the tools in use.

## Checklist
- [ ] Every reported run has an output file and an exact result line.
- [ ] Report opens with what was not built, run or checked.
- [ ] Counter-test results present.
- [ ] Orchestrator checked each report against its output file.
- [ ] Reviewer claims verified against the code before planning on them.
- [ ] "Real defect" claims carry browser evidence.
- [ ] Old text, selectors and names searched (zero hits) before "done".

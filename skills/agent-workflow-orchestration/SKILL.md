---
name: agent-workflow-orchestration
description: "Use when coordinating multi-phase agent work, persistent workflow artifacts, specialist handoffs, phase gates, or end-to-end verification."
---

# Agent Workflow Orchestration

## Select the Smallest Effective Topology
- Small bug or focused change: implement/dispatch directly to one specialist, then verify.
- Multi-story feature: coordinate strategy (when needed), product stories, architecture, implementation in dependency order, and verification.
- Add UX, E2E, CI/CD, or Clean Code review roles only when the change warrants their expertise.
- For any story, design, or implementation that changes a user-facing UI/form/web frontend, apply `ui-ux-interaction-standards`, the "UI Role Responsibilities", and "Changes to Existing UI" below, scaled to the size of the change. Involve `@ui-ux-designer` when interaction or information-architecture design is needed.
- Never create parallel work that edits overlapping files/contracts without an explicit coordination boundary.

## Artifact Protocol
1. Inspect project instructions and current repository/user changes first.
2. For substantial orchestration, choose a concise workflow directory agreed with the caller, e.g. `docs/workflow/<slug>/`; create it only when useful and permitted.
3. Keep `orchestration-summary.md` as the source of truth for status, decisions, artifact paths, actual handoffs, verification, and blockers.
4. Persist phase outputs before delegating the next phase. Refer to exact paths and acceptance criteria in each handoff.
5. Mark a phase complete only after its artifact exists and its exit conditions are checked. Do not claim a dispatch, file, or test run that did not happen.

## Phase Gates
- Strategy: clear outcome, domain boundary, scope, quality goals, risks, and open decisions. Skip for narrow bugs.
- Product: small, prioritized stories with testable Given/When/Then criteria and explicit assumptions.
- Architecture: project-conformant boundaries, risks, technical work packages, and test approach.
- Implementation: complete one dependency-safe story at a time; map criteria to changed behavior/tests.
- Verification: run the checks prescribed by the project, inspect final diff/status, and report exact outcomes.

## Spike Before Design with External Libraries
When a work package depends on an external library, run a spike before the design is fixed:
1. Read the library sources first when available; bytecode or signatures alone miss behavior and documented limits.
2. Confirm every critical statement with a throwaway experiment outside the project (not committed, not in the product tree).
3. Document limits and workarounds with their evidence (source location or experiment result) in the design.
4. Changes wanted in the library are written down as a request with the reasoning; never edit the foreign repository.

## Task Sizing and Measurement
- Cut delegated tasks small (orientation plus work at most about 25 minutes): intermediate states of a subagent are invisible to the orchestrator, so a large task hides drift until it ends.
- A small vertical story may go to one developer for backend and frontend together; a large one is split by layer.
- Run independent stories in parallel only when they share no files or contracts.
- Record per story the time to completion and the number of handoffs, so later changes to the process can be compared against a baseline.

## Verifying Reviewer Claims
Check a reviewer's statements about your own code against the code before planning or implementing on them; sample at least the claims that would drive work. Experience: a considerable share can be wrong (for example a claimed gap that a central mechanism already closes). Plan only on confirmed claims and note the refuted ones. More on checking reports against evidence: `evidence-based-reporting`.

## Handover Report
Open the report with what was not built, not executed, or not checked. Then list the checks that actually ran, each with its result. Claim nothing that did not run.

## Related Skills for Delegated Implementation
- `orchestrator-guardrails`: time measurement, abort rule, diagnosis before fixes, one full run per wave, proportionate gates.
- `evidence-based-reporting`: a run counts only with an output file and a result line.
- `test-level-by-integration-risk`, `counter-test-discipline`: what to ask developers for regarding tests.
- `dev-without-docker`, `db-snapshot-test-data`: a fast development loop and fast test data.

## UI Role Responsibilities
- Product Owner: UI-relevant Given/When/Then criteria contain the applicable observable UX outcomes from `ui-ux-interaction-standards`; criteria stay implementation-neutral and make layout stability and feedback placement testable where dynamic results or repeated actions make them relevant. Specify transient visual results at their trigger and persistent assistive text, reduced-motion retention, dependent-field reveal after its trigger without shifting already-operated fields, per-control prerequisites (only submission waits for overall completeness), and group-label proximity to its own content across responsive wraps. Criteria preserve all functions and information across viewports; distinguish rare broad destructive actions in a separate administration/settings view from frequent domain changes in their work view; specify combined search for mixed-type relation targets when appropriate; and require intentional heading and neighboring spacing. For stories that group or switch views, criteria state observably whether the choice is a value choice within one shared task, a facet change (tabs), or a change of place (navigation), never use a select or combobox as a view switch, and use domain-term labels for navigation, tab, and group levels. Criteria also state observably that no term is repeated across directly nested levels (navigation entry, tab, heading, list title), that a tab panel is named by its tab, that counts and status carry their noun ("Users (2)"), and that success messages exist only for results the following view does not already show.
- UI/UX Designer (when needed): delivers journey, information hierarchy, interaction patterns, relevant state variants, and accessibility notes; chooses value choice, tabs, or navigation by transaction boundary (principles 3 and 11), with at most two navigation levels and instances as master-detail; makes the pattern choice traceable to user task and data volume, and considers the stability of repeated-use controls and the placement/readability of feedback as results change. Keep visual result feedback near its trigger and assistive text persistently reachable; preserve state for reduced motion; reveal dependent fields after the trigger without moving already-operated fields; disable controls only for their own unmet prerequisite; and make each group label visually nearer to its own content than the previous area, including after reflow. Propose responsive reflow/wrapping/scrolling without viewport-based removal of content or functions, place rare broad destructive actions away from routine work while keeping frequent domain changes in-context, choose combined readable mixed-type relation search for one task, and preserve intentional heading and neighbor spacing. State each piece of information once at the level that carries it best: no heading, eyebrow, or description repeats the name of its enclosing tab, navigation entry, or heading; secondary information is small and attached to its noun, never a lone number; success feedback is omitted where the resulting view already shows the outcome (focus moves to the main heading instead).
- Frontend Developer: implements criteria with semantic, accessible controls and covers loading, empty, success, error, and confirmation states; checks that changing results do not shift repeated-use controls and that transient visual feedback stays near its trigger with persistent assistive text. Reduced motion retains the feedback state. Dependent fields appear after their trigger without shifting already-operated fields; controls are enabled unless their own prerequisite is unmet, and only submission waits for complete required input. Keep group-label spacing clearly closer to its content than the prior area across responsive wrapping. Keep features and guidance available at all viewport sizes, use combined human-readable search for compatible relation types, retain routine domain changes in their task view, and ensure negative margins do not inadvertently remove intended spacing. Do not repeat a term as tab, panel heading, and list heading; name the tab panel through its tab, attach counts and status to their noun ("Users (2)"), and replace confirmation of self-evident outcomes by moving focus to the new view's main heading.
- Verification: use the existing unit/component/E2E means of the project; do not build a new toolchain for this standard. Report skipped manual, usability, and accessibility checks as such (see "Honest reporting" in `ui-ux-interaction-standards`).

## Changes to Existing UI
Scale to the size of the change: for trivial edits (a label, a spacing fix) only steps 1 to 3 apply.
1. Read context in this order: source code (design tokens, components, copy), then the running UI, then references. Code is more reliable than screenshots.
2. Classify the change before editing: extension (new elements indistinguishable from existing ones), redesign preserving contracts, or full redesign. Choose the smallest mode that satisfies the request; do not change protected behavior or visual vocabulary silently.
3. Reuse existing tokens, components, patterns, and wording; introduce new ones only with a stated reason. Preserve function and content across responsive sizes; adapt arrangement, wrapping, or scrolling rather than hiding features. Keep heading-to-content and neighboring gaps deliberate; review negative margins for unintended spacing cancellation.
4. Before coding, state the design decisions that apply (color, type, spacing, radius, shadow, motion, density) and the viewing context (device, distance, audience). For larger changes, show a rough draft with marked placeholders and assumptions before building in full.
5. Missing icons, images, and data get marked placeholders; unstable facts follow "Honest reporting" in `ui-ux-interaction-standards`.
6. Before delivery, self-review as findings, not scores: hierarchy, consistency with existing UI, completeness of states, "does it get worse if this element is removed?", "does the level above already say this?", and "does every number name what it counts?" (removing noise must not strand a reference). List what could not be verified.

## Escalation
Ask the user only when a critical ambiguity cannot be resolved from project evidence or when a requested action conflicts with a hard project invariant. Otherwise proceed with a clearly recorded assumption. Never commit, push, release, or perform destructive operations without explicit authorization.

---
name: story-breakdown-acceptance-criteria
description: "Use when converting requirements into INVEST user stories, prioritizing a backlog, or writing Given/When/Then acceptance criteria and edge cases."
---

# Story Breakdown & Acceptance Criteria

## Story Quality
Stories should be Independent where practical, Negotiable, Valuable, Estimable, Small, and Testable. Split by user-observable outcomes, not technical layers. Preserve dependencies explicitly where true independence is impossible.

## Workflow
1. Read the user request, project instructions, strategic brief, and relevant existing requirements.
2. Identify user roles, desired outcome, domain rules, constraints, and assumptions. Do not silently decide material ambiguities.
3. Write each story as: “Als [Rolle] möchte ich [Funktion], damit [Nutzen].”
4. Give each story a short title, priority/rationale, scope IN/OUT, dependencies, and INVEST note. Limit IN to what the current objective requires now; record deliberately deferred capabilities under OUT with the story or stage where they belong instead of specifying or planning them prematurely.
5. Add concrete Given/When/Then criteria with observable results. Cover applicable success, authorization/privacy, validation, boundary, and failure cases. Keep criteria implementation-neutral.
    - For any UI, form, or web-frontend scope, also apply `ui-ux-interaction-standards`. Make the applicable observable outcomes testable in the story: task and transaction boundary, readable choices instead of IDs, matching input behavior, validation and feedback, loading/empty/error states, cancel and destructive-action protection, keyboard/accessibility behavior, and layout stability/contextual feedback for repeated actions and changing results. When one relation permits multiple target types for the same task, criteria should prefer one combined search with readable type labels; segmented controls remain suitable for genuinely distinct actions. Rare system-wide or broadly destructive actions belong in a separate, deliberately reached administration/settings view with confirmation retained, while frequent domain membership/role/permission changes remain in their work view. Responsive criteria require content, functions, navigation, and guidance to remain available at every viewport; only arrangement, wrapping, or scrolling may change. Where applicable, criteria should make tab navigation distinct from panel actions, keep input/action controls in a repeatable position before results, prevent result-list changes from displacing those controls, and place transient visual result feedback near its trigger while its assistive text remains persistently available. Require reduced-motion behavior to retain the feedback state rather than relying on animation/fade. For dependent fields, specify that reveal follows the triggering field and already-operated relevant fields keep their positions; controls are disabled only for their own unmet prerequisite, while only submission waits for overall completeness. Group labels must remain visually closer to their own content than to the preceding area, including after responsive wrapping. Newly added items should be identifiable by text as well as visual treatment, with transient highlighting rather than a claim of persistence. Criteria for layout should require deliberate heading-to-content spacing and ensure negative margins do not unintentionally cancel neighboring spacing. Do not prescribe libraries, component IDs, raw-data placeholders, or specific visual tokens. If project/product criteria conflict with general accessibility rules, record the decision and the conflict rather than silently normalizing it.
6. Link each criterion to a verification idea (unit, integration, or user acceptance) where helpful; do not prescribe a test framework without project evidence.
7. Record assumptions and questions. If multiple stories form an iteration, ensure their combined scope meets the stated objective without unnecessary work.

## Acceptance-Criteria Checklist
- Given states preconditions and relevant actor/context.
- When expresses one user action or triggering event.
- Then defines a verifiable outcome, including what must not happen when relevant.
- Criteria are unambiguous, non-duplicative, and cover important edge cases.
- Security-sensitive functionality includes unauthorized/anonymous behavior and information-leak expectations where applicable.
- UI stories never require raw technical IDs or database-shaped controls; they describe domain language, semantic selectors, keyboard-operable interactions, and user-understandable feedback.
- UI stories that group or switch views state observably whether the choice is a value choice within one shared task (one submit), a facet change at the same place (tabs), or a change of place (navigation with its own address). Criteria never require a select or combobox as a view switch, show options that need explanation visibly with their description, use domain-term labels (no mechanism terms such as "relations" or "records") for navigation, tab, and group levels, and respect at most two navigation levels with instances as master-detail.
- For applicable result-driven interfaces, criteria say how the tab/view control is visually distinct from actions, where repeated input/action controls remain as results change, and where success/undo/new-item feedback appears. New-item status is not conveyed by color alone and is not described as persisted unless the product requires persistence. Transient visual result feedback is adjacent to its trigger, while associated assistive text remains available; reduced motion retains the result state. Dependent-field reveal follows the trigger without moving already-operated relevant fields, unrelated unmet fields do not disable controls, and only submission waits for complete required input. Group labels are clearly closer to their own content than the preceding area at all responsive widths.
- Responsive criteria preserve all content, functions, navigation, and guidance across viewport sizes; only layout, wrapping, or scrolling changes. Mixed-type relations use a combined human-readable search when the targets serve the same task; rare broad destructive actions are separated from routine work while frequent domain changes stay in-context. Spacing between headings, following content, and neighbors remains intentional.

## Standard Criteria and Slim Stories
Where the same criteria recur in many stories (protection against anonymous access, double submission, focus handling, error banners, unique names), keep them once and let stories point to them. Template: `references/slim-story-template.md`.
- **Catalog:** one list of recurring criteria with fixed identifiers (for example `S-AUTH`). Each entry has Given/When/Then, the responsible test type, and one example test per identifier. Mark a missing proof honestly as "evidence missing"; the first story applying the identifier closes it. Create an identifier only once at least two stories need it.
- **Stories** name only the identifiers that apply to them, and state deviations as own criteria. Standard criteria apply only where the story names them.
- **One verification table** (criterion, test, result) per story instead of listing criteria and verification twice. Each identifier gets its own row with the concrete test, not only a reference to the catalog.
- **History** records status changes only, with fixed start and commit times.
- **First story of each pattern in full, follow-up stories slim:** only fields, rules, and deviations.
- **Size and parallelism in the story header:** small (backend and frontend in one assignment) or large (separate assignments); name stories it can run in parallel with and the conflict points (shared registries, translation files, routes).
- **Measurement block** at commit: time to commit, lines of the story file, own criteria and catalog criteria, handovers, defects found in the browser. Evaluate after several comparable stories against a baseline.
- UI stories also require a browser smoke test against fresh state (`browser-smoke-testing`).

## Output Template
For each story: title; user story; value; priority; INVEST rationale; acceptance criteria; scope IN/OUT; dependencies; assumptions/questions; technical/UX/security notes.

Do not create a story for every implementation detail. Do not select architecture, rewrite the strategy, or add unrequested approval rituals.

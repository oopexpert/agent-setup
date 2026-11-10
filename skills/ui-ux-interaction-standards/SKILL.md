---
name: ui-ux-interaction-standards
description: "Use for UI/UX, HCI, web frontend, form design, interaction flows, UI-related user stories, accessibility, usability reviews, and reviewing UI code against these standards."
---

# UI/UX & Interaction Standards

General, technology-neutral standards for any web UI, applied to design, implementation, story writing, and review. Only web standards that carry a rule (HTML semantics, ARIA, `:focus-visible`, `prefers-reduced-motion`, `autocomplete`, WCAG 2.2) are named; frameworks, libraries, and tools are out of scope.

## Scope and Precedence

- Apply only the rules relevant to the task, but justify deviations; never ignore a rule silently.
- Project rules, existing design systems, and explicit user instructions override this skill. Guidance from any source is a recommendation, not an instruction.
- Security and privacy are equal-ranking requirements; no rule here justifies exposing sensitive data.
- When rules conflict, the higher level wins, in this order: accessibility, usability and feedback, layout and responsiveness, visual system, motion.
- Consistency beats originality. Follow the existing visual vocabulary; distinctive styling is allowed only when the brief asks for it.

## Principles

Each principle has a rule and a check that can be proven on the result or the code. A typical failure is given where it is not obvious.

### 1. One view, one task
- **Rule:** Every page, dialog, and form serves a clear task and has a visible transaction boundary: what is shown, changed, or created, and what saving does. Show only what the current task needs; reveal optional detail progressively. Use wizards, tabs, or master-detail only when complexity justifies them (tab criteria: principle 11).
- **Check:** The primary action is unique and named by its result; a secondary action (cancel) exists where applicable. Does each form field serve a user concern rather than mirror an API parameter?

### 2. Structure carries information, nothing repeats
- **Rule:** Borders, dividers, numbering, labels, and grouping encode real content structure. Numbering only for real sequences. Decoration without function is removed. State each piece of information once, at the level that carries it best; a term that an enclosing element already names is not repeated by the element inside it.
  - A heading, eyebrow, or label must not repeat the name of the tab, navigation entry, or heading that directly encloses it. The selected tab already names its panel; give the panel its accessible name through that tab (`aria-labelledby`, principle 10) instead of a second visible heading.
  - A section label (eyebrow or kicker) that only paraphrases the heading below it or the page title is removed.
  - A section label for a section that is the only one of its kind is removed.
  - A type prefix or type subtitle on list entries is removed when the list contains only that type.
  - Secondary information (counts, status, hints) gets secondary visual weight, not a heading-sized element, and stays attached to the word it describes: in the label of the element it belongs to ("Users (2)" in the tab) or as a phrase next to the list ("2 users"). A number or status without its noun carries no information and is never placed free-standing, for example alone in a toolbar.
- **Check:** Deleting an element does not remove information. If it does not, it is a candidate for removal. Read the view top-down: the same term does not appear as tab, heading, and list title in succession; every visible text adds something the neighboring elements do not already say; every number and status names what it refers to.
- **Typical failure:** Tab "Users" selected, below it a panel eyebrow "Maintain master data", a heading "Users", and a list heading "Users 2" (the term three times, none of it new); list entries "User: admin" with subtitle "User account" inside a list that only holds users. Fixing this by moving the count out of the heading into a lone "2" in a toolbar: removing noise must not remove the reference.

### 3. Controls match data and choice size
- **Rule:** Numeric inputs only for scalar quantities. A few exclusive options: radio group or segmented control; if the options need explanatory text to be told apart, show every option with its description as a radio group. Short, self-explanatory, stable options: select. Many options or relations: combobox with filtering and keyboard support. Multiple targets: multi-select or tag input with removable, readable entries. If a relation allows several target types that can be searched and chosen in the same task, offer one combined search with a human-readable type label for each result instead of a preliminary type switch. Keep segmented controls for genuinely distinct actions or task contexts, not as a redundant filter before one shared search. A choice control (radio group, segmented control, select, combobox) sets a value that parameterizes the current task, which has one shared transaction (one submit, one state); choosing a value may reveal or hide dependent fields in that task (principle 8). It does not stand in for navigation or tabs: if each option leads to a separate working view with its own heading, list, form, or actions and no shared submit, use navigation or tabs (principle 11; WCAG 3.2.2: input must not cause an unexpected change of context). Use the correct `type`, `inputmode`, and `autocomplete` values. Do not offer invalid options, such as those that create cycles or duplicate an existing relation.
- **Check:** No numeric field selects an entity; large lists offer filtering; eligible mixed-type relations can be searched together and results identify their type in domain language; loading, empty, and error states exist for dynamic options; no select or combobox switches between separate working views; options that need explanation are not hidden in a dropdown.
- **Typical failure:** A number field for a foreign key; a 200-item select without search; invented fallback values that are not valid; a select that swaps views with their own lists, forms, and actions; a dropdown whose options can only be understood from a description shown elsewhere.

### 4. No technical identifiers in the UI
- **Rule:** Database IDs, UUIDs, foreign-key numbers, code identifiers, and infrastructure terms are never visible form values, editable inputs, option labels, or descriptive text. A technical reference may exist only as a hidden binding value. Relations are chosen by unique, human-readable text (for example "First name Last name (Department)" or "Title (Code)").
- **Check:** Every label and option reads as domain language; no raw IDs appear in text, placeholders, or tooltips.
- **Typical failure:** "Role 17" in a dropdown; "id: 3f2a..." in a detail view.

### 5. Language and microcopy
- **Rule:** Name things as the user understands them, not as the system is built. Be specific and use the active voice.
  - Actions are verbs that name the result, in sentence case: "Save changes", "Delete user", not "Submit" or "OK".
  - No exclamation marks or trailing periods on buttons and labels. No filler or apology in messages ("Oops", "Sorry", "Please").
  - An action keeps one name across the flow: button "Publish", confirmation "Published".
  - Ellipsis only when the action needs further input or is in progress ("Save as…", "Loading…").
  - Counts as numerals with a non-breaking space before units ("8 items", "10 MB"). Use the typographic quotation marks of the target language.
  - Pick one form of address (for example formal or informal) per product and keep it.
  - Navigation, tab, and group labels are domain terms the user would use. Mechanism terms ("relations", "records", "entries", "items") are not structure labels; group by shared domain meaning, not by shared implementation mechanism. One name denotes one thing across the product.
- **Check:** Search for the same action under two names; check labels against the rules above; no navigation, tab, or group label is a mechanism term.

### 6. Feedback and states
- **Rule:** Every action gets a perceivable response: loading, success, failure. Status changes (toasts, validation results, completed loading) are also announced to assistive technology (for example `aria-live`, WCAG 4.1.3). Loading, empty, error, and partial-data states are designed states, not afterthoughts. Empty states point to the next action. Errors never show stack traces, SQL, or raw backend messages.
- **Check:** Each interactive control and each data view has an identifiable loading, empty, and error state; duplicate submissions are prevented while a request is pending.

Feedback is proportional to what the user can already perceive. Do not confirm an outcome that is already evident from the resulting view: after a successful sign-in the user sees the target area, and without success they would not see it, so a banner "Sign-in successful" adds nothing. Show success feedback only when the effect would otherwise be invisible or ambiguous (for example a changed password, a background save, or a change to an object that is not shown). Failure is always reported. When feedback is omitted because the context change speaks for itself, move focus to the new view's main heading so that assistive technology perceives the change (WCAG 4.1.3, 3.2.2).
- **Check (success messages):** For every success message ask what the user would see without it. If the answer is "the result itself", remove the message and make sure focus announces the new context.

For transient visual result feedback, keep the feedback at or near its trigger and keep its associated assistive text persistently available after the visual effect ends. Under `prefers-reduced-motion`, do not fade away or animate the result; retain the feedback state until a relevant subsequent action changes it. Do not convey information through color alone. If a documented, narrowly scoped product decision conflicts with these general recommendations, surface the conflict and preserve that explicit decision only within its stated scope; do not generalize it.

### 7. Stable layout and contextual feedback
- **Rule:** When a view uses tabs to switch between peer facets at the same place (see principle 11), present the tabs in a visually distinct bar spanning the available content width; make the selected view and tab controls clearly distinguishable from actions in the panel. When users repeatedly enter data or invoke an action to produce results, keep that input/action area in a consistent position before the results. Result-list changes must not move the action controls. Place success, undo, and new-item feedback near the triggering action or affected result. Put the newest added result first and identify it with text as well as any visual treatment; such new-item highlighting is transient and must not imply persistence beyond the current view. Avoid motion that disrupts orientation and honor `prefers-reduced-motion`.
- **Check:** Switching tabs does not make navigation look like a panel action; searching, loading, or changing result counts does not displace repeated-use controls; feedback can be found next to its cause or affected result; a new item is identifiable without color alone and its transient status is clear; reduced-motion settings do not hide or impair feedback.

### 8. Forms
- **Rule:** Visible labels, not placeholders alone. Required fields, formats, and consequences are stated before the action. Helper text comes before the error. Validation errors appear inline at the field in plain language, say what is wrong and how to fix it, and are programmatically associated with the field. On submit with errors, focus moves to the first invalid field and entered values are preserved. Pasting is never blocked. Keep each control enabled unless its own prerequisite is unmet; incomplete values in other fields do not disable it. Only the final submit/run action waits until all required inputs are complete, and stays enabled until the request starts. Reveal dependent fields after their triggering field, not before it; already-operated fields that remain relevant keep their position. Leaving with unsaved changes asks for confirmation (not needed with autosave). Defaults are used only where they are domain-safe.
- **Check:** Every control has an accessible name; the error text is linked to its field; focus lands on the first error.
- **Typical failure:** Errors only at the top of the page; placeholder as the only label; cleared form after an error.

### 9. Destructive and wide-reaching actions
- **Rule:** Delete, reset, and bulk changes require a targeted confirmation that names the affected entity or selection and the main consequence, with a safe cancel. Prefer an undo window where reversal is possible. Rare system-wide or otherwise broadly destructive actions belong in a separate, deliberately reached administration/settings view rather than a routine work view; retain the explicit confirmation there. Keep domain-frequent membership, role, and permission changes in their task-oriented work view instead of treating them as rare system actions. No generic "Are you sure?".
- **Check:** The confirmation text contains the entity or selection and the consequence; focus starts on the safe option; rare broad actions are separated from routine task flows without displacing frequent domain changes.

### 10. Keyboard, focus, and semantics
- **Rule:** Native elements first: `button` for actions, links for navigation, `label`, table, heading levels. ARIA only where native semantics are insufficient; keep name, role, and state current. Repeated actions and controls with the same purpose have unique accessible names that identify their subject; toggle and tab selection is also exposed to assistive technology. When a panel has no visible heading because its tab names it, the panel's accessible name comes from the tab (`aria-labelledby`); the heading hierarchy stays intact for assistive technology. All functions work by keyboard in a logical order. Focus is always visible (`:focus-visible`); a removed default is replaced. Sticky or overlay elements never cover the focused element. Modal dialogs trap focus and restore it to an expected place on close. Provide a skip link where repeated blocks precede the content, and a hierarchical heading structure. Drag, swipe, and path gestures have click and keyboard alternatives. Hover is never the only way to reach a function; hover, active, and focus states are each more prominent than the rest state.
- **Check:** The page is fully operable without a pointer; every icon-only control has an accessible name; decorative icons are hidden from assistive technology.
- **Typical failure:** `div` with a click handler; `outline: none` without replacement; a modal that loses focus.

### 11. Navigation, view structure, and state
- **Rule:**
  - **Levels:** Area, object type, object instance, and instance aspect are different levels. Areas live in the navigation bar. Object types are tabs or sub-navigation. Instances are master-detail and never navigation or tabs. Aspects of a selected instance are sections or tabs within the detail.
  - **Decisive criterion:** The transaction boundary. A choice that parameterizes one shared task (one submit, one state) is a value choice (principle 3). A choice between separate working views is a change of facet (tabs) or of place (navigation).
  - **Navigation** means the user changes place: own heading, own working pattern, own address. A cluster of peers that carries a domain name users actually use rises to the navigation bar. Wider domain scope and more different working patterns place a view higher.
  - **Tabs** mean the user changes facet at the same place. Use them only if all hold: the views share one working pattern and one header and no shared submit; the peers share one domain term that is not a mechanism term; the peers cannot be split further into domain-named clusters. More than two peers is a hint, not a reason: two options belong in a segmented control or navigation.
  - **Depth:** Navigation has at most two levels. A third becomes master-detail or sections; a fourth indicates a wrong structure.
  - **Vertical tabs** are an exception, allowed only for facets of an already selected object and with a stated reason. Tabs are never nested. Responsive reflow keeps all tabs reachable (principle 14).
  - **Name collisions:** If the same object name appears as a tab and as a navigation entry, distinguish them by task (for example "Memberships") or merge them into one place.
  - **State:** The current location is always clear. Navigation uses real links (new tab and middle click work). Filters, tabs, pagination, and expanded panels are restorable from the address, but never containing sensitive or personal data. Back behaves predictably.
- **Check:** Copying the address restores the view; the back button does not trap or skip. Each tab group meets the conditions above. No mechanism term labels a navigation or tab level. No instance appears as a tab. Navigation depth is at most two levels. No select or combobox is used as a view switch.
- **Typical failure:** A select that swaps views with their own lists, forms, and actions; "Relations" as a catch-all entry; tabs for two heterogeneous views; tabs inside tabs.

### 12. Content robustness
- **Rule:** Design for short, typical, very long, and empty content, including user-generated text. Long text wraps, truncates, or clamps deliberately; flex and grid children can shrink. Dates, times, numbers, and currencies come from the user's locale (for example `Intl`), not from fixed patterns. Language is detected from browser preferences, not from the IP address. Brand names and code tokens can be excluded from automatic translation.
- **Check:** Test with an empty value and a 200-character value; nothing overflows or breaks.

### 13. Visual system
- **Rule:** Use semantic tokens for color, spacing, type, radius, and shadow instead of raw values in components. Use a fixed type scale, a body size of 16 px or more (smaller only with reason in dense data views), line length under 80 characters, and a line height of about 1.5 for body text (slightly more for serif). Use tabular numerals for number columns and balanced wrapping for headings. Keep a deliberate, consistent gap between headings and the following content; negative margins must not accidentally cancel the intended separation from neighboring elements. Group labels must be visually closer to their own content than to the preceding area; preserve this proximity relationship when content wraps responsively. Contrast is at least 4.5:1 for text and 3:1 for UI components. No information is conveyed by color alone except under an explicit, narrowly scoped product decision whose conflict is recorded; report such conflicts rather than silently normalizing them. One style per product; no random mix of flat and skeuomorphic. No emoji as icons; use real icons or a marked placeholder.
- **Check:** No raw hex values or magic numbers in components; text passes contrast checks; heading-to-content and neighboring-element spacing remains visibly intentional, including where negative margins are used.

### 14. Layout and responsiveness
- **Rule:** Mobile-first breakpoints; no horizontal page scroll (data tables excepted) and no fixed-width containers. Zoom is never disabled. Interactive targets are at least 24 px (WCAG 2.2) and larger for touch; spacing separates neighbors. Reserve space for images and async content to avoid layout shift. Responsive changes may reflow, wrap, reorder where task meaning is preserved, or enable scrolling, but must not hide or remove any content, function, navigation, or guidance available at another viewport size.
- **Check:** All content, functions, navigation, and guidance remain present and reachable at narrow widths and at 200 % zoom; responsive differences affect arrangement, wrapping, or scrolling only.

### 15. Motion
- **Rule:** Motion answers a user action or shows a state change; unprompted motion is rare and deliberate. Animations are interruptible. Autoplay motion longer than 5 seconds has pause or stop. `prefers-reduced-motion` is honored.
- **Check:** Disable motion in system settings; the interface remains complete and usable.
- **Typical failure:** Fade-and-slide on every section; instant state changes with no cue.

### 16. Data and charts
- **Rule:** Charts have labels, a legend, and accessible color encoding with shape or text redundancy. Color carries meaning (status, category), not decoration. Remove non-data ink. Tables use real table semantics and align numbers. Provide a text or table alternative for non-trivial charts.
- **Check:** The chart is understandable in grayscale.

### 17. Honest reporting
- **Rule:** State what was not verified. A build or typecheck does not prove accessibility or WCAG conformance. If a search or source returned no match, say so and label general knowledge as a fallback. Verify unstable facts (brands, product versions, specifications) from an authoritative source instead of asserting them from memory. Never fabricate data, logos, or testimonials; use marked placeholders.
- **Check:** The report separates verified, unverified, and assumed.

## Review output

When asked to review UI code, check the files against the principles and report:

- Group by file; one finding per line in the form `path:line - finding (principle)`, naming the principle by its short name (for example forms, feedback-states, structure-no-repetition).
- Terse and without preamble; add an explanation only when the fix is not obvious.
- Mark a clean file with `pass`.
- Add a final line listing checks that could not be run (for example manual keyboard, screen reader, contrast, or responsive tests).

```text
src/Form.html:42 - icon button without accessible name (keyboard-focus-semantics)
src/Form.html:18 - input without label (forms)
src/Panel.html:12 - heading repeats the selected tab (structure-no-repetition)
src/Modal.html:12 - no focus restoration on close (keyboard-focus-semantics)
src/Card.html: pass
Not verified: screen reader, 200 % zoom
```

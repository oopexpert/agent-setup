---
name: browser-smoke-testing
description: "Use when a story or change touches a web UI and needs a smoke test in a real browser: defect classes component tests miss (focus loss, focus after navigation, cookie/protection interplay, stylesheet order, session expiry), real pointer events, fresh state per run, a repeatable checked-in script with exit code, cleanup, a counter-test proving the script can fail, and honest limits of automation."
---

# Browser Smoke Testing

A smoke test drives the real application in a real browser along its central user journey. It complements unit and component tests; it does not replace them.

## Why
Component tests run in a simulated DOM. Only a real browser shows:
- **Focus loss:** an element disabled during a request loses focus in a real browser, so focus falls back to the document.
- **Focus after navigation:** focus stays on the document instead of the new page's main heading.
- **Interplay of cookies and protection mechanisms** (request-forgery tokens, origin checks, cookie attributes) across real requests.
- **Stylesheet order** and rendering effects (visibility, overlap, contrast of the actually applied style).
- **Session expiry:** a stale session cookie combined with the next login attempt.

## Rules
1. **Real pointer events.** Dispatch pointer events at the element's coordinates via the browser automation protocol (move, press, release), never programmatic `click()`. Type text through real input events. Scroll the target into view first.
2. **Fresh, reproducible state before every run.** Reset persistence (recreate the stack with its data volume), because runs change state such as passwords. A second run against used state fails for the wrong reason.
3. **No secrets in the repository.** Take credentials from the environment, generate new ones randomly per run, never print them and never put them into URLs or logs.
4. **A repeatable, checked-in script, not a one-off log.** One named step per check, explicit assertions that throw with a reason, one line `OK`/`FAIL` per step with duration, exit code `0` (all passed), `1` (assertion failed), `2` (configuration missing). Only dependencies the project already has.
5. **Poll with a time limit, never fixed pauses.** Wait for a condition (path, element, focus) with a timeout and a named description; a timeout fails the step with that description.
6. **Clean up in `finally`.** Stop browser and helper processes, remove the temporary browser profile, delete created test data (also after a failed run, best effort, with a notice if it fails). Never leave long-running processes in the foreground of an automated session.
7. **Test data with a unique suffix** (time plus random), so reruns and parallel runs do not collide.
8. **Never weaken an assertion to make a step pass.** Query the actual focus, title, and text; a deviation is a finding.

## Checkpoints (journey)
- **Protection without login:** a protected address redirects to login and keeps the return target; after logout a direct call stays protected.
- **Field errors:** invalid input shows the message at the field, linked to it, and focus is on the **first invalid field**.
- **Focus after a failed action** (wrong credentials, server error, duplicate name): focus stays inside the form (field or trigger), never on the document.
- **Focus after navigation:** focus on the single main heading and the document title names the new page.
- **Dialogs:** initial focus on the safe action, Escape closes, focus returns to the trigger, confirmation performs the action.
- **Logout and direct call** of a protected address.
- Where a story needs it: forced network or server failure, expired session, a second browser context for deleted objects.

## Counter-test (mandatory once per script and after larger changes)
On a **copy** of the project, build a deliberate defect the script is supposed to catch (for example disabling input fields while the request runs, so focus is lost). The script must go red on exactly the affected step. If it stays green, it may be tautological; fix the script, not the expectation. Never commit the defect. Details: `counter-test-discipline`.

## Cross-check surprising findings
Verify a surprising finding with a second, independent tool before reporting it. Example: state that silently persists between requests inside a scripting session (such as headers kept by a shell's web client) can fake "protection missing"; a plain command-line HTTP client shows the true behavior.

## Per story
Extend the existing script by one named section for the new behavior instead of writing a new script. During development run only that section against a restored data snapshot (`db-snapshot-test-data`, `dev-without-docker`); before the wave ends run the full script against a fresh stack, report the result per step, and list each defect found in the browser in the story. Script craft rules (waiting, sections, sporadic failures, decomposition): `smoke-script-engineering`.

## Limits (state honestly)
Not automatically verifiable: screen reader output, zoom and text scaling, real devices and touch input, other browsers and engines, perceived contrast on a screen. Report these as not verified or hand them to a human once per stage; do not claim them as passed.

## Checklist
- [ ] Real pointer events at element coordinates; no programmatic `click()`.
- [ ] Fresh state before the run; run is reproducible.
- [ ] No secrets in files, output, or URLs.
- [ ] Checked-in script with named steps, assertions, exit codes.
- [ ] Polling with time limit; no fixed pauses.
- [ ] Cleanup in `finally`: processes, profile, test data.
- [ ] Focus checked after failed actions, after navigation, and in dialogs.
- [ ] Counter-test with a deliberate defect turned the script red.
- [ ] Surprising findings cross-checked with a second tool.
- [ ] Unverifiable points listed as such.

---
name: test-level-by-integration-risk
description: "Use when deciding on which level a test belongs (unit, in-process slice with fakes, real infrastructure, real browser), when a test suite is slow because most tests start containers or servers, or when reviewing whether an integration test is justified. Puts every check on the cheapest level that can still prove it."
---

# Test Level by Integration Risk

Choose the level of a test by the integration risk it covers, not by habit or by the wording of an acceptance criterion. A criterion that says "must be tested" does not say "must be an integration test".

## Why
A suite where every criterion became an integration test with real infrastructure was measured at roughly 98 % of test time for about one third of the tests, while the fast tests of the same suite took seconds. A single story then cost more than an hour, mostly waiting. Most of what those slow tests proved could have been proven with fakes.

## Levels
| Level | What runs | Needs infrastructure | Proves |
|---|---|---|---|
| T1 Unit | One class or function, fakes for collaborators | no | Rules, calculations, state transitions, validation |
| T2 Slice | The real application wiring and the real HTTP/transport layer in-process, with fakes for persistence and external systems | no | Status codes, error shapes, authorization decisions, request/response mapping, check order, encoding |
| T3 Integration | Real infrastructure (database, message broker, security library with its own storage) | yes | Only the contact with that infrastructure: migrations, queries, transactions, constraints, adapters, real startup |
| T4 Browser | A real browser against the running application | yes (whole stack) | Defect classes a simulated DOM misses; see `browser-smoke-testing` |

Everything a fake can prove belongs on T1 or T2.

## The test question
Before writing or keeping a T3 test, ask: **would a fake repository with fake permissions prove the same?** If yes, move the test down. If no, state the integration risk in one sentence (in the test class documentation) so a reviewer can check the justification.

## Never T3
- Status codes and error response shapes.
- "Non-admin is rejected", missing request-forgery token, missing session.
- Naming and validation rules, URL encoding, order of checks.
- Anything that is a pure decision of application code.

## Shape of T3 tests
- Justified only by real infrastructure risk: migrations, persistence adapters, security adapters, startup wiring against the real store, concurrency on real transactions.
- One isolated database (or schema) per test class, unique data per test; never one application instance per scenario.
- At most one new integration class per story, few methods, each short (a budget in seconds per method makes slow ones visible).
- A class that needs no infrastructure is not named like an integration test.
- Share one container per test process and reset fakes between tests, instead of starting one per class. Measured effect in one suite: server tests from 138 s to 33 s.
- Use a fast stand-in for deliberately slow production components (for example password hashing) in tests that are not about that component.
- **A contract test that runs against several implementations of a store (fake and real) sets up its precondition through the seam each implementation reads, and asserts the precondition inside the test.** Otherwise the real-store run silently tests another state: in one project the old state was created only in the in-memory implementation, so the migration under test never ran against the real database, and the test was red only in the first real run. Run the real-store tests yourself when rights, bootstrap or migration code changed; the fake being green says nothing about them.

## Tags and runs
- Tag tests by cost: for example `integration` (real infrastructure), `server` (starts a server but no infrastructure), `startup` (wiring and bootstrap).
- During work run only the affected tests (a single class or a tag).
- Before a story is committed: the complete fast suite, plus only the new or changed integration classes.
- The complete integration run happens once per stage or wave, or when migrations, persistence or security adapters changed.
- Wiring and startup tests run only when the diff touches bootstrap, dependency wiring or build configuration.

## Gates proportionate to risk
- Small, low-risk stories get one developer assignment, no independent review and a time budget.
- Independent review only for the first story of a pattern or for new contact with rights, security, sessions, migrations or concurrency.
- A defect found late is evidence the level was wrong; move the test, do not add another one on top.

## Measure first
Measure test time per level before reorganizing (count and duration per tag). Decide from the numbers, and measure again after the change. Hypotheses about where time goes were discarded by measurement more than once.

## Checklist
- [ ] Every new test sits on the cheapest level that can prove the criterion.
- [ ] Each T3 test passed the fake question and states its integration risk.
- [ ] No status code, error shape or rule check as T3.
- [ ] At most one new T3 class per story; shared container; unique data per test.
- [ ] Tags exist; targeted runs during work, full integration run per stage.
- [ ] Test time per level was measured, not guessed.

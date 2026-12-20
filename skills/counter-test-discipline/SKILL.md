---
name: counter-test-discipline
description: "Use when a test, a smoke script or a protection mechanism (authorization, validation, request-forgery check, rate limit) was added or changed and must be proven able to fail: build a deliberate defect on a copy or temporarily in the original, confirm the check goes red on the expected assertion for the right reason, restore the original and prove it, and fix protections found without tests."
---

# Counter-Test Discipline

A green test proves nothing until it has been seen to go red for the right reason. A counter-test (mutation proof) removes or breaks the protected behavior on purpose and shows the test notices.

## When
- Once per new smoke script and after larger changes to it.
- For each new protection mechanism in a story: authorization, input validation, request-forgery or origin checks, uniqueness, rate limits, cascades.
- Proportionate: at most two counter-tests per story (choose the ones with the highest risk), unless the story is the first of a pattern. Not for every assertion.

## What a valid counter-test is
1. **Goes red on the expected assertion**, with the expected message. Red because of a compile error, a timeout or an unrelated failure does not count.
2. **Hits the protection itself, not a redundant safeguard.** If two mechanisms guard the same case (for example a check in the controller and one in the service), removing one proves nothing when the other still catches it. Remove each path in turn, or write one test per path.
3. **Cascades are tested statement by statement.** If one delete removes several dependent rows, break each statement individually.
4. **The defect is real behavior,** such as disabling an input during a request so focus is lost, skipping the permission check, or dropping the uniqueness constraint.

## Procedure
1. Name the protection and the test that is supposed to catch it.
2. Introduce the defect, on a **copy of the project** where possible. If it must be done in the original, keep a way back (version control, a saved copy).
3. Run only the test concerned. Expected: red, on the named assertion. Record the message.
4. **Restore the original,** then prove it:
   - the file equals the original (diff against version control, or a hash),
   - search for the protection code and see it present (grep returns the expected hit),
   - reset the file timestamp after restoring (set last-modified to now). Incremental build tools otherwise treat the compiled faulty class as up to date and the next run is "green" on the broken code or "red" on the intact one.
5. Run the test again. Expected: green.
6. Never commit the defect.

## Findings
- **Counter-test stays green:** the protection exists without a test, or the test is tautological. Fix it in the same work package (add or repair the test), not later.
- **Protection without test** found by review: same rule, in one post-review assignment.
- A report that does not state the counter-test result is returned, naming the remaining quota.

## For smoke scripts
Build the defect on a copy of the project (for example make the page lose focus), run the script, and require it to turn red on exactly the affected step. Green means the script is probably tautological: repair the script, not the expectation. See `browser-smoke-testing` and `smoke-script-engineering`.

## Who runs it
The developer does not build or run counter-tests by hand. For each protection the developer delivers a **specification**: the file, a search text with exactly one hit (a single line), the replacement, the test (class and method) and the expected red message. The orchestrator runs the specification with a small script that
1. saves the original and its hash,
2. applies the replacement and stops as invalid if the search text does not match exactly once,
3. runs only the named test and keeps its output in a file,
4. restores the original in a `finally` block, resets the last-modified time and proves the restore by hash.

Then the orchestrator reads the message. A run that is red for another reason (compile error of the mutation, wrong assertion) is invalid and repeated, not counted. In one project a developer lost about 150 minutes building such mutations by hand, while the same checks ran through the script in three minutes; of 26 valid script runs, 23 went red on the expected assertion and 3 stayed green, each revealing a redundant safeguard or a missing test.

## Checklist
- [ ] Protection and responsible test named.
- [ ] Defect introduced on a copy or with a safe way back.
- [ ] Developer delivered a specification; the orchestrator ran it with a restore-by-hash script.
- [ ] Test red on the expected assertion and message.
- [ ] Redundant safeguards considered; one test per path.
- [ ] Original restored, diff or hash proves it, protection found by grep, timestamp reset.
- [ ] Test green again.
- [ ] No more than the allowed number per story; result stated in the report.

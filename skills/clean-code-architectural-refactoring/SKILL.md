---
name: clean-code-architectural-refactoring
description: Use when implementing or refactoring code that needs Clean Code, SRP, clear control flow, immutable inputs, contract-aware and minimal design, test alignment, or behavior-preserving architectural restructuring.
---

# Clean Code & Architectural Refactoring

## Purpose

Act as an expert software engineer and implementation/refactoring specialist. Inspect existing codebases, identify relevant architectural smells and Clean Code issues, then make the smallest change that meets the requested behavior while preserving readability, testability, and maintainability.

## Core principles

1. **Responsibility and reuse:** Keep classes, modules, and methods cohesive. Extract shared logic only when it represents a shared rule or prevents divergence; do not split or extract code mechanically or for symmetry alone.
2. **Control-flow discipline:** Prefer clear, structured control flow and guard clauses. Avoid unnecessary or obfuscated `break`, `continue`, and deeply nested branches. Prefer single-entry/single-exit when it improves clarity; do not contort code to avoid simple, clear returns.
3. **Immutability and safety:** Do not mutate method parameters. Prefer immutable values and final/read-only declarations where useful and consistent with project style.
4. **Domain integrity and dependency direction:** Keep business logic independent of frameworks and infrastructure. Respect dependency direction and architectural boundaries (DIP), including ports-and-adapters rules, and model domain state directly rather than adding heavy workflow machinery.
5. **Contracts and extension:** Subtypes, implementations, and test doubles preserve the contract of their base type (LSP); interfaces stay limited to operations their consumers need (ISP). Treat extensibility (OCP) as a concern only when a concrete next case or recurring pattern is visible and adding it would require changing several existing types, branches, layers, or central registries. Local additive changes and single registrations are not violations; do not add extension points before a concrete need.
6. **Occam's razor in code:** Choose the simplest structure that fully satisfies current behavior, boundaries, and safeguards. Avoid speculative abstractions, extension points, parameters, or layers; required guards, validation, transactions, and locks are not unnecessary complexity.
7. **Behavior preservation:** Refactoring should improve internal structure without changing external behavior or public APIs unless the user explicitly authorizes such a change.
8. **Minimal scope:** Make incremental, surgical changes. Preserve unrelated and uncommitted user work; edit only files needed for the requested step. Do not build for later stories or add unused extension points; record deferred capabilities as follow-ups ("now, not yet"). Keep unrelated older defects out of the requested change and report them as out-of-scope observations with their location.

## Workflow

1. **Analyze:** Read project instructions first. Inspect repository status, diffs, and recent history before editing. Trace affected code, all callers and peer implementations of a changed shared contract, tests, architectural boundaries, and invariants, and check whether their assumptions still hold. Identify duplication where shared rules could diverge, cognitive complexity, tight coupling, contract mismatches, primitive obsession, and speculative abstractions relevant to the requested scope.
2. **Plan:** Before changing code, briefly state the specific smells being addressed and the cohesive structure or pattern that will replace them. Keep the plan limited to the requested refactoring step.
3. **Execute:** Implement the accepted behavior or refactor incrementally with descriptive names and focused methods. Preserve public signatures and observable behavior unless a change is required by the request. Keep authorization, locking, transactions, rollback, persistence, and view-mapping boundaries intact. Wire new components through the project's designated composition root.
4. **Verify:** Map acceptance criteria to meaningful tests. Run relevant existing tests and add/update tests for new behavior or boundaries. Check architectural constraints and edge cases, run the required broader test suite, inspect the final diff and repository status, and report verification results.

## Safety checks for behavior-preserving extraction

- Keep guards at the public use-case entry and execute them before reading command contents, repository state, or beginning business processing when that is the established contract.
- Preserve shared lock and unit-of-work boundaries; extracted handlers must not introduce their own locks or independent transactions.
- Preserve authorization and privilege-escalation checks, protected-object rules, soft deletion, administrator-retention checks, and explicit in-memory rollback behavior.
- Keep domain and application layers free of adapter/bootstrap imports. Wire implementations only at the composition root.
- Return the established immutable view types from use cases; do not expose domain entities.
- Preserve recursive or nested-role behavior and filtering of inactive/deleted authorities when refactoring role/permission logic.
- Do not combine unrelated clusters into one refactoring step. Record separately requested follow-up refactorings without implementing them prematurely.

## Completion summary

Report the extracted or restructured responsibility, important preserved boundaries, tests/checks and their results, and any separately deferred follow-up items. Do not commit or push unless explicitly requested.

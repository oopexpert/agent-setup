---
name: domain-feature-strategy
description: "Use when defining feature strategy, domain boundaries, product scope, value hypotheses, risks, or non-functional goals before story planning."
---

# Domain & Feature Strategy

## Purpose
Define a concise, evidence-aware strategic brief that gives product planning a stable scope without prescribing implementation.

## Workflow
1. Read project instructions and available product/domain documentation. Distinguish evidence, assumptions, and unknowns.
2. State the problem, affected users, context, and intended outcome. Describe value as an observable benefit (time, quality, risk reduction, or another relevant outcome), without inventing numerical targets.
3. Identify bounded business domains and ownership/responsibility boundaries. Describe interactions and exclusions in domain language, not class/module/API terms.
4. Define scope IN/OUT, constraints, relevant quality attributes (security, privacy, accessibility, reliability, performance), dependencies, risks, and measurable success signals.
5. Explicitly list unresolved decisions. Ask only questions that materially change direction or scope.
6. Hand the brief to product planning; do not generate implementation tickets or designs.

## Output Template
- Context and problem
- Users and value hypothesis
- Domain boundaries
- Scope IN / OUT
- Quality goals and constraints
- Success signals
- Dependencies, risks, assumptions, open decisions

## Guardrails
- Do not turn desired outcomes into unverified facts or arbitrary metrics.
- Keep the strategy independent of frameworks, databases, classes, APIs, and file layout.
- Do not impose a marketing slogan or human approval gate unless the user/project explicitly requires it.
- Keep the brief proportionate; bugs and narrow maintenance tasks generally do not need a strategy artifact.

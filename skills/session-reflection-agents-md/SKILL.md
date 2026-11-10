---
name: session-reflection-agents-md
description: "Use when asked to reflect on a completed work session and update AGENTS.md files; captures verified, reusable workflow lessons while filtering out session-only details."
---

# Session Reflection for AGENTS.md

Use only for an explicit request to reflect on the completed session and maintain agent guidance. This skill changes `AGENTS.md` files only; do not commit or push unless separately requested.

## Phase 1 — Reflection (think only)

Before editing, answer internally with concrete session evidence (command, path, output, or error):

1. Which assumptions were wrong because an `AGENTS.md` was missing, stale, or misleading?
2. Which commands, paths, or conventions had to be discovered by trying them?
3. Which errors or detours could one precise instruction have prevented?
4. Which existing `AGENTS.md` rules were followed, and were they helpful or obstructive?
5. Which entries are now wrong, obsolete, duplicated, or redundant?

Do not edit files during this phase.

## Phase 2 — Candidate filter

Accept a candidate only if **all** conditions hold:

- Reusable for future, different tasks.
- Not obvious from code, build files, or README and not discoverable with a short search.
- Verified during this session by execution or direct inspection; never infer.
- Actionable: changes an agent's command, prohibition, ordering, or handling of a concrete pitfall.

Reject task logs, personal preferences, transient status, file inventories, self-evident explanations, praise, and meta-commentary.

## Phase 3 — Restrained edits

- Edit the most specific existing `AGENTS.md`; use the root file only for workspace-wide rules.
- Do not create an `AGENTS.md` unless a directory has genuinely distinct rules.
- Correct or remove contradicted entries; consolidate duplicates instead of adding parallel guidance.
- Add at most five entries per pass. Each new entry must be one imperative sentence/line with a concrete command or path.
- Preserve the file's language, style, structure, and encoding. Do not reformat or reorder without a reason.
- Never remove security or safety rules, including approval requirements for commits, pushes, releases, or destructive operations.
- Never include secrets, credentials, personal data, or session-specific identifiers.
- Change no files other than `AGENTS.md` files.

## Phase 4 — Report

Check `git diff --check` and confirm only `AGENTS.md` paths changed. Report each changed file as one line: `Path: added/changed/removed — reason (evidence)`. Also name rejected candidates in one sentence. If no candidate passes every filter, change nothing and say so.

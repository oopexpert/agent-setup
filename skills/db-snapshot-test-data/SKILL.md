---
name: db-snapshot-test-data
description: "Use when end-to-end or browser checks need a known data state and every run re-creates that data slowly (through UI steps or full stack rebuilds): create a deterministic dataset once through the application API, store a database snapshot with metadata, restore it in seconds, validate it against code and dataset, and test only the last mile on top of it."
---

# Database Snapshot as Test Data

Create the test data once, deterministically, through the application's own API. Dump the database. Restore the dump before work or runs. A check for one interaction then needs seconds instead of minutes, because it neither builds data through the UI nor rebuilds a stack.

Works with any database that has a dump/restore tool; the reference uses PostgreSQL (`pg_dump -Fc`, `pg_restore`). Combine with `dev-without-docker` for the surrounding environment.

## Why
In one project, changing a few lines of a browser check meant rerunning the entire check including a container image build, about eight minutes. With a restored snapshot, nine steps of a story ran in about 21 seconds. Each check that created its own data also multiplied the full-run time.

## The dataset (seed)
1. **Created through the API, not through the browser.** The API is faster and more stable; the browser is for the interaction under test.
2. **Declarative and deterministic:** fixed names, fixed identifiers, fixed dummy accounts. No timestamps or random values in names that checks rely on.
3. **One named object per interaction** (one item to rename, one to delete, one with content for the content checks). Checks never share an object, so their order does not matter and a destructive check cannot break another.
4. **Prepared so the interaction can start at once.** What the check does not test is already in place; the check creates only what the interaction itself tests.
5. **Seed refuses a non-empty database** and aborts. A seed on top of existing data produces a dataset nobody can reason about.
6. **No real secrets.** Dummy passwords live in a clearly marked checked-in file or are generated; the metadata of a snapshot never contains passwords. Pass initial secrets only through the process environment and remove them afterwards.
7. The seed is split into modules by topic; one facade lists them. Keep one source of truth for names and accounts shared by seed and checks.

## The snapshot
- Create it with the database's native binary dump format, inside the database container or host, and copy the file instead of piping it: pipes corrupt binary data in some shells.
- Write a metadata file next to it: creation time, source commit and whether there were uncommitted changes, migration version of the schema, dataset hash, account names, the named demo objects, and a description of the state. No secrets.
- **Dataset hash:** hash the paths and contents of everything that defines the dataset (seed, accounts file, all dataset modules, sorted). If a module directory is left out of the hash, an outdated dump is accepted as valid, which is a fail-open error. The hash protects against stale test data and accounts; it is not an integrity check of the binary dump.
- Keep snapshots out of version control (they are build artefacts); keep the seed in it.

## Validity
A snapshot may be restored only if:
- the dataset hash in the metadata equals the current hash, and
- the schema migration version is a positive integer and **not newer** than the highest migration in the code.

An **older** snapshot is valid: the application migrates forward when it starts. A newer one is not (the code cannot run on it). A missing or defective dump aborts loudly with the restore tool's message; there is no silent fallback to an empty database. A missing dump aborts before the existing database is discarded, unless an explicit "allow empty" switch is given.

## Restore
Two ways, both with the application stopped or not yet started:
1. **Fresh database:** discard the database volume, start the database, copy the dump in, restore with options that abort on the first error and ignore ownership. Then start the application, which applies pending migrations. About 15 s including the start.
2. **Existing database (full-stack runs):** stop the application, drop and recreate the database, restore, restart the application, poll its health endpoint with a time limit. About 5 s for the restore itself.

After restoring, verify the state: a small script checks the dataset against the running application (logins work, memberships exist, expected counts and states). Run it whenever the dataset changes, together with regenerating the dump.

## Using the snapshot (last mile)
- Run a check for one story against the restored state, selected by a name filter. End the filter with a separator so one name does not match another by prefix.
- Checks consume their objects. Every second run needs the snapshot restored again; restoring is part of the loop, not an exception.
- A new check that needs more data extends the dataset (and regenerates the snapshot), it does not create the data itself.
- Mutating checks that sit behind earlier steps in a full run need their own client and objects with a random suffix, because a partial run starts from the snapshot and not from the state the full run would have left.

## Limits (state them)
- **A partial run can be green while the full run would be red**, because the snapshot does not know changes made by earlier steps of the full run.
- The snapshot speeds up development; it does not replace a full run on a fresh stack once per wave. That run also validates phase order and regenerates the snapshot.
- Regenerate the snapshot when the dataset, the schema or a migration changed in a way a forward migration cannot cover (for example an edited, already applied migration shows up as a checksum error at application start; the cure is to regenerate, not to edit the dump).

## Evidence to collect once
Restore a deliberately defective dump (random bytes) and confirm the abort message and non-zero exit. Change a migration and confirm the application start fails visibly. Run the full check with and without the snapshot and compare the result counts.

## Reference
`references/snapshot.mjs` is a portable Node script (no dependencies) with `create`, `validate` and `restore`, driven by options (container, directory, dataset directory, migration directory, version query). Adapt names and the version query to your migration tool; it is an example, not a drop-in.

## Checklist
- [ ] Dataset created via API, deterministic, one named object per interaction.
- [ ] Seed aborts on a non-empty database; no real secrets anywhere.
- [ ] Snapshot copied as a file; metadata has migration version and dataset hash.
- [ ] Hash covers every dataset file, including module directories.
- [ ] Validity rule: hash equal, migration version not newer than code.
- [ ] Defective or missing dump aborts loudly; no silent fallback.
- [ ] Restore wired into the development loop; every second run restores again.
- [ ] A dataset check exists and runs after regeneration.
- [ ] A full run on a fresh stack still happens once per wave; limits are stated.

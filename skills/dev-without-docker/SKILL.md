---
name: dev-without-docker
description: "Use when the development loop is slow because every change rebuilds container images or restarts a whole container stack: run only the stateful dependency (database) in a container, run backend and frontend as local processes with hot reload or fast restart, manage them with PID files and health polling, start long-running processes detached from the agent's shell, and reserve the container build for one full run per wave."
---

# Development Without Docker for Application Parts

Containers are the right tool for stateful dependencies and for the final, clean full run. They are the wrong tool for the inner loop of changing and trying application code.

## Why
A developer changed a few lines of a check and then ran the whole check including an image build. Each loop took minutes. With the application as local processes and only the database in a container, the loop dropped to seconds, and the container build moved to one run per wave.

## Principle
| Part | Inner loop (daily work) | Full run (once per wave) |
|---|---|---|
| Database / broker | Container, started once, filled from a snapshot (`db-snapshot-test-data`) | Container, fresh volume |
| Backend | Local process; rebuild and restart only after backend changes (seconds, tests skipped for the restart) | Image build, container |
| Frontend | Dev server with hot reload; never restart or build it for a change; proxy to the local backend | Image build, container |
| Component work | Scenarios with fakes in a simulated DOM, no dev server needed | - |
| Browser | The smoke test only | Smoke test on the fresh stack |

Use a locally installed database instead of a container if there is one.

## Rules
1. **Separate namespaces.** Give the dev environment its own container project name, own host ports and its own data volume, different from the full-run environment and from anything belonging to someone else. Never touch containers or processes that are not yours.
2. **Scripts, not memory.** Provide small scripts: `up` for each part, one `dev-up` that starts all (with switches for fresh data, rebuild, snapshot name), `dev-status` (exit code 0 only if all parts answer), `dev-down` (stop by recorded PID, optionally the database).
3. **Bring-up checks before it starts:** required configuration present (never print secrets), database healthy, build artefact not older than sources (warn), port free.
4. **Poll health with a time limit** after each start (for example 90 s). On failure show the tail of the log, not the whole log.
5. **PID files, never name patterns.** Record the PID at start; stop by PID and kill the process tree. Never kill processes by name or pattern.
6. **Configuration through environment variables** read from an untracked local file; never on the command line, never printed.
7. **Dev server proxy:** forward the API prefix to the backend without rewriting the `Origin` header, otherwise origin-based request-forgery protection rejects the calls and you debug the wrong thing.
8. **Do not rebuild or restart the whole thing after every red step.** Collect findings, then rebuild once.
9. **Fill the database from a snapshot** instead of recreating data by hand.
10. **Full run:** only the orchestrator or the end of a wave builds images and starts the fresh stack, in its own project name and ports. A partial run against a dev environment can be green while the full run would be red; the full run is what counts.

## Long-running processes in an agent's shell
A process started from an agent tool's shell can inherit its input and output handles. The tool call then returns only when the process ends, so the agent hangs while everything actually works (three aborted tasks in one project).
- Start long-running processes (dev servers, backends, long test runs) **detached**, so that no handles are inherited, with output redirected to a log file.
- Never start them in the foreground of an automated session.
- Poll the log or the health endpoint in short calls; do not wait in one blocking call. Abort a run that shows no result line after a stated time.
- Write the PID to a file at start.
- On Windows use a process-creation API that does not inherit handles (WMI `Win32_Process.Create` with a hidden window) rather than `Start-Process` from the tool shell; see `references/run-detached.ps1`. On POSIX use `setsid nohup <cmd> > log 2>&1 < /dev/null &`.
- Wrapper scripts used only for one run go in a temporary directory, not into the repository.

## Reference
`references/run-detached.ps1` starts a script hidden and detached and prints its PID (Windows, PowerShell 5.1). It is an example; adapt it to the platform.

## Checklist
- [ ] Only stateful dependencies run in containers in the inner loop.
- [ ] Dev environment has its own project name, ports, volume.
- [ ] `up`, `status`, `down` scripts exist; stop is by PID.
- [ ] Health polling with time limit and log tail on failure.
- [ ] Dev server proxy keeps the `Origin` header.
- [ ] Long-running processes start detached with log redirection.
- [ ] Image build and fresh stack only in the full run per wave.

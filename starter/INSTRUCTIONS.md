# {{project}}

Say in two or three sentences what this project is and who it is for. (Replace this paragraph.)

## Current state

**Last updated:** {{date}} — the harness was set up.

Headlines, newest first (keep about eight; older ones stay in `{{dir}}/log/`):
- {{date}} · **Harness set up** · [log]({{dir}}/log/{{date}}-harness-set-up.md)

## Roadmap

- [ ] First milestone
  - [ ] First task

## Commands

- Run: (fill in)
- Test: (fill in)
- Lint: (fill in)

## How this project keeps its context

- **What happened, and why:** `{{dir}}/log/`, one file per piece of work. Write one with `/log` when a piece of work is done.
- **Rules:** `{{dir}}/rules/*.md`, one line per rule. Read them before editing; add one with `/rule` when work settles a convention.
- **History questions:** `/recall` searches the log before anything is re-derived from memory.
- **Procedures (SOPs):** `{{dir}}/skills/`, one skill per procedure; `~/.claude/skills/` for the ones that apply to every project.
  Write one with `/sop` the second time a procedure is done, and follow an existing skill before working a procedure out again.
- **This file stays short:** headlines and the roadmap. The story of a session goes into the log, never into a paragraph here.

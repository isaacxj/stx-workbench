---
name: sop
description: Turn a procedure into a reusable skill (a standard operating procedure). Use when the user says "make this an SOP" or "save this as a skill", or when the same multi-step procedure has now been done twice.
---

# /sop

Write ONE procedure down as a skill, so the next session follows it instead of working it out again.

1. Name the procedure in two or three plain words, lower case with dashes (`release-check`, `add-api-route`, `debug-wsl-path`).
   Check that no skill with that job exists already: look in `{{dir}}/skills/` and `~/.claude/skills/`. If one does, improve
   that one instead of adding a second.
2. Decide where it lives:
   - **This project only** (it names this repo's files, commands or services): `{{dir}}/skills/<name>/SKILL.md`.
   - **Every project** (a way of working, a tool, a review habit): `~/.claude/skills/<name>/SKILL.md`.
   Say which you chose and why in one line.
3. Write it in this shape:

   ```markdown
   ---
   name: <name>
   description: <what it does>. Use when <the words or situations that should start it>.
   ---

   # /<name>

   <one sentence: what this procedure produces>

   1. <a step that can be followed without guessing: the command, the file, what to check>
   2. …

   ## Done when
   - <how to tell it worked: a command and what it prints, a file that exists, a test that passes>

   ## Traps
   - <what went wrong before, and how to avoid it> (log: <slug>)
   ```

4. Keep it to what was actually done and checked. A step nobody has run yet is marked `(untested)`.
5. The description decides when the skill is used: name the trigger words and situations, not only the topic.
6. Show the user the file before saving it, then say how to start it: `/<name>`.

Never paste a session transcript into a skill, and never put secrets, tokens or personal paths in one.

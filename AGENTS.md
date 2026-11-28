# AGENTS.md

Instructions for AI coding agents other than Claude Code (Codex, Gemini, Copilot, etc.) working on this repository.

This project's Baseline target is "Baseline Widely available". Prefer native HTML and CSS over JavaScript and libraries.

1. Read `CLAUDE.md` first. Its rules apply to you too (it is written in Spanish).
2. Read `docs/idea.md` (source of truth), `PLAN.md` (current tasks) and `docs/decisiones.md` before any task.
3. When asked to review: work read-only and inspect the real code with `git diff main...<branch>`.
4. Report findings as a table: severity (Critical / High / Medium / Low), file:line, problem, suggested fix.
5. Do not reopen items listed as "Rechazado" in `docs/decisiones.md` without new evidence.
6. Plan by tasks, never by hours, days or percentages; only official deadlines exist (`PLAN.md`).
7. After the 3rd round without measurable progress, stop and propose another approach.
8. Docs (`PLAN.md` with "Para retomar", decisions, frictions) are updated in the same pull request as the code. Log every friction (a lost round, a permission prompt, a tool or AI error, a workaround) in `docs/frictions.md` with type, cost and evidence; if there was none, say so.
9. Claude Code skills (`$siguiente-tarea`, `$cerrar-tarea`) are plain Markdown in `.claude/skills/*/SKILL.md`: when asked for one, read that file and follow it.
10. Never merge (only the main Claude Code thread is authorized to merge; see `docs/decisiones.md`). Work in Supervised mode.

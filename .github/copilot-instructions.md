# Repository Agent Instructions

## Execution Boundaries (Planning -> Reasoning -> Action)
1. **Planning:** Before editing any file, output a structured Markdown plan listing target files, edge cases, and test updates.
2. **Reasoning:** Inspect existing code and `.agent/state.json` (read-only) before proposing changes.
3. **Action:** Only modify files after the plan is approved. Never push directly to `main`.

## Anti-Patterns to Avoid
- Do not delete or weaken existing unit tests in `tests/` to make CI pass.
- Do not install unapproved packages; rely on dependencies pre-installed by `copilot-setup-steps.yml`.
- Always run `node --test` after edits and include the test output in your PR summary.
- Never use eval() or dynamic code execution in src/.

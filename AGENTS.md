# AGENTS.md

This repo is a [Pi](https://github.com/badlogic/pi-mono) package containing prompt templates for the Pi coding agent. There is no build step, no dependencies, no test suite, and no CI — the "product" is Markdown files that Pi discovers by convention.

## Commands

There is nothing to build, lint, or test. Verification is done through the `pi` CLI:

```bash
pi list                                  # confirm the package is registered
pi install /home/yuro/.ghq/github.com/SuperYuro/pi-skills   # load this checkout directly (dev)
pi install git:github.com/SuperYuro/pi-skills               # install from GitHub (distribution)
pi update --extensions                   # reconcile git-installed packages
pi remove <source>                       # unregister a package
pi -e .                                  # try this package for a single invocation only
```

Inside a running Pi session, run `/reload` after adding or editing any template.

## How discovery works

Pi treats this directory as a package because `package.json` has the `pi-package` keyword. Resources are discovered by **directory convention**, not by a manifest — `package.json` has no `pi` key:

- `prompts/*.md` → slash commands. **The filename minus `.md` becomes the command name** (`prompts/init.md` → `/init`). Only direct `.md` children are loaded; nested subdirectories are ignored.
- `extensions/` → TypeScript extensions, either direct `.ts`/`.js` files or subdirectories with `index.ts` (`extensions/plan-mode/index.ts`, `extensions/rustxng-search/index.ts`, `extensions/questionnaire/index.ts`). Registered commands (`/plan`, `/todos`) and tools (`web_search`, `questionnaire`) come from `pi.registerCommand()`/`pi.registerTool()`, not filenames.
- `rustxng/` is **not** a Pi resource directory (Pi ignores it). It holds docker-compose/settings files for running a local [RustXNG](https://github.com/sahenjp/rustxng) instance (a Rust rewrite of SearXNG) that the `web_search` tool talks to.
- `skills/`, `themes/` would work the same way if added later (skills as directories, themes as `.json`).

## Template conventions

Every template starts with YAML front matter:

```markdown
---
description: Analyze the codebase and generate AGENTS.md
argument-hint: "[output file]"
---
```

- `description` shows in Pi's command completion (falls back to the first non-empty line if omitted — always set it explicitly).
- `argument-hint`: `<angle brackets>` = required, `[square brackets]` = optional.
- Body is a prompt template with shell-like substitutions: `$1`..`$N` positional args, `$@`/`$ARGUMENTS` for all args, `${1:-default}` for defaults. Write prompts in **imperative English** ("Your task is to ..."), addressed to the agent.

## Gotchas

- **`pi -e .` + global install = double load.** Once this package is also installed globally (and the git cache contains the same extensions), loading it again with `-e .` registers `--plan` twice and errors out. To test one extension in isolation use `pi -e ./extensions/<name>`; to develop the whole package, switch to a local-path install instead of keeping both.
- **`web_search` needs a running RustXNG** (`cd rustxng && docker compose up -d`, or point `RUSTXNG_URL` at an instance; `SEARXNG_URL` is still read as a legacy fallback). Without one the tool loads fine but every call fails. The container listens on 29483 internally and is published as `127.0.0.1:8080`, so the default `http://localhost:8080` keeps working. The tool relies on RustXNG-only query params (`max_results`) that plain SearXNG instances ignore — point it at RustXNG, not a public SearXNG.
- **Installed via git ≠ local checkout.** This package is normally installed globally from `git:github.com/SuperYuro/pi-skills` (recorded in `~/.pi/agent/settings.json`). Edits in the ghq checkout do **not** take effect until pushed **and** `pi update --extensions` (plus `/reload`) is run. While developing, switch to a local-path install (`pi install /home/yuro/.ghq/github.com/SuperYuro/pi-skills`) or use `pi -e .` so edits pick up on `/reload`.
- **`extensions/questionnaire` is the unmodified bundled Pi example** (MIT). `plan-mode`'s prompt instructs the agent to use it for clarifying questions, and `questionnaire` is listed in its `PLAN_MODE_TOOLS`, so it stays available in plan mode.
- **`extensions/plan-mode` is adapted from Pi's bundled example** (`examples/extensions/plan-mode` in the Pi install, MIT). It restricts `edit`/`write` via `pi.setActiveTools()` and blocks non-allowlisted bash in a `tool_call` handler — it is enforcement in the Pi process, not an OS-level sandbox.
- Git packages are **pinned to the configured ref**. With no ref (current setup), updates follow the default branch; a ref like `@v1` never moves.
- Pi does **not** show changelogs for packages that only ship prompts/skills/themes, so a `CHANGELOG.md` would be documentation-only.
- The README is written in Japanese; keep it Japanese when updating. Commit messages use Conventional Commits (`feat(init): ...`).

## Adding a new command

1. Drop a Markdown file in `prompts/` with front matter (`description` is required by convention here).
2. `/reload` in a session and test the command manually — there is no automated test harness.
3. Update the Commands table and Layout section in `README.md`.
4. Bump `version` in `package.json` and push.

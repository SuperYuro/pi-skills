---
description: Analyze the codebase and generate AGENTS.md
argument-hint: "[output file]"
---

Your task is to create the ${1:-AGENTS.md} file at the root of the current repository. This file will be used by future coding agents working in this codebase, so focus on information that helps an agent be immediately productive: build commands, architecture, and code conventions.

If ${1:-AGENTS.md} already exists, read it first and improve it rather than blindly overwriting it.

## Process

1. Explore the codebase systematically:
   - Read the README and any existing docs.
   - Inspect manifest files (package.json, pyproject.toml, Cargo.toml, go.mod, Gemfile, Makefile, justfile, etc.) and their scripts/tasks.
   - Check CI configuration (.github/workflows, .gitlab-ci.yml, etc.) for the commands the project actually relies on.
   - Look at linter/formatter configs (.editorconfig, eslint, prettier, biome, ruff, black, rustfmt, ...) and directory structure to infer conventions.
2. Sample several source files across different areas to understand the real architecture and patterns, not just the top-level layout.
3. Write the file.

## What to document

- **Commands**: how to build, lint, run tests, run the app, and critically, how to run a *single* test, since agents need that constantly.
- **Architecture**: the high-level structure that requires reading multiple files to understand. Describe major modules and how they interact.
- **Code style**: formatting, naming, imports, typing, error handling patterns. State whether examples in the repo or config files are authoritative, and include short snippets of representative good code.
- **Gotchas**: non-obvious quirks, required environment variables, special workflow steps, things that break easily.

## What to omit

- Trivially discoverable facts (a file listing readable from the tree, language selection obvious from extensions).
- Generic advice that applies to any repo ("write clean code", "handle errors properly").
- Exhaustive file-by-file inventories.

Verify every command you document by checking the manifests or CI config; do not guess. If a command exists in multiple package-manager variants, prefer the one the lockfile and CI indicate the project actually uses.

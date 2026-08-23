# Contributing

## Submitting the plugin to `anthropics/claude-plugins-community`

The plugin is installable today from this repo's self-hosted marketplace (`.claude-plugin/marketplace.json`). For broader distribution, submit it to the Anthropic-curated community catalog at [`anthropics/claude-plugins-community`](https://github.com/anthropics/claude-plugins-community). That repo expects a self-contained `plugins/archidraw/` subdirectory layout — this section walks through the file-move.

### One-time setup

1. Fork `anthropics/claude-plugins-community` under your GitHub account.
2. From the fork root, create the plugin subdirectory.

### Payload assembly

The community catalog treats each plugin as a top-level `plugins/<name>/` directory. Stage the archidraw payload into a new local clone of the fork:

```bash
# In a fresh clone of your fork
mkdir -p plugins/archidraw

# Copy the plugin manifests
cp /path/to/archidraw/.claude-plugin/plugin.json     plugins/archidraw/.claude-plugin/
cp /path/to/archidraw/.claude-plugin/mcp.json        plugins/archidraw/.claude-plugin/
cp /path/to/archidraw/.claude-plugin/marketplace.json plugins/archidraw/.claude-plugin/

# Copy the stdio entrypoint + the package it wraps
cp -R /path/to/archidraw/bin                                       plugins/archidraw/
cp -R /path/to/archidraw/packages/mcp-server                       plugins/archidraw/packages/
cp -R /path/to/archidraw/packages/schema                           plugins/archidraw/packages/
cp -R /path/to/archidraw/packages/store                            plugins/archidraw/packages/

# Copy the plugin-shipped skill
cp -R /path/to/archidraw/skills/archidraw                          plugins/archidraw/skills/

# Project metadata
cp /path/to/archidraw/LICENSE                                       plugins/archidraw/
cp /path/to/archidraw/README.md                                     plugins/archidraw/
cp /path/to/archidraw/CHANGELOG.md                                  plugins/archidraw/

# Workspace glue the install shim depends on
cp /path/to/archidraw/package.json                                  plugins/archidraw/
cp /path/to/archidraw/pnpm-workspace.yaml                           plugins/archidraw/
cp /path/to/archidraw/pnpm-lock.yaml                                plugins/archidraw/
cp /path/to/archidraw/.npmrc                                        plugins/archidraw/ 2>/dev/null || true
cp /path/to/archidraw/.pnpm-approve-builds.yaml                     plugins/archidraw/ 2>/dev/null || true
```

`.codex-plugin/`, `packages/{gui,bridge}`, `e2e/`, `docs/`, and all the dev-harness-kit scaffold (`.claude/`, `hooks/`, `tools/`, `tests/`, `phases/`, `PRD.md`, `.dev-kit/`) are intentionally NOT copied into the community payload — they are project-local.

### Path reference

Inside `plugins/archidraw/`, `bin/archidraw-mcp` resolves to `plugins/archidraw/bin/archidraw-mcp` and `packages/mcp-server/dist/index.js` to `plugins/archidraw/packages/mcp-server/dist/index.js`. The wrapper script falls back to `(dirname $0)/..` when `${CLAUDE_PLUGIN_ROOT}` is unavailable, so it works under both the relative layout and the Claude-Code-interpolated layout.

### Pull request

Open a PR from your fork to `anthropics/claude-plugins-community:main`. Title and body should call out:

- New plugin entry under `plugins/archidraw/`.
- Manifest versions (currently `0.3.0`).
- The `bin/archidraw-mcp` shim's first-run `pnpm install --prod --frozen-lockfile` and `pnpm --filter @archidraw/mcp-server build` behaviour.
- The `better-sqlite3` native dependency (Node 22 + a C/C++ toolchain are required for `--db`).
- The Codex `${CLAUDE_PLUGIN_ROOT}` interpolation caveat (openai/codex#19582).

If the community repo's aggregator `.claude-plugin/marketplace.json` does not auto-include your new plugin, ping the maintainers — they add the aggregator entry by hand.

### Maintenance

Once accepted, new archidraw versions are pinned to a specific commit SHA inside the community `marketplace.json`. CI bumps the pin automatically when you push new commits here on `main` (per Anthropic's submission flow). Keep your releases here monotonic and tag them so the auto-bump can resolve the SHA cleanly.

---

## Local plugin development

- Pre-commit smoke: `claude plugin validate .claude-plugin` (when the `claude` CLI is on `PATH`).
- CI gate: `.github/workflows/validate-plugin.yml` runs on every PR touching `.claude-plugin/`, `.codex-plugin/`, `packages/mcp-server/`, `skills/`, `LICENSE`, or `CHANGELOG.md`.
- Schema sources: `https://json.schemastore.org/claude-code-plugin` (plugin.json), `https://anthropic.com/claude-code/marketplace.schema.json` (marketplace.json).

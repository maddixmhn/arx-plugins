<div align="center">

<img src="./.github/arx-mark-dark.svg#gh-light-mode-only" width="88" alt="ARX">
<img src="./.github/arx-mark-light.svg#gh-dark-mode-only" width="88" alt="ARX">

# ARX Plugins

**Extend every agent.**

Plugins for ARX AI and other coding agents.

[فارسی](README.fa.md)

</div>

---

Plugins for ARX AI and other coding agents. `plugins.json` is the list ARX AI shows under Settings → Tools. Each entry runs with one click there and needs [Node.js](https://nodejs.org) 22 or newer.

## Install the ARX plugin elsewhere

It opens and controls the screens of a running ARX app.

**Claude Code**

```sh
claude plugin marketplace add maddixmhn/arx-plugins
claude plugin install arx-os@arx-plugins
```

**Codex**

```sh
codex mcp add arx -- npx -y --package=https://codeload.github.com/maddixmhn/arx-plugins/tar.gz/refs/tags/v0.1.1 arx-mcp
```

**OpenCode**, in `opencode.json`

```json
{ "mcp": { "arx": { "type": "local", "command": ["npx", "-y", "--package=https://codeload.github.com/maddixmhn/arx-plugins/tar.gz/refs/tags/v0.1.1", "arx-mcp"] } } }
```

## Add a plugin

Add an entry to `plugins.json` with an exact package version. The tests start every plugin on Linux, Windows and macOS and check that it lists its tools. The other plugins in the list belong to their own projects and keep their own licences.

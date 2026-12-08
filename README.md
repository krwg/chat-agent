<div align="center">

# Chat Agent

**Talk to your warehouse catalog. Approve every change.**  
An AI assistant for [Metrika](https://github.com/krwg/metrika) that reads your catalog, drafts creates, edits and stock moves from a plain conversation, and writes nothing until you confirm.

Works with OpenAI-compatible providers, including your own endpoint. Ships as a single `.mep` file.

[![Release](https://img.shields.io/github/v/release/krwg/chat-agent?style=flat-square&labelColor=2a2a2a&color=ffd83d)](https://github.com/krwg/chat-agent/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/krwg/chat-agent/total?style=flat-square&labelColor=2a2a2a&color=cfcfc4)](https://github.com/krwg/chat-agent/releases)
[![Metrika](https://img.shields.io/badge/host-Metrika%200.6.3%2B-5a5a52?style=flat-square&labelColor=2a2a2a)](https://github.com/krwg/metrika)
[![Format](https://img.shields.io/badge/package-.mep-cfcfc4?style=flat-square&labelColor=2a2a2a)](https://github.com/krwg/metrika/blob/main/docs/plugins-mep.md)

[Русский](README.ru.md) · [Metrika](https://github.com/krwg/metrika) · [Releases](https://github.com/krwg/chat-agent/releases)

<!-- Add a screenshot of the chat form here -->

</div>

## Why Chat Agent

Cleaning up a catalog is tedious: renaming forty items, fixing categories, moving stock between bins. Chat Agent lets you describe the job in words, then shows you exactly what would change before anything is written.

The model never touches your database. It proposes; you decide.

## What you get

- **Tool calling first.** Read-only tools (`searchItems`, `getItem`, `listCategories`, `listLocations`, `listLowStock`, `listMovements`, ABC, replenishment) so large catalogs never fill the context. Writes stay on the proposal path. Providers without function calling fall back to catalog dump.
- **IDE-style Changes.** Per-operation checkboxes, before→after diffs, partial apply, local apply journal and rollback for updates/moves.
- **Org rules and scenarios.** Conventions mixed into the system prompt, plus one-click tasks (duplicates, normalize names, categories, empty fields, SKU conflicts, what to reorder).
- **Local-friendly.** Ollama / LM Studio presets, a privacy field list, token/context estimate, paste a text price list into create ops (prices stripped), validateProposal auto-retry.
- **Many providers.** OpenAI, Claude, Grok, Gemini, DeepSeek, Mistral, OpenRouter, Groq, Together, Fireworks, Perplexity, Cohere, Yandex GPT, GigaChat, or any OpenAI-compatible base URL.
- **Feels like part of Metrika.** Theme and language follow the host. Docked tab or floating window.

---

## Install

1. Install Metrika **0.6.3+** ([Releases](https://github.com/krwg/metrika/releases)).
2. Download `chat-agent-*.mep` from [Releases](https://github.com/krwg/chat-agent/releases/latest).
3. In Metrika: **Settings → Additional processings → Add from file…**
4. Open **Chat-Agent** from **Additional processings** in the sidebar. The group appears once at least one processing is installed.
5. In the form: **Settings** → provider, URL, model, API key → **Load catalog** → start chatting.

### Updating

With the package installed and `repository` declared in `plugin.json`:

1. Open **Settings → Additional processings**.
2. **Check** compares the installed version to the latest GitHub release that ships a `.mep` asset.
3. **Download** replaces the processing in the current organization store, the same way a manual install would.

The **README** button on that row opens this document (or `README.ru.md` when the host locale is Russian) in Metrika's floating markdown window.

## What it does on your machine

Chat Agent is a Metrika external processing: a single file with its own HTML form and a narrow host bridge. After install it lives in the organization plugin store.

- All warehouse access goes through `window.mepHost`, provided by the plugin preload. The model gets no database handle and no IPC to the ledger.
- Catalog changes follow one path: `validateProposal` → operator confirmation → `applyProposal({ confirmed: true })`.
- AI requests go through `mepHost.ai.proxyFetch` (main-process `net.fetch`), so provider calls are not blocked by CORS.
- The UI is static HTML, CSS and JS inside a Metrika `webview` that exposes `mepHost` only.
- Settings keys are scoped per processing id on the host.
- Proposals are parsed from fenced `proposal` or `json` blocks, or from a loose `{ "items": … }` object. The Changes panel restores from the thread if the chat selection would otherwise clear it.

**Your data and the provider.** Tool results and chat text go to the endpoint you chose. Prices and photos are never sent. Prefer Ollama / LM Studio when data must stay local. Dump mode still embeds a catalog slice in context when tools are off.

### Proposal contract

| Area | Allowed after confirmation |
|------|----------------------------|
| Items | create; update (`name`, `sku`, `category`, `description`, `print_name`, `manufacturer`, `origin`, `supplier_sku`, `unit_symbol`, `min_stock`, `barcodes`, `custom_fields`); delete |
| Categories | create, rename, delete (if unused) |
| Stock | moves between locations; `stock_ops` receive/adjust with a second confirmation |

**Not allowed:** `sale_price`, `cost_price`, photos, arbitrary SQL, silent writes.

Host reference: [docs/plugins-mep.md](https://github.com/krwg/metrika/blob/main/docs/plugins-mep.md).

## Known rough edges

- Requires Metrika **0.6.3+**. Older hosts refuse the install (`minAppVersion`).
- Prices and photos cannot be changed through the agent, by design.
- Quality depends on the model you choose. Always read the Changes panel before confirming.
- This repository contains only Chat Agent. Other processings ship from their own repos.

## Build from source

```bash
node scripts/pack-mep.mjs
```

Output: `dist/chat-agent-<version>.mep`.

### Package layout

A `.mep` is a ZIP:

```text
plugin.json
ui/index.html
ui/app.js
ui/app.css
ui/tokens.css
…
```

| `plugin.json` field | Role |
|-------|------|
| `id` | Folder name under `%APPDATA%\metrika\plugins\org-{id}\chat-agent\` |
| `version` | Shown in the UI and used for update checks |
| `repository` | GitHub source for the README and Releases |
| `minAppVersion` | The host refuses install if Metrika is older |
| `permissions` | `catalog.read`, `catalog.propose`, `net.fetch` |
| `contributes.ui` | HTML entry; required for `.mep` |
| `contributes.placement` | Sidebar groups (`catalog`, `system`) |

## Docs

| | |
|--|--|
| [Metrika](https://github.com/krwg/metrika) | The host application |
| [docs/plugins-mep.md](https://github.com/krwg/metrika/blob/main/docs/plugins-mep.md) | `.mep` format and host API |
| [Releases](https://github.com/krwg/chat-agent/releases) | Packages |

## License

MIT · [LICENSE](LICENSE) · [krwg](https://github.com/krwg)

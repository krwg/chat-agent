# Contributing

Thanks for considering a contribution to **Chat Agent**.

English is the canonical language for repository docs (`README.md`, this file, `SECURITY.md`). Keep `README.ru.md` in sync when you change structure or product claims.

## Before you start

- Read [README.md](README.md) and Metrika’s [docs/plugins-mep.md](https://github.com/krwg/metrika/blob/main/docs/plugins-mep.md).
- Prefer a focused change over a large unrelated refactor.
- Chat Agent is a Metrika **external processing** (`.mep`). Changes that need host APIs belong in [krwg/metrika](https://github.com/krwg/metrika) first.
- For security issues, use [SECURITY.md](SECURITY.md) — do not open a public issue with exploits.

## Setup

Requirements: Windows 10/11, Node.js 20+, Metrika **0.6.3+** for end-to-end checks.

```powershell
git clone https://github.com/krwg/chat-agent.git
cd chat-agent
node scripts/pack-mep.mjs
```

Install the built `dist/chat-agent-<version>.mep` via **Metrika → Settings → Additional processings → Add from file…**.

## Workflow

1. Fork the repo (or branch from `main`).
2. Make a focused change under `ui/` and/or `plugin.json`.
3. Pack and smoke-test in Metrika:
   - Load catalog, send a short prompt, review **Changes**, confirm/cancel Apply.
   - Theme / locale sync with the host.
4. Open a Pull Request (template under `.github/`). Explain **why**, **how to verify**, and any intentional behavior changes.

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md). Support pointers: [SUPPORT.md](SUPPORT.md).

## Guidelines

- Keep the form on `window.mepHost` only — no raw SQL, no prices/photos on the allowlist.
- Match Metrika’s dense warehouse UI; prefer short operational labels.
- Do not commit `dist/`, secrets, API keys, or personal warehouse dumps.
- Do not add `Co-authored-by` trailers for automation accounts.
- Bump `version` in both `package.json` and `plugin.json` together when shipping.

## Good first areas

| Area | Examples |
| --- | --- |
| UX | Empty state, thinking indicator, markdown / proposal highlighting |
| Providers | Model list, error messages, OpenAI-compatible quirks |
| Docs | README accuracy, install/update steps |
| Host contract | Clearer proposal validation feedback |

## License

By submitting a contribution, you agree to license it under the [MIT License](LICENSE).

# Security Policy

Chat Agent is a Metrika external processing (`.mep`). It runs inside Metrika’s `webview` with a narrow `window.mepHost` bridge. Warehouse writes happen only after the operator confirms a validated proposal.

## Supported versions

| Version | Supported |
| --- | --- |
| Latest release (0.1.x) | Yes |
| Older 0.1.x builds | Best-effort; please reproduce on the latest release |
| `main` | Yes — active development |

## Threat model (summary)

| Risk | Boundary |
| --- | --- |
| Silent catalog writes | Apply requires explicit confirm; host validates the proposal allowlist |
| Prices / photos / SQL | Not on the allowlist; host rejects them |
| API keys | Stored in host-scoped processing settings; do not commit keys to git |
| Catalog sent to AI | Loading the catalog puts it in the model context for the provider you chose — use a local endpoint if that matters |
| Network from the form | Outbound AI calls go through `mepHost.ai.proxyFetch` (main-process fetch) |

## Reporting a vulnerability

Please **do not** open a public issue with a working exploit.

1. Prefer a private [GitHub Security Advisory](https://github.com/krwg/chat-agent/security/advisories/new) for this repository, or contact the maintainer via [krwg](https://github.com/krwg).
2. Include:
   - Chat Agent version (`plugin.json` / UI `[version]`)
   - Metrika version
   - OS build
   - Steps to reproduce
   - Impact (confidentiality, integrity, availability)
3. Allow reasonable time for a fix before public disclosure.

For Metrika host issues (bridge, install, permissions), report against [krwg/metrika](https://github.com/krwg/metrika/security) when the fault is in the host.

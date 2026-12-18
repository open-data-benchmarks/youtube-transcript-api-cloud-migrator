# Security Policy

- **Zero Credential Storage**: Offline tools make zero outbound network requests and never collect, store, or log your API keys or cookies.
- **Explicit Live Opt-In**: Live transcript fetches only run when you explicitly provide `EVERYINFRA_API_KEY` via environment variable.
- **Read-Only MCP Annotations**: Every exposed MCP tool sets `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`.
- **Non-Root Container**: The included Dockerfile runs strictly under `USER node`.
- Report security issues via GitHub Security Advisories on this repository.

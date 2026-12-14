# Multi-Store E-Commerce AI Supervisor (Cloudflare Workers Prototype)

[![CI](https://github.com/JPili/ecom-agent-orchestrator/actions/workflows/ci.yml/badge.svg)](https://github.com/JPili/ecom-agent-orchestrator/actions/workflows/ci.yml)

**Live Prototype Sandbox:** [ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev](https://ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev)

Working Cloudflare Workers prototype built on fictional multi-store e-commerce fixtures (`NordLux Wellness EU`, stores `NL`, `DE`, `BE`, `FR`, `UK`) to demonstrate server-enforced orchestration safety without connecting live merchant credentials.

- **Author:** Joshua Pili ([github.com/JPili](https://github.com/JPili))
- **Fixture Notice:** All stores, revenue numbers, SKUs, and subscriber counts are synthetic sandbox data. No live store APIs or customer records are accessed or stored.

---

## What It Demonstrates

1. **Read vs. Write Tool Separation (Synthetic Fixtures):** Five simulated built-in specialists (`Customer Service`, `Klaviyo & Email`, `Paid Ads`, `Content & SEO`, `Shopify Store Ops` - all backed strictly by synthetic sandbox data, zero live merchant APIs) run read-only checks automatically (`read_auto`), while any state-mutating write action pauses on a single-use HMAC-SHA256 approval token (`write_approval_required`).

2. **Fail-Closed Post-LLM Capability Boundary:** Lightweight regex pre-screening blocks obvious prompt-injection noise before spending LLM tokens, while the real boundary runs deterministically post-LLM inside `enforcePolicyAndBuildManifest`. Every planned step is checked against registered agent IDs, allowed store scopes, and strict tool allowlists (`POLICY_TOOL_BLOCKED` / `POLICY_TOOL_NOT_REGISTERED`), has its permission tier set server-side, and is re-checked at `/api/approvals/:token/decision` execution time.

3. **Simulated HTTP 429 Retry Recovery:** Enabling retry simulation injects a transient 429 fault on the first attempt and records exponential backoff timing and recovery in the run manifest.

4. **Custom Specialist Clamping (`Agents` tab):** Registering a custom specialist runs server-side verb classification so a write tool entered into a read-only field is clamped back to `write_approval_required`.

5. **Inspectable Run History (`Run History` & `Architecture & Local Run` tabs):** Each run records plain-text step summaries alongside the raw JSON manifest.

---

## Sandbox vs. Reference Production Pattern

| Component | This Workers Sandbox | Example Production Target (Out of Sandbox Scope) |
| --- | --- | --- |
| Supervisor Runtime | Cloudflare Worker (optional Gemini Flash key + deterministic fallback) | Dedicated backend worker (e.g., Python or Node.js) calling Gemini or a team's chosen LLM API via structured tool schemas |
| Policy Guardrails | Server-side tool classifier (`read_auto`, `write_approval_required`, `blocked`) | Versioned policy config enforcing store scopes, spend limits, and approval gates outside prompts |
| Human Approvals | Stateless HMAC-SHA256 tokens + per-isolate replay guard | Database-backed single-use tokens (`UNIQUE(token_id)`) + OIDC/SSO approver binding (`approver != requester`) wired to team chat, email, or admin UI |
| Retries & Audit | Browser session history + JSON export | Append-only relational SQL audit table + persistent retry and dead-letter queues |
| Custom Agents | Runtime registration form with server-side write clamping | Declarative specialist configs validated in CI |

---

## Local Development & Verification

### Automated Test Suite (35 Checks)

Requires Node.js 20+ (no external npm packages required to execute `npm test`):

```bash
npm test
```

Run the same HTTP checks against the deployed Worker:

```bash
npm run test:live
# or target a custom URL:
node tests/smoke.mjs --live https://ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev
```

The test suite covers prompt-injection refusal (including control-byte, combining-mark, and custom-agent tool-label smuggling), custom agent permission clamping and deduplication, atomic fail-closed multi-step policy enforcement, strict run-scope store intersection, HMAC-SHA256 approval verification (including TTL bounds, future-dated `iat`, expiry, replay `409`, and tamper/non-write `403` rejection), simulated HTTP 429 recovery telemetry, HTTP security headers (`Content-Security-Policy` with `object-src 'none'` on HTML and `default-src 'none'` on `/api/*`, `Strict-Transport-Security`, `Permissions-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Cache-Control: no-store` on `/api/*`), `HEAD` empty-body parity, strict JSON `Content-Type` (`415`), `405 Method Not Allowed` with `Allow` headers, 16 KB streaming body cap (`413`) including spoofed `Content-Length`, invalid UTF-8 (`400`), per-IP GET/POST rate limiting (`429`), JSON-LD `WebApplication` schema, and WCAG/mobile touch-target invariants.

### Local Worker Preview & Optional Secrets

```bash
npm install
npm run dry-run
npm run dev
```

Without secrets configured, the worker runs cleanly in deterministic fallback mode with an ephemeral isolate signing key. To enable live Gemini Flash planning (with automatic fallback model) and a persistent HMAC signing secret:

```bash
npx wrangler secret put GEMINI_API_KEY
npx wrangler secret put APPROVAL_SIGNING_SECRET
npm run deploy
```

---

## Related Code

- [JPili/idempotent-webhook-ledger](https://github.com/JPili/idempotent-webhook-ledger) - Clean-room Python 3 reference for idempotent payment webhooks and integer-cent ledgers
- [JPili/ai-lead-ops-agent](https://github.com/JPili/ai-lead-ops-agent) - Cloudflare Workers multi-channel lead qualification agent with pre-LLM TCPA and prompt-injection gates
- [JPili/ecom-ai-triage-agent](https://github.com/JPili/ecom-ai-triage-agent) - Cloudflare Workers e-commerce support triage desk with anti-leakage grounding and structured webhooks

---

## License

MIT License. Copyright (c) 2026 [Joshua Pili](https://github.com/JPili).

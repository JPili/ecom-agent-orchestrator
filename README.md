# E-Commerce Multi-Agent Supervisor

Zero-login interactive reference sandbox built on Cloudflare Workers demonstrating how multi-store EU e-commerce operators unify specialist AI agents under one central, permissioned, observable supervisor with full client ownership.

- **Portfolio Hub:** [jpili.github.io](https://jpili.github.io)
- **Built & Maintained By:** Joshua Pili (`github.com/JPili`)
- **Synthetic Data Notice:** All storefronts (`NL`, `DE`, `BE`, `FR`, `UK`), revenue figures, SKUs, and subscriber counts are synthetic fixtures for fictional `NordLux Wellness EU`. No real merchant credentials or customer PII are stored or accessed.

---

## Core Capabilities Demonstrated

1. **Multi-Store Supervisor Orchestration (`POST /api/orchestrate`)**
   - Routes plain-language operational requests across 5 built-in EU e-commerce specialists (`Customer Service`, `Klaviyo & Email`, `Paid Ads`, `Content & SEO`, `Shopify Dev`) plus user-registered custom specialists.
   - **Hybrid Execution Engine:** Attempts live structured JSON orchestration via Gemini (`gemini-3.6-flash` with automatic failover to `gemini-3.5-flash-lite`) when `GEMINI_API_KEY` is bound as a Worker secret, and automatically falls back to a deterministic policy supervisor when the key is absent or upstream APIs degrade.
   - Every response reports truthful runtime metadata (`execution_mode: "live_gemini"` or `"deterministic_fallback"`, exact `model_used`, `fallback_reason`, and real measured `latency_ms`).

2. **Server-Side Permission Policy Engine & HMAC-SHA256 Approval Gates**
   - Deterministic pre-LLM security screening blocks prompt-injection overrides, approval-gate bypass attempts, secret extraction, and bulk customer PII exfiltration (`PROMPT_INJECTION_REFUSED`) before invoking any model or tool.
   - Every tool call is classified server-side into `read_auto`, `write_approval_required`, or `blocked` (fail-closed for unrecognized external actions).
   - Every `write_approval_required` action pauses and issues a stateless Web Crypto **HMAC-SHA256 signed approval token** (`apr1.<payload>.<sig>`).
   - `POST /api/approvals/:token/decision` verifies the cryptographic signature and expiration, prevents double-execution via replay detection (`HTTP 409 Conflict`), rejects forged/tampered tokens (`HTTP 403 Forbidden`), and records a signed audit receipt.

3. **Error Handling & Retry Visibility**
   - Built-in simulated upstream `HTTP 429` connector fault recovery executes real bounded exponential backoff and surfaces attempt-level retry telemetry in the UI manifest and exportable JSON audit proof.

4. **Self-Service Agent Registry (`POST /api/agents/validate`)**
   - Non-technical founders can register a custom specialist agent (name, operational domain, allowed EU stores, read/write tools, escalation rule) in plain language and immediately dispatch tasks to it.
   - Server policy strictly clamps any attempt to grant auto-write permissions on custom agents back to `write_approval_required`.

5. **Security & Edge Guardrails**
   - Native Cloudflare Workers per-IP rate limiting (`RATE_LIMITER`, 30 req / 60s) with in-memory fallback.
   - Strict `16384`-byte JSON body cap (`HTTP 413`), tight Content-Security-Policy, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and zero unsafe `innerHTML` rendering.

---

## Local Development & Verification

### Run Automated Smoke & Security Suite
Requires Node.js 20+ (zero external npm packages needed for unit + HTTP handler tests):

```bash
npm test
```

Run the same verification suite against a deployed `workers.dev` URL:

```bash
node tests/smoke.mjs --live https://ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev
```

### Local Cloudflare Worker Preview & Deployment

```bash
npm install
npm run dry-run
npm run dev
```

To enable live Gemini Flash orchestration on your Worker, bind secrets via Wrangler:

```bash
npx wrangler secret put GEMINI_API_KEY
npx wrangler secret put APPROVAL_SIGNING_SECRET
npm run deploy
```

Without `GEMINI_API_KEY`, the Worker operates cleanly in truthful `deterministic_fallback` mode with zero downtime.

---

## Self-Hosting Inside Your Own EU Cloud (Production Blueprint)

This sandbox maps 1:1 to a client-owned production deployment inside your private GitHub repository and EU cloud region (Frankfurt or Amsterdam):

| Governance Layer | Interactive Sandbox (`workers.dev`) | Client Self-Hosted EU Stack |
| --- | --- | --- |
| Central Supervisor | Cloudflare Worker hybrid planner | Docker / Kubernetes TypeScript or Python supervisor container |
| Model Layer | Gemini Flash + deterministic fallback | Model-agnostic via MCP (Claude, Gemini, or EU-hosted endpoints) |
| Permission Policy | Deterministic server classifier | Versioned policy rules in client Git repo enforcing store & spend caps |
| Human Approval Gate | Stateless HMAC-SHA256 + isolate replay guard | Signed Slack / email / dashboard links + PostgreSQL idempotency locks |
| Audit & Retry Ledger | Exportable structured JSON proof | Append-only PostgreSQL ledger + dead-letter retry worker queues |

### Sibling Live Reference Assets
- [jpili.github.io](https://jpili.github.io) - Engineering portfolio hub
- [ecom-ai-triage-demo.statutorytelemetry.workers.dev](https://ecom-ai-triage-demo.statutorytelemetry.workers.dev) - E-commerce ticket triage specialist worker
- [ai-lead-ops-demo.statutorytelemetry.workers.dev](https://ai-lead-ops-demo.statutorytelemetry.workers.dev) - Multi-channel lead operations worker
- [github.com/JPili/idempotent-webhook-ledger](https://github.com/JPili/idempotent-webhook-ledger) - Idempotent webhook processing ledger

---

## License

MIT License. Copyright (c) 2026 Joshua Pili.

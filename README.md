# Multi-Store E-Commerce AI Supervisor (Cloudflare Workers Prototype)

**Live Prototype Sandbox:** [ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev](https://ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev)

Working Cloudflare Workers prototype built on fictional multi-store e-commerce fixtures (`NordLux Wellness EU`, stores `NL`, `DE`, `BE`, `FR`, `UK`) to demonstrate server-enforced orchestration safety without connecting live merchant credentials.

- **Portfolio & Notes:** [jpili.github.io](https://jpili.github.io)
- **Author:** Joshua Pili ([github.com/JPili](https://github.com/JPili))
- **Fixture Notice:** All stores, revenue numbers, SKUs, and subscriber counts are synthetic sandbox data. No live store APIs or customer records are accessed or stored.

---

## What It Demonstrates

1. **Read vs. Write Tool Separation:** Built-in specialists (`Customer Service`, `Klaviyo & Email`, `Paid Ads`, `Content & SEO`, `Shopify Store Ops`) execute read-only checks automatically (`read_auto`), while any state-mutating write action (ad spend changes, campaign launches, price updates, customer sends) pauses on a single-use HMAC-SHA256 approval token (`write_approval_required`).
2. **Fail-Closed Post-LLM Capability Boundary (`enforcePolicyAndBuildManifest` + Execution Re-Check):** Cheap regex pre-screening blocks obvious prompt-injection noise before spending LLM tokens, while the real security boundary runs deterministically post-LLM: every planned step is checked against registered agent IDs, intersected with allowed store scopes without silent substitution, verified against that agent's strict tool allowlist (`POLICY_TOOL_BLOCKED` / `POLICY_TOOL_NOT_REGISTERED`), and has its permission tier overridden server-side, then re-checked a second time at `/api/approvals/:token/decision` execution time.
3. **Simulated HTTP 429 Retry Recovery:** Enabling retry simulation injects a transient 429 fault on the first attempt and records exponential backoff timing and recovery in the run manifest.
4. **Custom Specialist Clamping (`Agents` tab):** Registering a custom specialist runs server-side verb classification so a write tool entered into a read-only field is clamped back to `write_approval_required`.
5. **Inspectable Run History (`Run History` & `Architecture & Local Run` tabs):** Each run records plain-text step summaries alongside the raw JSON manifest.

---

## Sandbox vs. Production Architecture

| Component | This Workers Prototype | Production Pattern |
| --- | --- | --- |
| Supervisor Runtime | Cloudflare Worker (optional Gemini Flash key + deterministic fallback) | Containerized TypeScript or Python worker calling Claude, Gemini, or self-hosted models |
| Policy Guardrails | Server-side tool classifier (`read_auto`, `write_approval_required`, `blocked`) | Versioned policy config enforcing store scopes, spend limits, and approval gates outside prompts |
| Human Approvals | Stateless HMAC-SHA256 tokens + per-isolate replay guard | Database-backed single-use tokens (`UNIQUE(token_id)`) + OIDC/SSO approver binding (`approver != requester`) wired to Slack, email, or admin UI |
| Retries & Audit | Browser session history + JSON export | Append-only PostgreSQL audit table + persistent retry / dead-letter queues |
| Custom Agents | Runtime registration form with server-side write clamping | Declarative specialist configs validated in CI |

---

## Local Development & Verification

### Automated Test Suite (24 Checks)

Requires Node.js 20+ (no external npm packages required to execute `npm test`):

```bash
npm test
```

Run the same HTTP checks against the deployed Worker:

```bash
node tests/smoke.mjs --live https://ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev
```

The test suite covers prompt-injection refusal, custom agent permission clamping, HMAC-SHA256 approval verification, replay (`409`) and tamper (`403`) rejection, simulated HTTP 429 recovery telemetry, store-scope isolation, HTTP security headers (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`), 16 KB body cap (`413`), and per-IP rate limiting (`429`).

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

## Related Portfolio & Code

- [jpili.github.io](https://jpili.github.io) - Portfolio and engineering notes
- [jpili.github.io/notes/wholesale-erp.html](https://jpili.github.io/notes/wholesale-erp.html) - Wholesale distribution Order-to-Cash ERP note
- [github.com/JPili/idempotent-webhook-ledger](https://github.com/JPili/idempotent-webhook-ledger) - Clean-room Python reference for idempotent payment webhooks and integer-cent ledgers

---

## License

MIT License. Copyright (c) 2026 Joshua Pili.

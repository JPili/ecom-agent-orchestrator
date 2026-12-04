# Multi-Agent Supervisor (EU E-Commerce Sandbox)

**Try the Live Demo (No Login Required):** [ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev](https://ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev)

One central AI supervisor coordinating multiple specialist e-commerce agents across European webshops, with built-in human approvals, automatic retry handling, full run history, and 100% client ownership.

- **Portfolio Hub:** [jpili.github.io](https://jpili.github.io)
- **Built & Maintained By:** Joshua Pili ([github.com/JPili](https://github.com/JPili))
- **Demo Data Notice:** All stores (`NL`, `DE`, `BE`, `FR`, `UK`), revenue figures, SKUs, and subscriber numbers belong to a fictional demo brand (`NordLux Wellness EU`). No real store credentials or customer data are accessed or stored.

---

## 60-Second Walkthrough (How to Test the Sandbox)

Open the [live demo](https://ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev) and try these five steps:

1. **Run Agents:** Pick which EU stores to include (`NL`, `DE`, `BE`, `FR`, `UK`) and click any preset scenario, or type your own plain-English request.
2. **Review What Each Specialist Did:** See which agents handled the task, which safe checks ran automatically, and which live store or ad-spend change was paused for your review.
3. **Approve or Reject Live Actions (`Approvals` tab):** Every live change waits for a human click. Decisions are tamper-checked and single-use so an approved action cannot accidentally fire twice.
4. **Add Your Own Agent (`Agents` tab):** Click **Try bol.com Example** (or enter your own specialist name, stores, and permissions in plain English), save it, and click **Run This Agent** immediately.
5. **Inspect History & Ownership (`Run History` & `Self-Hosting & Ownership` tabs):** Review plain-English run summaries, copy or download the technical run log, and see how the same structure deploys inside your own GitHub and EU cloud.

---

## How Safety, Permissions & Recovery Work (Plain English)

- **Safe Reads Run Automatically, Live Changes Always Pause:** Specialist agents (`Customer Service`, `Klaviyo & Email`, `Paid Ads`, `Content & SEO`, and `Shopify Store Ops`) can read store metrics, draft emails, and inspect orders on their own. Any live change (adjusting ad spend, launching a Klaviyo campaign, updating Shopify prices or collections, or sending customer replies) automatically pauses for human approval.
- **Dangerous Requests Are Blocked Up Front:** Attempts to skip approvals, export bulk customer contact lists, or read API keys and passwords are stopped automatically before any AI model or store connector runs.
- **Automatic Retry When a Store Is Busy:** Leave **Test Auto-Retry When a Store Is Busy** checked to see the supervisor automatically back off, retry a busy store connection, and show each attempt clearly in the summary.
- **Clear Audit Trail:** Every run, retry, approval, rejection, and security block is recorded in **Run History**, with both a plain-English summary and an exportable JSON log.

---

## How Your Team Adds a New Agent

This system is designed so your team understands how it works and can expand it without vendor lock-in:

1. Open the **Agents** tab and go to **Add a New Agent**.
2. Give the agent a plain-English name, job description, and allowed EU stores (for example, a **bol.com Marketplace** specialist scoped to `NL` and `BE`).
3. List what it is allowed to check automatically (read-only tasks) and what must pause for approval (live updates).
4. Save and run it immediately. Even if someone accidentally places a live write action into the read-only field, the server enforces the safety policy and still requires human approval.

In production inside your own repository, each specialist is stored as a clean, documented configuration and connector module so your team can inspect, edit, or duplicate agents in minutes.

---

## Moving to Your Own EU Cloud (100% Client Ownership)

This public sandbox mirrors a client-owned production deployment inside your private GitHub repository and EU cloud account (Amsterdam or Frankfurt):

| Layer | Public Sandbox (`workers.dev`) | Your Self-Hosted EU Setup |
| --- | --- | --- |
| Central Supervisor | Lightweight Cloudflare Worker demo | TypeScript or Python supervisor running in Docker on your EU server |
| AI Models & Tools | Live Gemini Flash or instant Demo Mode | Model-agnostic via MCP (Claude, Gemini, or EU-hosted models) |
| Store Connectors | Simulated EU storefront fixtures | Live Shopify, Klaviyo, Meta Ads, Google Ads, and bol.com connectors |
| Safety & Approvals | Tamper-checked single-use approval links | Signed Slack, email, or dashboard approvals backed by your database |
| Logs & Ownership | Browser session history + JSON export | Append-only PostgreSQL audit logs and retry queues in your own EU account |

---

## Technical Reference & Local Verification

For engineers reviewing the codebase or running automated checks locally:

### Automated Test Suite (25 Checks)
Requires Node.js 20+ (zero external npm dependencies needed to run the test suite):

```bash
npm test
```

Verify the live deployed Worker directly:

```bash
node tests/smoke.mjs --live https://ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev
```

The suite verifies plain-English custom agent classification, server-side permission clamping, prompt-injection blocking, HMAC-SHA256 approval token verification, tampered/replayed token rejection, retry recovery telemetry, store-scoped scenario output, and HTTP security headers (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `16 KB` payload cap, and per-IP `RATE_LIMITER` at 30 req / 60s).

### Local Preview & Optional Live AI Key

```bash
npm install
npm run dry-run
npm run dev
```

To enable live Gemini Flash orchestration (`gemini-3.6-flash` with automatic failover to `gemini-3.5-flash-lite` and instant deterministic fallback when unconfigured or rate-limited):

```bash
npx wrangler secret put GEMINI_API_KEY
npx wrangler secret put APPROVAL_SIGNING_SECRET
npm run deploy
```

---

## Related Live Demos & Code

- [jpili.github.io](https://jpili.github.io) - Full portfolio hub (zero-login interactive demos & source code)
- [ecom-ai-triage-demo.statutorytelemetry.workers.dev](https://ecom-ai-triage-demo.statutorytelemetry.workers.dev) - E-commerce customer support and order triage agent
- [ai-lead-ops-demo.statutorytelemetry.workers.dev](https://ai-lead-ops-demo.statutorytelemetry.workers.dev) - Multi-channel AI lead qualification worker
- [github.com/JPili/idempotent-webhook-ledger](https://github.com/JPili/idempotent-webhook-ledger) - Python reference architecture for safe, duplicate-proof webhook processing

---

## License

MIT License. Copyright (c) 2026 Joshua Pili.

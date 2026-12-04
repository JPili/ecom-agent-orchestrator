# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Plain HTML/CSS/JS served by a Cloudflare Worker (`wrangler.jsonc` + `workers.dev`, matching `JPili/ecom-ai-triage-agent`). Zero frontend bundler overhead, single-repo inspectable source, native Cloudflare per-IP rate limiting, and Node smoke tests (`tests/smoke.mjs`).

## Users

- **Primary user:** Non-technical or semi-technical multi-store e-commerce founders and operations leads (especially European multi-shop DTC operators running Shopify, Klaviyo, Meta Ads, Google Ads, and marketplace channels) evaluating whether to hire Joshua Pili to architect a self-owned, production multi-agent infrastructure.
- **Secondary user:** Engineering leads or technical advisors inspecting the public GitHub repository (`JPili/ecom-agent-orchestrator`) and live worker endpoints to verify code quality, structured error handling, security guardrails, and self-hosting clarity.
- **Situation & job:** Opening a zero-login link from a LinkedIn message or portfolio page (`jpili.github.io`) with 2–5 minutes of attention. They need to test-drive how one central supervisor routes real multi-store tasks across specialist agents, enforces human approval gates before risky external writes/spend, records verifiable structured audit logs, and lets their own team register new specialist agents without vendor lock-in.

## Product Purpose

Demonstrate, in a working zero-login browser sandbox backed by a real Cloudflare Worker API, how disconnected daily e-commerce AI scripts unify into a single permissioned, observable, client-owned multi-agent orchestration core.

**Success means:**
- A founder can run preset multi-store workflows or type a custom plain-language operational prompt and watch the central supervisor decompose and dispatch tasks across 5 specialist agents with visible routing reasoning, step latencies, retries/error handling, and structured outputs.
- A founder can test permission enforcement live: read-only tasks execute automatically, while risky write or spend actions (sending a Klaviyo campaign, raising Meta/Google ad spend, pushing a Shopify theme/code change, issuing a bulk refund) pause on a human-in-the-loop approval gate with interactive Approve / Reject decisions persisted in the session audit log.
- A founder can register a new custom specialist agent (name, domain, scoped read/write permissions, allowed tools, escalation rule) in plain language and immediately dispatch a task through the supervisor to that newly registered agent.
- A buyer immediately understands — in plain business language — how the exact same architecture deploys inside their own GitHub repository and EU cloud account (TypeScript/Python, MCP/Claude or Gemini model layer, Postgres/Docker) with full source-code and data ownership.

## Positioning

Unlike opaque no-code black boxes or single-purpose prompt demos, this reference sandbox exposes the real operational governance layer multi-store e-commerce teams need before trusting agents in production: deterministic permission tiers (`read_auto` vs. `write_approval_required` vs. `blocked`), idempotent execution traces with retry simulation, an inspectable self-service agent registry, and a hybrid live-LLM + deterministic-fallback runtime that stays reliable under failure.

## Operating Context

- **Access:** Public, zero-login web application hosted on Cloudflare Workers (`*.statutorytelemetry.workers.dev`) and linked from `https://jpili.github.io` alongside existing live demos (`ecom-ai-triage-demo`, `ai-lead-ops-demo`) and `JPili/idempotent-webhook-ledger`.
- **Evaluation workflow:** Typically reviewed on desktop browser during European business hours (CET) before or during a 15-minute discovery video call, and occasionally skimmed on mobile LinkedIn in-app browser.
- **Multi-store EU e-commerce domain:** Operates across multiple European storefronts (e.g., NL, DE, BE, FR, UK synthetic shops) integrating concepts from Shopify, Klaviyo, Meta Ads, Google Ads, and marketplace operations (e.g., bol).
- **Ownership & handoff ritual:** Every capability shown in the sandbox maps directly to inspectable source code in `JPili/ecom-agent-orchestrator` and plain-language self-hosting documentation so non-technical founders see they will never be locked into an external vendor.

## Capabilities and Constraints

- **Hybrid Execution Engine:** Live Gemini Flash structured orchestration (using Worker secret `GEMINI_API_KEY` with automatic model failover) paired with an automatic deterministic fallback engine so preset runs and custom prompts still execute cleanly with zero downtime if API keys are absent, rate-limited, or degraded. Every response explicitly declares its execution mode (`live_gemini` vs. `deterministic_fallback`) — never faking live LLM execution when fallback ran.
- **Core Specialist Roster (5 built-in + user-extensible):**
  1. `Customer Service Agent` (multi-language order lookup, draft replies, refund escalation)
  2. `Klaviyo & Email Agent` (segment analysis, flow diagnostics, gated campaign sends)
  3. `Paid Ads Agent` (Meta/Google ROAS & CPA monitoring, gated budget changes)
  4. `Content & SEO Agent` (product copy, multi-locale SEO drafts across EU storefronts)
  5. `Shopify Dev Agent` (storefront health checks, metafield/theme diffs, gated deployments)
- **Permission & Approval Enforcement:** Server-side policy engine (not merely UI cosmetics) classifies every tool call by permission tier, pauses `write_approval_required` actions with server-tracked approval tokens, blocks forbidden/prompt-injected actions deterministically, and records every state transition in an exportable JSON audit log.
- **Error Handling & Retry Visibility:** Built-in fault/retry simulation (e.g., simulated connector timeout / HTTP 429 on an upstream API with exponential backoff recovery or dead-letter escalation) so buyers can verify reliability engineering firsthand.
- **Self-Service Agent Registry:** Live form + inspectable JSON schema allowing the visitor to add a custom specialist agent during their session (scoped store access, allowed tools, approval requirement) and route subsequent supervisor tasks to it.
- **Security & Cost Guardrails:** Cloudflare native per-IP rate limiting on `/api/*` endpoints, strict input length limits, prompt-injection pattern screening, zero persistent PII storage, zero authentication/credential forms, and `$0` Cloudflare Workers free-tier hosting.
- **Strict Brand Neutrality:** Zero client-specific names, logos, or proprietary data (specifically zero Liroma references). Built strictly as a reusable, generic reference architecture owned by Joshua Pili.

## Brand Commitments

- **Owner / Attribution:** Built and maintained by **Joshua Pili** (`https://jpili.github.io`, `https://github.com/JPili`).
- **Voice:** Plain-language, calm, senior-engineering clarity. Explain technical safeguards (permissions, idempotency, retries, self-hosting) in business terms a non-technical founder grasps in seconds, without hype, buzzwords, or patronizing oversimplification.
- **Truthfulness Constraint:** Every label, badge, latency readout, and mode indicator must reflect real runtime behavior (actual measured execution duration, real `live_gemini` vs. `deterministic_fallback` status, clearly marked synthetic store fixtures).

## Evidence on Hand

- **Sibling live portfolio assets (verified live HTTP 200):**
  - Portfolio hub: `https://jpili.github.io` (`JPili/jpili.github.io`)
  - E-commerce triage specialist worker: `https://ecom-ai-triage-demo.statutorytelemetry.workers.dev` (`JPili/ecom-ai-triage-agent`)
  - Multi-channel lead ops worker: `https://ai-lead-ops-demo.statutorytelemetry.workers.dev` (`JPili/ai-lead-ops-agent`)
  - Idempotent webhook ledger engine: `https://github.com/JPili/idempotent-webhook-ledger`
- **Sandbox Data:** All stores, revenue figures, SKUs, campaigns, customer orders, and ad metrics inside this app are **synthetic EU multi-store fixtures** created solely for interactive demonstration.
- **Explicit Absences (must never be fabricated):** No client logos, no named customer testimonials, no real merchant credentials/live store connections, no fabricated uptime SLAs, and no claims that this demo is running on real customer data.

## Product Principles

1. **Governance before autonomy:** Make permission tiers, human approval gates, and audit trails first-class operational controls, not hidden debug footnotes.
2. **Plain language over developer jargon:** A non-technical founder should understand what every agent did, why it paused for approval, and how to add a new agent without reading source code.
3. **Real server enforcement, honest runtime telemetry:** Policy enforcement, rate limits, error retries, and `live_gemini` vs. `deterministic_fallback` reporting must happen truthfully in Worker code — never faked in the DOM.
4. **Zero-lock-in transparency:** Every workflow, agent definition, and architecture note should make it obvious how the client owns 100% of the code, data, and deployment in their own EU cloud.
5. **Fast, frictionless first run:** A visitor arriving cold must be able to trigger a meaningful multi-agent orchestration run, approve or reject a gated write, and add a custom agent within 60 seconds — zero login, zero setup.

## Accessibility & Inclusion

- Must support full keyboard navigation across task launching, specialist step inspection, approval decisions, and custom agent registration, with clear focus visibility and accessible status announcements for live execution/approval updates.
- Must remain usable and legible both on desktop monitors and narrower mobile/in-app browser viewports (e.g., LinkedIn mobile webview).
- Status states (auto-approved read, awaiting human approval, approved, rejected, retried, blocked) must never rely on color alone — always pair with explicit text labels and clear structural badges.

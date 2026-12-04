---
version: 1
slug: "src-ui-html"
primary_target: "src/ui.html"
related_targets: ["src/index.js"]
---

# Surface Brief — E-Commerce Multi-Agent Supervisor (`src/ui.html`, `src/index.js`)

- **Scope & Mode:** Single-page interactive web application (`Operate` mode) served from a Cloudflare Worker (`src/index.js` + `src/ui.html`).
- **Audience & Job:** Non-technical and semi-technical EU multi-store e-commerce founders (and engineering reviewers) test-driving a zero-login multi-agent supervisor in 2–5 minutes: dispatching multi-store workflows across 5 specialists, resolving server-enforced human approval holds, inspecting retry/error recovery and exportable JSON audit proofs, registering a custom specialist agent, and reviewing plain-language self-hosting architecture.
- **Constraints:** Strict brand neutrality (synthetic EU multi-store fixtures only — zero client branding), honest runtime mode (`live_gemini` vs. `deterministic_fallback`), server-enforced permission tiers (`read_auto`, `write_approval_required`, `blocked`), Cloudflare per-IP rate limiting, keyboard accessibility, desktop + mobile LinkedIn webview responsiveness.

## Direction contract

- **THESIS:** Multi-store e-commerce agent orchestration presented as an Antwerp Customs Clearing manifest workbench — refusing generic white-and-slate SaaS KPI dashboards and dark developer terminals by making origin stores, specialist routing, permission clearance, and signed release stamps the primary operational grammar.
- **OWN-WORLD:** Committed harbour-navy (`#14213D`) top navigation shell over an archival bond paper work bed (`#F6F4EE`) with crisp white (`#FFFFFF`) hairline-bordered manifest sheets (`#DFDAD0`), forest-green (`#166534`) cleared release stamps, hold-amber (`#B45309`) pending write holds, rejection-crimson (`#B91C1C`) blocked/rejected states, and carbon-indigo (`#3730A3`) retry badges; workhorse neo-grotesk UI type (`Inter`) paired strictly with tabular monospace (`IBM Plex Mono`) for latencies, tokens, store codes, and JSON audit proofs.
- **STORY:** Within 10 seconds a founder understands that one central supervisor coordinates 5 specialist agents across EU shops, auto-clears read tasks, pauses risky writes/spend on a server-enforced human gate, recovers cleanly from API faults, lets their team add new agents without code, and runs entirely inside their own EU cloud; they immediately run a workflow, approve or reject a held write, inspect the audit proof, and register a custom agent.
- **FIRST VIEWPORT:** Full-width harbour-navy top bar (`64px`, product title + 5 single-line workspace views: Dispatch, Approvals, Agent Registry, Audit Trail, Self-Host Docs), immediately below it the signature horizontal **Clearance Manifest Strip** showing live chain state (`Origin Stores -> Active Specialists -> Policy Clearance -> Release Stamp` plus real runtime mode and total ms), and below that a 1.3 : 0.85 two-column desktop workbench pairing the store-scope toggles, preset/custom prompt composer with primary `Dispatch Run` action, and tabular Specialist Execution Manifest on the left against the inline Release Sign-Off Gate (`Sign & Release` / `Reject Action`) and live Structured Audit Proof on the right; stacks cleanly on mobile viewports.
- **FORM:** Antwerp Customs Clearing (Candidate 1 of 7 — `IMPECCABLE’S PICK`, chosen via decision board over Candidate 3), `seed:afcc4ffe7a64bcf4`. Signature interaction: live Clearance Manifest Strip stepping deterministically as each specialist clears, retries, or pauses on a server-issued approval token, updating the inline Release Sign-Off bar and immutable JSON ledger instantaneously on Approve/Reject without modal popups.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

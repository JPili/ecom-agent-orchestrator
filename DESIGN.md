---
name: "Multi-Agent Supervisor"
description: "Antwerp Customs Clearing visual system for permissioned EU multi-store e-commerce agent orchestration."
colors:
  harbour-navy: "#14213D"
  harbour-navy-hover: "#1E3158"
  harbour-navy-tab: "#23355B"
  seal-green: "#166534"
  seal-green-deep: "#14532D"
  seal-green-bg: "#DCFCE7"
  seal-green-surface: "#F0FDF4"
  seal-green-border: "#86EFAC"
  hold-amber: "#92400E"
  hold-amber-deep: "#78350F"
  hold-amber-border: "#D97706"
  hold-amber-bg: "#FEF3C7"
  hold-amber-surface: "#FFFBEB"
  hold-amber-beacon: "#F59E0B"
  refusal-crimson: "#991B1B"
  refusal-crimson-deep: "#7F1D1D"
  refusal-crimson-bg: "#FEE2E2"
  refusal-crimson-surface: "#FEF2F2"
  refusal-crimson-border: "#FCA5A5"
  retry-indigo: "#3730A3"
  retry-indigo-deep: "#312E81"
  retry-indigo-bg: "#E0E7FF"
  retry-indigo-surface: "#EEF2FF"
  retry-indigo-border: "#A5B4FC"
  archival-paper: "#F6F4EE"
  manifest-sheet: "#FFFFFF"
  stone-band: "#FAF8F4"
  composer-tint: "#FCFBF8"
  hairline-border: "#DFDAD0"
  control-border: "#C8C1B2"
  section-divider: "#ECE7DD"
  row-hairline: "#F1EDE4"
  slate-muted: "#475569"
  slate-soft: "#596375"
  navy-chrome-text: "#D2DCEB"
  navy-tag-text: "#A9BDD9"
  proof-code-ink: "#E2E8F0"
typography:
  headline:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  body-dense:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.03em"
    fontFeature: '"tnum"'
  code:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11.5px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
    fontFeature: '"tnum"'
rounded:
  xs: "4px"
  sm: "5px"
  md: "6px"
  lg: "8px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "18px"
  xl: "20px"
  2xl: "28px"
components:
  button-primary:
    backgroundColor: "{colors.harbour-navy}"
    textColor: "{colors.manifest-sheet}"
    typography: "{typography.body-dense}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.harbour-navy-hover}"
  button-approve:
    backgroundColor: "{colors.seal-green}"
    textColor: "{colors.manifest-sheet}"
    typography: "{typography.body-dense}"
    rounded: "{rounded.md}"
    padding: "9px 16px"
  button-approve-hover:
    backgroundColor: "{colors.seal-green-deep}"
  button-reject:
    backgroundColor: "{colors.manifest-sheet}"
    textColor: "{colors.refusal-crimson}"
    typography: "{typography.body-dense}"
    rounded: "{rounded.md}"
    padding: "9px 16px"
  button-reject-hover:
    backgroundColor: "{colors.refusal-crimson-surface}"
  button-secondary:
    backgroundColor: "{colors.manifest-sheet}"
    textColor: "{colors.harbour-navy}"
    rounded: "{rounded.md}"
    padding: "7px 12px"
  button-secondary-hover:
    backgroundColor: "{colors.stone-band}"
  tab-nav:
    textColor: "{colors.navy-chrome-text}"
    typography: "{typography.body-dense}"
    rounded: "{rounded.md}"
    padding: "7px 13px"
  tab-nav-active:
    backgroundColor: "{colors.harbour-navy-tab}"
    textColor: "{colors.manifest-sheet}"
  store-toggle:
    backgroundColor: "{colors.manifest-sheet}"
    textColor: "{colors.slate-muted}"
    typography: "{typography.code}"
    rounded: "{rounded.sm}"
    padding: "4px 9px"
  store-toggle-active:
    backgroundColor: "{colors.harbour-navy}"
    textColor: "{colors.manifest-sheet}"
  manifest-sheet:
    backgroundColor: "{colors.manifest-sheet}"
    textColor: "{colors.harbour-navy}"
    rounded: "{rounded.lg}"
  stamp-cleared:
    backgroundColor: "{colors.seal-green-bg}"
    textColor: "{colors.seal-green}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "3px 8px"
  stamp-held:
    backgroundColor: "{colors.hold-amber-bg}"
    textColor: "{colors.hold-amber}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "3px 8px"
  stamp-retried:
    backgroundColor: "{colors.retry-indigo-bg}"
    textColor: "{colors.retry-indigo}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "3px 8px"
  stamp-blocked:
    backgroundColor: "{colors.refusal-crimson-bg}"
    textColor: "{colors.refusal-crimson}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "3px 8px"
  input-field:
    backgroundColor: "{colors.manifest-sheet}"
    textColor: "{colors.harbour-navy}"
    typography: "{typography.body-dense}"
    rounded: "{rounded.md}"
    padding: "8px 10px"
  audit-proof-panel:
    backgroundColor: "{colors.harbour-navy}"
    textColor: "{colors.proof-code-ink}"
    typography: "{typography.code}"
    padding: "14px 18px"
---

# Design System: Multi-Agent Supervisor

## Overview

**Creative North Star: "Antwerp Customs Clearing"**

The Multi-Agent Supervisor visual system frames cross-store e-commerce AI orchestration as a European port customs clearing desk: crisp white manifest sheets resting on warm archival bond paper, anchored by a committed harbour-navy top shell and marked with high-contrast, ink-stamped clearance outcomes. Rather than borrowing the floating cards of generic white-and-slate SaaS KPI dashboards or the neon syntax glow of dark developer terminals, the interface treats every agent run as an inspectable bill of lading where origin storefronts, specialist routing, server-enforced permission holds, retry recovery, and signed release receipts remain legible in one calm scan.

Operational governance drives every visual decision. Read-only diagnostics clear quietly in forest-green ink; writes, live sends, and budget edits cut decisively across the right-hand manifest sheet in a full-bleed amber hold band so a non-technical founder can read the business impact, add an optional audit note, and release or reject the server-signed token inline without modal interruption. Machine facts (latencies, manifest IDs, store codes, tool names, and the recessed harbour-navy JSON proof ledger) stay locked in tabular monospace so founders and engineering reviewers share one truthful instrument panel.

**Key Characteristics:**
- Warm archival bond paper workspace bed (`#F6F4EE`) paired with crisp white hairline-bordered manifest sheets (`#FFFFFF`) and stone-tinted control bands (`#FAF8F4`).
- Committed harbour-navy (`#14213D`) structural anchor used for the `64px` top navigation shell, primary actions, active store toggles, primary text ink, and the recessed JSON audit proof well.
- Strict four-hue operational clearance vocabulary (forest seal green for cleared/approved, deepened customs amber for write hold, refusal crimson for blocked/rejected, and carbon indigo for 429 retry recovered or custom agents) always paired with explicit text labels and `14px` inline SVG stroke glyphs.
- High-density neo-grotesk prose (`Inter`) strictly separated from tabular monospace telemetry (`IBM Plex Mono`) with zero marketing display hero bloat.
- Nearly flat paper-and-hairline elevation (`1px` warm borders plus a `0 1px 3px rgba(20, 33, 61, 0.04)` sheet lift) and inline non-modal approval sign-off.

## Colors

A warm archival neutral canvas bounded by deep harbour navy, reserving saturated chroma strictly for operational clearance stamps and human sign-off states.

### Primary
- **Harbour Navy** (`#14213D`): Structural anchor for the full-width top navigation shell, primary `Dispatch Run` and `Validate & Register Agent` buttons, active EU store toggle chips, primary body/heading ink, text selection fill, checkbox accents, and the recessed Structured Audit Proof JSON panel.
- **Harbour Navy Hover** (`#1E3158`): Hover state fill for primary harbour-navy action buttons.
- **Harbour Navy Tab** (`#23355B`): Active navigation tab fill inside the topbar, paired with a `#364E7C` border and crisp white label.

### Secondary
Semantic clearance accents express server-enforced permission tiers and runtime states. Note: in the shipped build, hold amber (`#92400E`) and refusal crimson (`#991B1B`) were deepened from the initial concept brief (`#B45309` and `#B91C1C`) to exceed 6.3:1 contrast against warm tinted stamp and row fills.
- **Forest Seal Green** (`#166534`): Cleared and approved stamp ink, `Sign & Release` approval CTA background, live-engine readout text, and Self-Host Docs guarantee checkmarks.
- **Forest Seal Deep** (`#14532D`): Hover fill for `Sign & Release` and body/metadata ink inside green cleared gate bands and policy banners.
- **Forest Seal Tint** (`#DCFCE7` badge fill / `#F0FDF4` surface / `#86EFAC` border): Cleared/approved stamp badges, completed step pills, live engine badge, and cleared gate band surfaces.
- **Customs Hold Amber** (`#92400E`): Pending write-hold stamp ink, held clearance step-pill ink, and pending token metadata.
- **Customs Hold Deep** (`#78350F`): Body copy, tool metadata, store lines, and clamped-policy banner ink inside amber surfaces.
- **Customs Hold Border** (`#D97706`): Stamp and step-pill strokes plus `1.5px` top and bottom full-bleed rules framing an active write hold inside the right-hand Release Sign-Off sheet.
- **Customs Hold Tint** (`#FEF3C7` badge fill / `#FFFBEB` surface): Held stamp badges, held manifest table rows, pending approval rows, and the active Release Sign-Off hold band.
- **Customs Hold Beacon** (`#F59E0B`): High-visibility numeric counter pill on the topbar `Approvals` tab whenever pending holds exceed zero, paired with `#14213D` text (`7.44:1` contrast).
- **Refusal Crimson** (`#991B1B`): Blocked and rejected stamp ink, `Reject Action` button label, error metadata, and active security-test preset label.
- **Refusal Crimson Deep** (`#7F1D1D`): Inline error alert copy, blocked manifest row subtext, and rejected gate-band prose.
- **Refusal Crimson Tint** (`#FEE2E2` badge fill / `#FEF2F2` surface / `#FCA5A5` border): Blocked/rejected stamps, blocked manifest rows, `Reject Action` hover fill/border, and pre-execution security refusal surfaces.
- **Carbon Indigo** (`#3730A3` ink / `#312E81` deep tint ink / `#E0E7FF` badge fill / `#EEF2FF` surface / `#A5B4FC` border): HTTP 429 retry-recovered stamps, retried manifest rows, recovered clearance step pills, and `CUSTOM` user-registered specialist pills.

### Neutral
- **Archival Bond Paper** (`#F6F4EE`): Full-viewport workspace canvas background and scrollbar track.
- **Manifest Sheet White** (`#FFFFFF`): Primary container sheets, Clearance Manifest Strip bar, text inputs, secondary/reject buttons, and inverse text on navy and forest-green fills.
- **Stone Band** (`#FAF8F4`): Recessed warm surface for controls bands, table column headers, expanded step detail panels, default clearance step pills, proof toolbars, and documentation link pills.
- **Composer Tint** (`#FCFBF8`): Barely-warm transitional surface framing the plain-language prompt composer between the stone controls band and white routing rationale.
- **Hairline Border** (`#DFDAD0`): Outer `1px` structural stroke on manifest sheets, Clearance Manifest Strip bottom rule, and neutral step-pill outlines.
- **Control Border** (`#C8C1B2`): Durable `1px` interactive border on prompt textareas, registry form inputs, secondary buttons, and documentation link pills.
- **Section Divider** (`#ECE7DD`): Internal `1px` horizontal dividers separating bands inside a manifest sheet and neutral standby stamp fill.
- **Row Hairline** (`#F1EDE4`): Subtle `1px` row separator inside manifest, approval, registry, and audit tables.
- **Slate Muted** (`#475569`): Secondary body prose, supervisor routing rationale, gate descriptions, documentation paragraphs, and unselected store toggle text (`7.58:1` on white).
- **Slate Soft** (`#596375`): Uppercase monospace table headers, control labels, tool subtext, input placeholders, timestamps, and empty states (`5.71:1` on `#FAF8F4`, `6.06:1` on `#FFFFFF`).
- **Navy Shell Chrome** (`#D2DCEB` inactive tabs / `#A9BDD9` inline brand descriptor / `#E2E8F0` JSON proof code): High-contrast pale cool inks strictly for `#14213D` harbour-navy surfaces (`8.34:1` to `12.96:1`).

### Named Rules
**The Status-Only Chroma Rule.** Saturated color is reserved exclusively for operational clearance states (forest seal green, customs amber, refusal crimson, carbon indigo) and the harbour-navy architectural shell; all ambient workspace beds, sheets, bands, and borders stay strictly in warm archival paper and stone neutrals.

**The Paired-Stamp Rule.** No permission tier or execution outcome may rely on color alone; every tinted stamp, pill, or alert pairs its hue with an explicit uppercase monospace status label (`CLEARED`, `HELD`, `RETRIED`, `BLOCKED`, `REJECTED`, `READ_AUTO`, `WRITE_GATE`) and a `14px` inline SVG stroke icon.

**The Surface-Matched Ink Rule.** Whenever a table row, gate band, or policy banner shifts onto a semantic surface (`#FFFBEB`, `#F0FDF4`, `#FEF2F2`, `#EEF2FF`), secondary prose and monospace metadata switch to the matching deepened tint-ink (`#78350F`, `#14532D`, `#7F1D1D`, `#312E81`) rather than cool slate grey so legibility stays above 6:1.

## Typography

**Display & Headline Font:** `Inter` (with `system-ui, -apple-system, sans-serif` fallback)
**Body Font:** `Inter` (with `system-ui, -apple-system, sans-serif` fallback)
**Label/Mono Font:** `IBM Plex Mono` (with `ui-monospace, SFMono-Regular, Menlo, monospace` fallback)

**Character:** Utilitarian European precision with calm operational authority. `Inter` carries all founder-facing prose, sheet headings, and controls with tight negative tracking on bold titles, while `IBM Plex Mono` enforces tabular alignment on every verifiable machine fact.

### Hierarchy
- **Headline** (`700`, `19px` desktop / `17px` below `480px`, `1.2` line-height, `-0.02em` tracking): Topbar application identity (`Multi-Agent Supervisor`).
- **Title** (`700`, `16px`, `1.3` line-height, `-0.015em` tracking): Manifest sheet headers (`Cross-Store Clearance Manifest`, `Release Sign-Off & Structured Proof`), Self-Host Docs section headings, and inline sign-off gate prompts.
- **Body** (`400`, `14px` root base, `1.5` line-height): Default document baseline and Self-Host Docs prose constrained to `72ch` max line length.
- **Body Dense** (`400` to `600`, `13px`, `1.45` line-height): Table cells, supervisor routing rationale, release gate explanations (`68ch` max-width), prompt inputs (`13.5px`), topbar tabs, and primary/approval button labels.
- **Label** (`600`, `11px`, `1.4` line-height, `0.02em` to `0.06em` tracking, uppercase `IBM Plex Mono`, `tabular-nums`): Table column headers, `EU STORES` control labels, permission stamps, manifest run tags, token metadata, tool sub-identifiers, and the inline topbar descriptor.
- **Code** (`400` to `600`, `11.5px`, `1.55` line-height, `IBM Plex Mono`, `tabular-nums`): Recessed Structured Audit Proof JSON panel, expanded tool-argument/retry code blocks, live engine/latency readout, and store ISO toggle chips.

### Named Rules
**The Instrument-Mono Rule.** `IBM Plex Mono` with `font-variant-numeric: tabular-nums` is strictly reserved for machine-verifiable telemetry (latencies, manifest and token IDs, EU store ISO codes, tool signatures, permission stamps, table column labels, and JSON audit proofs) while all plain-language routing explanations, headings, and founder actions remain in `Inter`.

**The Quiet-Density Rule.** Operational views omit oversized marketing hero display scales; visual hierarchy comes from crisp `700` vs. `400` weight contrast, tight negative tracking on `16px-19px` headings, and hairline band stratification rather than tall vertical type jumps.

## Layout

The application follows a three-tier architectural stack: a full-width harbour-navy top navigation bar (`min-height: 64px`, `padding: 10px 28px`), a full-width white Clearance Manifest Strip (`padding: 12px 28px`) anchored immediately below it, and a centered workspace container (`max-width: 1440px`, `padding: 20px 28px 36px`) over archival bond paper.

Inside the workspace, primary operational views use asymmetric desktop two-column grids (`gap: 20px`, `align-items: start`):
- **Manifest Dispatch:** `1.3fr : 0.85fr` (`minmax(0, 1.3fr) minmax(360px, 0.85fr)`) pairing the multi-store composer and Specialist Execution Manifest on the left against the inline Release Sign-Off Gate and Structured Audit Proof on the right.
- **Agent Registry:** `1.25fr : 0.95fr` (`minmax(0, 1.25fr) minmax(340px, 0.95fr)`) pairing the active specialist roster table on the left against the plain-language custom agent registration form on the right.
- **Approvals, Audit Trail, and Self-Host Docs:** Single full-width manifest sheets, with documentation prose and lists capped at `72ch`.

**Spacing Rhythm:** Horizontal shell padding stays at `28px` on desktop; sheet interiors follow a consistent `18px` horizontal inset across headers, controls bands, composers, rationale strips, table cells, gate bands, forms, and JSON logs, paired with `6px` inline chip gaps, `10px` to `14px` vertical band padding, and `20px` inter-sheet gutters.

**Responsive Behavior:**
- **`<= 1060px` (Tablet / Narrow Desktop):** Both asymmetric two-column grids collapse to a single `1fr` stack.
- **`<= 760px` (Compact / Mobile Webview):** Shell and sheet horizontal padding tightens to `14px` (`12px` on workspace and table cells); the prompt composer stacks vertically with a `100%`-width `Dispatch Run` button; preset workflow buttons switch to a single-row horizontally scrollable strip (`flex-wrap: nowrap; overflow-x: auto`); two-column form and expanded step detail grids collapse to `1fr`; navigation spans `100%`.
- **`<= 600px` (Mobile Card-Grid Table):** The manifest table header hides (`display: none`) and each specialist row converts into a two-column CSS Grid card (`minmax(0, 1fr) auto`) placing agent name and tool top-left, permission stamp top-right, full-width summary below, and inline latency appended to the store line; prompt textarea height expands to `132px` min-height.
- **`<= 480px` (Narrow Mobile):** Brand heading trims from `19px` to `17px`, and `.chain-arrow` separators plus `.fixture-tag` hide to preserve step-pill legibility.

## Elevation & Depth

Antwerp Customs Clearing uses an almost-flat paper-and-hairline elevation model rather than stacked Material shadows or translucent glass surfaces. Visual separation is achieved by stepping through warm neutral tones: archival bond paper (`#F6F4EE`) beneath crisp white manifest sheets (`#FFFFFF`), subdivided internally by stone bands (`#FAF8F4`), composer tint (`#FCFBF8`), hairline rules, and a single recessed dark harbour-navy JSON proof well (`#14213D`).

### Shadow Vocabulary
- **Sheet Ambient Hairline** (`box-shadow: 0 1px 3px rgba(20, 33, 61, 0.04)`): Applied exclusively to top-level manifest sheets to lift white archival paper gently off the `#F6F4EE` canvas without creating floating-card visual noise.
- **Stamp Confirmation Pulse** (`@keyframes stampConfirm`: `0 0 0 0 rgba(20, 33, 61, 0.22)` -> `0 3px 10px rgba(20, 33, 61, 0.14)` -> `0 0 0 0` over `420ms cubic-bezier(0.16, 1, 0.3, 1)`): Transient stamp impression fired on the final `STAMP:` pill when a run completes or a founder signs/rejects a hold. Under `prefers-reduced-motion: reduce`, all animation and transition durations collapse to `0.01ms`.

### Named Rules
**The Hairline-First Rule.** Containment and hierarchy are built from `1px` warm stone hairlines (`#DFDAD0` sheet frame, `#ECE7DD` band dividers, `#F1EDE4` table row lines) and tonal shifts across paper, sheet, and stone surfaces, never layered drop shadows, glowing borders, or blurred glass cards.

## Shapes

Controlled, utilitarian precision with restrained corner rounding calibrated strictly to element scale:
- **Micro Stamps & Inline Toggles (`4px` radius):** Permission stamps, `CUSTOM` agent badges, and expandable row toggle focus frames.
- **Compact Controls & Readouts (`5px` radius):** EU store ISO toggles, preset workflow selectors, filter buttons, compact `.btn-xs` utility buttons, live engine readouts, fixture tags, and expanded JSON argument blocks.
- **Primary Interactive Controls (`6px` radius):** Topbar navigation tabs, Clearance Manifest step pills, primary/approve/reject/secondary buttons, text inputs, textareas, and documentation link pills.
- **Document Containers (`8px` radius):** Top-level manifest sheets with `overflow: hidden` so full-bleed internal bands, tinted table rows, and the dark JSON proof panel clip cleanly to the sheet boundary.
- **Numeric Counters (`999px` pill radius):** Strictly reserved for compact pending-approval and agent-roster counts inside topbar tabs.

**Stroke & Icon Geometry:** Default borders are crisp `1px solid`, stepping up to `1.5px solid #D97706` on the top and bottom edges of an active write-hold gate band so unresolved human sign-offs cut unambiguously across the page. All icons are `14px × 14px` inline SVGs (`viewBox="0 0 16 16"`, `stroke-width: 1.75`, `stroke-linecap: round`, `stroke-linejoin: round`) inheriting `currentColor`.

## Components

### Navigation (Harbour-Navy Topbar & Tablist)
Full-width structural anchor (`min-height: 64px`, `#14213D` background, `1px solid #0C1528` bottom rule) keeping workspace switching single-line and keyboard-routable (`ArrowLeft` / `ArrowRight` across `role="tab"` items).
- **Default Tab:** Transparent background, `#D2DCEB` text, `13px` `Inter` (`500`), `7px 13px` padding, `6px` radius.
- **Hover / Active / Focus:** Hover washes with `rgba(255, 255, 255, 0.08)` and white text (`140ms cubic-bezier(0.16, 1, 0.3, 1)`); selected tab (`aria-selected="true"`) shifts to `#23355B` fill with `1px solid #364E7C`, `#FFFFFF` text, and `600` weight; keyboard `:focus-visible` uses a `2px solid #93C5FD` outline (`2px` offset) against the dark shell.
- **Counters:** `11px` tabular `IBM Plex Mono` pills (`999px` radius, `1px 6px` padding) using `rgba(255, 255, 255, 0.14)` at rest and switching to Customs Hold Beacon (`#F59E0B` fill, `#14213D` ink) when pending approvals > 0.

### Clearance Manifest Strip (Signature Component)
Persistent horizontal status strip (`#FFFFFF` background, `1px solid #DFDAD0` bottom hairline, `12px 28px` padding) surfacing real-time orchestration state above the fold.
- **Chained Step Pills:** Four sequential stations (`ORIGIN` -> `SPECIALISTS` -> `CLEARANCE` -> `STAMP`) rendered as `6px`-radius badges (`6px 11px` padding, `11.5px` `600` `Inter` with `tabular-nums`), linked by `14px` `#64748B` SVG arrows. Each station transitions (`220ms cubic-bezier(0.16, 1, 0.3, 1)`) across neutral (`#FAF8F4`/`#DFDAD0`), cleared (`#F0FDF4`/`#86EFAC`/`#166534`), held (`#FFFBEB`/`#D97706`/`#92400E`), retried (`#EEF2FF`/`#A5B4FC`/`#3730A3`), and blocked (`#FEF2F2`/`#FCA5A5`/`#991B1B`), firing the `420ms` `stampConfirm` pulse on completion or sign-off.
- **Engine Cluster:** Right-aligned honest runtime readout (`11.5px` `IBM Plex Mono`, `5px 10px` padding, `5px` radius) reporting actual `live_gemini`, `deterministic_fallback` (`#F8FAFC` / `#CBD5E1` / `#1E3A5F`), or `deterministic_policy_screen` status plus measured milliseconds, alongside the `Synthetic NordLux EU Fixtures` disclosure tag.

### Buttons
Crisp, rectangular tactile controls with uniform `6px` corners (stepping down to `5px` and `4px 9px` padding in compact `.btn-xs` table/toolbar actions) and `2px solid #14213D` focus-visible rings (`2px` offset).
- **Primary (`Dispatch Run` / `Validate & Register Agent`):** Harbour Navy (`#14213D`) fill, `#FFFFFF` text, `13px` `600` `Inter`, `10px 18px` padding, `42px` min-height; hovers to `#1E3158` (`140ms ease`); disabled drops to `0.6` opacity with `wait` cursor.
- **Approve (`Sign & Release`):** Forest Seal Green (`#166534`) fill, `#FFFFFF` text, `13px` `600`, `9px 16px` padding, `flex: 1` inside gate actions; hovers to `#14532D`.
- **Reject (`Reject Action`):** White (`#FFFFFF`) fill, Refusal Crimson (`#991B1B`) text, `1px solid #FCA5A5` border, `9px 16px` padding; hovers to `#FEF2F2` with `#991B1B` border.
- **Secondary / Utility (`Copy JSON`, `Download JSON`, `Test Route`):** White (`#FFFFFF`) fill, `#14213D` ink, `1px solid #C8C1B2` border, `12px` `600`, `7px 12px` padding; hovers to `#FAF8F4` with `#14213D` border.

### Chips & Toggle Controls
Compact `5px`-radius controls grouped inside the `#FAF8F4` controls band and audit filter bar.
- **Store Scope Toggles:** `11.5px` `600` `IBM Plex Mono` ISO chips (`NL`, `DE`, `BE`, `FR`, `UK`), `4px 9px` padding, white fill with `#475569` ink at rest, inverting to solid Harbour Navy (`#14213D`) with white text when `aria-pressed="true"`.
- **Preset & Filter Selectors:** `12px` `500` `Inter` chips (`5px 10px` padding), warming on hover and deepening to bold `#14213D` fill/border contrast when pressed; security prompt-injection presets switch to Refusal Crimson (`#FEF2F2` surface, `#991B1B` border/ink) when active.

### Permission & Status Stamps
Compact `4px`-radius ink-stamp badges (`11px` `600` uppercase `IBM Plex Mono`, `3px 8px` padding, `5px` icon gap) pairing a `14px` inline SVG icon with exact status text:
- **Cleared / Approved / Read Auto:** `#DCFCE7` fill, `#166534` ink, `1px solid #86EFAC`, check icon.
- **Held / Write Gate:** `#FEF3C7` fill, `#92400E` ink, `1px solid #D97706`, clock-hold icon.
- **Retried:** `#E0E7FF` fill, `#3730A3` ink, `1px solid #A5B4FC`, refresh-arc icon.
- **Blocked / Rejected:** `#FEE2E2` fill, `#991B1B` ink, `1px solid #FCA5A5`, slash-circle or cross icon.
- **Standby / Neutral:** `#ECE7DD` fill, `#14213D` ink, `1px solid` warm stone border.

### Archival Manifest Sheets & Expandable Tables
- **Sheet Container:** White (`#FFFFFF`) surface, `1px solid #DFDAD0`, `8px` radius, `0 1px 3px rgba(20, 33, 61, 0.04)` ambient hairline shadow, `overflow: hidden`.
- **Internal Stratification:** White `14px 18px` header (`.sheet-hd`) -> `#FAF8F4` controls/filter band -> `#FCFBF8` prompt composer -> white routing rationale strip -> `#FAF8F4` uppercase monospace `th` row (`10px 18px`) -> white `12px 18px` `td` rows separated by `#F1EDE4` hairlines.
- **Row Semantic States & Expansion:** Held (`#FFFBEB`), retried (`#EEF2FF`), and blocked (`#FEF2F2`) rows tint full-width with surface-matched tint-ink subtext. Clicking the semantic `<button class="row-toggle">` rotates its `14px` chevron `90deg` (`140ms cubic-bezier(0.16, 1, 0.3, 1)`) and reveals a pre-built `#FAF8F4` detail row without rebuilding the table body or losing keyboard focus.

### Inputs & Registry Form Controls
- **Style:** White (`#FFFFFF`) background, `1px solid #C8C1B2` border, `6px` radius, `#14213D` text, `#596375` placeholder at `opacity: 1`. Padding is `9px 12px` on the multi-line prompt composer (`76px` min-height desktop / `132px` below `600px`) and `8px 10px` on single-line gate notes and registry inputs.
- **Focus & Checkboxes:** `2px solid #14213D` focus-visible outline (`2px` offset); native checkboxes use `accent-color: #14213D` (`14px` to `15px` square).

### Inline Release Sign-Off Gate (Signature Component)
Full-bleed interactive governance band (`16px 18px` padding) mounted directly at the top of the right-hand manifest sheet so founders sign or reject pending server tokens alongside the manifest table and JSON proof, never inside a blocking modal dialog.
- **Hold State:** `#FFFBEB` surface framed by `1.5px solid #D97706` top and bottom rules, paired with `#78350F` copy/facts, optional inline multi-gate token switcher, optional single-line audit note input, full-width forest-green `Sign & Release` CTA, and crimson-bordered `Reject Action` CTA.
- **Resolved & Cleared States:** Transitions (`220ms cubic-bezier(0.16, 1, 0.3, 1)`) to `#F0FDF4` (verified release or `READ_AUTO`) or `#FEF2F2` (rejected/blocked) and exposes an inline `Test Replay Guard (Expect HTTP 409)` verification probe with monospace receipt feedback.

### Structured Audit Proof Panel (Signature Component)
Mounted directly beneath the Release Sign-Off Gate inside the right-hand manifest sheet: a `#FAF8F4` toolbar (`10px 18px`) with `Copy JSON` and `Download JSON` secondary `.btn-xs` actions crowning a full-bleed Harbour Navy (`#14213D`) recessed `<pre>` readout (`#E2E8F0` ink, `11.5px` `IBM Plex Mono`, `1.55` line-height, `14px 18px` padding, `max-height: 410px`, keyboard-scrollable via `tabindex="0"`).

## Do's and Don'ts

### Do:
- **Do** anchor every view with the `#14213D` harbour-navy top shell over the `#F6F4EE` archival paper bed and house operational workspaces inside `#FFFFFF` hairline-bordered (`#DFDAD0`) manifest sheets.
- **Do** keep human approval sign-offs inline inside the Release Sign-Off band so founders can verify specialist steps, tool arguments, and the live JSON audit proof simultaneously.
- **Do** pair every semantic status tint (green cleared, amber held, crimson blocked/rejected, indigo retried) with an explicit uppercase `IBM Plex Mono` label, a `14px` inline SVG stroke glyph (`stroke-width: 1.75`), and the matching deepened tint-ink (`#14532D`, `#78350F`, `#7F1D1D`, `#312E81`).
- **Do** apply `IBM Plex Mono` with `font-variant-numeric: tabular-nums` to all latencies, token IDs, store codes, tool identifiers, timestamps, and JSON proofs while keeping founder explanations in `Inter`.
- **Do** preserve truthful runtime telemetry (`live_gemini` vs. `deterministic_fallback`, measured milliseconds, and synthetic fixture disclosure) and honor `prefers-reduced-motion: reduce`.

### Don't:
- **Don't** open modal popups or blocking overlays for approval sign-offs or step inspection; keep sign-off and detail expansion inline inside the manifest sheets.
- **Don't** introduce dark-mode page canvases or cool slate SaaS backgrounds; keep `#14213D` harbour navy strictly bounded to the top shell, primary CTAs, active toggles, and the recessed Structured Audit Proof well.
- **Don't** stack heavy drop shadows, neon glows, gradients, or glassmorphic blur onto manifest sheets; stay within the `0 1px 3px rgba(20, 33, 61, 0.04)` sheet hairline and warm stone tonal banding.
- **Don't** rely on color alone for permission tiers, approval holds, or security refusals, and never substitute emoji or icon fonts for the `14px` inline SVG stroke set.
- **Don't** add oversized marketing display headings, decorative KPI stat cards, or fabricated uptime/live-LLM claims to operational views.

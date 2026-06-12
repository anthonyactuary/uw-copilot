# Handoff: Health Consultants — AI-First Med/Rx Underwriting Platform

## Overview

An internal platform for actuaries and financial managers at Health Consultants. The core idea: **AI (Copilot) does the work overnight — ingesting carrier data via portal agents, rolling models forward, flagging anomalies — and humans review, tweak, and approve.** Nothing reaches a client without a human sign-off chain.

Core flow: **Login → Dashboard (flags + approvals + client book) → Client drill-down (5 tabs) → Review queue (approve / tweak / send back)**, plus a Copilot chat panel that expands into a scenario-modeling workspace, a carrier data-agent builder, and an immutable deliverables vault.

## About the Design Files

The files in this bundle are **design references created in HTML** — a working prototype showing intended look and behavior, **not production code to ship directly**. The task is to **recreate this design in your codebase's existing environment** (framework, state management, component library) using its established patterns. If no frontend environment exists yet, React + any modern stack is a natural fit — the reference components in `src/` are written as React function components for that reason.

- **`Health Consultants Platform.dc.html`** — the full interactive prototype. **This is the pixel source of truth.** Open it in a browser and click through it. (It uses a small custom template runtime; read it for markup, styles, copy, and data — don't lift the runtime.)
- **`src/`** — the same design re-expressed as organized React/JSX reference components with extracted design tokens and mock data. Use these for structure, props, state shape, and styling values; cross-check anything ambiguous against the HTML prototype.

## Fidelity

**High-fidelity.** Colors, typography, spacing, copy, and interactions are final design intent. Recreate pixel-perfectly using your codebase's component library where equivalents exist (buttons, modals, toasts), restyled to these tokens.

## File Map

```
design_handoff_underwriting_platform/
├── README.md                        ← you are here
├── Health Consultants Platform.dc.html   ← interactive prototype (pixel source of truth)
└── src/
    ├── tokens.js                    ← all design tokens (colors, type, radii, shadows, layout, motion)
    ├── mockData.js                  ← clients, queue items, alerts, agents, vault, copilot scripts
    ├── App.jsx                      ← shell: sidebar + topbar + router + copilot mount + toast; state contract
    ├── components/
    │   ├── primitives.jsx           ← Button, Card, StatusPill, Tag, Avatar, CarrierMono, AiMark, Toast, Modal
    │   └── Sidebar.jsx              ← nav + "Your book" client list + user card
    ├── screens/
    │   ├── Login.jsx                ← split brand/sign-in layout
    │   ├── Dashboard.jsx            ← greeting, AI flags, approvals strip, client book table
    │   ├── ClientDetail.jsx         ← header + 5 tabs; includes the actuarial derivations
    │   ├── ReviewQueue.jsx          ← expandable approval cards + Tweak Assumptions modal
    │   ├── Agents.jsx               ← agent grid + 4-step New Agent wizard
    │   └── Vault.jsx                ← deliverables archive table
    └── copilot/
        ├── useCopilot.js            ← shared chat state (canned answers in prototype)
        ├── CopilotPanel.jsx         ← 392px side panel (bubbles, typing dots, chips, input)
        └── CopilotWorkspace.jsx     ← full-screen overlay: chat rail + scenario spreadsheet
```

## Design Tokens (summary — full set in `src/tokens.js`)

**Fonts** (Google Fonts): `Schibsted Grotesk` 500/600/700 (display: headlines, screen titles, wordmark) · `Instrument Sans` 400/500/600 (body) · `Spline Sans Mono` 400/500/600 (**all figures**: currency, percentages, counts).

**Colors**
| Role | Value |
|---|---|
| App background (warm paper) | `#FAF9F7` |
| Surface / cards | `#FFFFFF` |
| Ink (text, dark buttons, chart bars) | `#181B1E` (hover `#33383B`) |
| Secondary / tertiary text | `#5C6468` / `#8E938F` / `#9AA09B` |
| Borders | `#E8E5DF` (cards) · `#EEEBE5` · `#F4F2EC`/`#F2F0EA` (row rules) |
| **Brand crimson** (CTAs, active tab, links, badges) | `#B01E36` (hover `#931A2E`, tint `#FBEDEA`) |
| **Copilot violet** (ALL AI content: ✦, chips, summaries, bubbles) | `#5550C7` (tints `#EFEEFA`, `#F7F6FC`; borders `#D9D2EE`, `#E6E3F5`) |
| Success | `#1E7A4D` / tint `#E6F2EB` |
| Warning | `#9A6700` / tint `#FBF1DC` / dot `#D89C1D` |
| Triangle diagonal highlight | `#FCF6E9` (border `#EAD9AE`) |
| Avatars | DK `#181B1E` · MR `#8A6D3B` · PS `#5550C7` · TA `#3E6B8A` |

**Key rule: the violet ✦ marks every piece of AI-generated content** (flags, summaries, insights, notes). Crimson is reserved for brand moments and primary actions — used sparingly. Never mix the two roles.

**Radii**: cards 13–14 · modals 16 · buttons/inputs 8–9 · inner cards 10–11 · pills/avatars/chips 99 · tags 5.
**Shadows**: only on modals (`0 24px 64px rgba(24,27,30,0.18)`) and toast (`0 12px 32px rgba(24,27,30,0.25)`) — cards use borders, not shadows.
**Layout**: sidebar 236px · topbar 60px · copilot panel 392px · content max-width 1060px (880px for review queue) · content padding `32px 32px 64px` · grid gaps 12px.

## Screens / Views

### 1. Login
Split screen: left 55% dark ink panel (wordmark, 44px display headline "Your book, already read.", supporting line, 3-stat strip with mono numbers), right 45% centered 380px form (email/password, crimson "Sign in", secondary SSO button, PHI footnote).

### 2. Dashboard (Home)
Max-width 1060. Sections top to bottom:
- **Greeting**: 30px display "Good morning, Dana." + date line with bold counts.
- **Flagged overnight**: 2×2 card grid. Each: severity tag (crimson/amber tint) + client name, ✦-prefixed AI body text (13.5px/1.55), crimson link action.
- **Waiting on you**: row cards — title + type tag, client + ✦ one-liner, `Review` (secondary) + `Approve` (dark) buttons. Empty state: green tint card "All caught up…".
- **Client book** table: columns `2.1fr 0.9fr 0.8fr 0.9fr 1.6fr 0.9fr 0.7fr` (Client+alert ▲ / carrier monograms / EEs / PMPM / model status / renewal / avatar stack). Rows clickable → client detail; hover `#FBFAF7`.

### 3. Client detail
Header (breadcrumb, 26px name, meta line, presence pill when a teammate is viewing, violet "✦ Ask about this client"), then a **tab bar** (crimson 2px underline on active):
- **Overview**: 4 KPI cards (label / 22px mono value / sub / colored delta) → 2-col grid: left "Copilot read" insight list (tinted rows w/ colored dots) + monthly experience preview table; right "Models & sign-off" cards (status pill, chain line, "View model →" + "Approve in queue →" links) + "Data feeds" per carrier (status pill Current/Failed). Full per-client copy lives in the prototype's `DETAILS` map.
- **Monthly experience**: status strip (per-client reporting state; Orion's is approvable from here) → loss-ratio bar chart (ink bars, crimson over target, mono value labels) + by-plan table → full monthly detail table (EEs, Med/Rx/Total PMPM, premium, LR).
- **IBNP**: 4 summary cards (estimate / margin / method / back-test) → paid-claims development triangle ($000s, lag 0–5 columns, **diagonal "paid to date" highlighted `#FCF6E9`**, violet "% complete" factor row, ultimate column) → violet ✦ method note (+ "Review & approve" when the IBNP awaits the user).
- **Underwriting**: dark ink action card (40px mono recommended action, carrier ask, status, CTA when awaiting) + assumptions list (value + violet source chip) | right: rate development waterfall (9 rows, "Required premium PMPM" emphasized).
- **Contributions**: strategy strip (split, effective date, violet "✦ Model alternatives" → opens Copilot) + tier rate table (EEs, total, employer, EE today/proposed, crimson Δ/month).

All deep-dive values derive from per-client seeds — derivation functions (trend factor, credibility blend, retention, tier ratios, lag pattern) are implemented in `ClientDetail.jsx` and mirror the prototype exactly.

### 4. Review queue
Max-width 880. Expandable cards: header (title, type tag, client, status pill, chevron) → expanded: violet AI summary block → 2-col: "What changed" diff rows (`from → to` in mono + note) | "Sign-off chain" stepper (green ✓ done / crimson-outlined current / gray queued) → action row `Approve` (dark) / `Tweak assumptions` (secondary, UW only) / `Request changes` (ghost).
**Tweak modal** (480px): two sliders (medical trend 5–10%, Rx trend 6–13%, crimson accent, mono readouts, Copilot-fit captions) → live-recomputed "Recommended renewal action" → `Apply & approve`. Prototype sensitivity: `action = 5.4 + (med−7.1)×0.85 + (rx−9.2)×0.30`.

### 5. Data agents
Header + crimson "+ New agent". 2-col grid of agent cards: carrier monogram, "‹Carrier› portal agent", pulls line, status pill (Healthy/Needs attention/Scheduled), Clients/Schedule/Last-run rows, and for failed agents a crimson-tint "Update credentials & retry" button (retrying heals the agent + toasts).
**New agent wizard** (560px modal, 4 steps w/ crimson progress dashes): 1) carrier grid (single-select) → 2) data types (multi checkbox cards) → 3) client chips (multi) → 4) credentials + schedule select. Continue disabled (45% opacity) until the step is valid. Create → agent appears with "Never run — first run Jul 5".

### 6. Deliverables vault
Table of released files: ext chip (XLS/PDF), filename + "‹client› · archived as delivered", type tag, delivered-by, date, green mono version ("v3 · final"), `Open` button (toasts about the archived copy). Subtitle stresses immutability: archived exactly as sent, checksum-stamped.

### 7. Copilot (panel + workspace)
- **Panel** (392px right rail): header (✦ tile, "Copilot", context line "Context: ‹client›/your full book", ⤢ expand, ✕ close) → chat (user bubbles ink/right; AI bubbles violet-tint/left, 13px/1.6; artifact card inside scenario answers) → suggested chips → input. Typing = 3 violet dots pulsing (1.1s, staggered 0.18s); canned answers arrive after ~1.1s.
- **Workspace** (full-screen overlay): chat rail (400px) + spreadsheet canvas (max 760px). **Opens with the latest analysis loaded — never an empty state.** Scenario grid: Assumption | Current draft | Scenario (violet) | Δ (crimson); final row emphasized. "Save analysis" (crimson → green "✓ Saved") prepends to the Saved analyses list. ✦ read-out line under the grid.

## Interactions & Behavior

- **Approve / Request changes** update a single `approvals` map (`awaiting | approved | changes | blocked`) that re-derives **everything**: queue pills + chains, dashboard "waiting" strip + book status column, sidebar badge, client-tab status strips/CTAs. This single-source-of-truth behavior is core to the design.
- Toast (bottom-center, ink, green ✓, auto-dismiss 4.2s) confirms every workflow action with specific copy (e.g. "…approved — routed to Priya Shah for release.").
- Navigation: sidebar nav + per-client "Your book" list; book rows → client; alert/flag actions deep-link (client, queue with item pre-expanded, agents); model cards ↔ tabs ↔ queue.
- Hover states: rows `#FBFAF7`; dark button → `#33383B`; crimson → `#931A2E`; secondary → `#F4F2EE`; links underline; chips get violet border/text.
- Motion: screen mount fadeUp 0.35s; copilot panel slideIn 0.3s; modals/toast popIn 0.25s; queue expand fadeUp 0.25s. Keyframes in `tokens.js` comments.
- Collaboration: presence avatar stack in topbar; "‹Name› is viewing now" pill on client header; sign-off chains name real people; book rows show team avatar stacks.

## State Management

See `App.jsx` for the working contract: `screen`, `clientId`, `clientTab`, `expandedQueue`, `approvals` (the workflow source of truth), `agents`, copilot `open/expanded`, shared chat messages, saved analyses, toast. Production replaces mock data with: client registry, model-run pipeline + approval workflow service (audit-logged), agent scheduler w/ credential vault, vault document store (immutable, checksummed), and a streaming LLM backend with client context for Copilot.

## Assets

No image assets. Icons are inline SVG strokes (paths in `Sidebar.jsx`); ✦ ⤢ ✕ ✓ ▲ ▾ are text glyphs. Carrier identities are **neutral monogram chips** (UHC/CIG/AET/CVS/UMR/ESI) by design — do not introduce carrier logos/brand colors without legal review. The "HC" wordmark tile is a placeholder for the real company logo.

## Open Questions for Product/Eng

- Real authentication/SSO; role-based views (junior actuary vs senior vs FM see different approve permissions).
- Copilot answer grounding + the spreadsheet-artifact format (the prototype's scenario grid is the target UI).
- Credential vault security model for agent portal logins (prototype only states the promise).
- Vault retention/compliance requirements (checksums, audit trail).

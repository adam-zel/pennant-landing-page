---
date: 2026-07-06
topic: pennant-full-landing-redesign
title: "Requirements: Pennant full landing page redesign"
---

## Summary

Replace the current single-screen hero and live WebGL field with a full long-form marketing landing page that matches the Paper design in **Pennant Branding** (artboard **Pennant: Landing Page**). The page uses a static dark-green background, Paper-exported phone mockup images, authoritative copy and typography from Paper, App Store QR codes, and a new privacy policy page. Mobile stacks every section in a single column (headline → body → full-width mockup).

---

## Problem Frame

The shipped landing is a single-screen hero with a live grass/chalk WebGL shader, a SOON solari strip, and a day/night theme toggle. A newer Paper design establishes a stronger visual direction: a scrollable product story with phone mockups, feature copy, and ticket-style footer CTAs. The redesign is driven by design quality, not a launch blocker or user-reported defect on the current page.

---

## Key Decisions

- **Paper as source of truth** — Layout, copy, typography, colors, and mockup visuals come from the Paper file `01KR2J2HA8CHZK31FNH5C7QN4S`, artboard **Pennant: Landing Page** (`J8B-0`). Implementation uses Paper MCP exports (`get_computed_styles`, `get_jsx`, `get_fill_image`) for exact values; screenshots are for verification only.

- **Static background over WebGL** — Drop the live `FieldCanvas` shader, vignette, grain overlay, and theme toggle. Page background is solid `#101F18` per Paper.

- **Raster mockups from Paper** — Phone renders export as static images (PNG or WebP). No CSS/HTML recreation of 3D phone frames for v1.

- **Full page in v1** — All sections on the Paper artboard ship together; no phased hero-only launch.

- **Mobile: single-column stack** — On narrow viewports, each feature block stacks headline, body, then full-width mockup. The pitch-by-pitch hero phone may stay centered or slightly tilted as in Paper; feature-pair sections do not use side-by-side mini-mockup layouts.

- **No scroll animations for v1** — No parallax, fade-in, or scroll-triggered motion unless explicitly added later.

- **Fresh requirements** — This doc supersedes `docs/brainstorms/2026-04-29-pennant-react-web-landing-brainstorm.md` for landing scope. The April doc remains historical context for the WebGL-era build.

---

## Requirements

**Page shell**

- R1. The landing is a single scrollable page with a static `#101F18` background across all sections.
- R2. The page is responsive from phone to desktop. Desktop layout follows the 1440px-wide Paper artboard; mobile follows the single-column stacking decision above.
- R3. Text content lives in the DOM for SEO and accessibility. Images are decorative or supplementary unless they carry essential information (mockups illustrate product UI).

**Hero**

- R4. Hero includes a centered baseball-stitching icon above the headline (per Paper **Icons** frame with stitching asset).
- R5. Hero headline reads **BASEBALL WITHOUT THE NOISE** in Job Clarendon Variable: uppercase, ~72px / 64px line-height, ultra-condensed, weight 600, stylistic sets `ss03`, `ss04`, `ss07`, color `#FEFAE0`, text-shadow per Paper (`#00000080 0 4px 4px`).
- R6. Hero supporting copy reads: *Pennant is your new companion for following your team's journey through the baseball season.* Set in SF Pro Light (~20px / 24px line-height, weight ~274, color `#FEFAE0`), centered, max-width ~440px.
- R7. Hero includes a large phone mockup image (Paper **Smartphone baseball** layer) with optional glow treatment behind it.
- R8. A QR code with Pennant “P” mark appears in the hero (top-right on desktop; positioned accessibly on mobile). Tapping or scanning resolves to the App Store listing URL.

**Feature pair — daily rhythm & matchups**

- R9. Two-column section on desktop, single-column on mobile.

  **Your team, every day**

  - Headline: *Your team, every day* (Inter ~20px, weight ~510, `#FEFAE0`).
  - Body: *Baseball happens every day. Last night's final score, tonight's first pitch, tomorrow's probable starter, the club, the whole 162.* (Inter ~14px, `#FEFAE08F`).
  - Phone mockup image per Paper **Smartphone sports app**.

  **Pitching matchups**

  - Headline: *Pitching matchups*.
  - Body: *Size up the duel before first pitch. Both starting pitcher's record, strikeouts, innings, ERA and more.*
  - Phone mockup image per Paper **Baseball game screen**.

**Pitch by pitch**

- R10. Full-width section headline: **PITCH BY PITCH** (same display typography as hero headlines).
- R11. Centered tilted phone mockup (Paper **Smartphone baseball app** layer with glow).
- R12. Below the mockup, a 2×2 feature grid on desktop; 2×2 or single-column on very narrow mobile, preserving readable icon + text pairs:

  | Icon treatment | Copy |
  |---|---|
  | Stadium / notification | *Quiet notifications. Two moments matter: first pitch and final out.* |
  | Strike zone | *Every pitch on the zone, its type and velocity, against the count.* |
  | Ball in play | *The ball in play. When the ball comes off the bat, follow its flight on the field.* |
  | Cap / lineup | *Between at bats. Know who's due up and how the defence is aligned.* |

  Copy may be refined against final Paper text nodes during implementation; Paper strings are authoritative.

**Feature pair — standings & box scores**

- R13. Two-column section on desktop, single-column on mobile.

  **Follow the race**

  - Headline: *Follow the race*.
  - Body: *Division and Wild Card standings for both leagues, with the cutoff, so you know what tonight's game is worth.*
  - Phone mockup per Paper **Smartphone screen** (standings).

  **Box scores**

  - Headline: *Box scores*.
  - Body: *How baseball has told its stories for a century. Inning by inning, with a summary of how every run came home.*
  - Phone mockup per Paper **Baseball game summary** (box score).

**Footer / CTA**

- R14. Footer includes centered baseball-stitching icon, then headline **WELCOME TO PENNANT. PRESENT YOUR TICKET** (display typography).
- R15. Footer includes a QR code (same App Store destination as hero QR).
- R16. Footer attribution: *Created by a Mariners fan in Melbourne, Australia.* (left on desktop, readable order on mobile).
- R17. Footer **Privacy** link navigates to a new privacy policy page on the same site.

**Privacy page**

- R18. A dedicated `/privacy` (or equivalent) route hosts a simple privacy policy page. Copy is supplied by the stakeholder or drafted as standard app privacy boilerplate during planning; styling matches landing typography and color system.

**QR & App Store**

- R19. Both QR codes encode the same App Store URL. URL is configurable (env var or site config) so TestFlight or regional store links can be swapped without code changes.
- R20. QR codes remain scannable at the sizes shown in Paper (~120px). Include accessible text alternative or nearby link for users who cannot scan.

**Typography & assets**

- R21. Job Clarendon Variable ships via licensed `@font-face` with `font-variation-settings` for weight/width and `font-feature-settings` for `ss03`, `ss04`, `ss07` on display text.
- R22. Body and section labels use SF Pro on Apple platforms via system stack; non-Apple browsers get a documented fallback (`system-ui` + neo-grotesque) that preserves layout rhythm. Section feature labels use Inter where Paper specifies Inter.
- R23. Phone mockup and icon assets export from Paper via `get_fill_image` or Paper export tools; file names and paths are decided in planning.

**Removal of prior landing elements**

- R24. Remove or replace `LandingOverlay` hero-only layout, SOON solari matchup strip, `FieldCanvas`, `ThemeToggle`, vignette, and grain layers from the user-facing landing experience.
- R25. Update `src/siteCopy.ts`, `index.html` meta/OG description, and any tests to reflect new copy and page structure.

---

## Key Flows

- F1. **Discover → scan QR**
  - **Trigger:** Visitor lands on the page from any source.
  - **Steps:** Scroll through product story → reach hero or footer QR → scan or tap → App Store.
  - **Outcome:** Visitor arrives at Pennant's App Store listing.

- F2. **Privacy**
  - **Trigger:** Visitor taps **Privacy** in footer.
  - **Steps:** Navigate to privacy page → read policy.
  - **Outcome:** Visitor can review data-handling practices before installing.

---

## Acceptance Examples

- AE1. **Covers R2, R9, R13.**
  - **Given:** Viewport 375px wide.
  - **When:** User scrolls the full page.
  - **Then:** Each feature block shows headline, then body, then full-width mockup stacked vertically; no horizontal overflow; no side-by-side text+mini-mockup pairs.

- AE2. **Covers R8, R15, R19.**
  - **Given:** App Store URL is configured.
  - **When:** User scans hero or footer QR.
  - **Then:** Device opens the configured App Store URL.

- AE3. **Covers R17, R18.**
  - **Given:** User on landing footer.
  - **When:** User activates **Privacy**.
  - **Then:** Browser navigates to the privacy policy page with readable content.

- AE4. **Covers R24.**
  - **Given:** User loads the landing in a browser.
  - **When:** Page renders.
  - **Then:** No WebGL canvas, theme toggle, or SOON solari strip is visible.

---

## Success Criteria

- Visual parity with Paper artboard **Pennant: Landing Page** at 1440px: section order, copy, typography roles, colors, and mockup placement match within normal responsive adaptation.
- Mobile layout uses single-column stacking without layout breakage on common phone widths (320px–428px).
- Lighthouse accessibility score ≥ 90 on the landing page (semantic structure, contrast, alt text on images).
- Privacy page is live and linked before public launch.
- App Store QR codes resolve to a real listing URL at launch.

---

## Scope Boundaries

**Deferred for later**

- Scroll animations, parallax, or intersection-observer reveals.
- Responsive `srcset` / art-directed image crops (beyond basic responsive width).
- Email waitlist or non–App Store CTAs.
- Tablet-specific layout variants between phone and desktop.

**Outside this product's identity**

- Restoring the live WebGL field as the landing background.
- The SOON solari matchup strip from the prior Paper file.
- Day/night theme toggle on a marketing page with a single dark palette.
- In-page live app demos or embedded video.

---

## Dependencies / Assumptions

- **Paper file access** — Design source: [Pennant Branding landing artboard](https://app.paper.design/file/01KR2J2HA8CHZK31FNH5C7QN4S/1-0/J8B-0). Paper MCP remains available during implementation for exports and style verification.
- **Font licensing** — Job Clarendon Variable files are licensed and available under `public/fonts/` (see `public/fonts/README.txt`).
- **App Store URL** — A real App Store listing URL exists or will exist before launch; until then, planning uses a configurable placeholder.
- **Privacy copy** — Stakeholder provides privacy policy text or approves boilerplate during planning.
- **Mockup exports** — Paper phone renders export at sufficient resolution for retina displays (2× where needed).

---

## Outstanding Questions

**Resolve before planning**

- None — scope is confirmed. App Store URL and privacy copy are assumptions tracked above; planning should surface them as implementation inputs, not scope blockers.

**Deferred to planning**

- Exact App Store URL and whether hero/footer QR should differ (currently assumed same URL).
- Privacy policy copy source (stakeholder draft vs. generated boilerplate).
- Final truncated Paper strings for pitch-by-pitch grid items — verify full text from Paper `get_node_info` / `get_text_content` at implementation time.
- Routing approach for privacy page (client-side route vs. static page) and hosting on Cloudflare Pages per existing `wrangler.jsonc` setup.
- Alt text strategy for decorative phone mockups vs. informative screenshots.

---

## Sources / Research

- Paper design: Pennant Branding → Landing Page → artboard **Pennant: Landing Page** (`J8B-0`, 1440×3908, background `#101F18`).
- Prior landing brainstorm (superseded for scope): `docs/brainstorms/2026-04-29-pennant-react-web-landing-brainstorm.md`.
- Current implementation to replace: `src/App.tsx`, `src/components/LandingOverlay.tsx`, `src/field/FieldCanvas.tsx`, `src/components/ThemeToggle.tsx`.
- WebGL spec (out of scope for v1, historical): `docs/specs/pennant-field-prompt.md`.

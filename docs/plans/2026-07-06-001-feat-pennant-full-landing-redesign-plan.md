---
date: 2026-07-06
type: feat
topic: pennant-full-landing-redesign
title: "feat: Pennant full landing page redesign"
origin: docs/brainstorms/2026-07-06-pennant-full-landing-redesign-requirements.md
---

## Summary

Rebuild the Pennant marketing site as a full scrollable landing page matching the Paper artboard **Pennant: Landing Page** (`J8B-0`): static `#101F18` background, Paper-exported phone mockups, section copy and typography from Paper, App Store QR CTAs, and a new privacy page. Remove the WebGL field, theme toggle, and SOON solari strip.

---

## Problem Frame

The shipped site is a single-screen hero over a live WebGL grass shader. A newer Paper design defines a stronger product story: hero, feature pairs, pitch-by-pitch section, and ticket-style footer. The work replaces the visual and information architecture while staying on the existing Vite + React + Cloudflare Pages stack.

---

## Requirements

Requirements trace to `docs/brainstorms/2026-07-06-pennant-full-landing-redesign-requirements.md`.

- R1. Single scrollable page, static `#101F18` background (origin R1).
- R2. Responsive 320px–1440px; desktop follows Paper; mobile single-column stack headline → body → mockup (origin R2, AE1).
- R3. Marketing copy in the DOM for SEO and accessibility (origin R3).
- R4–R8. Hero: stitching icon, display headline, supporting copy, phone mockup with glow, hero QR to App Store (origin R4–R8, AE2).
- R9. Feature pair: Your team / Pitching matchups with Inter labels and mockup images (origin R9).
- R10–R12. Pitch by pitch headline, tilted phone mockup, 2×2 icon feature grid (origin R10–R12).
- R13. Feature pair: Follow the race / Box scores (origin R13).
- R14–R17. Footer: stitching icon, ticket CTA headline, QR, attribution, Privacy link (origin R14–R17, AE3).
- R18. Dedicated privacy policy page (origin R18).
- R19–R20. Configurable App Store URL; scannable QR with accessible fallback link (origin R19–R20).
- R21–R23. Job Clarendon + SF Pro/Inter typography; assets from Paper export (origin R21–R23).
- R24–R25. Remove WebGL, theme toggle, SOON strip; update copy, meta, tests (origin R24–R25, AE4).

---

## Key Technical Decisions

- **KTD1 — Paper MCP for design values:** Use `get_computed_styles`, `get_fill_image`, and `get_jsx` from Paper file `01KR2J2HA8CHZK31FNH5C7QN4S` artboard `J8B-0` for colors, type, spacing, and raster exports. Screenshots verify only; they are not build inputs. (see origin: `docs/brainstorms/2026-07-06-pennant-full-landing-redesign-requirements.md`)

- **KTD2 — Lightweight pathname routing, no react-router:** Read `window.location.pathname` in `App` and render `LandingPage` or `PrivacyPage`. Wrangler SPA fallback (`wrangler.jsonc` `not_found_handling: single-page-application`) already serves `index.html` for `/privacy` deep links. Avoids a new dependency for two routes.

- **KTD3 — Static Paper QR artwork + link wrapper:** Export hero and footer QR visuals from Paper as PNG/SVG under `public/images/`. Wrap each in an `<a href={appStoreUrl}>` with `aria-label` and visible fallback text link nearby. Do not generate QR bitmaps at build time — preserves Paper visual parity.

- **KTD4 — App Store URL via Vite env:** `VITE_APP_STORE_URL` read through `import.meta.env` in `src/siteConfig.ts`. `siteConfig.ts` throws at module load in production builds when unset. Development may use a documented placeholder URL. Document in README.

- **KTD5 — Self-hosted images only:** Mockups, icons, and QR assets live under `public/images/`. Current CSP (`public/_headers`) allows `img-src 'self' data: blob:` only — no external image hosts without CSP change.

- **KTD6 — Inter via Google Fonts:** Load Inter alongside existing Google Fonts preconnect in `index.html` for section labels (Paper uses Inter ~20px/14px). Matches existing `fonts.googleapis.com` CSP allowance.

- **KTD7 — Delete WebGL code, do not feature-flag:** Remove `src/field/` and related tests outright. The WebGL spec (`docs/specs/pennant-field-prompt.md`) remains historical reference only.

- **KTD8 — Copy single source:** Expand `src/siteCopy.ts` for all landing strings; sync `index.html` meta/OG per existing comment policy. Privacy body copy in `src/privacyCopy.ts` (or section of `siteCopy.ts`) until stakeholder supplies final legal text.

- **KTD9 — Decorative mockups are `aria-hidden` with empty alt:** Phone renders illustrate product UI visually; adjacent text carries meaning. Use `alt=""` and `aria-hidden="true"` on mockup `<img>` elements per `docs/solutions/ui-bugs/pennant-soon-strip-solari-reference.md` decorative pattern.

---

## High-Level Technical Design

```mermaid
flowchart TB
  subgraph entry [Entry]
    main["main.tsx"]
    app["App.tsx pathname switch"]
  end

  subgraph routes [Routes]
    landing["LandingPage"]
    privacy["PrivacyPage"]
  end

  subgraph landing_sections [Landing sections top to bottom]
    hero["HeroSection"]
    pair1["FeaturePairSection daily/matchups"]
    pbp["PitchByPitchSection"]
    pair2["FeaturePairSection standings/boxscores"]
    footer["FooterSection"]
  end

  subgraph assets [Static assets]
    images["public/images/* Paper exports"]
    fonts["public/fonts/ Job Clarendon"]
    config["siteConfig + siteCopy"]
  end

  main --> app
  app -->|"/"| landing
  app -->|"/privacy"| privacy
  landing --> hero --> pair1 --> pbp --> pair2 --> footer
  hero --> images
  hero --> config
  footer --> config
```

**Layout model:** Replace fixed `position: fixed` overlay with a normal document flow page. Outer shell `.pennant-page` sets `background: #101F18`, `min-height: 100vh`. Inner `.pennant-page__inner` constrains content to `max-width: 976px` (Paper content width) with horizontal padding via `clamp()`. Desktop feature pairs use CSS Grid `1fr 1fr`; mobile uses `grid-template-columns: 1fr` per confirmed stacking direction.

---

## Output Structure

```text
public/
  images/
    hero-phone.webp
    hero-glow.webp
    hero-qr.svg
    footer-qr.svg
    icon-stitching.svg
    mockup-daily.webp
    mockup-matchups.webp
    mockup-pitch-tilted.webp
    mockup-standings.webp
    mockup-boxscore.webp
    feature-*.svg          # pitch-by-pitch grid icons
src/
  siteConfig.ts          # VITE_APP_STORE_URL
  siteCopy.ts            # all landing strings (expanded)
  privacyCopy.ts         # privacy policy body (boilerplate v1)
  App.tsx                # pathname switch
  pages/
    LandingPage.tsx
    PrivacyPage.tsx
  components/
    landing/
      HeroSection.tsx
      FeaturePairSection.tsx
      FeatureBlock.tsx
      PitchByPitchSection.tsx
      FeatureGrid.tsx
      FooterSection.tsx
      QrLink.tsx
  styles/
    global.css             # page shell, grids, removed WebGL layers
    typography.css         # display, body, section, footer tokens
    landing.css            # section-specific layout (optional split)
```

Exact image filenames may adjust to match Paper export names; structure is the contract.

---

## Implementation Units

### U1. Paper asset export and site configuration

**Goal:** Establish authoritative raster/SVG assets and runtime configuration before layout work.

**Requirements:** R7, R11, R12, R19, R23

**Dependencies:** None

**Files:**
- Create `public/images/*` (Paper exports)
- Create `src/siteConfig.ts`
- Expand `src/siteCopy.ts`
- Create `src/privacyCopy.ts`

**Approach:** Use Paper MCP on artboard `J8B-0` to export phone mockups (`JX1-0`, `JYD-0`, `JYF-0`, `JXH-0`, `JYI-0`, `JYK-0`), glow layers, stitching icon, QR frames (`JAO-0`, footer QR), and pitch-by-pitch grid icons. Export at 2× for retina. Add `siteConfig.ts` with `appStoreUrl` from `import.meta.env.VITE_APP_STORE_URL` and a dev fallback. Move all user-facing strings from requirements into `siteCopy.ts`; add privacy boilerplate to `privacyCopy.ts`.

**Patterns to follow:** Paper export workflow in `docs/plans/2026-04-30-002-feat-pennant-paper-parity-implementation-playbook-plan.md`

**Test scenarios:**
- Test expectation: none — asset and config scaffolding only.

**Verification:** Assets exist on disk; `siteCopy` exports match requirements strings; `siteConfig.appStoreUrl` resolves from env in build.

---

### U2. App shell refactor and routing

**Goal:** Replace WebGL-centric `App` with pathname-based routing and static page background.

**Requirements:** R1, R18, R24

**Dependencies:** U1

**Files:**
- Modify `src/App.tsx`
- Create `src/pages/LandingPage.tsx` (shell)
- Create `src/pages/PrivacyPage.tsx` (stub)
- Modify `src/styles/global.css`
- Modify `src/App.test.tsx`

**Approach:** `App` reads `pathname`; render `LandingPage` at `/` and `PrivacyPage` at `/privacy`; default unknown paths to landing for v1. Remove `FieldCanvas`, `LandingOverlay`, vignette, grain, theme state, and `localStorage` theme persistence from `App` (physical file deletion of field/theme/overlay modules happens in U9). Set `body` background to `#101F18`; remove `data-theme` day/night CSS. `LandingPage` renders `<main className="pennant-page">` with section slots (filled in later units). For pathname tests, extract a small `getRoute(pathname)` helper or mock `window.location` in Vitest.

**Patterns to follow:** `<main>` landmark requirement from `docs/solutions/ui-bugs/pennant-landing-ce-review-remediation.md`

**Test scenarios:**
- App mounts without throwing.
- Covers AE4: rendered output contains no `canvas.pennant-field-canvas` and no theme toggle button.
- Privacy route: when `pathname` is `/privacy`, privacy heading or landmark content renders (mock `window.location` or export testable router helper).

**Verification:** `npm test` passes for `App.test.tsx`; manual navigation to `/privacy` works under `wrangler dev`.

---

### U3. Typography and layout foundation

**Goal:** Extend CSS tokens for the new Paper type scale and responsive page layout.

**Requirements:** R2, R5, R6, R21, R22

**Dependencies:** U2

**Files:**
- Modify `src/styles/typography.css`
- Modify `src/styles/global.css`
- Modify `index.html` (Inter font link, meta copy sync per R25)
- Create `src/styles/landing.css` (optional)

**Approach:** Add `.pennant-display-section` for 72px/64px centered uppercase Clarendon with text-shadow. Add `.pennant-hero-body` at 20px/24px SF Pro stack. Add `.pennant-section-title` (Inter 20px w510) and `.pennant-section-body` (Inter 14px, `#FEFAE08F`). Use `clamp()` for fluid scaling per `docs/solutions/ui-bugs/pennant-landing-ce-review-remediation.md`. Replace fixed overlay layout with `.pennant-page__inner` max-width 976px and section vertical rhythm. Remove `.pennant-matchup*`, theme toggle, vignette, grain, and field canvas rules.

**Patterns to follow:** Existing Clarendon `@font-face` and `font-feature-settings` in `src/styles/typography.css`

**Test scenarios:**
- Test expectation: none — CSS-only unit; covered by component tests in U4–U7.

**Verification:** Visual check at 1440px and 375px; display and body fonts load without FOUT regression.

---

### U4. Hero section and hero QR

**Goal:** Ship hero block with icon, headline, body, phone mockup, and App Store QR.

**Requirements:** R4, R5, R6, R7, R8, R20, R3

**Dependencies:** U1, U3

**Files:**
- Create `src/components/landing/HeroSection.tsx`
- Create `src/components/landing/QrLink.tsx`
- Create `src/components/landing/HeroSection.test.tsx`
- Modify `src/pages/LandingPage.tsx`

**Approach:** `HeroSection` composes stitching icon, `h1` or display stack for **BASEBALL WITHOUT THE NOISE**, hero body from `siteCopy`, hero phone + glow images, and `QrLink` positioned top-right on desktop with accessible placement on mobile. `QrLink` wraps exported QR image in anchor to `appStoreUrl`; include visually hidden or adjacent “Download on the App Store” text link.

**Patterns to follow:** `QrLink` reusable for footer in U7

**Test scenarios:**
- Hero headline and supporting copy render from `siteCopy`.
- Hero QR anchor `href` matches `siteConfig.appStoreUrl`.
- Covers AE2 (partial): hero QR link target is configured App Store URL.
- Phone mockup image has `alt=""` and is `aria-hidden`.

**Verification:** Hero matches Paper structure at 1440px; QR link works in browser.

---

### U5. Feature pair sections (daily / matchups and standings / box scores)

**Goal:** Implement two two-column feature pair blocks with mobile single-column stacking.

**Requirements:** R9, R13, R2, R3

**Dependencies:** U1, U3

**Files:**
- Create `src/components/landing/FeatureBlock.tsx`
- Create `src/components/landing/FeaturePairSection.tsx`
- Create `src/components/landing/FeaturePairSection.test.tsx`
- Modify `src/pages/LandingPage.tsx`

**Approach:** `FeatureBlock` renders title, body, and mockup image. `FeaturePairSection` lays out two blocks in CSS Grid. Mobile: each block stacks title → body → image vertically (no side-by-side mini-mockup layout). Wire copy from `siteCopy` and images from U1.

**Test scenarios:**
- Covers AE1: at 375px and 320px viewport widths, each feature block orders heading before body before image; assert `document.documentElement.scrollWidth <= document.documentElement.clientWidth` (no horizontal overflow).
- Section headlines “Your team, every day”, “Pitching matchups”, “Follow the race”, “Box scores” present.

**Verification:** Desktop two-column and mobile stack match Paper; no horizontal overflow at 320px.

---

### U6. Pitch by pitch section and feature grid

**Goal:** Ship full-width pitch-by-pitch headline, tilted phone mockup, and 2×2 feature grid.

**Requirements:** R10, R11, R12, R3

**Dependencies:** U1, U3, U5

**Files:**
- Create `src/components/landing/PitchByPitchSection.tsx`
- Create `src/components/landing/FeatureGrid.tsx`
- Create `src/components/landing/PitchByPitchSection.test.tsx`
- Modify `src/pages/LandingPage.tsx`

**Approach:** Centered display headline **PITCH BY PITCH**; tilted phone image with optional CSS `rotate()` matching Paper; `FeatureGrid` renders four icon+text cells from `siteCopy`. Verify full Paper strings for grid items via Paper MCP during implementation. Grid: 2×2 on desktop; 2×2 or single column on narrow mobile while keeping icon+text pairs readable.

**Test scenarios:**
- “PITCH BY PITCH” headline renders.
- All four grid copy strings render.
- Tilted mockup present in document.

**Verification:** Section order and grid match Paper screenshot at 1440px.

---

### U7. Footer CTA section

**Goal:** Ship footer with ticket CTA, QR, attribution, and Privacy link.

**Requirements:** R14, R15, R16, R17, R20, R1, R3

**Dependencies:** U1, U3, U4

**Files:**
- Create `src/components/landing/FooterSection.tsx`
- Create `src/components/landing/FooterSection.test.tsx`
- Modify `src/pages/LandingPage.tsx`

**Approach:** Stitching icon, **WELCOME TO PENNANT. PRESENT YOUR TICKET** display text, footer `QrLink`, attribution line, and `<a href="/privacy">Privacy</a>`. Desktop: attribution left, privacy right per Paper; mobile: readable stacked order.

**Test scenarios:**
- Covers AE3: Privacy link has `href="/privacy"`.
- Covers AE2: footer QR `href` matches `appStoreUrl`.
- Attribution string renders.
- Landing integration: render full `LandingPage` and assert section headlines appear in document order (hero → daily/matchups → pitch-by-pitch → standings/box scores → footer ticket CTA).

**Verification:** Footer matches Paper; Privacy navigation reaches privacy page.

---

### U8. Privacy page

**Goal:** Readable privacy policy page sharing landing visual system.

**Requirements:** R18

**Dependencies:** U2, U3, U1

**Files:**
- Flesh out `src/pages/PrivacyPage.tsx`
- Create `src/pages/PrivacyPage.test.tsx`
- Use `src/privacyCopy.ts`

**Approach:** Simple `<main>` with page title and prose sections from boilerplate copy. Same `#101F18` background and typography tokens. Link back to home optional but not required for v1.

**Test scenarios:**
- Covers AE3: Privacy page renders policy heading and body text when routed to `/privacy`.
- Page uses `main` landmark.

**Verification:** `/privacy` renders readable content; stakeholder can replace copy in `privacyCopy.ts` without structural changes.

---

### U9. Legacy removal, meta updates, and test suite

**Goal:** Remove dead WebGL code; align meta tags and tests with new product.

**Requirements:** R24, R25

**Dependencies:** U2–U8

**Files:**
- Delete `src/field/**`
- Delete `src/components/LandingOverlay.tsx`
- Delete `src/components/LandingOverlay.test.tsx`
- Delete `src/components/ThemeToggle.tsx`
- Replace `src/a11y/landing.a11y.test.tsx` with landing landmark checks (one `h1`, `main`, no positive `tabIndex` on decorative regions)
- Modify `src/test/setup.ts` (remove canvas mock if unused)
- Modify `index.html` meta/OG to match `siteCopy`
- Modify `src/App.test.tsx` final state

**Approach:** Delete field shaders, tests, and overlay. Update `index.html` description to hero supporting copy from requirements R6. Remove Fraunces preload if no longer needed as primary fallback (keep if still used in Clarendon stack). Ensure `npm test` green.

**Test scenarios:**
- Covers AE4: full App render shows no canvas, no theme toggle, no solari/matchup strip.
- `index.html` meta description matches canonical hero supporting copy in `siteCopy`.
- A11y smoke: landing has single `h1`, `main` landmark, decorative mockups `aria-hidden`.

**Verification:** `npm test` and `npm run build` succeed; bundle no longer includes WebGL/shader code. Run Lighthouse accessibility audit locally and document score ≥ 90 or file follow-up issue if below target.

---

## Scope Boundaries

**In scope:** Full landing page per origin doc; privacy boilerplate v1; Paper asset export; test rewrites.

**Deferred for later** (from origin, unchanged):
- Scroll animations and parallax
- Responsive `srcset` art direction
- Email waitlist CTAs
- Tablet-specific layouts

**Outside this product's identity** (from origin, unchanged):
- WebGL field restoration
- SOON solari strip
- Day/night theme toggle

### Deferred to Follow-Up Work

- Stakeholder replacement of privacy boilerplate with final legal copy
- Removal of unused Fraunces Google Font if Clarendon coverage is sufficient on all targets
- `/privacy` dedicated meta/OG tags (optional for v1)

---

## Risks & Dependencies

| Risk | Mitigation |
|------|------------|
| Paper export resolution too low on retina | Export 2×; verify on device |
| CSP blocks new asset patterns | Keep images self-hosted under `public/` |
| Privacy boilerplate not legally sufficient | Flag for stakeholder review before launch; structure allows copy swap |
| `VITE_APP_STORE_URL` unset in production | `siteConfig` throws at build/import in production mode; document in README and Cloudflare Pages env settings |
| Pathname routing breaks on static hosts | Wrangler SPA fallback already configured; verify `/privacy` deep link |

**Prerequisites:** Paper MCP access during U1; Job Clarendon font files in `public/fonts/`; App Store URL before launch.

---

## Open Questions

**Deferred to implementation:**
- Final pitch-by-pitch grid strings — verify full text from Paper nodes at U6.
- Whether hero and footer QR should ever differ (currently same URL per origin assumption).
- Exact CSS `rotate()` angle for tilted pitch phone — match Paper export or computed transform.

**Stakeholder input before launch:**
- Final privacy policy legal text
- Production `VITE_APP_STORE_URL`

---

## Sources & Research

- Origin: `docs/brainstorms/2026-07-06-pennant-full-landing-redesign-requirements.md`
- Paper design: [Pennant Branding / J8B-0](https://app.paper.design/file/01KR2J2HA8CHZK31FNH5C7QN4S/1-0/J8B-0)
- A11y/responsive patterns: `docs/solutions/ui-bugs/pennant-landing-ce-review-remediation.md`
- Decorative UI pattern: `docs/solutions/ui-bugs/pennant-soon-strip-solari-reference.md`
- Historical WebGL removal reference: `docs/specs/pennant-field-prompt.md`
- Superseded plans: `docs/plans/2026-04-29-001-feat-pennant-react-web-landing-plan.md`

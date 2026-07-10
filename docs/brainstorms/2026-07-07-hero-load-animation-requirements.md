---
date: 2026-07-07
topic: hero-load-animation
title: "Requirements: Hero load animation"
---

## Summary

Add a choreographed load animation to the Pennant landing page: the hero phone and glow rise from below with subtle scale, a screwball baseball travels from behind the phone and hands off into the stitching icon, then the headline’s per-word stagger and body copy enter on a deliberate delay. Below-fold sections use lighter scroll-triggered entrances. Motion is decorative, non-blocking, and respects `prefers-reduced-motion`.

---

## Problem Frame

The landing page shipped with a static hero layout and per-word headline animation only. The phone mockup, stitching icon, body copy, and glow appear immediately on first paint — there is no layered entrance that establishes depth or draws the eye through the hero. The July redesign requirements deliberately deferred scroll-triggered motion for v1; this brainstorm adds motion back in a bounded form: a premium one-time hero sequence plus subtle below-fold reveals on scroll.

---

## Key Decisions

- **Premium first impression over product narrative** — Motion exists to make the landing feel polished and intentional, not to explain how Pennant works.

- **Unified hero storyboard** — One choreographed sequence coordinates phone, glow, baseball, icon, headline, and body. Timing is expressed as a readable storyboard with named constants (Interface Craft pattern), not scattered magic numbers.

- **Variant A screwball path** — The baseball starts low-left behind the phone (reads as depth), curves upward with spin, crosses forward near the icon slot, and hands off as the stitching icon settles. This matches the visual-probe direction chosen in dialogue.

- **Keep per-word headline stagger, choreograph the start** — Retain the existing per-word slide-up on the hero headline; replace the random 0–400ms initial delay with a fixed beat that starts after the device/ball moment begins.

- **Non-blocking interaction** — The page stays scrollable and tappable (including hero QR) throughout the sequence. Stagger never gates interaction.

- **Hero heavy, below-fold light** — Full choreography in the hero; feature pairs, pitch-by-pitch, and footer get lighter scroll-triggered entrances reusing the existing `inView` trigger pattern.

- **Performance-conscious stack** — Phone and glow motion favor GPU-friendly transforms (CSS or Web Animations API). The curved screwball path with depth layering uses a dedicated path animation (SVG or equivalent). Avoid expanding main-thread `motion/react` orchestration for the full hero load under first paint.

- **Revises July redesign scroll-motion deferral** — `docs/brainstorms/2026-07-06-pennant-full-landing-redesign-requirements.md` deferred scroll animations for v1. This feature intentionally adds scroll-triggered below-fold entrances and a load-time hero sequence. Parallax and scroll-linked device transforms remain out of scope.

---

## Requirements

**Hero load sequence**

- R1. On first page load, the hero phone mockup and glow (`hero-glow.webp`, currently unused) animate in together: slide up from below with subtle scale (approximately 0.92 → 1.0), ease-out, starting at 0ms.
- R2. A baseball visual enters on a curved screwball path beginning shortly after the phone motion starts (approximately 150–250ms). The ball starts behind the phone (lower z-index / depth cue), curves upward with visible spin, crosses forward as it approaches the icon area, and completes a handoff into the stitching icon position.
- R3. The stitching icon (`icon-stitching.svg`) is hidden or placeholder until the baseball handoff, then settles into its final resting state (opacity and scale, no pop from zero).
- R4. The hero headline (`AnimatedDisplayTitle`, `trigger="load"`) retains per-word staggered slide-up but starts on a fixed delay after the phone motion begins (approximately 450ms), not a random initial delay.
- R5. Hero body copy fades or slides in from above shortly after the headline begins (approximately 650ms).
- R6. The full hero sequence completes in approximately 1.5–2.0 seconds. Users can scroll, tap links, and interact with the QR code at any point during or after the sequence.

**Below-fold sections**

- R7. Feature pair sections, pitch-by-pitch, and footer use lighter scroll-triggered entrance animation when entering the viewport, reusing the `inView` pattern already used by footer and pitch-by-pitch display titles.
- R8. Below-fold motion is subtler than the hero: fade and small translate only, no screwball or device choreography. Stagger within a section (if any) stays under 80ms between items.

**Accessibility and resilience**

- R9. When `prefers-reduced-motion: reduce` is active, skip transform-based motion. Show all hero content in final resting state immediately (consistent with existing `AnimatedDisplayTitle` and `global.css` behavior). Below-fold sections appear without scroll-triggered movement.
- R10. Decorative animation elements (baseball, glow layers) are `aria-hidden`. Headline text remains in the DOM with accessible labeling unchanged.
- R11. If animation assets fail to load or animation throws, the hero falls back to static layout with all text and imagery visible — no blank hero waiting on motion.

**Assets**

- R12. A baseball visual asset is created for the screwball beat. The repo currently has `icon-stitching.svg` but no baseball asset.
- R13. `hero-glow.webp` is included in the phone entrance beat unless a planning review finds a design reason to omit it.

---

## Key Flows

- F1. **Hero load choreography**
  - **Trigger:** User navigates to the landing page; first paint.
  - **Steps:** Phone + glow rise → baseball path begins behind phone → headline word stagger starts on delay → body copy follows → baseball handoff → stitching icon settles → sequence complete.
  - **Outcome:** Hero reads as a layered, premium entrance; all content reaches final resting state without blocking interaction.

- F2. **Below-fold scroll reveal**
  - **Trigger:** User scrolls a section into viewport.
  - **Steps:** Section content (headline, body, mockup, or grid items as appropriate) fades/slides in once.
  - **Outcome:** Page feels alive on scroll without competing with the hero sequence.

- F3. **Reduced motion**
  - **Trigger:** User has `prefers-reduced-motion: reduce` enabled.
  - **Steps:** Skip transform animations; reveal static hero and sections immediately.
  - **Outcome:** Same content, no motion sickness risk.

---

## Acceptance Examples

- AE1. **Covers R1, R2, R3, R6.**
  - **Given:** Desktop viewport, reduced motion off, first visit.
  - **When:** Page loads.
  - **Then:** Phone rises before headline words animate; baseball travels from behind the phone toward the icon area; stitching icon is visible in final state by sequence end; user can tap QR during the sequence.

- AE2. **Covers R4, R5.**
  - **Given:** Hero headline is multi-word display type.
  - **When:** Hero sequence plays.
  - **Then:** Words stagger in individually (not as a single block fade); body copy follows headline start, not before it.

- AE3. **Covers R7, R8.**
  - **Given:** User scrolls to a feature pair section without reduced motion.
  - **When:** Section crosses the in-view threshold.
  - **Then:** Section content animates in once with subtle fade/translate; no screwball or phone motion repeats.

- AE4. **Covers R9.**
  - **Given:** `prefers-reduced-motion: reduce`.
  - **When:** Page loads and user scrolls.
  - **Then:** Hero and sections show final state immediately; no transform-based entrance animation.

- AE5. **Covers R11.**
  - **Given:** Animation runtime error or missing baseball asset.
  - **When:** Page loads.
  - **Then:** Headline, body, phone, icon, and QR are visible and usable without waiting on motion.

---

## Success Criteria

- A first-time visitor perceives the hero as intentionally choreographed — device depth, then text, with the baseball drawing the eye toward the headline area — without feeling blocked from scrolling or tapping.
- Hero sequence completes in under 2 seconds on a typical desktop connection without visible jank during concurrent page load.
- Below-fold scroll entrances feel lighter than the hero and do not replay on re-scroll.
- Lighthouse accessibility score on the landing page remains ≥ 90.
- `prefers-reduced-motion` users see no transform-based motion.

---

## Scope Boundaries

**Deferred for later**

- Parallax or scroll-linked transforms on the hero phone.
- Interaction lock or “skip intro” control during the hero sequence.
- Scroll animation on every DOM node site-wide — only named section entrances.
- Tablet-specific animation variants.
- Sound or haptic feedback.

**Outside this product's identity**

- Restoring WebGL field background animation from the pre-redesign landing.
- Gameplay-style baseball simulation beyond a brief decorative entrance.
- Auto-replaying the hero sequence on every route revisit within a session (once per load is sufficient).

---

## Dependencies / Assumptions

- **Existing hero structure** — `src/components/landing/HeroSection.tsx` composes icon, `AnimatedDisplayTitle`, body, QR, and phone mockup; animation extends this layout without changing copy or information architecture.
- **Existing motion patterns** — `AnimatedDisplayTitle` uses `motion/react` for word stagger; footer and pitch titles already use `trigger="inView"`.
- **July redesign baseline** — Static `#101F18` background, raster phone mockups, and Paper-derived layout from `docs/brainstorms/2026-07-06-pennant-full-landing-redesign-requirements.md` remain the visual foundation.
- **Baseball asset** — A new baseball visual will be created or sourced; no baseball asset exists in `public/images/` today.
- **Glow asset** — `public/images/hero-glow.webp` exists but is not yet wired into `HeroSection`; assumed part of the phone beat.
- **Craft references** — Emil design-engineering principles (ease-out entrances, no scale-from-zero, GPU-friendly transforms, reduced-motion handling) and Interface Craft storyboard pattern (named timing, stage-driven sequence) guide implementation tuning in planning.

---

## Outstanding Questions

**Resolve before planning**

- None.

**Deferred to planning**

- Exact storyboard timing values (ms delays, durations, stagger intervals) — tune with DialKit or equivalent during implementation.
- Baseball asset format and art direction (SVG vs raster, stitch detail level, spin treatment).
- Whether the hero QR code participates in the stagger sequence or remains static from first paint.
- Whether pitch-by-pitch section headline reuses `AnimatedDisplayTitle` inView or gets a separate lighter entrance for mockup/grid items.
- Implementation split between CSS/WAAPI and SVG path animation for the screwball beat — planning chooses the concrete approach within the performance decision above.

---

## Sources / Research

- Prior landing scope (superseded for motion only): `docs/brainstorms/2026-07-06-pennant-full-landing-redesign-requirements.md` — Key Decisions “No scroll animations for v1”; Scope Boundaries “Scroll animations, parallax, or intersection-observer reveals.”
- Current hero: `src/components/landing/HeroSection.tsx`, `src/components/landing/AnimatedDisplayTitle.tsx`, `src/styles/landing.css`.
- Visual probe (variant A chosen): directional screwball path comparison at dialogue stage.
- Craft inputs: Emil design-engineering animation framework (frequency, easing, GPU transforms, reduced motion); Interface Craft storyboard-animation pattern (named `TIMING`, stage-driven sequence).

---
date: 2026-07-07
topic: hero-load-animation
type: feat
title: "Plan: Hero load animation"
origin: docs/brainstorms/2026-07-07-hero-load-animation-requirements.md
---

## Summary

Implement a choreographed hero load sequence on the Pennant landing page: phone rises from below, headline per-word stagger and body copy enter on fixed delays, then the stitching icon drops from above and bounces into place after the title finishes. Below-fold sections get lighter scroll-triggered fade/translate entrances. Motion is non-blocking and respects `prefers-reduced-motion`.

> **Implementation pivot (2026-07-07):** Screwball baseball path, hero glow, and separate icon handoff were replaced with a single icon drop-bounce animation after user feedback. See updated R2/R3/R6/R12/R13 below.

---

## Problem Frame

The landing hero currently shows static phone, icon, and body copy on first paint. Only the display headline animates (per-word stagger with a random initial delay). The July redesign deferred scroll motion; this plan adds bounded motion back — a premium one-time hero sequence plus subtle below-fold reveals — per `docs/brainstorms/2026-07-07-hero-load-animation-requirements.md`.

---

## Requirements

Requirements trace to origin R-IDs unless noted.

- R1. Hero phone mockup animates on load: slide up from below, scale ~0.92 → 1.0, ease-out, 0ms start. (origin R1)
- R2. Stitching icon drops from above the viewport after headline animation completes, bounces into place with CSS keyframes. (replaces origin R2 screwball)
- R3. Single stitching icon element — no separate flying/handoff layer; icon hidden until drop animation starts. (replaces origin R3 crossfade handoff)
- R4. Hero headline keeps per-word stagger; fixed delay ~450ms after phone start replaces random 0–400ms delay. (origin R4)
- R5. Hero body copy fades/slides in ~650ms, after headline begins. (origin R5)
- R6. Full hero sequence completes in ~2.0–2.5s; page remains interactive throughout. (origin R6; icon drop follows title end ~1440ms)
- R7. Feature pairs, pitch-by-pitch, and footer use lighter scroll-triggered entrance on first in-view. (origin R7)
- R8. Below-fold motion is fade + small translate only; stagger ≤80ms within a section. (origin R8)
- R9. `prefers-reduced-motion: reduce` skips transform motion; all content in final state immediately. (origin R9)
- R10. Decorative animation elements are `aria-hidden`; headline accessibility unchanged. (origin R10)
- R11. Animation failure or missing assets fall back to static visible hero. (origin R11)
- R12. ~~Baseball visual asset~~ — **N/A:** uses existing `icon-stitching.svg` as the animated element.
- R13. ~~hero-glow.webp~~ — **Removed:** glow dropped during implementation pivot.

---

## Key Technical Decisions

- **Storyboard-first timing** — All hero delays and durations live in one `heroLoadStoryboard.ts` module with an ASCII storyboard comment and `TIMING` / `MOTION` objects. `HeroLoadAnimation` passes values to CSS via custom properties (phone, body, icon drop). Headline word count is derived from `HERO_HEADLINE` for icon-start timing.

- **Hybrid animation stack** — Phone and body use CSS `@starting-style` + `transition` (GPU transforms). Icon drop uses CSS `@keyframes` with bounce easing. Word stagger stays on `motion/react` in `AnimatedDisplayTitle`. Avoid orchestrating the full hero through `motion/react` to reduce main-thread jank during first paint.

- **`HeroLoadAnimation` coordinator** — Wraps icon anchor, phone mockup shell, and children. Passes `initialDelayMs` to `AnimatedDisplayTitle`. Sets CSS vars from storyboard for phone, body, and icon animations. Switches to `.pennant-hero--static` after `TIMING.sequenceComplete` or on reduced motion / error.

- **Icon drop-bounce (replaces screwball)** — Single `icon-stitching.svg` drops from `translateY(-45vh)`, bounces into anchor position after title animation completes. No separate handoff layer.

- **QR static from first paint** — Hero QR does not participate in the stagger sequence; it remains tappable immediately.

- **Below-fold via reusable `ScrollReveal`** — `IntersectionObserver` with `once` semantics, CSS vars from `MOTION` for duration/offset/stagger.

- **Reduced motion at two layers** — JS guard in coordinator plus `@media (prefers-reduced-motion: reduce)` in `global.css`.

---

## High-Level Technical Design

### Hero z-index stack (resting state)

```text
[back]  phone mockup
[front] stitching icon, headline, body, QR
```

### Load sequence (as implemented)

```mermaid
sequenceDiagram
  participant Page
  participant Phone as Phone
  participant Title as Headline Words
  participant Body as Body Copy
  participant Icon as Stitching Icon

  Page->>Phone: 0ms slide up + scale
  Page->>Title: 450ms word stagger begins
  Page->>Body: 650ms fade/slide in
  Page->>Icon: ~1440ms drop from above + bounce
  Note over Page: ~2440ms sequence complete<br/>Page interactive throughout
```

### Component boundaries

```text
HeroSection
├── HeroLoadAnimation (orchestrator)
│   ├── icon anchor (drop-bounce animation)
│   ├── phone mockup shell
│   └── children (title, body, QR)
├── AnimatedDisplayTitle (initialDelayMs from storyboard)
└── QrLink (static)
```

---

## Implementation Units

### U1. Hero storyboard constants

**Goal:** Single source of truth for hero load timing and motion values.

**Requirements:** R1–R6

**Dependencies:** None

**Files:**
- `src/components/landing/heroLoadStoryboard.ts` (create)

**Approach:** ASCII storyboard comment block, `TIMING` object (absolute ms from load), `MOTION` object (durations, easings, translate/scale from-values). Export `prefersReducedMotion()` helper for reuse or re-export from existing util if preferred during implementation.

**Patterns to follow:** Interface Craft storyboard pattern (`storyboard-animation.md`); existing constants style in `AnimatedDisplayTitle.tsx`.

**Test scenarios:**
- Happy path: `TIMING.headlineStart` and `TIMING.bodyStart` are ordered after `TIMING.phoneStart` and before `TIMING.iconHandoff`.
- Edge case: all timing values are non-negative numbers.

**Verification:** Module exports readable constants; no runtime side effects.

---

### U2. Phone entrance (CSS)

**Goal:** Phone mockup slides up from below with subtle scale on load.

**Requirements:** R1

**Dependencies:** U1

**Files:**
- `src/styles/landing.css` (modify)
- `src/components/landing/HeroLoadAnimation.tsx` (modify — CSS custom properties)

**Approach:** Use `@starting-style` + `transition` on `transform` and `opacity` for phone (translateY ~40% → 0, scale 0.92 → 1, ease-out ~900ms). Duration, easing, and from-values are set via CSS custom properties from `HeroLoadAnimation` (`--phone-duration`, `--phone-ease`, etc.). Gate with `.pennant-hero--animating` class applied on mount; `.pennant-hero--static` skips starting-style. Specify exact properties — no `transition: all`.

**Patterns to follow:** Emil ease-out custom curve (`cubic-bezier(0.23, 1, 0.32, 1)`); percentage `translateY` for content-relative motion.

**Test scenarios:**
- Test expectation: none — CSS-only unit; covered by U8 integration tests and manual visual check.

**Verification:** Phone rises on load in browser; reduced-motion class shows final state immediately.

---

### U3. Icon drop-bounce (CSS)

**Goal:** Stitching icon drops from above viewport after headline completes, bounces into anchor position.

**Requirements:** R2, R3, R10

**Dependencies:** U1

**Files:**
- `src/styles/landing.css` (modify — `@keyframes hero-icon-drop-bounce`)
- `src/components/landing/HeroLoadAnimation.tsx` (modify — icon anchor + CSS vars)

**Approach:** Single `icon-stitching.svg` in icon anchor. CSS `@keyframes` animates `translateY` from `-45vh` with bounce overshoot (-16%, -6% rebounds). Start delay derived from headline word count via `heroLoadStoryboard.ts` (`TIMING.iconStart`). `aria-hidden="true"` on decorative anchor. No separate handoff layer.

**Patterns to follow:** Emil “no scale(0)” — icon uses translate-only bounce, not scale-in from zero.

**Test scenarios:**
- Happy path: icon anchor renders with `aria-hidden` and animation CSS vars set from storyboard.
- Reduced motion: icon visible immediately in static state.

**Verification:** Icon drops and bounces into place after title in browser.

---

### U4. Hero orchestrator

**Goal:** Wire phone, icon drop, and children into one coordinated hero load sequence.

**Requirements:** R1–R3, R6, R11

**Dependencies:** U1, U2, U3

**Files:**
- `src/components/landing/HeroLoadAnimation.tsx` (create)
- `src/components/landing/HeroSection.tsx` (modify)
- `src/styles/landing.css` (modify — z-index stack, animation classes)

**Approach:** Refactor `HeroSection` to use `HeroLoadAnimation` for icon anchor + phone mockup shell + children. Sets CSS custom properties from storyboard for phone, body, icon, and scroll-reveal timing. On mount: detect reduced motion → add `--static` class and skip timers; else add `--animating` and schedule `sequenceComplete` at `TIMING.sequenceComplete`. Wrap sequence in try/catch; on error, add `--static` and ensure all elements visible (R11).

**Patterns to follow:** Existing `HeroSection` composition; decorative `aria-hidden` on icon anchor.

**Test scenarios:**
- Covers AE1. Given hero mounted without reduced motion, when load completes, then phone shell and icon are visible and icon anchor has `aria-hidden`.
- Covers AE5. Given coordinator throws during init, when page renders, then headline/body/phone/icon/QR are all visible (static fallback class applied).
- Reduced motion: given `matchMedia` returns reduce, when hero mounts, then `--static` class present and icon visible immediately.
- CSS vars: phone/body/icon/scroll-reveal custom properties match storyboard values.

**Verification:** Full hero sequence plays in browser; QR tappable during animation; static fallback works when animation disabled.

---

### U5. Headline delay and body copy entrance

**Goal:** Choreograph headline word stagger and body copy relative to phone beat.

**Requirements:** R4, R5

**Dependencies:** U1, U4

**Files:**
- `src/components/landing/AnimatedDisplayTitle.tsx` (modify)
- `src/components/landing/HeroSection.tsx` (modify)
- `src/styles/landing.css` (modify — `.pennant-hero-body` enter animation)

**Approach:** Add optional `initialDelayMs?: number` prop to `AnimatedDisplayTitle`. When provided with `trigger="load"`, use fixed delay instead of `Math.random() * INITIAL_DELAY_MAX_MS`. Hero passes `TIMING.headlineStart`. Body copy: add `@starting-style` fade/slide from `translateY(-8px)` + `opacity: 0`, triggered by `.pennant-hero--animating` with `transition-delay: TIMING.bodyStart`. Remove random delay constant usage for hero only; other load triggers unchanged if any.

**Patterns to follow:** Existing word stagger in `playEnterAnimation`; Emil ease-out on body entrance.

**Test scenarios:**
- Covers AE2. Given `initialDelayMs={450}`, when animation starts, then first word animation delay equals 450ms (mock `animate` from motion/react to capture delay argument).
- Happy path: per-word stagger still uses `ENTER_STAGGER_MS` between words.
- Reduced motion: body and title visible immediately without hidden pre-animation state.

**Verification:** Headline words stagger individually after phone motion begins; body follows headline, not before.

---

### U6. Below-fold scroll reveal

**Goal:** Lighter scroll-triggered entrances for feature sections, pitch content, and footer.

**Requirements:** R7, R8

**Dependencies:** U1

**Files:**
- `src/components/landing/ScrollReveal.tsx` (create)
- `src/components/landing/FeatureBlock.tsx` (modify)
- `src/components/landing/PitchByPitchSection.tsx` (modify)
- `src/components/landing/FooterSection.tsx` (modify)
- `src/styles/landing.css` (modify)

**Approach:** `ScrollReveal` wraps children, observes intersection once, adds `--revealed` class. CSS: `opacity 0 → 1`, `translateY(12px → 0)`, ~500ms ease-out. Optional `staggerIndex` prop multiplies delay by ≤80ms for grid items in pitch section. Apply to: each `FeatureBlock` root, pitch mockup + grid (not the inView title — already animated), footer copy/QR below inView title. Do not re-animate on re-scroll.

**Patterns to follow:** Existing `IntersectionObserver` options in `AnimatedDisplayTitle` (threshold, rootMargin); pitch/footer `trigger="inView"` titles stay as-is.

**Test scenarios:**
- Covers AE3. Given ScrollReveal with mocked observer firing once, when element intersects, then `--revealed` class applied and persists.
- Given reduced motion, when section mounts, then content visible without hidden starting state.
- Observer `once` behavior: second intersection does not remove revealed class.

**Verification:** Scrolling to feature block triggers one-time fade/slide; hero icon drop does not repeat.

---

### U7. Reduced motion and global CSS hardening

**Goal:** Ensure reduced-motion and CSS global rules cooperate across all new animated elements.

**Requirements:** R9, R11

**Dependencies:** U4, U5, U6

**Files:**
- `src/styles/global.css` (modify)
- `src/styles/landing.css` (modify)

**Approach:** Extend `prefers-reduced-motion` block to force hero phone, body, icon, and scroll-reveal children to visible final state. Ensure `.pennant-hero--static` and media query agree — no invisible content stuck at opacity 0. Document that global `transition-duration: 0.01ms` applies; hero starting-style must not leave content hidden when static class is set before first paint.

**Patterns to follow:** Existing global.css reduced-motion block for `.pennant-animated-title`.

**Test scenarios:**
- Covers AE4. Given `matchMedia('(prefers-reduced-motion: reduce)')` matches, when landing renders, then hero body text and phone img are visible in DOM with opacity 1.
- Static class on hero shows icon immediately without drop animation.

**Verification:** Toggle reduced motion in OS/browser devtools; all content immediate, no transform animation.

---

### U8. Tests and test infrastructure

**Goal:** Deterministic tests for choreography contracts, reduced motion, and fallbacks.

**Requirements:** R6, R9, R11; supports AE1–AE5

**Dependencies:** U4, U5, U6, U7

**Files:**
- `src/components/landing/AnimatedDisplayTitle.test.tsx` (create)
- `src/components/landing/HeroLoadAnimation.test.tsx` (create)
- `src/components/landing/heroLoadStoryboard.test.ts` (create)
- `src/components/landing/ScrollReveal.test.tsx` (create)
- `src/components/landing/HeroSection.test.tsx` (modify)
- `src/test/setup.ts` (modify — add `matchMedia` mock helper)

**Approach:** Add `matchMedia` mock utility in setup (return `{ matches: false }` by default; override per test). Mock `motion/react` `animate` to capture delay/duration args without waiting. Test static fallback, reduced motion, ScrollReveal class toggle. Keep existing content/a11y tests passing (`src/a11y/landing.a11y.test.tsx`).

**Test scenarios:**
- Covers AE2. Headline uses fixed initial delay when prop provided.
- Covers AE4. Reduced motion shows visible hero content.
- Covers AE5. Coordinator error path renders static hero.
- Covers AE3. ScrollReveal applies revealed class on intersect.
- HeroSection still renders headline from siteCopy and decorative phone shell.

**Verification:** `npm test` passes; new tests fail if delay order inverts or reduced motion leaves hidden content.

---

## Scope Boundaries

**Deferred for later**

- Screwball baseball path and hero glow (explored, replaced by icon drop-bounce).
- Parallax, scroll-linked hero phone transforms, interaction lock, skip-intro control (origin scope).
- Clip-path morph from baseball to icon shape (screwball removed).
- DialKit live tuning UI (timing tuned via constants; DialKit optional polish).
- Auto-replay hero sequence on client-side re-navigation within session.

**Outside this product's identity**

- WebGL field restoration, gameplay baseball simulation (origin scope).

### Deferred to Follow-Up Work

- Tablet-specific animation tuning.
- Visual regression / Percy-style snapshot tests for motion.
- Extracting `ScrollReveal` into a shared library beyond landing page.

---

## Risks and Mitigation

| Risk | Mitigation |
|------|------------|
| Main-thread jank during load if over-using motion/react | Phone/body/icon on CSS; motion/react scoped to words only |
| Content invisible if starting-style + JS race | Static class applied synchronously when reduced motion; fallback class on error |
| SVG animateMotion browser support | N/A — screwball removed in pivot |
| Global CSS `transition-duration: 0.01ms !important` fights hero transitions | Hero uses `@starting-style` + explicit static class that sets final values without depending on transition completion |
| IntersectionObserver test mock always intersects | Add per-test observer mock in ScrollReveal tests that respects `once` semantics |

---

## Open Questions

**Deferred to implementation**

- Final Bézier path coordinates after layout tuning in browser.
- Exact ms values within storyboard ranges (450/650/1500) — start with probe defaults, tune visually.
- Whether pitch grid items use individual ScrollReveal stagger or single wrapper stagger.

---

## Sources and Research

- Origin: `docs/brainstorms/2026-07-07-hero-load-animation-requirements.md`
- Superseded motion deferral: `docs/brainstorms/2026-07-06-pennant-full-landing-redesign-requirements.md`
- Current hero: `src/components/landing/HeroSection.tsx`, `AnimatedDisplayTitle.tsx`, `src/styles/landing.css`
- Craft: Emil design-eng (GPU transforms, ease-out, reduced motion); Interface Craft storyboard pattern
- Prior landing plan (static hero baseline): `docs/plans/2026-07-06-001-feat-pennant-full-landing-redesign-plan.md`
- Learnings: `docs/solutions/ui-bugs/pennant-landing-ce-review-remediation.md` (a11y, typography)

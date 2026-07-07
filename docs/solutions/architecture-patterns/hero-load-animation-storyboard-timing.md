---
title: Hero load animation — storyboard-first timing and hybrid CSS/JS orchestration
date: 2026-07-07
category: architecture-patterns
module: pennant-landing-hero
problem_type: architecture_pattern
component: frontend_stimulus
severity: low
applies_when:
  - "Implementing choreographed hero load sequences with multiple animated elements"
  - "Animation timing must stay in sync with dynamic text such as per-word headline stagger"
  - "Mixing CSS transitions, CSS keyframes, and a JS animation library in one sequence"
  - "Supporting prefers-reduced-motion without blocking interactivity"
symptoms:
  - "Hero elements animate out of sync or with hardcoded delays that break when copy changes"
  - "Complex SVG path or handoff animations are hard to maintain and tune"
  - "Double animation delays when both JS sleep and library delay are applied"
  - "Footer or section widths collapse when flex children do not stretch"
root_cause: async_timing
resolution_type: code_fix
related_components:
  - HeroLoadAnimation
  - heroLoadStoryboard
  - AnimatedDisplayTitle
  - ScrollReveal
  - HeroSection
tags:
  - hero-animation
  - storyboard-timing
  - css-custom-properties
  - prefers-reduced-motion
  - scroll-reveal
  - landing-page
  - pennant
---

# Hero load animation — storyboard-first timing and hybrid CSS/JS orchestration

## Context

The Pennant landing hero needed a coordinated load sequence: phone rises, headline words stagger in, body copy fades, then the stitching icon drops from above and bounces into place. Below-fold sections needed lighter scroll-triggered entrances. The page had to stay interactive throughout and honor `prefers-reduced-motion`.

Early exploration used a screwball baseball SVG path, a glow layer behind the phone, and a two-icon crossfade handoff. User feedback rejected that direction — the path looked wrong, glow added noise, and the handoff was fragile. The shipped design uses a single icon with a CSS drop-bounce after the headline completes.

Several timing bugs surfaced during implementation:

- **Double headline delay:** `sleep(initialDelayMs)` before `animate()` plus per-index delay inside `animate()` stacked delays (~900ms late).
- **Icon disappearing:** A resting icon with `visibility: hidden` was never restored after animation.
- **Footer width:** `align-items: center` on the footer caused `ScrollReveal` wrappers to shrink to content width.

A grain texture overlay (`body::before` tiling `noise.svg`) was also removed — it competed with the clean Paper-derived background.

**Related docs:**

- Implementation plan (includes 2026-07-07 pivot note): `docs/plans/2026-07-07-001-feat-hero-load-animation-plan.md`
- Origin requirements (partially stale — still references screwball/glow): `docs/brainstorms/2026-07-07-hero-load-animation-requirements.md`
- Cross-cutting a11y/responsive patterns: `docs/solutions/ui-bugs/pennant-landing-ce-review-remediation.md`

## Guidance

### 1. Centralize timing in a storyboard module

All beat timestamps and motion constants live in `heroLoadStoryboard.ts`. Dependent beats derive from content — icon start follows headline word count, not a hardcoded millisecond value.

```typescript
// heroLoadStoryboard.ts
const headlineStart = 450;
const titleEndMs = titleSequenceEndMs(
  headlineStart,
  countHeadlineWords(HERO_HEADLINE),
);

export const TIMING = {
  phoneStart: 0,
  headlineStart,
  bodyStart: 650,
  iconStart: titleEndMs + ICON_START_BEAT_MS,
  sequenceComplete:
    titleEndMs + ICON_START_BEAT_MS + MOTION.iconDropDurationMs + SEQUENCE_END_BUFFER_MS,
} as const;
```

Test the derivation so copy edits cannot silently break sequencing:

```typescript
it("derives icon start from headline word count", () => {
  const wordCount = HERO_HEADLINE.split(/\s+/).filter(Boolean).length;
  const titleEnd =
    TIMING.headlineStart +
    (wordCount - 1) * TITLE_ENTER_STAGGER_MS +
    TITLE_ENTER_DURATION_MS;
  expect(TIMING.iconStart).toBe(titleEnd + 80);
});
```

### 2. Orchestrator sets CSS custom properties; children stay dumb

`HeroLoadAnimation` owns the sequence lifecycle. It injects timing into CSS via custom properties and toggles `pennant-hero--animating` → `pennant-hero--static` after `TIMING.sequenceComplete`.

```tsx
const [mode, setMode] = useState<"animating" | "static">(() =>
  prefersReducedMotion() ? "static" : "animating",
);

useEffect(() => {
  if (prefersReducedMotion()) {
    setMode("static");
    return;
  }
  const cleanupTimer = window.setTimeout(
    () => setMode("static"),
    TIMING.sequenceComplete,
  );
  return () => window.clearTimeout(cleanupTimer);
}, []);

return (
  <section
    className={`pennant-hero pennant-hero--${mode}`}
    style={{
      "--icon-drop-delay": `${TIMING.iconStart}ms`,
      "--body-delay": `${TIMING.bodyStart}ms`,
      "--phone-duration": `${MOTION.phoneDurationMs}ms`,
      // ...
    } as CSSProperties}
  >
```

Children do not know about each other's beats — only the storyboard and orchestrator do.

### 3. Use the right animation engine per element

| Element | Engine | Why |
|---|---|---|
| Phone enter | CSS `@starting-style` + `transition` | Declarative first-paint enter; no JS loop |
| Body copy | CSS `@starting-style` + `transition-delay` | Simple opacity + translateY |
| Icon drop-bounce | CSS `@keyframes` + `animation-delay` | Multi-segment bounce easing is cleaner in keyframes |
| Headline words | `motion/react` `animate()` | Per-word stagger with index-based delay |

Phone enter:

```css
.pennant-hero--animating .pennant-hero__phone {
  transform: translateY(0) scale(1);
  transition: transform var(--phone-duration) var(--phone-ease);

  @starting-style {
    transform: translateY(var(--phone-from-translate-y)) scale(var(--phone-from-scale));
  }
}
```

Icon bounce — single element, `forwards` fill:

```css
.pennant-hero--animating .pennant-hero__icon-anchor .pennant-hero__icon {
  opacity: 0;
  transform: translateY(calc(-45vh));
  animation: pennant-icon-drop-bounce var(--icon-drop-duration) forwards;
  animation-delay: var(--icon-drop-delay);
}
```

### 4. Headline delay — one application point only

Pass `initialDelayMs` from the storyboard into `AnimatedDisplayTitle`. Apply it **only** inside `animate()`'s delay callback — never `await sleep()` before `animate()`.

```tsx
// HeroSection.tsx
<AnimatedDisplayTitle
  text={HERO_HEADLINE}
  initialDelayMs={TIMING.headlineStart}
/>

// AnimatedDisplayTitle.tsx — correct
const animation = animate(words, { opacity: [0, 1], transform: [...] }, {
  duration: TITLE_ENTER_DURATION_MS / 1000,
  delay: (index) => (initialDelayMs + index * TITLE_ENTER_STAGGER_MS) / 1000,
  ease: ENTER_EASE,
});
```

### 5. ScrollReveal — observer flips a class; CSS does the motion

`ScrollReveal` uses `IntersectionObserver` with `once` semantics. Stagger is expressed via a CSS custom property on the wrapper. `HeroLoadAnimation` and `ScrollReveal` both read motion constants from the storyboard.

For flex parents that need full-bleed children, use `align-items: stretch` and `width: 100%` on the reveal wrapper — centering flex parents shrink animated children to content width.

### 6. Reduced motion at every layer

- **JS:** `prefersReducedMotion()` skips animations; components start in static/revealed state.
- **CSS:** `global.css` `@media (prefers-reduced-motion: reduce)` forces final visual state and kills animations/transitions.

```css
@media (prefers-reduced-motion: reduce) {
  .pennant-hero--animating .pennant-hero__phone,
  .pennant-hero--animating .pennant-hero__icon,
  .pennant-scroll-reveal {
    opacity: 1;
    transform: none;
    animation: none;
  }
}
```

## Why This Matters

1. **Choreography without spaghetti** — A storyboard file plus orchestrator means retiming the whole hero edits one module; tests catch copy-driven regressions.
2. **Right tool per motion** — CSS handles declarative enters and keyframed bounces; JS handles indexed stagger. Mixing everything into one library creates harder-to-debug timing bugs.
3. **Single delay application** — Load sequences with multiple delay sources (sleep, CSS delay, animate delay) compound silently.
4. **Accessibility is structural** — Reduced-motion handling at init state, effect guards, and CSS overrides keeps the page usable even if animation partially fails.
5. **Layout and animation interact** — Flex `align-items: center` on a parent can shrink animated children, making sections appear narrower after reveal.

## When to Apply

- A landing or marketing hero needs a coordinated multi-element load sequence.
- Elements use different motion characteristics (staggered text vs. physics-y bounce vs. scale enter).
- Copy or content length affects timing (headline word count drives the next beat).
- The same text animation component serves load-triggered and scroll-triggered contexts.
- Below-fold sections need lightweight scroll reveal without a full scroll-animation library.

Skip or simplify when only one element animates on load, timing does not depend on content, or `@starting-style` is unreliable in your target browsers.

## Examples

### Timing source of truth

**Before:** Magic numbers scattered; icon delay hardcoded.

```tsx
style={{ "--icon-drop-delay": "1440ms" }}
await sleep(450);
animate(words, ..., { delay: (i) => i * 0.07 });
```

**After:** Storyboard exports; icon delay derived from word count; delay applied once inside `animate()`.

### Icon animation

**Before:** Two icons, crossfade handoff, resting icon `visibility: hidden` never restored.

**After:** Single icon in an anchor, CSS keyframe drop-bounce, `forwards` preserves end state.

### Footer layout + ScrollReveal

**Before:** `align-items: center` on footer — reveal wrapper shrinks.

**After:** `align-items: stretch` + `width: 100%` on `.pennant-footer > .pennant-scroll-reveal`.

### Orchestrator lifecycle

**After:** Timer switches to static mode after `sequenceComplete`; static class forces settled state so `@starting-style` and keyframes do not re-fire on re-render.

```css
.pennant-hero--static .pennant-hero__phone,
.pennant-hero--static .pennant-hero__icon,
.pennant-hero--static .pennant-hero-body {
  opacity: 1;
  transform: none;
}
```

**Key files:** `src/components/landing/heroLoadStoryboard.ts`, `HeroLoadAnimation.tsx`, `AnimatedDisplayTitle.tsx`, `ScrollReveal.tsx`, `HeroSection.tsx`, `src/styles/landing.css`, `src/styles/global.css`, `src/siteCopy.ts`

## Related

- `docs/plans/2026-07-07-001-feat-hero-load-animation-plan.md` — implementation plan with pivot note
- `docs/brainstorms/2026-07-07-hero-load-animation-requirements.md` — origin requirements (refresh before citing screwball/glow details)
- `docs/solutions/ui-bugs/pennant-landing-ce-review-remediation.md` — responsive typography and a11y patterns reused in hero

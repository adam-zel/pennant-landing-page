import { HERO_HEADLINE } from "../../siteCopy";

/* ─────────────────────────────────────────────────────────
 * HERO LOAD STORYBOARD
 *
 * Read top-to-bottom. Each `at` value is ms after page load.
 *
 *    0ms   phone slides up, scale 0.92 → 1.0
 *  450ms   headline word stagger begins
 *  650ms   hero body copy fades in
 * 1440ms   icon drops from top of view, bounces into place
 * 2440ms   hero load sequence complete
 * ───────────────────────────────────────────────────────── */

export const TITLE_ENTER_DURATION_MS = 700;
export const TITLE_ENTER_STAGGER_MS = 70;

const ICON_START_BEAT_MS = 80;
const SEQUENCE_END_BUFFER_MS = 100;

function countHeadlineWords(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}

function titleSequenceEndMs(startMs: number, wordCount: number) {
  return (
    startMs +
    (wordCount - 1) * TITLE_ENTER_STAGGER_MS +
    TITLE_ENTER_DURATION_MS
  );
}

const headlineStart = 450;
const titleEndMs = titleSequenceEndMs(
  headlineStart,
  countHeadlineWords(HERO_HEADLINE),
);

export const MOTION = {
  phoneDurationMs: 900,
  phoneEase: "cubic-bezier(0.23, 1, 0.32, 1)",
  phoneFromScale: 0.92,
  phoneFromTranslateY: "40%",
  iconDropDurationMs: 900,
  bodyFromTranslateY: "-8px",
  bodyDurationMs: 600,
  scrollRevealDurationMs: 500,
  scrollRevealStaggerMs: 60,
  scrollRevealOffsetY: "12px",
} as const;

export const TIMING = {
  phoneStart: 0,
  headlineStart,
  bodyStart: 650,
  iconStart: titleEndMs + ICON_START_BEAT_MS,
  sequenceComplete:
    titleEndMs + ICON_START_BEAT_MS + MOTION.iconDropDurationMs + SEQUENCE_END_BUFFER_MS,
} as const;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

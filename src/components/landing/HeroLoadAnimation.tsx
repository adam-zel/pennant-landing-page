import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ASSETS } from "../../siteCopy";
import { MOTION, prefersReducedMotion, TIMING } from "./heroLoadStoryboard";

type HeroLoadAnimationProps = {
  children: ReactNode;
};

const ICON_DROP_ANIMATION = "pennant-icon-drop-bounce";

export function HeroLoadAnimation({ children }: HeroLoadAnimationProps) {
  const [mode, setMode] = useState<"animating" | "static">(() =>
    prefersReducedMotion() ? "static" : "animating",
  );
  const [iconDropping, setIconDropping] = useState(false);
  const iconRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    try {
      if (prefersReducedMotion()) {
        setMode("static");
        return;
      }

      // Apply the keyframe at iconStart with delay 0 — CSS animation-delay plus
      // an off-screen from-state is skipped intermittently on mobile Safari.
      const dropTimer = window.setTimeout(() => {
        setIconDropping(true);
      }, TIMING.iconStart);

      const fallbackTimer = window.setTimeout(() => {
        setMode("static");
      }, TIMING.sequenceComplete);

      return () => {
        window.clearTimeout(dropTimer);
        window.clearTimeout(fallbackTimer);
      };
    } catch {
      setMode("static");
    }
  }, []);

  useEffect(() => {
    const icon = iconRef.current;
    if (!icon || !iconDropping || mode !== "animating") return;

    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.animationName !== ICON_DROP_ANIMATION) return;
      setMode("static");
    };

    icon.addEventListener("animationend", onAnimationEnd);
    return () => {
      icon.removeEventListener("animationend", onAnimationEnd);
    };
  }, [iconDropping, mode]);

  const className = [
    "pennant-hero",
    `pennant-hero--${mode}`,
    mode === "animating" && iconDropping ? "pennant-hero--icon-dropping" : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={className}
      aria-labelledby="pennant-hero-heading"
      style={
        {
          "--icon-drop-duration": `${MOTION.iconDropDurationMs}ms`,
          "--phone-duration": `${MOTION.phoneDurationMs}ms`,
          "--phone-ease": MOTION.phoneEase,
          "--phone-from-scale": MOTION.phoneFromScale,
          "--phone-from-translate-y": MOTION.phoneFromTranslateY,
          "--body-delay": `${TIMING.bodyStart}ms`,
          "--body-duration": `${MOTION.bodyDurationMs}ms`,
          "--body-from-translate-y": MOTION.bodyFromTranslateY,
        } as CSSProperties
      }
    >
      <div className="pennant-hero__icon-anchor">
        <img
          ref={iconRef}
          src={ASSETS.stitchingIcon}
          alt=""
          className="pennant-hero__icon"
          width={48}
          height={48}
          aria-hidden
        />
      </div>
      <div className="pennant-hero__title-block">
        {children}
        <div className="pennant-hero__mockup-shell" aria-hidden>
          <img
            src={ASSETS.heroPhone}
            alt=""
            className="pennant-hero__phone"
            width={1024}
            height={656}
          />
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { ASSETS } from "../../siteCopy";
import { MOTION, prefersReducedMotion, TIMING } from "./heroLoadStoryboard";

type HeroLoadAnimationProps = {
  children: ReactNode;
};

export function HeroLoadAnimation({ children }: HeroLoadAnimationProps) {
  const [mode, setMode] = useState<"animating" | "static">(() =>
    prefersReducedMotion() ? "static" : "animating",
  );

  useEffect(() => {
    try {
      if (prefersReducedMotion()) {
        setMode("static");
        return;
      }

      const cleanupTimer = window.setTimeout(() => {
        setMode("static");
      }, TIMING.sequenceComplete);

      return () => {
        window.clearTimeout(cleanupTimer);
      };
    } catch {
      setMode("static");
    }
  }, []);

  return (
    <section
      className={`pennant-hero pennant-hero--${mode}`}
      aria-labelledby="pennant-hero-heading"
      style={
        {
          "--icon-drop-delay": `${TIMING.iconStart}ms`,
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

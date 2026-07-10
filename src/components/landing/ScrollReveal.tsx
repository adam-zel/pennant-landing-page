import type { CSSProperties } from "react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { MOTION, prefersReducedMotion } from "./heroLoadStoryboard";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  staggerIndex?: number;
};

export function ScrollReveal({
  children,
  className,
  staggerIndex = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (prefersReducedMotion()) {
      setRevealed(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  const revealClassName = [
    "pennant-scroll-reveal",
    revealed ? "pennant-scroll-reveal--revealed" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={revealClassName}
      style={
        {
          "--scroll-reveal-stagger": staggerIndex,
          "--scroll-reveal-stagger-ms": `${MOTION.scrollRevealStaggerMs}ms`,
          "--scroll-reveal-duration": `${MOTION.scrollRevealDurationMs}ms`,
          "--scroll-reveal-offset-y": MOTION.scrollRevealOffsetY,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

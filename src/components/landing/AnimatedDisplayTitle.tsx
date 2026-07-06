import { animate, cubicBezier } from "motion/react";
import { createElement, useEffect, useMemo, useRef } from "react";

type AnimatedDisplayTitleProps = {
  id: string;
  text: string;
  as?: "h1" | "h2";
  variant?: "default" | "pitch" | "footer";
  trigger?: "load" | "inView";
};

type TextPart = {
  type: "word" | "space";
  value: string;
};

type AnimationControl = {
  stop?: () => void;
  cancel?: () => void;
  finished?: Promise<void>;
};

const ENTER_DURATION_MS = 700;
const ENTER_STAGGER_MS = 70;
const ENTER_EASE = cubicBezier(0.16, 1, 0.3, 1);
const Y_TRAVEL_MULTIPLIER = 0.58;
const Y_SOURCE_PX = 10;
const Y_FROM_PX = Y_SOURCE_PX * Y_TRAVEL_MULTIPLIER;
const INITIAL_DELAY_MAX_MS = 400;

const VARIANT_CLASS: Record<
  NonNullable<AnimatedDisplayTitleProps["variant"]>,
  string | undefined
> = {
  default: undefined,
  pitch: "pennant-display-section--pitch",
  footer: "pennant-display-section--footer",
};

const WRAPPER_CLASS: Record<
  NonNullable<AnimatedDisplayTitleProps["variant"]>,
  string | undefined
> = {
  default: undefined,
  pitch: undefined,
  footer: "pennant-animated-title--footer",
};

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function materializeTransform(yPx: number) {
  return `translate3d(0, ${yPx}px, 0)`;
}

function splitLines(text: string): TextPart[][] {
  return text.split("\n").map((line) => {
    const parts = line.match(/(\S+|\s+)/g) ?? [];
    return parts.map((value) => ({
      type: /\s/.test(value) ? "space" : "word",
      value,
    }));
  });
}

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function getAnimatedWords(title: HTMLElement) {
  return Array.from(
    title.querySelectorAll<HTMLElement>(
      ".text-animation-unit:not(.line):not(.space)",
    ),
  );
}

async function playEnterAnimation(
  title: HTMLElement,
  controls: AnimationControl[],
  options: { useInitialDelay: boolean },
) {
  const words = getAnimatedWords(title);
  if (words.length === 0) return;

  const initialDelayMs = options.useInitialDelay
    ? Math.random() * INITIAL_DELAY_MAX_MS
    : 0;

  if (initialDelayMs > 0) {
    await sleep(initialDelayMs);
  }

  const fromTransform = materializeTransform(Y_FROM_PX);
  const toTransform = materializeTransform(0);

  for (const word of words) {
    word.style.opacity = "0";
    word.style.transform = fromTransform;
  }

  const animation = animate(
    words,
    {
      opacity: [0, 1],
      transform: [fromTransform, toTransform],
    },
    {
      duration: ENTER_DURATION_MS / 1000,
      delay: (index) => (initialDelayMs + index * ENTER_STAGGER_MS) / 1000,
      ease: ENTER_EASE,
    },
  );

  controls.push(animation);
  await animation.finished;

  for (const word of words) {
    word.style.opacity = "1";
    word.style.transform = toTransform;
  }
}

export function AnimatedDisplayTitle({
  id,
  text,
  as = "h1",
  variant = "default",
  trigger = "load",
}: AnimatedDisplayTitleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const hasStartedRef = useRef(false);
  const lines = useMemo(() => splitLines(text), [text]);
  const accessibleLabel = lines
    .map((line) => line.map((part) => part.value).join(""))
    .join(" ");

  useEffect(() => {
    const container = containerRef.current;
    const title = titleRef.current;
    if (!container || !title) return;

    let cancelled = false;
    const controls: AnimationControl[] = [];

    const reveal = () => {
      container.classList.add("pennant-animated-title--ready");
    };

    const start = async () => {
      if (hasStartedRef.current || cancelled) return;
      hasStartedRef.current = true;

      await (document.fonts?.ready ?? Promise.resolve());
      if (cancelled) return;

      const reducedMotion = prefersReducedMotion();
      const words = getAnimatedWords(title);

      if (!reducedMotion && words.length > 0) {
        const fromTransform = materializeTransform(Y_FROM_PX);
        for (const word of words) {
          word.style.opacity = "0";
          word.style.transform = fromTransform;
        }
      }

      reveal();

      if (reducedMotion) return;

      try {
        await playEnterAnimation(title, controls, {
          useInitialDelay: trigger === "load",
        });
      } catch {
        const toTransform = materializeTransform(0);
        for (const word of words) {
          word.style.opacity = "1";
          word.style.transform = toTransform;
        }
      }
    };

    if (trigger === "load") {
      void start();
      return () => {
        cancelled = true;
        hasStartedRef.current = false;
        for (const control of controls) {
          control.stop?.();
          control.cancel?.();
        }
      };
    }

    if (typeof IntersectionObserver === "undefined") {
      void start();
      return () => {
        cancelled = true;
        hasStartedRef.current = false;
        for (const control of controls) {
          control.stop?.();
          control.cancel?.();
        }
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void start();
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    observer.observe(container);

    return () => {
      cancelled = true;
      hasStartedRef.current = false;
      observer.disconnect();
      for (const control of controls) {
        control.stop?.();
        control.cancel?.();
      }
    };
  }, [text, trigger]);

  const headingClassName = [
    "pennant-display-section",
    "text-animation-title",
    VARIANT_CLASS[variant],
  ]
    .filter(Boolean)
    .join(" ");

  const wrapperClassName = [
    "pennant-animated-title",
    WRAPPER_CLASS[variant],
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={containerRef} className={wrapperClassName}>
      {createElement(
        as,
        {
          ref: titleRef,
          id,
          className: headingClassName,
          "aria-label": accessibleLabel,
        },
        lines.map((lineParts, lineIndex) => (
          <span
            key={`line-${lineIndex}`}
            className="pennant-display-section__line text-animation-unit line"
          >
            {lineParts.map((part, partIndex) =>
              part.type === "word" ? (
                <span
                  key={`word-${lineIndex}-${partIndex}`}
                  className="text-animation-unit"
                >
                  {part.value}
                </span>
              ) : (
                <span
                  key={`space-${lineIndex}-${partIndex}`}
                  className="text-animation-unit space"
                >
                  {part.value}
                </span>
              ),
            )}
          </span>
        )),
      )}
    </div>
  );
}

import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { setReducedMotionPreference } from "../../test/setup";
import { HeroLoadAnimation } from "./HeroLoadAnimation";
import { MOTION, TIMING } from "./heroLoadStoryboard";

describe("HeroLoadAnimation", () => {
  beforeEach(() => {
    setReducedMotionPreference(false);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders animating hero with phone mockup and icon", () => {
    const { container } = render(
      <HeroLoadAnimation>
        <p>Hero content</p>
      </HeroLoadAnimation>,
    );

    expect(container.querySelector(".pennant-hero--animating")).toBeInTheDocument();
    expect(container.querySelector(".pennant-hero__phone")).toBeInTheDocument();
    expect(container.querySelector(".pennant-hero__icon")).toBeInTheDocument();
    expect(container.querySelector(".pennant-hero__glow")).not.toBeInTheDocument();
    expect(
      container.querySelector(".pennant-hero--icon-dropping"),
    ).not.toBeInTheDocument();
  });

  it("uses static mode when reduced motion is preferred", () => {
    setReducedMotionPreference(true);

    const { container } = render(
      <HeroLoadAnimation>
        <p>Hero content</p>
      </HeroLoadAnimation>,
    );

    expect(container.querySelector(".pennant-hero--static")).toBeInTheDocument();
    expect(container.querySelector(".pennant-hero__icon")).toBeInTheDocument();
  });

  it("exposes storyboard timing as CSS custom properties", () => {
    const { container } = render(
      <HeroLoadAnimation>
        <p>Hero content</p>
      </HeroLoadAnimation>,
    );

    const hero = container.querySelector(".pennant-hero") as HTMLElement;

    expect(hero.style.getPropertyValue("--icon-drop-duration")).toBe(
      `${MOTION.iconDropDurationMs}ms`,
    );
    expect(hero.style.getPropertyValue("--phone-duration")).toBe(
      `${MOTION.phoneDurationMs}ms`,
    );
    expect(hero.style.getPropertyValue("--phone-ease")).toBe(MOTION.phoneEase);
    expect(hero.style.getPropertyValue("--phone-from-scale")).toBe(
      `${MOTION.phoneFromScale}`,
    );
    expect(hero.style.getPropertyValue("--body-delay")).toBe(
      `${TIMING.bodyStart}ms`,
    );
    expect(hero.style.getPropertyValue("--body-from-translate-y")).toBe(
      MOTION.bodyFromTranslateY,
    );
  });

  it("starts the icon drop after iconStart with no CSS animation-delay", () => {
    const { container } = render(
      <HeroLoadAnimation>
        <p>Hero content</p>
      </HeroLoadAnimation>,
    );

    expect(
      container.querySelector(".pennant-hero--icon-dropping"),
    ).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(TIMING.iconStart - 1);
    });

    expect(
      container.querySelector(".pennant-hero--icon-dropping"),
    ).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });

    const hero = container.querySelector(".pennant-hero--icon-dropping");
    expect(hero).toBeInTheDocument();
    expect(hero).toHaveClass("pennant-hero--animating");
  });

  it("settles to static mode when the icon drop animation ends", () => {
    const { container } = render(
      <HeroLoadAnimation>
        <p>Hero content</p>
      </HeroLoadAnimation>,
    );

    act(() => {
      vi.advanceTimersByTime(TIMING.iconStart);
    });

    const icon = container.querySelector(".pennant-hero__icon") as HTMLElement;
    expect(container.querySelector(".pennant-hero--icon-dropping")).toBeInTheDocument();

    act(() => {
      const endEvent = new Event("animationend", { bubbles: true });
      Object.defineProperty(endEvent, "animationName", {
        value: "pennant-icon-drop-bounce",
      });
      icon.dispatchEvent(endEvent);
    });

    expect(container.querySelector(".pennant-hero--static")).toBeInTheDocument();
    expect(
      container.querySelector(".pennant-hero--icon-dropping"),
    ).not.toBeInTheDocument();
  });

  it("falls back to static mode when the sequence timeout fires", () => {
    const { container } = render(
      <HeroLoadAnimation>
        <p>Hero content</p>
      </HeroLoadAnimation>,
    );

    act(() => {
      vi.advanceTimersByTime(TIMING.sequenceComplete);
    });

    expect(container.querySelector(".pennant-hero--static")).toBeInTheDocument();
  });

  it("falls back to static mode when scheduling throws", () => {
    vi.useRealTimers();
    const setTimeoutSpy = vi
      .spyOn(window, "setTimeout")
      .mockImplementation(() => {
        throw new Error("timer failed");
      });

    const { container } = render(
      <HeroLoadAnimation>
        <p>Hero content</p>
      </HeroLoadAnimation>,
    );

    expect(container.querySelector(".pennant-hero--static")).toBeInTheDocument();
    expect(screen.getByText("Hero content")).toBeInTheDocument();

    setTimeoutSpy.mockRestore();
  });
});

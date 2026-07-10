import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { setReducedMotionPreference } from "../../test/setup";
import { HeroLoadAnimation } from "./HeroLoadAnimation";
import { MOTION, TIMING } from "./heroLoadStoryboard";

describe("HeroLoadAnimation", () => {
  beforeEach(() => {
    setReducedMotionPreference(false);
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

    expect(hero.style.getPropertyValue("--icon-drop-delay")).toBe(
      `${TIMING.iconStart}ms`,
    );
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

  it("falls back to static mode when scheduling throws", () => {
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

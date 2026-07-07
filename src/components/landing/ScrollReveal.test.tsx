import { act, render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { setReducedMotionPreference } from "../../test/setup";
import { ScrollReveal } from "./ScrollReveal";

class DeferredIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin = "";
  readonly thresholds: ReadonlyArray<number> = [];
  private target: Element | null = null;

  constructor(private readonly callback: IntersectionObserverCallback) {}

  disconnect() {}

  observe(target: Element) {
    this.target = target;
  }

  reveal() {
    if (!this.target) return;
    this.callback(
      [{ isIntersecting: true, target: this.target } as IntersectionObserverEntry],
      this,
    );
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }

  unobserve() {}
}

describe("ScrollReveal", () => {
  beforeEach(() => {
    setReducedMotionPreference(false);
  });

  it("applies revealed class when element intersects", () => {
    let observer: DeferredIntersectionObserver | null = null;

    vi.spyOn(window, "IntersectionObserver").mockImplementation((callback) => {
      observer = new DeferredIntersectionObserver(callback);
      return observer;
    });

    const { container } = render(
      <ScrollReveal>
        <p>Below fold</p>
      </ScrollReveal>,
    );

    expect(container.querySelector(".pennant-scroll-reveal--revealed")).toBeNull();
    act(() => {
      observer?.reveal();
    });
    expect(container.querySelector(".pennant-scroll-reveal--revealed")).toBeInTheDocument();
  });

  it("reveals immediately when reduced motion is preferred", () => {
    setReducedMotionPreference(true);

    const { container } = render(
      <ScrollReveal>
        <p>Below fold</p>
      </ScrollReveal>,
    );

    expect(container.querySelector(".pennant-scroll-reveal--revealed")).toBeInTheDocument();
  });
});

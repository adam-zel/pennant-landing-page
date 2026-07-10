import { render, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AnimatedDisplayTitle } from "./AnimatedDisplayTitle";

const animateMock = vi.fn(() => ({
  finished: Promise.resolve(),
  stop: vi.fn(),
  cancel: vi.fn(),
}));

vi.mock("motion/react", () => ({
  animate: (...args: unknown[]) => animateMock(...args),
  cubicBezier: () => (t: number) => t,
}));

describe("AnimatedDisplayTitle", () => {
  beforeEach(() => {
    animateMock.mockClear();
  });

  it("uses a fixed initial delay when initialDelayMs is provided", async () => {
    render(
      <AnimatedDisplayTitle
        id="test-heading"
        text="One two three"
        initialDelayMs={450}
      />,
    );

    await waitFor(() => {
      expect(animateMock).toHaveBeenCalled();
    });

    const options = animateMock.mock.calls[0]?.[2] as {
      delay: (index: number) => number;
    };

    expect(options.delay(0)).toBeCloseTo(0.45, 2);
  });
});

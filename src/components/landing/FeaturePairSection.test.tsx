import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FeaturePairSection } from "./FeaturePairSection";
import { FEATURES } from "../../siteCopy";

describe("FeaturePairSection", () => {
  it("renders section headlines", () => {
    render(
      <FeaturePairSection
        left={FEATURES.daily}
        right={FEATURES.matchups}
      />,
    );
    expect(screen.getByText(FEATURES.daily.title)).toBeInTheDocument();
    expect(screen.getByText(FEATURES.matchups.title)).toBeInTheDocument();
  });

  it("stacks heading before mockup in each block", () => {
    const { container } = render(
      <FeaturePairSection
        left={FEATURES.daily}
        right={FEATURES.matchups}
      />,
    );

    const blocks = container.querySelectorAll(".pennant-feature-block");
    blocks.forEach((block) => {
      const copy = block.querySelector(".pennant-feature-block__copy");
      const mockup = block.querySelector(".pennant-feature-block__mockup");
      expect(copy && mockup).toBeTruthy();
      if (!copy || !mockup) return;
      const children = Array.from(block.children);
      expect(children.indexOf(copy)).toBeLessThan(children.indexOf(mockup));
    });
  });
});

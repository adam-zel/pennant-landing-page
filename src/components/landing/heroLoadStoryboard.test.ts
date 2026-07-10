import { describe, expect, it } from "vitest";
import { HERO_HEADLINE } from "../../siteCopy";
import {
  TIMING,
  TITLE_ENTER_DURATION_MS,
  TITLE_ENTER_STAGGER_MS,
} from "./heroLoadStoryboard";

describe("heroLoadStoryboard", () => {
  it("orders icon drop after headline animation completes", () => {
    expect(TIMING.headlineStart).toBeGreaterThan(TIMING.phoneStart);
    expect(TIMING.bodyStart).toBeGreaterThan(TIMING.headlineStart);
    expect(TIMING.iconStart).toBeGreaterThan(TIMING.headlineStart);
    expect(TIMING.sequenceComplete).toBeGreaterThan(TIMING.iconStart);
  });

  it("derives icon start from headline word count", () => {
    const wordCount = HERO_HEADLINE.split(/\s+/).filter(Boolean).length;
    const titleEnd =
      TIMING.headlineStart +
      (wordCount - 1) * TITLE_ENTER_STAGGER_MS +
      TITLE_ENTER_DURATION_MS;

    expect(TIMING.iconStart).toBe(titleEnd + 80);
  });

  it("uses non-negative timing values", () => {
    for (const value of Object.values(TIMING)) {
      expect(value).toBeGreaterThanOrEqual(0);
    }
  });
});

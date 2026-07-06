import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PitchByPitchSection } from "./PitchByPitchSection";
import { PITCH_BY_PITCH } from "../../siteCopy";

describe("PitchByPitchSection", () => {
  it("renders headline and grid copy", () => {
    render(<PitchByPitchSection />);
    expect(
      screen.getByRole("heading", { name: /pitch by pitch/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(PITCH_BY_PITCH.bodyCopy)).toBeInTheDocument();
    for (const item of PITCH_BY_PITCH.grid) {
      expect(screen.getByText(item.lead, { exact: false })).toBeInTheDocument();
      expect(screen.getByText(item.body, { exact: false })).toBeInTheDocument();
    }
  });

  it("includes tilted mockup image", () => {
    const { container } = render(<PitchByPitchSection />);
    expect(container.querySelector(".pennant-pitch-section__phone")).toBeTruthy();
  });
});

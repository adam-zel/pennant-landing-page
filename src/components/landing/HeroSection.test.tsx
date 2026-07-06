import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSection } from "./HeroSection";
import { HERO_BODY_COPY } from "../../siteCopy";

describe("HeroSection", () => {
  it("renders headline and body from siteCopy", () => {
    render(<HeroSection />);
    expect(
      screen.getByRole("heading", { name: /baseball without the noise/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(HERO_BODY_COPY)).toBeInTheDocument();
  });

  it("marks phone mockup shell as decorative", () => {
    const { container } = render(<HeroSection />);
    const shell = container.querySelector(".pennant-hero__mockup-shell");
    const phone = container.querySelector(".pennant-hero__phone");
    expect(shell).toHaveAttribute("aria-hidden", "true");
    expect(phone).toHaveAttribute("alt", "");
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LandingPage } from "../pages/LandingPage";

describe("landing a11y", () => {
  it("exposes a single h1 and main landmark", () => {
    render(<LandingPage />);
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("keeps decorative mockups aria-hidden", () => {
    const { container } = render(<LandingPage />);
    const decorativeImages = container.querySelectorAll(
      "img[aria-hidden='true']",
    );
    expect(decorativeImages.length).toBeGreaterThan(0);
    decorativeImages.forEach((img) => {
      expect(img.getAttribute("tabindex")).not.toBe("0");
    });
  });
});

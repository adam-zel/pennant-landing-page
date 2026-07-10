import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("mounts without throwing", () => {
    render(<App />);
  });

  it("renders landing page without legacy field canvas or theme toggle", () => {
    const { container } = render(<App />);
    expect(container.querySelector(".pennant-field-canvas")).toBeNull();
    expect(screen.queryByRole("button", { name: /theme/i })).toBeNull();
    expect(screen.queryByTestId("matchup-solari-o")).toBeNull();
  });

  it("renders privacy page when pathname is /privacy", () => {
    const original = window.location;
    Object.defineProperty(window, "location", {
      configurable: true,
      value: { ...original, pathname: "/privacy" },
    });

    render(<App />);
    expect(screen.getByRole("heading", { name: /privacy policy/i })).toBeInTheDocument();

    Object.defineProperty(window, "location", {
      configurable: true,
      value: original,
    });
  });
});

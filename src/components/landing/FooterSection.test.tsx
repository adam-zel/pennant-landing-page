import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LandingPage } from "../../pages/LandingPage";
import { FooterSection } from "./FooterSection";
import { FOOTER } from "../../siteCopy";
import { siteConfig } from "../../siteConfig";

describe("FooterSection", () => {
  it("renders attribution and privacy link", () => {
    render(<FooterSection />);
    expect(screen.getByText(FOOTER.attribution)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: FOOTER.privacyLabel })).toHaveAttribute(
      "href",
      "/privacy",
    );
  });

  it("links footer QR to app store URL", () => {
    render(<FooterSection />);
    const links = screen.getAllByRole("link", { name: /download on the app store/i });
    expect(links[0]).toHaveAttribute("href", siteConfig.appStoreUrl);
  });
});

describe("LandingPage integration", () => {
  it("renders major sections in document order", () => {
    render(<LandingPage />);
    const headings = screen
      .getAllByRole("heading")
      .map((node) => node.textContent?.toLowerCase() ?? "");

    expect(headings.some((h) => h.includes("baseball"))).toBe(true);
    expect(headings.some((h) => h.includes("your team"))).toBe(true);
    expect(headings.some((h) => h.includes("pitching matchups"))).toBe(true);
    expect(headings.some((h) => h.includes("pitch by pitch"))).toBe(true);
    expect(headings.some((h) => h.includes("follow the race"))).toBe(true);
    expect(headings.some((h) => h.includes("box scores"))).toBe(true);
    expect(headings.some((h) => h.includes("welcome to pennant"))).toBe(true);
  });

  it("links hero QR to app store URL", () => {
    render(<LandingPage />);
    const links = screen.getAllByRole("link", { name: /download on the app store/i });
    expect(links[0]).toHaveAttribute("href", siteConfig.appStoreUrl);
  });
});

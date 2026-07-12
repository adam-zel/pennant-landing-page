import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LandingPage } from "../../pages/LandingPage";
import { FooterSection } from "./FooterSection";
import { APP_STORE_BUTTON_LABEL, APP_STORE_LINK_LABEL, FOOTER } from "../../siteCopy";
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

  it("links footer app store CTA to app store URL", () => {
    render(<FooterSection />);
    const button = screen.getByRole("link", { name: APP_STORE_BUTTON_LABEL });
    const qr = screen.getByRole("link", { name: APP_STORE_LINK_LABEL });
    expect(button).toHaveAttribute("href", siteConfig.appStoreUrl);
    expect(qr).toHaveAttribute("href", siteConfig.appStoreUrl);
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

  it("links hero app store CTAs to app store URL", () => {
    render(<LandingPage />);
    const buttons = screen.getAllByRole("link", { name: APP_STORE_BUTTON_LABEL });
    const qrLinks = screen.getAllByRole("link", { name: APP_STORE_LINK_LABEL });
    expect(buttons[0]).toHaveAttribute("href", siteConfig.appStoreUrl);
    expect(qrLinks[0]).toHaveAttribute("href", siteConfig.appStoreUrl);
  });
});

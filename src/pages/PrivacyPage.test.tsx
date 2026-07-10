import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PrivacyPage } from "./PrivacyPage";
import { PRIVACY_EFFECTIVE_DATE, PRIVACY_TITLE } from "../privacyCopy";

describe("PrivacyPage", () => {
  it("renders policy content in a main landmark", () => {
    render(<PrivacyPage />);
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: PRIVACY_TITLE }),
    ).toBeInTheDocument();
    expect(screen.getByText(`Effective Date: ${PRIVACY_EFFECTIVE_DATE}`)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Analytics & Tracking" }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/placeholder copy/i)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "hello@pnnt.app" })).toHaveAttribute(
      "href",
      "mailto:hello@pnnt.app",
    );
    expect(screen.getByRole("link", { name: "Back to Pennant" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("renders data collection bullet list items", () => {
    render(<PrivacyPage />);
    const dataCollection = screen.getByRole("heading", { name: "Data Collection" })
      .closest("section");
    expect(dataCollection).not.toBeNull();
    const list = dataCollection!.querySelector(".pennant-privacy-list");
    expect(list).not.toBeNull();
    expect(list!.querySelectorAll("li")).toHaveLength(3);
    expect(list!.textContent).toMatch(/device push token/i);
    expect(list!.textContent).toMatch(/favourite team/i);
    expect(list!.textContent).toMatch(/notification preferences/i);
  });

  it("renders hostname references as links", () => {
    render(<PrivacyPage />);
    const notificationLinks = screen.getAllByRole("link", {
      name: "notifications.pnnt.app",
    });
    expect(notificationLinks).toHaveLength(2);
    notificationLinks.forEach((element) => {
      expect(element).toHaveAttribute("href", "https://notifications.pnnt.app");
    });
    expect(screen.getByRole("link", { name: "statsapi.mlb.com" })).toHaveAttribute(
      "href",
      "https://statsapi.mlb.com",
    );
  });
});

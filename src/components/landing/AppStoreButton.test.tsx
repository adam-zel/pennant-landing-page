import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppStoreButton } from "./AppStoreButton";
import { APP_STORE_BUTTON_LABEL } from "../../siteCopy";
import { siteConfig } from "../../siteConfig";

describe("AppStoreButton", () => {
  it("links to the App Store with Paper label copy", () => {
    render(<AppStoreButton />);
    const link = screen.getByRole("link", { name: APP_STORE_BUTTON_LABEL });
    expect(link).toHaveAttribute("href", siteConfig.appStoreUrl);
    expect(link).toHaveClass("pennant-app-store-button");
  });
});

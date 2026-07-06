import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PrivacyPage } from "./PrivacyPage";
import { PRIVACY_TITLE } from "../privacyCopy";

describe("PrivacyPage", () => {
  it("renders policy content in a main landmark", () => {
    render(<PrivacyPage />);
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: PRIVACY_TITLE }),
    ).toBeInTheDocument();
    expect(screen.getByText(/placeholder copy/i)).toBeInTheDocument();
  });
});

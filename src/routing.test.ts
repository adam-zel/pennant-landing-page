import { describe, expect, it } from "vitest";
import { getRoute } from "./routing";

describe("getRoute", () => {
  it("returns privacy for /privacy paths", () => {
    expect(getRoute("/privacy")).toBe("privacy");
    expect(getRoute("/privacy/")).toBe("privacy");
  });

  it("defaults to landing for other paths", () => {
    expect(getRoute("/")).toBe("landing");
    expect(getRoute("/unknown")).toBe("landing");
  });
});

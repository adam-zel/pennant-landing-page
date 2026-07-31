import { describe, expect, it, vi } from "vitest";
import {
  isInAppBrowser,
  openAppStoreFromInAppBrowser,
  toInstagramExternalBrowserUrl,
  toItmsAppsUrl,
} from "./openAppStore";

const STORE = "https://apps.apple.com/au/app/pennant/id6762081750";

describe("openAppStore helpers", () => {
  it("detects Instagram and Facebook in-app browsers", () => {
    expect(
      isInAppBrowser(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Instagram 302.0.0.0.0",
      ),
    ).toBe(true);
    expect(
      isInAppBrowser(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) FBAN/FBIOS",
      ),
    ).toBe(true);
    expect(
      isInAppBrowser(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1",
      ),
    ).toBe(false);
  });

  it("converts https App Store URLs to itms-apps", () => {
    expect(toItmsAppsUrl(STORE)).toBe(
      "itms-apps://apps.apple.com/au/app/pennant/id6762081750",
    );
  });

  it("builds Instagram external-browser escape URLs", () => {
    expect(toInstagramExternalBrowserUrl(STORE)).toBe(
      `instagram://extbrowser/?url=${encodeURIComponent(STORE)}`,
    );
  });

  it("opens Instagram iOS via extbrowser escape", () => {
    const navigate = vi.fn();
    const handled = openAppStoreFromInAppBrowser(
      STORE,
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Instagram 302.0.0.0.0",
      navigate,
    );
    expect(handled).toBe(true);
    expect(navigate).toHaveBeenCalledWith(toInstagramExternalBrowserUrl(STORE));
  });

  it("opens Facebook IAB via itms-apps", () => {
    const navigate = vi.fn();
    const handled = openAppStoreFromInAppBrowser(
      STORE,
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) FBAN/FBIOS",
      navigate,
    );
    expect(handled).toBe(true);
    expect(navigate).toHaveBeenCalledWith(toItmsAppsUrl(STORE));
  });

  it("does not intercept Safari", () => {
    const navigate = vi.fn();
    const handled = openAppStoreFromInAppBrowser(
      STORE,
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Version/17.0 Mobile/15E148 Safari/604.1",
      navigate,
    );
    expect(handled).toBe(false);
    expect(navigate).not.toHaveBeenCalled();
  });
});

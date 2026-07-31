/** Meta / social in-app browsers that break App Store https handoff. */
const IN_APP_BROWSER_RE =
  /Instagram|FBAN|FBAV|FB_IAB|Messenger|Line\/|Twitter|TikTok/i;

export function isInAppBrowser(userAgent: string): boolean {
  return IN_APP_BROWSER_RE.test(userAgent);
}

/** App Store custom scheme — opens the App Store app from many WebViews. */
export function toItmsAppsUrl(httpsUrl: string): string {
  return httpsUrl.replace(/^https?:\/\//i, "itms-apps://");
}

/**
 * Instagram iOS registers this scheme on the host app (not the WebView).
 * It opens the URL in Safari, where App Store links work normally.
 */
export function toInstagramExternalBrowserUrl(httpsUrl: string): string {
  return `instagram://extbrowser/?url=${encodeURIComponent(httpsUrl)}`;
}

type Navigate = (url: string) => void;

function defaultNavigate(url: string): void {
  window.location.href = url;
}

/**
 * Navigate to the App Store from a user gesture.
 * Returns true when the default <a> navigation should be prevented.
 */
export function openAppStoreFromInAppBrowser(
  httpsUrl: string,
  userAgent: string = typeof navigator !== "undefined" ? navigator.userAgent : "",
  navigate: Navigate = defaultNavigate,
): boolean {
  if (!isInAppBrowser(userAgent)) return false;

  const isInstagram = /Instagram/i.test(userAgent);
  const isIOS = /iPhone|iPad|iPod/i.test(userAgent);

  if (isInstagram && isIOS) {
    navigate(toInstagramExternalBrowserUrl(httpsUrl));
    return true;
  }

  navigate(toItmsAppsUrl(httpsUrl));
  return true;
}

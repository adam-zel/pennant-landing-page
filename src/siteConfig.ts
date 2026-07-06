const DEV_APP_STORE_URL =
  "https://apps.apple.com/app/pennant/id0000000000";

function resolveAppStoreUrl(): string {
  const fromEnv = import.meta.env.VITE_APP_STORE_URL?.trim();
  if (fromEnv) return fromEnv;

  if (import.meta.env.PROD) {
    throw new Error(
      "VITE_APP_STORE_URL must be set for production builds.",
    );
  }

  return DEV_APP_STORE_URL;
}

export const siteConfig = {
  appStoreUrl: resolveAppStoreUrl(),
} as const;

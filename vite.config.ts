import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig(({ mode }) => {
  if (mode === "production" && !process.env.VITE_APP_STORE_URL?.trim()) {
    console.warn(
      "[pennant] VITE_APP_STORE_URL is not set for this production build.",
    );
  }

  return {
    plugins: [react(), cloudflare()],
    test: {
      environment: "jsdom",
      globals: true,
      setupFiles: "./src/test/setup.ts",
    },
  };
});

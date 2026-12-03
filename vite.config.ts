import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig, loadEnv } from "vite";
import { VitePWA } from "vite-plugin-pwa";

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_APP_");

  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      VitePWA({
        registerType: "autoUpdate",
        // Icon paths are relative to the manifest, so they follow `base`.
        manifest: {
          name: "TapTo",
          short_name: "TapTo",
          description:
            "A fun and interactive way to randomly choose someone from a group of people.",
          theme_color: "#000000",
          background_color: "#000000",
          display: "standalone",
          icons: [
            { src: "android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
            {
              src: "android-chrome-192x192-maskable.png",
              sizes: "192x192",
              type: "image/png",
              purpose: "maskable",
            },
            { src: "android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
            {
              src: "android-chrome-512x512-maskable.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "maskable",
            },
          ],
        },
        workbox: {
          // App shell, icons and sounds; og.jpg is only for link previews.
          globPatterns: ["**/*.{js,css,html,ico,png,svg,mp3}"],
          runtimeCaching: [
            {
              // Google Fonts stylesheets: serve from cache, refresh in the background.
              urlPattern: ({ url }) => url.origin === "https://fonts.googleapis.com",
              handler: "StaleWhileRevalidate",
              options: { cacheName: "google-fonts-stylesheets" },
            },
            {
              // Font files never change for a given URL.
              urlPattern: ({ url }) => url.origin === "https://fonts.gstatic.com",
              handler: "CacheFirst",
              options: {
                cacheName: "google-fonts-webfonts",
                cacheableResponse: { statuses: [0, 200] },
                expiration: { maxEntries: 20, maxAgeSeconds: ONE_YEAR_IN_SECONDS },
              },
            },
          ],
        },
      }),
    ],
    base: env.VITE_APP_CONFIG_BASE,
  };
});

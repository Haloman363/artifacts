import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "/artifacts/",
  plugins: [
    react(),
    VitePWA({
      registerType: "prompt",
      includeAssets: ["icons/*.png"],
      manifest: {
        name: "Artifacts",
        short_name: "Artifacts",
        description: "Jaymes's Claude artifact hub",
        theme_color: "#0f172a",
        background_color: "#0f172a",
        display: "standalone",
        scope: "/artifacts/",
        start_url: "/artifacts/",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,woff2}"],
        // projects/dither-kit is deployed under /artifacts/dither-kit/ with its own service worker;
        // keep the hub's SPA fallback from answering its navigations.
        navigateFallbackDenylist: [/^\/artifacts\/dither-kit\//],
        runtimeCaching: [
          // Zombies manual: wiki guides and images stay readable offline once viewed
          {
            urlPattern: /^https:\/\/callofduty\.fandom\.com\/api\.php.*/i,
            handler: "StaleWhileRevalidate",
            options: { cacheName: "cod-wiki-pages", expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 90 } },
          },
          {
            urlPattern: /^https:\/\/static\.wikia\.nocookie\.net\/callofduty\//i,
            handler: "CacheFirst",
            options: { cacheName: "cod-wiki-images", cacheableResponse: { statuses: [0, 200] }, expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 90, purgeOnQuotaError: true } },
          },
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: "CacheFirst",
            options: { cacheName: "google-fonts-cache", expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
        ],
      },
    }),
  ],
});

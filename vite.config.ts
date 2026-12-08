import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds this
    server: { entry: "server" },
  },
  vite: {
    base: "/",
    plugins: [VitePWA({
      strategies: "generateSW",
      filename: "sw.js",
      outDir: "dist/client",
      injectRegister: null,
      registerType: "autoUpdate",
      manifest: false,
      devOptions: { enabled: false },
      includeAssets: ["icon-192.png", "icon-512.png", "manifest.json", "offline.html"],
      workbox: {
        globPatterns: ["**/*.{js,css,png,jpg,jpeg,webp,svg,woff2,ico}"],
        navigateFallback: null,
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ request, url }) => request.mode === "navigate" && !url.pathname.startsWith("/~oauth") && !url.pathname.startsWith("/api/") && !url.pathname.startsWith("/_server"),
            handler: "NetworkFirst",
            options: { networkTimeoutSeconds: 4, precacheFallback: { fallbackURL: "/offline.html" } },
          },
          {
            urlPattern: ({ request, url }) => url.origin === self.location.origin && /\/assets\/.*-[\w-]+\.(js|css|png|jpg|webp|woff2)$/.test(url.pathname) && request.method === "GET",
            handler: "CacheFirst",
            options: { cacheName: "anime-social-hashed-assets", expiration: { maxEntries: 150, maxAgeSeconds: 2592000 } },
          },
        ],
      },
    })],
  },
});

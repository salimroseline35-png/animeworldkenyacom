import { refuseAppWorker } from "./pwa-policy";

// Single app-shell registrar. Messaging workers are deliberately left alone.
export async function initializeAppWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (refuseAppWorker(import.meta.env.PROD, window.location.hostname, window.self !== window.top, window.location.search)) {
    const registrations = await navigator.serviceWorker.getRegistrations();
    await Promise.all(registrations.filter((r) => {
      const worker = r.active ?? r.waiting ?? r.installing;
      return worker && new URL(worker.scriptURL).pathname === "/sw.js";
    }).map((r) => r.unregister()));
    return;
  }
  const { registerSW } = await import("virtual:pwa-register");
  registerSW({
    immediate: true,
    onRegisteredSW: async (_url, registration) => {
      if (!registration) return;
      try {
        await navigator.serviceWorker.ready;
        const cache = await caches.open(`workbox-runtime-${registration.scope}`);
        if (!(await cache.match(location.pathname))) await cache.add(location.pathname);
      } catch { /* Offline first launch can wait for the next successful navigation. */ }
    },
    onRegisterError: () => { /* Installation must never prevent the site from opening. */ },
  });
}
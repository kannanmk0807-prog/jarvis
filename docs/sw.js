// Chhota service worker - "Add to Home screen" install-ku mattum. Cache illa (eppavum latest page).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});

// ClassGuard parent notifications (service worker). Shows each push from functions/notify-parents, and opens the parent
// page on that child (and request) when tapped. Nothing is cached: the parent page always loads fresh.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

// Names a parent gave each child live only on this device; the parent page copies them here for notifications.
async function childName(id) {
  try { const r = await (await caches.open("cg-names")).match("names"); const names = r ? await r.json() : {}; return names[id] || null; } catch { return null; }
}

self.addEventListener("push", (event) => {
  event.waitUntil((async () => {
    let m = {};
    try { m = event.data ? event.data.json() : {}; } catch { m = { title: "ClassGuard", body: event.data ? event.data.text() : "" }; }
    let title = m.title || "ClassGuard", body = m.body || "";
    // Use the parent's own name for the child, if they set one ("Sam" instead of an email name).
    const own = m.child ? await childName(m.child) : null;
    if (own && m.short && title.includes(m.short)) title = title.replace(m.short, own);
    await self.registration.showNotification(title, {
      body, tag: m.tag || undefined, renotify: !!m.tag, icon: "logo.png", badge: "favicon.png",
      data: { url: "parent.html" + (m.child ? `#child=${encodeURIComponent(m.child)}${m.request ? `&request=${encodeURIComponent(m.request)}` : ""}` : "") },
    });
  })());
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL(event.notification.data?.url || "parent.html", self.registration.scope).href;
  event.waitUntil((async () => {
    const open = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of open) if (new URL(c.url).pathname.endsWith("/parent.html")) { await c.navigate(url).catch(() => {}); return c.focus(); }
    return self.clients.openWindow(url);
  })());
});

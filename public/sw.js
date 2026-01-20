self.addEventListener("push", (event) => {
  console.log("[SW] Push event received");

  if (!event.data) {
    console.warn("[SW] Push event but no data");
    return;
  }

  let data;
  try {
    data = event.data.json();
  } catch (e) {
    console.error("[SW] Invalid JSON payload", e);
    return;
  }

  //console.log("[SW] Push payload:", data);

  const title = data.title || "Notification";
  const options = {
    body: data.body || "",
    icon: "/icon.png",
    badge: "/icon.png",
    sound: "default",
    data: {
      url: data.url || "/"
    },
    requireInteraction: true, // IMPORTANT for Chrome
    silent: false
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const url = event.notification.data?.url || "/";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientsArr) => {
      for (const client of clientsArr) {
        if (client.url.includes(url) && "focus" in client) {
          return client.focus();
        }
      }
      return clients.openWindow(url);
    })
  );
});
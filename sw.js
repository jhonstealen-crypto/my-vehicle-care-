
self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "TEST_NOTIFICATION") {
    event.waitUntil(
      self.registration.showNotification(
        "My Vehicle Care 🚗",
        {
          body: "Notifications are working successfully!",
          icon: "./icon-192.png",
          badge: "./icon-192.png",
          tag: "vehicle-care-test"
        }
      )
    );
  }
});

self.addEventListener("push", event => {
  let data = {};
  try {
    data = event.data.json();
  } catch (e) {
    data = { title: "My Vehicle Care", body: "You have a vehicle reminder." };
  }

  event.waitUntil(
    self.registration.showNotification(
      data.title || "My Vehicle Care 🚗",
      {
        body: data.body || "Vehicle maintenance reminder.",
        icon: "./icon-192.png",
        badge: "./icon-192.png"
      }
    )
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true })
      .then(list => {
        for (const client of list) {
          if ("focus" in client) return client.focus();
        }
        return clients.openWindow("./");
      })
  );
});

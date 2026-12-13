self.addEventListener("push", (event) => {
  let data = {
    title: "좀비고 트친소",
    body: "새로운 알림이 도착했어요!",
    url: "/zombie-high-school/"
  };

  if (event.data) {
    try {
      data = { ...data, ...event.data.json() };
    } catch (error) {}
  }

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: "/zombie-high-school/icon-192.png",
      badge: "/zombie-high-school/icon-192.png",
      data: { url: data.url }
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const url = event.notification.data?.url || "/zombie-high-school/";

  event.waitUntil(
    clients.openWindow(url)
  );
});

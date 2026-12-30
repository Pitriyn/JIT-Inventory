// Custom Service Worker script untuk menangani klik notifikasi
self.addEventListener('notificationclick', (event) => {
  // Selalu tutup notifikasi setelah diklik (baik klik tombol maupun body)
  event.notification.close();

  // Buka atau fokuskan tab aplikasi JIT
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      // Jika sudah ada tab JIT yang terbuka, fokuskan tab tersebut
      for (let i = 0; i < windowClients.length; i++) {
        const client = windowClients[i];
        if (client.url && 'focus' in client) {
          return client.focus();
        }
      }
      // Jika tidak ada tab yang terbuka, buka tab baru
      if (clients.openWindow) {
        return clients.openWindow('/');
      }
    })
  );
});

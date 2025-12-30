// Service Worker for PWA functionality
});
  );
    clients.openWindow('/')
  event.waitUntil(

  event.notification.close();
self.addEventListener('notificationclick', (event) => {
// Notification click

});
  );
    self.registration.showNotification('Safe Taxi', options)
  event.waitUntil(

  };
    },
      primaryKey: 1,
      dateOfArrival: Date.now(),
    data: {
    vibrate: [200, 100, 200],
    badge: '/badge-72x72.png',
    icon: '/icon-192x192.png',
    body: event.data?.text() || 'New notification',
  const options = {
self.addEventListener('push', (event) => {
// Push notifications

}
  console.log('Syncing attendance data...');
  // TODO: Implement attendance data sync
async function syncAttendanceData() {

}
  console.log('Syncing location data...');
  // TODO: Implement location data sync
async function syncLocationData() {

});
  }
    event.waitUntil(syncAttendanceData());
  if (event.tag === 'sync-attendance') {
  }
    event.waitUntil(syncLocationData());
  if (event.tag === 'sync-location') {
self.addEventListener('sync', (event) => {
// Background sync for offline data

});
  );
    })
      });
        }
          return caches.match(OFFLINE_URL);
        if (event.request.mode === 'navigate') {
        // Return offline page for navigation requests
      }).catch(() => {
        return response;

        });
          cache.put(event.request, responseToCache);
        caches.open(CACHE_NAME).then((cache) => {

        const responseToCache = response.clone();
        // Clone the response

        }
          return response;
        if (!response || response.status !== 200 || response.type === 'error') {
        // Don't cache non-successful responses
      return fetch(event.request).then((response) => {

      }
        return response;
      if (response) {
    caches.match(event.request).then((response) => {
  event.respondWith(

  }
    return;
  if (!event.request.url.startsWith(self.location.origin)) {
  // Skip cross-origin requests
self.addEventListener('fetch', (event) => {
// Fetch event - serve from cache, fallback to network

});
  self.clients.claim();
  );
    })
      );
        })
          }
            return caches.delete(cacheName);
            console.log('Deleting old cache:', cacheName);
          if (cacheName !== CACHE_NAME) {
        cacheNames.map((cacheName) => {
      return Promise.all(
    caches.keys().then((cacheNames) => {
  event.waitUntil(
self.addEventListener('activate', (event) => {
// Activate event - clean up old caches

});
  self.skipWaiting();
  );
    })
      return cache.addAll(STATIC_ASSETS);
      console.log('Opened cache');
    caches.open(CACHE_NAME).then((cache) => {
  event.waitUntil(
self.addEventListener('install', (event) => {
// Install event - cache static assets

];
  '/favicon.ico',
  '/manifest.json',
  '/offline.html',
  '/',
const STATIC_ASSETS = [

const OFFLINE_URL = '/offline.html';
const CACHE_NAME = 'safe-taxi-v1';


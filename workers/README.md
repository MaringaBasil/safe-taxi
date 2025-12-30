# Workers Directory

This directory contains Web Workers and Service Workers for the Safe Taxi PWA.

## Files

### service-worker.js
The main service worker for PWA functionality including:
- Offline caching strategy
- Background sync for location and attendance data
- Push notifications
- Asset caching

### location-worker.js
Background worker for continuous location tracking:
- Runs independently of the main thread
- Reduces battery drain
- Handles periodic location updates
- Can be configured with custom intervals

## Usage

### Service Worker Registration
```typescript
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js')
    .then(registration => console.log('SW registered'))
    .catch(error => console.error('SW registration failed:', error));
}
```

### Location Worker
```typescript
const worker = new Worker('/workers/location-worker.js');

worker.postMessage({
  type: 'START_TRACKING',
  data: { interval: 5000 }
});

worker.addEventListener('message', (event) => {
  if (event.data.type === 'REQUEST_LOCATION') {
    // Handle location request
  }
});
```

## Development Notes

- Service workers only work over HTTPS (except localhost)
- Clear cache during development using DevTools > Application > Storage
- Test offline functionality using DevTools > Network > Offline


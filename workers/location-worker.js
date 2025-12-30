// Background location tracking worker
let trackingInterval = null;
let isTracking = false;

self.addEventListener('message', (event) => {
  const { type, data } = event.data;

  switch (type) {
    case 'START_TRACKING':
      startTracking(data);
      break;
    case 'STOP_TRACKING':
      stopTracking();
      break;
    case 'UPDATE_INTERVAL':
      updateInterval(data.interval);
      break;
    default:
      console.log('Unknown message type:', type);
  }
});

function startTracking(config) {
  if (isTracking) return;

  isTracking = true;
  const interval = config?.interval || 5000; // Default 5 seconds

  trackingInterval = setInterval(() => {
    // Request location update from main thread
    self.postMessage({
      type: 'REQUEST_LOCATION',
      timestamp: Date.now(),
    });
  }, interval);

  console.log('Location tracking started with interval:', interval);
}

function stopTracking() {
  if (!isTracking) return;

  isTracking = false;

  if (trackingInterval) {
    clearInterval(trackingInterval);
    trackingInterval = null;
  }

  console.log('Location tracking stopped');
}

function updateInterval(newInterval) {
  if (isTracking) {
    stopTracking();
    startTracking({ interval: newInterval });
  }
}

// Handle errors
self.addEventListener('error', (event) => {
  console.error('Worker error:', event.message);
});


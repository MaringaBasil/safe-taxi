// Application constants

export const APP_NAME = 'Safe Taxi';
export const APP_VERSION = '1.0.0';

// API endpoints
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

// Payment providers
export const PAYSTACK_PUBLIC_KEY = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || '';
export const OZOW_SITE_CODE = process.env.NEXT_PUBLIC_OZOW_SITE_CODE || '';

// Map configuration
export const DEFAULT_MAP_CENTER = {
  lat: -26.2041,
  lng: 28.0473,
}; // Johannesburg, South Africa

export const DEFAULT_MAP_ZOOM = 13;

// NFC configuration
export const NFC_SCAN_TIMEOUT = 30000; // 30 seconds

// Location tracking
export const LOCATION_UPDATE_INTERVAL = 5000; // 5 seconds
export const LOCATION_HIGH_ACCURACY = true;

// MQTT topics
export const MQTT_TOPICS = {
  LOCATION_UPDATE: (tripId: string) => `taxi/trip/${tripId}/location`,
  TRIP_STATUS: (tripId: string) => `taxi/trip/${tripId}/status`,
  DRIVER_STATUS: (driverId: string) => `taxi/driver/${driverId}/status`,
};

// Storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'safe_taxi_auth_token',
  USER_DATA: 'safe_taxi_user_data',
  LAST_LOCATION: 'safe_taxi_last_location',
};


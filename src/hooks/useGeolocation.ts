'use client';

import { useState, useEffect, useRef } from 'react';
import type { Location } from '@/types';

interface UseGeolocationOptions {
  enabled: boolean;
  interval?: number; // milliseconds
  highAccuracy?: boolean;
}

interface GeolocationState {
  location: Location | null;
  error: string | null;
  isTracking: boolean;
}

export const useGeolocation = (options: UseGeolocationOptions) => {
  const [state, setState] = useState<GeolocationState>({
    location: null,
    error: null,
    isTracking: false,
  });

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const watchIdRef = useRef<number | null>(null);

  const getCurrentPosition = (): Promise<GeolocationPosition> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: options.highAccuracy ?? true,
        timeout: 5000,
        maximumAge: 0,
      });
    });
  };

  const updateLocation = async (position: GeolocationPosition) => {
    const location: Location = {
      lat: position.coords.latitude,
      lng: position.coords.longitude,
    };

    setState((prev) => ({ ...prev, location, isTracking: true }));

    // Try to get address from reverse geocoding
    try {
      const address = await reverseGeocode(location);
      const updatedLocation = { ...location, address };
      setState((prev) => ({ ...prev, location: updatedLocation }));
      return updatedLocation;
    } catch (err) {
      return location;
    }
  };

  const reverseGeocode = async (location: Location): Promise<string> => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${location.lat}&lon=${location.lng}&format=json`
      );
      const data = await response.json();
      return data.display_name || 'Unknown location';
    } catch (err) {
      console.error('Reverse geocoding failed:', err);
      return 'Unknown location';
    }
  };

  const startTracking = async () => {
    try {
      const position = await getCurrentPosition();
      await updateLocation(position);

      // Set up continuous tracking
      if (options.interval) {
        intervalRef.current = setInterval(async () => {
          try {
            const pos = await getCurrentPosition();
            await updateLocation(pos);
          } catch (err) {
            console.error('Location update failed:', err);
          }
        }, options.interval);
      } else {
        // Use watchPosition for real-time updates
        watchIdRef.current = navigator.geolocation.watchPosition(
          updateLocation,
          (error) => {
            setState((prev) => ({ ...prev, error: error.message }));
          },
          {
            enableHighAccuracy: options.highAccuracy ?? true,
            timeout: 5000,
            maximumAge: 0,
          }
        );
      }
    } catch (err) {
      setState((prev) => ({
        ...prev,
        error: err instanceof Error ? err.message : 'Location access denied',
        isTracking: false,
      }));
    }
  };

  const stopTracking = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }

    setState((prev) => ({ ...prev, isTracking: false }));
  };

  useEffect(() => {
    if (options.enabled) {
      startTracking();
    } else {
      stopTracking();
    }

    return () => {
      stopTracking();
    };
  }, [options.enabled, options.interval]);

  return {
    ...state,
    startTracking,
    stopTracking,
  };
};

export const useDriverTracking = (tripId: string | null) => {
  const [isSyncing, setIsSyncing] = useState(false);

  const tracking = useGeolocation({
    enabled: !!tripId,
    interval: 30000, // 30 seconds
    highAccuracy: true,
  });

  useEffect(() => {
    if (tracking.location && tripId) {
      syncLocationToServer(tripId, tracking.location);
    }
  }, [tracking.location, tripId]);

  const syncLocationToServer = async (tripId: string, location: Location) => {
    setIsSyncing(true);
    try {
      const response = await fetch('/api/tracking/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tripId,
          location,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to sync location');
      }
    } catch (err) {
      console.error('Location sync failed:', err);
    } finally {
      setIsSyncing(false);
    }
  };

  return {
    ...tracking,
    isSyncing,
  };
};


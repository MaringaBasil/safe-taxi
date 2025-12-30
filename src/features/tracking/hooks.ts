'use client';

import { useState, useEffect } from 'react';
import type { Location } from './types';

export const useGeolocation = () => {
  const [location, setLocation] = useState<Location | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setIsLoading(false);
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp,
        });
        setError(null);
        setIsLoading(false);
      },
      (err) => {
        setError(err.message);
        setIsLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return { location, error, isLoading };
};

export const useTracking = (tripId?: string) => {
  const [isTracking, setIsTracking] = useState(false);
  const { location, error } = useGeolocation();

  const startTracking = () => {
    setIsTracking(true);
    // TODO: Implement tracking start logic (MQTT publish)
    console.log('Started tracking for trip:', tripId);
  };

  const stopTracking = () => {
    setIsTracking(false);
    // TODO: Implement tracking stop logic
    console.log('Stopped tracking for trip:', tripId);
  };

  useEffect(() => {
    if (isTracking && location) {
      // TODO: Publish location updates via MQTT
      console.log('Publishing location:', location);
    }
  }, [location, isTracking]);

  return {
    location,
    isTracking,
    startTracking,
    stopTracking,
    error,
  };
};


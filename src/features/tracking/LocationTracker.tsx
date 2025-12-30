'use client';

import React, { useEffect } from 'react';
import { Button, Card } from '@/components';
import { useTracking } from './hooks';

interface LocationTrackerProps {
  tripId?: string;
  onLocationUpdate?: (location: any) => void;
}

const LocationTracker: React.FC<LocationTrackerProps> = ({ tripId, onLocationUpdate }) => {
  const { location, isTracking, startTracking, stopTracking, error } = useTracking(tripId);

  useEffect(() => {
    if (location && onLocationUpdate) {
      onLocationUpdate(location);
    }
  }, [location, onLocationUpdate]);

  return (
    <Card title="Location Tracker">
      <div className="space-y-4">
        {error && <p className="text-red-600 text-sm">{error}</p>}

        {location && (
          <div className="text-sm space-y-1">
            <p>
              <span className="font-medium">Latitude:</span> {location.latitude.toFixed(6)}
            </p>
            <p>
              <span className="font-medium">Longitude:</span> {location.longitude.toFixed(6)}
            </p>
            {location.accuracy && (
              <p>
                <span className="font-medium">Accuracy:</span> {location.accuracy.toFixed(2)}m
              </p>
            )}
          </div>
        )}

        <div className="flex gap-2">
          <Button
            onClick={startTracking}
            disabled={isTracking}
            variant="primary"
          >
            Start Tracking
          </Button>
          <Button
            onClick={stopTracking}
            disabled={!isTracking}
            variant="danger"
          >
            Stop Tracking
          </Button>
        </div>

        {isTracking && (
          <div className="flex items-center gap-2 text-green-600">
            <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
            <span className="text-sm">Tracking active</span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default LocationTracker;


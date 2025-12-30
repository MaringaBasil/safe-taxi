'use client';

import React from 'react';
import type { Location, Trip } from './types';

interface MapViewProps {
  center?: Location;
  trips?: Trip[];
  showUserLocation?: boolean;
  className?: string;
}

const MapView: React.FC<MapViewProps> = ({
  center,
  trips = [],
  showUserLocation = true,
  className = '',
}) => {
  // TODO: Integrate with a map library (e.g., Leaflet, Mapbox, Google Maps)
  return (
    <div className={`bg-gray-200 rounded-lg overflow-hidden ${className}`}>
      <div className="h-full flex items-center justify-center">
        <div className="text-center p-8">
          <p className="text-gray-600 mb-2">Map View</p>
          {center && (
            <p className="text-sm text-gray-500">
              Center: {center.latitude.toFixed(4)}, {center.longitude.toFixed(4)}
            </p>
          )}
          {trips.length > 0 && (
            <p className="text-sm text-gray-500 mt-2">Active Trips: {trips.length}</p>
          )}
          <p className="text-xs text-gray-400 mt-4">
            TODO: Integrate map library (Leaflet/Mapbox/Google Maps)
          </p>
        </div>
      </div>
    </div>
  );
};

export default MapView;


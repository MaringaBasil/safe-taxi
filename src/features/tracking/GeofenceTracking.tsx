'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Clock, TrendingUp } from 'lucide-react';
import { Card } from '@/components';
import type { Location, RoutePoint } from '@/types';

interface GeofenceAlertProps {
  studentName: string;
  landmark: string;
  distance: number; // in meters
}

export const GeofenceAlert: React.FC<GeofenceAlertProps> = ({
  studentName,
  landmark,
  distance,
}) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Auto-dismiss after 10 seconds
    const timer = setTimeout(() => setShow(false), 10000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-slide-down">
      <Card className="bg-blue-600 text-white border-0 shadow-2xl max-w-md">
        <div className="flex items-start gap-3">
          <MapPin size={24} className="flex-shrink-0" />
          <div>
            <h4 className="font-bold text-lg mb-1">Van Approaching!</h4>
            <p className="text-sm opacity-90 mb-2">
              The van is {distance}m from {landmark}
            </p>
            <p className="text-xs opacity-75">
              {studentName}'s pickup is coming soon
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

interface ProximityTrackerProps {
  driverLocation: Location;
  destination: Location;
  landmark: string;
  onEnterGeofence?: () => void;
}

export const ProximityTracker: React.FC<ProximityTrackerProps> = ({
  driverLocation,
  destination,
  landmark,
  onEnterGeofence,
}) => {
  const [distance, setDistance] = useState<number | null>(null);
  const [hasAlerted, setHasAlerted] = useState(false);

  useEffect(() => {
    const dist = calculateDistance(driverLocation, destination);
    setDistance(dist);

    // Trigger geofence alert at 1km
    if (dist <= 1000 && !hasAlerted) {
      setHasAlerted(true);
      if (onEnterGeofence) {
        onEnterGeofence();
      }
      sendGeofenceNotification(dist, landmark);
    }
  }, [driverLocation, destination]);

  const calculateDistance = (loc1: Location, loc2: Location): number => {
    // Haversine formula
    const R = 6371e3; // Earth radius in meters
    const φ1 = (loc1.lat * Math.PI) / 180;
    const φ2 = (loc2.lat * Math.PI) / 180;
    const Δφ = ((loc2.lat - loc1.lat) * Math.PI) / 180;
    const Δλ = ((loc2.lng - loc1.lng) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  const sendGeofenceNotification = async (distance: number, landmark: string) => {
    try {
      await fetch('/api/notifications/geofence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ distance, landmark }),
      });

      // Push notification if supported
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Van Approaching!', {
          body: `The van is ${Math.round(distance)}m from ${landmark}`,
          icon: '/icons/van-icon.png',
          badge: '/icons/badge.png',
        });
      }
    } catch (err) {
      console.error('Failed to send geofence notification:', err);
    }
  };

  const formatDistance = (meters: number): string => {
    if (meters < 1000) {
      return `${Math.round(meters)}m`;
    }
    return `${(meters / 1000).toFixed(1)}km`;
  };

  const getProximityStatus = (meters: number): {
    text: string;
    color: string;
    icon: string;
  } => {
    if (meters < 100) {
      return { text: 'Arriving now', color: 'text-green-600', icon: '🚐' };
    } else if (meters < 500) {
      return { text: 'Very close', color: 'text-blue-600', icon: '📍' };
    } else if (meters < 1000) {
      return { text: 'Nearby', color: 'text-yellow-600', icon: '⏰' };
    } else {
      return { text: 'On the way', color: 'text-gray-600', icon: '🛣️' };
    }
  };

  if (distance === null) return null;

  const status = getProximityStatus(distance);

  return (
    <Card className="bg-white border-2 border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-3xl">{status.icon}</div>
          <div>
            <h4 className={`font-bold ${status.color}`}>{status.text}</h4>
            <p className="text-sm text-gray-600">{landmark}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">
            {formatDistance(distance)}
          </div>
          <p className="text-xs text-gray-500">away</p>
        </div>
      </div>
    </Card>
  );
};

interface RouteOptimizationProps {
  stops: RoutePoint[];
  onOptimizedRoute?: (optimized: RoutePoint[]) => void;
}

export const RouteOptimization: React.FC<RouteOptimizationProps> = ({
  stops,
  onOptimizedRoute,
}) => {
  const [optimizing, setOptimizing] = useState(false);
  const [fuelSavings, setFuelSavings] = useState<number | null>(null);

  const optimizeRoute = async () => {
    setOptimizing(true);

    try {
      const response = await fetch('/api/routes/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stops }),
      });

      if (!response.ok) throw new Error('Optimization failed');

      const { optimizedRoute, savings } = await response.json();
      setFuelSavings(savings);

      if (onOptimizedRoute) {
        onOptimizedRoute(optimizedRoute);
      }
    } catch (err) {
      console.error('Route optimization failed:', err);
    } finally {
      setOptimizing(false);
    }
  };

  return (
    <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-500">
      <div className="flex items-start gap-3">
        <TrendingUp className="text-green-600" size={32} />
        <div className="flex-1">
          <h4 className="font-bold text-gray-900 mb-1">Smart Route Optimization</h4>
          <p className="text-sm text-gray-600 mb-3">
            AI-powered route planning to save time and fuel
          </p>

          {fuelSavings !== null && (
            <div className="bg-white rounded-lg p-3 mb-3 border border-green-200">
              <p className="text-xs text-gray-600 mb-1">Estimated Savings</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-green-600">
                  R{fuelSavings.toFixed(2)}
                </span>
                <span className="text-sm text-gray-500">per trip</span>
              </div>
            </div>
          )}

          <button
            onClick={optimizeRoute}
            disabled={optimizing}
            className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            {optimizing ? 'Optimizing...' : 'Optimize Route'}
          </button>
        </div>
      </div>
    </Card>
  );
};


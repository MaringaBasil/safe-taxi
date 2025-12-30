import { apiClient, getAuthHeaders } from './apiClient';
import type { Trip, Location } from '@/features/tracking/types';

interface CreateTripRequest {
  driverId: string;
  passengerId: string;
  startLocation: Location;
}

export const tripService = {
  async createTrip(request: CreateTripRequest): Promise<Trip> {
    return apiClient('/trips', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(request),
    });
  },

  async getTrip(tripId: string): Promise<Trip> {
    return apiClient(`/trips/${tripId}`, {
      headers: getAuthHeaders(),
    });
  },

  async updateTripLocation(tripId: string, location: Location): Promise<void> {
    return apiClient(`/trips/${tripId}/location`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(location),
    });
  },

  async updateTripStatus(
    tripId: string,
    status: Trip['status']
  ): Promise<Trip> {
    return apiClient(`/trips/${tripId}/status`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status }),
    });
  },

  async completeTrip(tripId: string, endLocation: Location): Promise<Trip> {
    return apiClient(`/trips/${tripId}/complete`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ endLocation }),
    });
  },

  async getActiveTrips(userId: string): Promise<Trip[]> {
    return apiClient(`/trips?userId=${userId}&status=active`, {
      headers: getAuthHeaders(),
    });
  },

  async getTripHistory(userId: string): Promise<Trip[]> {
    return apiClient(`/trips?userId=${userId}`, {
      headers: getAuthHeaders(),
    });
  },
};


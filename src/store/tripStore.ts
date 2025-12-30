import { create } from 'zustand';
import type { Trip, Location } from '@/features/tracking/types';

interface TripState {
  currentTrip: Trip | null;
  trips: Trip[];
  isTracking: boolean;
  currentLocation: Location | null;

  setCurrentTrip: (trip: Trip | null) => void;
  setTrips: (trips: Trip[]) => void;
  addTrip: (trip: Trip) => void;
  updateTrip: (tripId: string, updates: Partial<Trip>) => void;
  setTracking: (isTracking: boolean) => void;
  setCurrentLocation: (location: Location | null) => void;
  clearCurrentTrip: () => void;
}

export const useTripStore = create<TripState>((set) => ({
  currentTrip: null,
  trips: [],
  isTracking: false,
  currentLocation: null,

  setCurrentTrip: (currentTrip) => set({ currentTrip }),

  setTrips: (trips) => set({ trips }),

  addTrip: (trip) => set((state) => ({
    trips: [trip, ...state.trips],
  })),

  updateTrip: (tripId, updates) => set((state) => ({
    trips: state.trips.map((trip) =>
      trip.id === tripId ? { ...trip, ...updates } : trip
    ),
    currentTrip: state.currentTrip?.id === tripId
      ? { ...state.currentTrip, ...updates }
      : state.currentTrip,
  })),

  setTracking: (isTracking) => set({ isTracking }),

  setCurrentLocation: (currentLocation) => set({ currentLocation }),

  clearCurrentTrip: () => set({ currentTrip: null, isTracking: false }),
}));


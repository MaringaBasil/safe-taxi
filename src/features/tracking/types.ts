export interface Location {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: number;
}

export interface Trip {
  id: string;
  driverId: string;
  passengerId: string;
  startLocation: Location;
  endLocation?: Location;
  currentLocation?: Location;
  status: 'pending' | 'active' | 'completed' | 'cancelled';
  startTime: string;
  endTime?: string;
}

export interface TrackingState {
  currentLocation: Location | null;
  isTracking: boolean;
  error: string | null;
}


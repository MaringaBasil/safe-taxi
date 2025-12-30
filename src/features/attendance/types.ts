export interface NFCTag {
  serialNumber: string;
  id: string;
  type: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  driverId: string;
  tripId?: string;
  nfcTagId: string;
  timestamp: string;
  location?: {
    latitude: number;
    longitude: number;
  };
  type: 'check-in' | 'check-out';
}

export interface NFCState {
  isScanning: boolean;
  isSupported: boolean;
  error: string | null;
  lastScannedTag: NFCTag | null;
}


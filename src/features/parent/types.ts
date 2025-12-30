export interface ChildStatus {
  id: string;
  name: string;
  photo?: string;
  status: 'home' | 'on_way' | 'at_school' | 'on_way_back';
  location?: string;
  landmark?: string;
  timestamp?: Date;
}

export interface TripInfo {
  id: string;
  driverName: string;
  driverPhoto?: string;
  vehicleReg: string;
  driverPhone: string;
  driverWhatsApp: string;
  estimatedArrival?: Date;
  currentLocation?: string;
  currentLandmark?: string;
}

export interface AttendanceRecord {
  date: Date;
  present: boolean;
  pickupTime?: Date;
  dropoffTime?: Date;
}

export interface PaymentInfo {
  month: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue';
  dueDate: Date;
  paidDate?: Date;
}


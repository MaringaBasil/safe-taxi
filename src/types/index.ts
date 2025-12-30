// Enhanced User Types with KYC
export interface User {
  id: string;
  phoneNumber: string;
  name: string;
  role: 'driver' | 'parent' | 'admin';
  verified: boolean;
  kycStatus: 'pending' | 'submitted' | 'approved' | 'rejected';
  profilePhoto?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DriverKYC {
  userId: string;
  pdpDocument: string; // URL to PDP
  vehicleLicense: string;
  idDocument: string;
  pdpExpiry: string;
  vehicleLicenseExpiry: string;
  idNumber: string;
  vehicleRegistration: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
  submittedAt: string;
  approvedAt?: string;
}

export interface ParentKYC {
  userId: string;
  profilePhoto: string;
  schoolName: string;
  homeAddress: string;
  homeLandmark: string; // e.g., "After the robot near Uncle Joe's Tuckshop"
  emergencyContact: string;
  emergencyContactName: string;
  alternativePickup?: string; // Alternative pickup person
  status: 'pending' | 'approved' | 'rejected';
}

export interface ChildProfile {
  id: string;
  parentId: string;
  name: string;
  grade: string;
  schoolName: string;
  profilePhoto?: string;
  dateOfBirth: string;
  nfcTagId?: string;
  medicalInfo?: MedicalInfo;
  status: 'at_home' | 'in_transit' | 'at_school' | 'absent';
  createdAt: string;
}

export interface MedicalInfo {
  bloodType?: string;
  allergies: string[];
  medicalConditions: string[];
  emergencyMedication?: string;
  doctorName?: string;
  doctorPhone?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  phoneNumber: string;
}

export interface SignupCredentials {
  phoneNumber: string;
  name: string;
  role: 'driver' | 'parent';
}

export interface OTPVerification {
  phoneNumber: string;
  otp: string;
}

// Trip & Tracking Types
export interface Trip {
  id: string;
  driverId: string;
  status: 'scheduled' | 'active' | 'completed' | 'cancelled';
  type: 'morning' | 'afternoon';
  startTime: string;
  endTime?: string;
  route: RoutePoint[];
  students: TripStudent[];
  createdAt: string;
}

export interface TripStudent {
  childId: string;
  status: 'pending' | 'checked_in' | 'in_transit' | 'checked_out' | 'absent';
  checkInTime?: string;
  checkOutTime?: string;
  checkInLocation?: Location;
  checkOutLocation?: Location;
  checkOutOTP?: string;
  checkOutBy?: string; // User ID of person who received child
}

export interface RoutePoint {
  studentId: string;
  location: Location;
  landmark: string;
  order: number;
  eta?: string;
  arrived?: boolean;
  arrivedAt?: string;
}

export interface Location {
  lat: number;
  lng: number;
  address?: string;
  landmark?: string;
}

// Payment Types
export interface Wallet {
  userId: string;
  balance: number;
  maintenanceFund: number; // 2% auto-save
  totalEarned: number;
  totalSpent: number;
  currency: 'ZAR';
}

export interface Payment {
  id: string;
  fromUserId: string;
  toUserId: string;
  amount: number;
  type: 'monthly_fee' | 'top_up' | 'withdrawal' | 'delivery_fee';
  status: 'pending' | 'completed' | 'failed' | 'escrowed';
  reference: string;
  method: 'card' | 'eft' | 'voucher' | 'cash';
  createdAt: string;
  completedAt?: string;
}

export interface Invoice {
  id: string;
  parentId: string;
  driverId: string;
  month: string; // YYYY-MM
  amount: number;
  trips: string[]; // Trip IDs
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  dueDate: string;
  paidAt?: string;
  pdfUrl?: string;
}

// SOS & Safety Types
export interface SOSAlert {
  id: string;
  tripId: string;
  driverId: string;
  location: Location;
  audioUrl?: string;
  videoUrl?: string;
  timestamp: string;
  status: 'active' | 'resolved' | 'false_alarm';
  responders: string[]; // User IDs notified
  resolvedAt?: string;
  resolvedBy?: string;
}

// Delivery Mode Types (Downtime feature)
export interface Delivery {
  id: string;
  driverId: string;
  from: string;
  to: string;
  pickupLocation: Location;
  deliveryLocation: Location;
  fee: number;
  status: 'pending' | 'picked_up' | 'in_transit' | 'delivered';
  createdAt: string;
}


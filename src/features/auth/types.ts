export interface User {
  id: string;
  phoneNumber: string;
  name: string;
  role: 'driver' | 'parent' | 'admin';
  verified: boolean;
  createdAt?: string;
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


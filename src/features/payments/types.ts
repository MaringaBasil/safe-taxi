export type PaymentProvider = 'paystack' | 'ozow';

export type PaymentStatus = 'pending' | 'processing' | 'success' | 'failed' | 'cancelled';

export interface Payment {
  id: string;
  amount: number;
  currency: string;
  provider: PaymentProvider;
  status: PaymentStatus;
  reference: string;
  tripId?: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentRequest {
  amount: number;
  currency: string;
  provider: PaymentProvider;
  tripId?: string;
  metadata?: Record<string, any>;
}

export interface PaystackConfig {
  publicKey: string;
  email: string;
  amount: number;
  reference: string;
  onSuccess: (reference: string) => void;
  onClose: () => void;
}

export interface OzowConfig {
  siteCode: string;
  countryCode: string;
  currencyCode: string;
  amount: number;
  transactionReference: string;
  bankReference: string;
  onSuccess: (reference: string) => void;
  onCancel: () => void;
  onError: (error: string) => void;
}


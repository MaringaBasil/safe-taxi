import { apiClient, getAuthHeaders } from './apiClient';
import type { Payment, PaymentRequest, PaymentProvider } from '@/features/payments/types';

export const paymentService = {
  async initiatePayment(request: PaymentRequest): Promise<Payment> {
    return apiClient('/payments/initiate', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(request),
    });
  },

  async verifyPayment(reference: string, provider: PaymentProvider): Promise<Payment> {
    return apiClient(`/payments/verify/${reference}`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ provider }),
    });
  },

  async getPayment(paymentId: string): Promise<Payment> {
    return apiClient(`/payments/${paymentId}`, {
      headers: getAuthHeaders(),
    });
  },

  async getPaymentHistory(userId: string): Promise<Payment[]> {
    return apiClient(`/payments?userId=${userId}`, {
      headers: getAuthHeaders(),
    });
  },

  async refundPayment(paymentId: string, reason?: string): Promise<Payment> {
    return apiClient(`/payments/${paymentId}/refund`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ reason }),
    });
  },
};


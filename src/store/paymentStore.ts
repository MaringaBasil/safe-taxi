import { create } from 'zustand';
import type { Payment } from '@/features/payments/types';

interface PaymentState {
  currentPayment: Payment | null;
  payments: Payment[];
  isProcessing: boolean;

  setCurrentPayment: (payment: Payment | null) => void;
  setPayments: (payments: Payment[]) => void;
  addPayment: (payment: Payment) => void;
  updatePayment: (paymentId: string, updates: Partial<Payment>) => void;
  setProcessing: (isProcessing: boolean) => void;
  clearCurrentPayment: () => void;
}

export const usePaymentStore = create<PaymentState>((set) => ({
  currentPayment: null,
  payments: [],
  isProcessing: false,

  setCurrentPayment: (currentPayment) => set({ currentPayment }),

  setPayments: (payments) => set({ payments }),

  addPayment: (payment) => set((state) => ({
    payments: [payment, ...state.payments],
  })),

  updatePayment: (paymentId, updates) => set((state) => ({
    payments: state.payments.map((payment) =>
      payment.id === paymentId ? { ...payment, ...updates } : payment
    ),
    currentPayment: state.currentPayment?.id === paymentId
      ? { ...state.currentPayment, ...updates }
      : state.currentPayment,
  })),

  setProcessing: (isProcessing) => set({ isProcessing }),

  clearCurrentPayment: () => set({ currentPayment: null }),
}));


'use client';

import React, { useState } from 'react';
import { Button, Card, Input } from '@/components';
import { usePayment } from './hooks';
import type { PaymentProvider } from './types';

interface PaymentFormProps {
  amount: number;
  tripId?: string;
  onSuccess?: (reference: string) => void;
  onCancel?: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({
  amount,
  tripId,
  onSuccess,
  onCancel,
}) => {
  const [provider, setProvider] = useState<PaymentProvider>('paystack');
  const { initiatePayment, isProcessing, error } = usePayment();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const result = await initiatePayment({
        amount,
        currency: 'ZAR',
        provider,
        tripId,
      });

      if (result && onSuccess) {
        onSuccess(result.reference);
      }
    } catch (err) {
      console.error('Payment error:', err);
    }
  };

  return (
    <Card title="Payment">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <p className="text-2xl font-bold text-gray-900">
            R {amount.toFixed(2)}
          </p>
          <p className="text-sm text-gray-500">Amount to pay</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Method
          </label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                value="paystack"
                checked={provider === 'paystack'}
                onChange={(e) => setProvider(e.target.value as PaymentProvider)}
                className="mr-2"
              />
              <span>Paystack (Card Payment)</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="ozow"
                checked={provider === 'ozow'}
                onChange={(e) => setProvider(e.target.value as PaymentProvider)}
                className="mr-2"
              />
              <span>Ozow (EFT)</span>
            </label>
          </div>
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <div className="flex gap-2">
          <Button type="submit" isLoading={isProcessing} className="flex-1">
            Pay Now
          </Button>
          {onCancel && (
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
};

export default PaymentForm;


'use client';

import React from 'react';
import { Card } from '@/components';
import type { Payment } from './types';

interface PaymentStatusProps {
  payment: Payment;
}

const PaymentStatus: React.FC<PaymentStatusProps> = ({ payment }) => {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    success: 'bg-green-100 text-green-800',
    failed: 'bg-red-100 text-red-800',
    cancelled: 'bg-gray-100 text-gray-800',
  };

  const statusIcons = {
    pending: '⏳',
    processing: '⚙️',
    success: '✅',
    failed: '❌',
    cancelled: '🚫',
  };

  return (
    <Card title="Payment Status">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Status</span>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[payment.status]}`}>
            {statusIcons[payment.status]} {payment.status.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Amount</span>
          <span className="text-lg font-semibold">
            {payment.currency} {payment.amount.toFixed(2)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Reference</span>
          <span className="text-sm font-mono">{payment.reference}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Provider</span>
          <span className="text-sm capitalize">{payment.provider}</span>
        </div>

        {payment.tripId && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Trip ID</span>
            <span className="text-sm font-mono">{payment.tripId}</span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default PaymentStatus;


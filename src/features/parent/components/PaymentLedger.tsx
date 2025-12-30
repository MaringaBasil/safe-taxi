'use client';

import { useState } from 'react';
import type { PaymentInfo } from '../types';

interface PaymentLedgerProps {
  payments: PaymentInfo[];
}

export function PaymentLedger({ payments }: PaymentLedgerProps) {
  const [showHistory, setShowHistory] = useState(false);

  const currentPayment = payments.find(p => p.status !== 'paid') || payments[0];
  const formatCurrency = (amount: number) => `R${amount.toLocaleString()}`;

  const handlePayNow = () => {
    // TODO: Integrate with payment gateway (1Voucher, Ozow, Capitec Pay)
    alert('Opening payment gateway...\n\nSupported: 1Voucher, Ozow, Capitec Pay');
  };

  const downloadReceipt = (payment: PaymentInfo) => {
    // TODO: Generate and download receipt
    console.log('Downloading receipt for:', payment.month);
    alert(`Receipt for ${payment.month} will download shortly`);
  };

   // Show loading state if no payments yet
  if (!currentPayment) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <span className="text-2xl">💳</span> Payment Ledger
          </h2>
        </div>
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">⏳</div>
          <div>Loading payment information...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <span className="text-2xl">💳</span> Payment Ledger
        </h2>
      </div>

      {/* Current Balance */}
      <div className={`
        rounded-lg p-5 mb-4 border-2
        ${currentPayment.status === 'paid'
          ? 'bg-green-50 border-green-300'
          : currentPayment.status === 'overdue'
          ? 'bg-red-50 border-red-300'
          : 'bg-yellow-50 border-yellow-300'}
      `}>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-600 mb-1">{currentPayment.month}</div>
            <div className="text-3xl font-bold text-gray-900">
              {currentPayment.status === 'paid' ? 'PAID ✓' : formatCurrency(currentPayment.amount)}
            </div>
            <div className="text-sm text-gray-600 mt-1">
              {currentPayment.status === 'paid'
                ? `Paid on ${currentPayment.paidDate?.toLocaleDateString('en-ZA')}`
                : `Due: ${currentPayment.dueDate.toLocaleDateString('en-ZA')}`}
            </div>
          </div>
          <div className="text-5xl">
            {currentPayment.status === 'paid' ? '✅' :
             currentPayment.status === 'overdue' ? '⚠️' : '⏰'}
          </div>
        </div>

        {/* Pay Now Button */}
        {currentPayment.status !== 'paid' && (
          <button
            onClick={handlePayNow}
            className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg active:scale-95 transition-transform"
          >
            Pay Now - {formatCurrency(currentPayment.amount)}
          </button>
        )}
      </div>

      {/* Payment Methods Info */}
      <div className="bg-gray-50 rounded-lg p-4 mb-4">
        <div className="text-xs text-gray-600 mb-2">ACCEPTED PAYMENT METHODS:</div>
        <div className="flex items-center gap-3 text-sm text-gray-700">
          <span className="font-semibold">1Voucher</span>
          <span>•</span>
          <span className="font-semibold">Ozow</span>
          <span>•</span>
          <span className="font-semibold">Capitec Pay</span>
        </div>
      </div>

      {/* Payment History Toggle */}
      <button
        onClick={() => setShowHistory(!showHistory)}
        className="w-full text-blue-600 hover:text-blue-700 font-semibold py-2 text-sm"
      >
        {showHistory ? '▼ Hide Payment History' : '▶ View Payment History'}
      </button>

      {/* Payment History */}
      {showHistory && (
        <div className="mt-4 space-y-2 border-t border-gray-200 pt-4">
          {payments.map((payment, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex-1">
                <div className="font-semibold text-gray-900">{payment.month}</div>
                <div className="text-sm text-gray-600">
                  {payment.status === 'paid'
                    ? `Paid ${payment.paidDate?.toLocaleDateString('en-ZA')}`
                    : payment.status === 'overdue'
                    ? 'Overdue'
                    : 'Pending'}
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900">{formatCurrency(payment.amount)}</div>
                {payment.status === 'paid' && (
                  <button
                    onClick={() => downloadReceipt(payment)}
                    className="text-xs text-blue-600 hover:text-blue-700 mt-1"
                  >
                    Download Receipt
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


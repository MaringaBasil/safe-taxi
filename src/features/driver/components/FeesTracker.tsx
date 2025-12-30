'use client';

import type { Payment } from '../types';

interface FeesTrackerProps {
  totalPaid: number;
  totalDue: number;
  payments: Payment[];
}

export function FeesTracker({ totalPaid, totalDue, payments }: FeesTrackerProps) {
  const formatCurrency = (amount: number) => `R${amount.toLocaleString()}`;

  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span className="text-2xl">💰</span> Fees Tracker
      </h2>

      {/* Big Money Counter */}
      <div className="bg-gradient-to-r from-green-900/40 to-red-900/40 rounded-lg p-6 mb-4 border-2 border-gray-600">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-gray-400 mb-1">PAID</div>
            <div className="text-3xl font-bold text-green-400">{formatCurrency(totalPaid)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-400 mb-1">DUE</div>
            <div className="text-3xl font-bold text-red-400">{formatCurrency(totalDue)}</div>
          </div>
        </div>
      </div>

      {/* Payment List */}
      <div className="space-y-2">
        <h3 className="text-sm font-bold text-gray-400 mb-3">PAYMENT STATUS</h3>
        {payments.map((payment) => (
          <div
            key={payment.id}
            className={`
              flex items-center justify-between p-4 rounded-lg
              ${payment.status === 'paid' ? 'bg-green-900/20 border border-green-700' :
                payment.status === 'overdue' ? 'bg-red-900/20 border border-red-700' :
                'bg-yellow-900/20 border border-yellow-700'}
            `}
          >
            <div className="flex-1">
              <div className="font-semibold text-white">Parent #{payment.parentId}</div>
              <div className="text-sm text-gray-400">{payment.month}</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-lg">{formatCurrency(payment.amount)}</div>
              <div className={`
                text-xs font-semibold uppercase
                ${payment.status === 'paid' ? 'text-green-400' :
                  payment.status === 'overdue' ? 'text-red-400' :
                  'text-yellow-400'}
              `}>
                {payment.status}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg text-sm active:scale-95 transition-transform">
          Send Reminders
        </button>
        <button className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded-lg text-sm active:scale-95 transition-transform">
          View History
        </button>
      </div>
    </div>
  );
}


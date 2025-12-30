'use client';

import React, { useState, useEffect } from 'react';
import { Wallet as WalletIcon, TrendingUp, TrendingDown, DollarSign, PiggyBank } from 'lucide-react';
import { Card, Button } from '@/components';
import type { Wallet, Payment } from '@/types';

interface WalletDashboardProps {
  userId: string;
  userRole: 'driver' | 'parent';
}

const WalletDashboard: React.FC<WalletDashboardProps> = ({ userId, userRole }) => {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [recentTransactions, setRecentTransactions] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWalletData();
  }, [userId]);

  const fetchWalletData = async () => {
    setLoading(true);
    try {
      const [walletRes, transactionsRes] = await Promise.all([
        fetch(`/api/wallet/${userId}`),
        fetch(`/api/wallet/${userId}/transactions?limit=10`),
      ]);

      const walletData = await walletRes.json();
      const transactionsData = await transactionsRes.json();

      setWallet(walletData);
      setRecentTransactions(transactionsData);
    } catch (err) {
      console.error('Failed to fetch wallet data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleTopUp = async (amount: number) => {
    try {
      const response = await fetch('/api/wallet/topup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, amount }),
      });

      if (!response.ok) throw new Error('Top-up failed');

      await fetchWalletData();
    } catch (err) {
      console.error('Top-up error:', err);
      alert('Failed to top up wallet');
    }
  };

  const handleWithdraw = async (amount: number) => {
    try {
      const response = await fetch('/api/wallet/withdraw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, amount }),
      });

      if (!response.ok) throw new Error('Withdrawal failed');

      await fetchWalletData();
    } catch (err) {
      console.error('Withdrawal error:', err);
      alert('Failed to withdraw funds');
    }
  };

  if (loading || !wallet) {
    return (
      <Card>
        <div className="animate-pulse space-y-4">
          <div className="h-24 bg-gray-200 rounded" />
          <div className="h-8 bg-gray-200 rounded w-3/4" />
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Main Balance Card */}
      <Card className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <WalletIcon size={24} />
              <span className="text-sm opacity-90">
                {userRole === 'driver' ? 'Earnings Wallet' : 'Payment Wallet'}
              </span>
            </div>
            <Button
              variant="secondary"
              className="bg-white text-blue-600 text-sm py-1 px-3"
              onClick={() => fetchWalletData()}
            >
              Refresh
            </Button>
          </div>

          <div>
            <p className="text-sm opacity-75 mb-1">Available Balance</p>
            <p className="text-5xl font-bold">R{wallet.balance.toFixed(2)}</p>
          </div>

          <div className="flex items-center gap-6 pt-4 border-t border-white/20">
            <div>
              <p className="text-xs opacity-75">Total Earned</p>
              <p className="text-lg font-semibold">R{wallet.totalEarned.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs opacity-75">Total Spent</p>
              <p className="text-lg font-semibold">R{wallet.totalSpent.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Maintenance Fund (Drivers Only) */}
      {userRole === 'driver' && (
        <Card className="bg-green-50 border-2 border-green-500">
          <div className="flex items-start gap-3">
            <PiggyBank className="text-green-600" size={32} />
            <div className="flex-1">
              <h4 className="font-bold text-gray-900 mb-1">Maintenance Fund</h4>
              <p className="text-sm text-gray-600 mb-3">
                2% of earnings auto-saved for repairs
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-green-600">
                  R{wallet.maintenanceFund.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        {userRole === 'parent' ? (
          <Button
            onClick={() => handleTopUp(100)}
            className="bg-blue-600 py-4"
          >
            Top Up R100
          </Button>
        ) : (
          <Button
            onClick={() => handleWithdraw(wallet.balance)}
            className="bg-green-600 py-4"
          >
            Withdraw All
          </Button>
        )}
        <Button
          variant="secondary"
          className="py-4"
        >
          View History
        </Button>
      </div>

      {/* Recent Transactions */}
      <Card>
        <h4 className="font-bold text-gray-900 mb-4">Recent Transactions</h4>
        <div className="space-y-3">
          {recentTransactions.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-8">
              No transactions yet
            </p>
          ) : (
            recentTransactions.map((transaction) => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))
          )}
        </div>
      </Card>
    </div>
  );
};

interface TransactionItemProps {
  transaction: Payment;
}

const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  const isIncoming = transaction.status === 'completed';
  const Icon = isIncoming ? TrendingUp : TrendingDown;
  const color = isIncoming ? 'text-green-600' : 'text-red-600';

  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-200 last:border-0">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-full ${isIncoming ? 'bg-green-100' : 'bg-red-100'}`}>
          <Icon className={color} size={20} />
        </div>
        <div>
          <p className="font-medium text-gray-900">
            {transaction.type.replace('_', ' ').toUpperCase()}
          </p>
          <p className="text-xs text-gray-500">
            {new Date(transaction.createdAt).toLocaleDateString('en-ZA')}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className={`font-bold ${color}`}>
          {isIncoming ? '+' : '-'}R{transaction.amount.toFixed(2)}
        </p>
        <p className="text-xs text-gray-500 capitalize">{transaction.status}</p>
      </div>
    </div>
  );
};

export default WalletDashboard;


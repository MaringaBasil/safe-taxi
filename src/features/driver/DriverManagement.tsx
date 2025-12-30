'use client';

import { useState, useEffect } from 'react';
import { FeesTracker } from './components/FeesTracker';
import { DocumentVault } from './components/DocumentVault';
import { ParentDirectory } from './components/ParentDirectory';
import type { Payment, Document, Parent } from './types';

export function DriverManagement() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [parents, setParents] = useState<Parent[]>([]);

  useEffect(() => {
    loadManagementData();
  }, []);

  const loadManagementData = async () => {
    // TODO: Load from API/service
    // Mock data for now
    const mockPayments: Payment[] = [
      { id: '1', parentId: 'p1', childId: 'c1', amount: 650, month: 'January 2025', status: 'paid', paidDate: new Date() },
      { id: '2', parentId: 'p2', childId: 'c2', amount: 650, month: 'January 2025', status: 'pending' },
      { id: '3', parentId: 'p3', childId: 'c3', amount: 650, month: 'January 2025', status: 'overdue' },
    ];
    setPayments(mockPayments);

    const mockDocuments: Document[] = [
      { id: '1', type: 'pdp', expiryDate: new Date('2025-03-15'), status: 'expiring_soon' },
      { id: '2', type: 'vehicle_license', expiryDate: new Date('2026-06-20'), status: 'valid' },
      { id: '3', type: 'insurance', expiryDate: new Date('2025-01-10'), status: 'expiring_soon' },
    ];
    setDocuments(mockDocuments);

    const mockParents: Parent[] = [
      { id: 'p1', name: 'Connie Sibiya', phone: '+27821234567', whatsapp: '+27821234567', children: ['c1'] },
      { id: 'p2', name: 'John Dlamini', phone: '+27821234568', whatsapp: '+27821234568', children: ['c2'] },
      { id: 'p3', name: 'Sarah Nkosi', phone: '+27821234569', whatsapp: '+27821234569', children: ['c3'] },
    ];
    setParents(mockParents);
  };

  const totalPaid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  const totalDue = payments.filter(p => p.status !== 'paid').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-8">
      <div className="bg-gray-800 px-4 py-6 shadow-lg border-b-2 border-gray-700">
        <h1 className="text-2xl font-bold">Business Management</h1>
        <p className="text-gray-400 text-sm mt-1">Track payments, documents, and contacts</p>
      </div>

      <div className="px-4 py-6 space-y-6">
        <FeesTracker
          totalPaid={totalPaid}
          totalDue={totalDue}
          payments={payments}
        />

        <DocumentVault documents={documents} />

        <ParentDirectory parents={parents} />
      </div>
    </div>
  );
}


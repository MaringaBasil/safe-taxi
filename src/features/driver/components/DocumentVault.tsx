'use client';

import type { Document } from '../types';

interface DocumentVaultProps {
  documents: Document[];
}

export function DocumentVault({ documents }: DocumentVaultProps) {
  const getDocumentLabel = (type: Document['type']) => {
    switch (type) {
      case 'pdp': return 'PDP License';
      case 'vehicle_license': return 'Vehicle License';
      case 'insurance': return 'Insurance';
      case 'police_clearance': return 'Police Clearance';
    }
  };

  const getDaysUntilExpiry = (expiryDate: Date) => {
    const today = new Date();
    const diffTime = expiryDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusIcon = (status: Document['status']) => {
    switch (status) {
      case 'valid': return '✅';
      case 'expiring_soon': return '⚠️';
      case 'expired': return '❌';
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span className="text-2xl">📋</span> Document Vault
      </h2>

      <p className="text-sm text-gray-400 mb-4">
        Stay compliant with automatic expiry reminders
      </p>

      <div className="space-y-3">
        {documents.map((doc) => {
          const daysLeft = getDaysUntilExpiry(doc.expiryDate);

          return (
            <div
              key={doc.id}
              className={`
                flex items-center justify-between p-4 rounded-lg border-2
                ${doc.status === 'valid' ? 'bg-gray-700 border-gray-600' :
                  doc.status === 'expiring_soon' ? 'bg-yellow-900/20 border-yellow-600' :
                  'bg-red-900/20 border-red-600'}
              `}
            >
              <div className="flex items-center gap-3">
                <div className="text-3xl">{getStatusIcon(doc.status)}</div>
                <div>
                  <div className="font-semibold text-white">{getDocumentLabel(doc.type)}</div>
                  <div className="text-sm text-gray-400">
                    Expires: {doc.expiryDate.toLocaleDateString('en-ZA')}
                  </div>
                </div>
              </div>
              <div className="text-right">
                {doc.status === 'expired' ? (
                  <div className="text-red-400 font-bold text-sm">EXPIRED</div>
                ) : doc.status === 'expiring_soon' ? (
                  <div className="text-yellow-400 font-bold text-sm">{daysLeft} days left</div>
                ) : (
                  <div className="text-green-400 font-bold text-sm">Valid</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Upload Button */}
      <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg text-sm active:scale-95 transition-transform">
        + Upload New Document
      </button>
    </div>
  );
}


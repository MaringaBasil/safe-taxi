'use client';

import React, { useEffect } from 'react';
import { Button, Card } from '@/components';
import { useNFC, useAttendance } from './hooks';

interface NFCScannerProps {
  onScan?: (tagId: string) => void;
  type?: 'check-in' | 'check-out';
}

const NFCScanner: React.FC<NFCScannerProps> = ({ onScan, type = 'check-in' }) => {
  const { isSupported, isScanning, startScan, stopScan, lastScannedTag, error: nfcError } = useNFC();
  const { recordAttendance, isLoading, error: attendanceError } = useAttendance();

  useEffect(() => {
    if (lastScannedTag) {
      handleTagScanned(lastScannedTag.id);
    }
  }, [lastScannedTag]);

  const handleTagScanned = async (tagId: string) => {
    try {
      await recordAttendance(tagId, type);
      if (onScan) {
        onScan(tagId);
      }
    } catch (err) {
      console.error('Failed to record attendance:', err);
    }
  };

  if (!isSupported) {
    return (
      <Card title="NFC Scanner">
        <div className="text-center py-8">
          <p className="text-red-600">NFC is not supported on this device</p>
          <p className="text-sm text-gray-500 mt-2">
            Please use a device with NFC capabilities
          </p>
        </div>
      </Card>
    );
  }

  const error = nfcError || attendanceError;

  return (
    <Card title={`NFC Scanner - ${type === 'check-in' ? 'Check In' : 'Check Out'}`}>
      <div className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {lastScannedTag && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <p className="text-green-800 text-sm font-medium">Tag Scanned!</p>
            <p className="text-green-600 text-xs mt-1 font-mono">
              {lastScannedTag.serialNumber}
            </p>
          </div>
        )}

        <div className="text-center py-8">
          {isScanning ? (
            <div className="space-y-4">
              <div className="w-24 h-24 mx-auto bg-blue-100 rounded-full flex items-center justify-center animate-pulse">
                <span className="text-4xl">📱</span>
              </div>
              <p className="text-blue-600 font-medium">Ready to scan...</p>
              <p className="text-sm text-gray-500">Hold your device near the NFC tag</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-4xl">📱</span>
              </div>
              <p className="text-gray-600">Tap the button below to start scanning</p>
            </div>
          )}
        </div>

        <Button
          onClick={isScanning ? stopScan : startScan}
          variant={isScanning ? 'danger' : 'primary'}
          className="w-full"
          disabled={isLoading}
        >
          {isScanning ? 'Stop Scanning' : 'Start Scanning'}
        </Button>
      </div>
    </Card>
  );
};

export default NFCScanner;


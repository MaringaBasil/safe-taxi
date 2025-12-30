'use client';

import { useState, useEffect } from 'react';
import type { NFCTag, AttendanceRecord } from './types';

export const useNFC = () => {
  const [isSupported, setIsSupported] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastScannedTag, setLastScannedTag] = useState<NFCTag | null>(null);

  useEffect(() => {
    // Check if Web NFC is supported
    if ('NDEFReader' in window) {
      setIsSupported(true);
    } else {
      setError('NFC is not supported on this device');
    }
  }, []);

  const startScan = async () => {
    if (!isSupported) {
      setError('NFC is not supported on this device');
      return;
    }

    try {
      setIsScanning(true);
      setError(null);

      // @ts-ignore - Web NFC API
      const ndef = new NDEFReader();
      await ndef.scan();

      ndef.addEventListener('reading', ({ message, serialNumber }: any) => {
        const tag: NFCTag = {
          serialNumber,
          id: serialNumber,
          type: 'NDEF',
        };
        setLastScannedTag(tag);
        console.log('NFC tag scanned:', tag);
      });

      ndef.addEventListener('readingerror', () => {
        setError('Failed to read NFC tag');
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start NFC scan');
      setIsScanning(false);
    }
  };

  const stopScan = () => {
    setIsScanning(false);
    // Note: Web NFC API doesn't have explicit stop method
  };

  return {
    isSupported,
    isScanning,
    startScan,
    stopScan,
    lastScannedTag,
    error,
  };
};

export const useAttendance = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const recordAttendance = async (
    nfcTagId: string,
    type: 'check-in' | 'check-out'
  ): Promise<AttendanceRecord | undefined> => {
    setIsLoading(true);
    setError(null);

    try {
      // TODO: Implement attendance recording logic
      console.log('Recording attendance:', { nfcTagId, type });

      const record: AttendanceRecord = {
        id: `att-${Date.now()}`,
        userId: 'user-id', // TODO: Get from auth context
        driverId: 'driver-id', // TODO: Get from context
        nfcTagId,
        timestamp: new Date().toISOString(),
        type,
      };

      // TODO: Send to backend
      // await attendanceService.record(record);

      return record;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to record attendance');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getAttendanceHistory = async (userId: string) => {
    setIsLoading(true);
    setError(null);

    try {
      // TODO: Fetch attendance history
      console.log('Fetching attendance history for:', userId);
      // const history = await attendanceService.getHistory(userId);
      // return history;
      return [];
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch attendance');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    recordAttendance,
    getAttendanceHistory,
    isLoading,
    error,
  };
};


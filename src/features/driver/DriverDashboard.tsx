'use client';

import { useState, useEffect } from 'react';
import { StatusBar } from './components/StatusBar';
import { AttendanceGrid } from './components/AttendanceGrid';
import { SafetyHub } from './components/SafetyHub';
import { LateNotification } from './components/LateNotification';
import type { Child, Run } from './types';

export function DriverDashboard() {
  const [activeRun, setActiveRun] = useState<Run | null>(null);
  const [children, setChildren] = useState<Child[]>([]);
  const [showLateModal, setShowLateModal] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // Load active run data
    loadActiveRun();

    // Setup NFC listener
    if ('NDEFReader' in window) {
      setupNFCReader();
    }
  }, []);

  const loadActiveRun = async () => {
    // TODO: Load from API/service
    const mockRun: Run = {
      id: '1',
      driverId: 'driver1',
      date: new Date(),
      status: 'active',
      type: 'morning',
      childrenOnboard: 14,
      totalChildren: 18,
    };
    setActiveRun(mockRun);

    // Mock children data
    const mockChildren: Child[] = Array.from({ length: 18 }, (_, i) => ({
      id: `child-${i + 1}`,
      name: `Child ${i + 1}`,
      status: i < 14 ? 'onboard' : 'waiting',
      parentId: `parent-${i + 1}`,
      stopOrder: i + 1,
      address: `Stop ${i + 1}`,
    }));
    setChildren(mockChildren);
  };

  const setupNFCReader = async () => {
    try {
      const ndef = new (window as any).NDEFReader();
      await ndef.scan();

      ndef.addEventListener('reading', ({ serialNumber }: any) => {
        handleNFCScan(serialNumber);
      });
    } catch (error) {
      console.error('NFC setup failed:', error);
    }
  };

  const handleNFCScan = (nfcId: string) => {
    const child = children.find(c => c.nfcId === nfcId);
    if (child) {
      handleCheckIn(child.id, 'nfc');
    }
  };

  const handleCheckIn = async (childId: string, method: 'nfc' | 'manual') => {
    setChildren(prev => prev.map(child =>
      child.id === childId
        ? { ...child, status: 'onboard' as const, pickupTime: new Date() }
        : child
    ));

    // Play sound
    if (typeof window !== 'undefined' && 'AudioContext' in window) {
      playCheckInSound();
    }

    // Vibrate
    if ('vibrate' in navigator) {
      navigator.vibrate(200);
    }

    // Sync to server
    await syncCheckIn(childId, method);
  };

  const handleLongPress = (childId: string) => {
    handleCheckIn(childId, 'manual');
  };

  const playCheckInSound = () => {
    const audioContext = new AudioContext();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  };

  const syncCheckIn = async (childId: string, method: string) => {
    // TODO: Implement API call
    console.log('Syncing check-in:', childId, method);
  };

  const onboardCount = children.filter(c => c.status === 'onboard').length;

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-24">
      {/* Offline Indicator */}
      {!isOnline && (
        <div className="bg-red-600 text-white text-center py-2 text-sm font-bold">
          ⚠️ OFFLINE - Data will sync when online
        </div>
      )}

      <StatusBar
        childrenOnboard={onboardCount}
        totalChildren={children.length}
        runType={activeRun?.type || 'morning'}
        onLatePress={() => setShowLateModal(true)}
      />

      <div className="px-4 py-6">
        <h2 className="text-xl font-bold mb-4 text-gray-300">ATTENDANCE</h2>
        <AttendanceGrid
          children={children}
          onCheckIn={handleCheckIn}
          onLongPress={handleLongPress}
        />
      </div>

      <SafetyHub />

      {showLateModal && (
        <LateNotification onClose={() => setShowLateModal(false)} />
      )}
    </div>
  );
}


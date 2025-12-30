'use client';

import { useState, useEffect } from 'react';
import { StatusHeader } from './components/StatusHeader';
import { ChildProfileCard } from './components/ChildProfileCard';
import { PaymentLedger } from './components/PaymentLedger';
import { CommunicationHub } from './components/CommunicationHub';
import type { ChildStatus, TripInfo, AttendanceRecord, PaymentInfo } from './types';

export function ParentDashboard() {
  const [childStatus, setChildStatus] = useState<ChildStatus | null>(null);
  const [tripInfo, setTripInfo] = useState<TripInfo | null>(null);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo[]>([]);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    loadParentData();

    // Setup real-time updates
    const interval = setInterval(() => {
      checkForUpdates();
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const loadParentData = async () => {
    // TODO: Load from API/service
    const mockChildStatus: ChildStatus = {
      id: 'child-1',
      name: 'Thabo',
      status: 'on_way',
      location: 'Passing the Clinic',
      landmark: 'Near Police Station',
      timestamp: new Date(),
    };
    setChildStatus(mockChildStatus);

    const mockTripInfo: TripInfo = {
      id: 'trip-1',
      driverName: 'Uncle Sipho',
      vehicleReg: 'CA 123 GP',
      driverPhone: '+27821234567',
      driverWhatsApp: '+27821234567',
      estimatedArrival: new Date(Date.now() + 10 * 60000), // 10 mins from now
      currentLandmark: 'Passing the Clinic',
    };
    setTripInfo(mockTripInfo);

    const mockAttendance: AttendanceRecord[] = [
      { date: new Date(2025, 0, 27), present: true, pickupTime: new Date(2025, 0, 27, 7, 15) },
      { date: new Date(2025, 0, 28), present: true, pickupTime: new Date(2025, 0, 28, 7, 18) },
      { date: new Date(2025, 0, 29), present: true, pickupTime: new Date(2025, 0, 29, 7, 12) },
    ];
    setAttendanceRecords(mockAttendance);

    const mockPayments: PaymentInfo[] = [
      { month: 'January 2025', amount: 650, status: 'paid', dueDate: new Date(2025, 0, 1), paidDate: new Date(2025, 0, 1) },
      { month: 'February 2025', amount: 650, status: 'pending', dueDate: new Date(2025, 1, 1) },
    ];
    setPaymentInfo(mockPayments);
  };

  const checkForUpdates = async () => {
    // TODO: Check for status updates
    console.log('Checking for updates...');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Status Header */}
      {childStatus && tripInfo && (
        <StatusHeader
          childStatus={childStatus}
          tripInfo={tripInfo}
          onMapToggle={() => setShowMap(!showMap)}
        />
      )}

      {/* Map View (when toggled) */}
      {showMap && (
        <div className="bg-white border-b-2 border-gray-200 p-4">
          <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-4xl mb-2">🗺️</div>
              <div className="font-semibold">Live Map View</div>
              <div className="text-sm mt-1">
                {tripInfo?.currentLandmark || 'Tracking van location...'}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="px-4 py-6 space-y-4">
        {/* Child Profile Card */}
        {childStatus && tripInfo && (
          <ChildProfileCard
            childStatus={childStatus}
            tripInfo={tripInfo}
            attendanceRecords={attendanceRecords}
          />
        )}

        {/* Payment Ledger */}
        <PaymentLedger payments={paymentInfo} />

        {/* Communication Hub */}
        {tripInfo && (
          <CommunicationHub tripInfo={tripInfo} childName={childStatus?.name || 'Child'} />
        )}
      </div>
    </div>
  );
}


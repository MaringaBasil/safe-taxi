'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components';
import { useAttendance } from './hooks';
import type { AttendanceRecord } from './types';

interface AttendanceLogProps {
  userId: string;
}

const AttendanceLog: React.FC<AttendanceLogProps> = ({ userId }) => {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const { getAttendanceHistory, isLoading, error } = useAttendance();

  useEffect(() => {
    loadHistory();
  }, [userId]);

  const loadHistory = async () => {
    try {
      const history = await getAttendanceHistory(userId);
      setRecords(history || []);
    } catch (err) {
      console.error('Failed to load attendance history:', err);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-ZA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Card title="Attendance Log">
      <div className="space-y-2">
        {isLoading ? (
          <div className="text-center py-8">
            <p className="text-gray-500">Loading...</p>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-red-600">{error}</p>
          </div>
        ) : records.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No attendance records found</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {records.map((record) => (
              <div key={record.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">
                    {record.type === 'check-in' ? '✅ Check In' : '🚪 Check Out'}
                  </p>
                  <p className="text-sm text-gray-500">{formatDate(record.timestamp)}</p>
                  <p className="text-xs text-gray-400 font-mono mt-1">
                    Tag: {record.nfcTagId.substring(0, 12)}...
                  </p>
                </div>
                {record.location && (
                  <div className="text-right text-xs text-gray-500">
                    <p>📍 Location</p>
                    <p>{record.location.latitude.toFixed(4)}</p>
                    <p>{record.location.longitude.toFixed(4)}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
};

export default AttendanceLog;


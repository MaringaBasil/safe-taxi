import { apiClient, getAuthHeaders } from './apiClient';
import type { AttendanceRecord } from '@/features/attendance/types';

interface RecordAttendanceRequest {
  userId: string;
  driverId: string;
  nfcTagId: string;
  type: 'check-in' | 'check-out';
  tripId?: string;
  location?: {
    latitude: number;
    longitude: number;
  };
}

export const attendanceService = {
  async record(request: RecordAttendanceRequest): Promise<AttendanceRecord> {
    return apiClient('/attendance', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(request),
    });
  },

  async getRecord(recordId: string): Promise<AttendanceRecord> {
    return apiClient(`/attendance/${recordId}`, {
      headers: getAuthHeaders(),
    });
  },

  async getHistory(userId: string, limit?: number): Promise<AttendanceRecord[]> {
    const params = new URLSearchParams({ userId });
    if (limit) params.append('limit', limit.toString());

    return apiClient(`/attendance?${params.toString()}`, {
      headers: getAuthHeaders(),
    });
  },

  async getDriverAttendance(driverId: string, date?: string): Promise<AttendanceRecord[]> {
    const params = new URLSearchParams({ driverId });
    if (date) params.append('date', date);

    return apiClient(`/attendance/driver?${params.toString()}`, {
      headers: getAuthHeaders(),
    });
  },

  async getTripAttendance(tripId: string): Promise<AttendanceRecord[]> {
    return apiClient(`/attendance/trip/${tripId}`, {
      headers: getAuthHeaders(),
    });
  },
};


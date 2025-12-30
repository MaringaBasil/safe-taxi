'use client';

import { useState } from 'react';

export interface HandoverOTP {
  code: string;
  childId: string;
  expiresAt: string;
  verified: boolean;
}

export const useHandoverOTP = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateHandoverOTP = async (childId: string): Promise<HandoverOTP> => {
    setLoading(true);
    setError(null);

    try {
      const code = Math.floor(1000 + Math.random() * 9000).toString();
      const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString(); // 15 minutes

      const response = await fetch('/api/handover/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ childId, code, expiresAt }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate handover OTP');
      }

      const otp: HandoverOTP = await response.json();
      return otp;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to generate OTP';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const verifyHandoverOTP = async (
    childId: string,
    code: string,
    receiverId?: string
  ): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/handover/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ childId, code, receiverId }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Invalid or expired OTP');
      }

      const result = await response.json();

      if (result.verified) {
        // Update child status to checked out
        await updateChildStatus(childId, 'checked_out', receiverId);
        return true;
      }

      return false;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Verification failed';
      setError(message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update child status after verification
   */
  const updateChildStatus = async (
    childId: string,
    status: string,
    receiverId?: string
  ) => {
    try {
      const response = await fetch('/api/children/status', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childId,
          status,
          checkOutTime: new Date().toISOString(),
          checkOutBy: receiverId,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update child status');
      }
    } catch (err) {
      console.error('Status update failed:', err);
    }
  };

  return {
    generateHandoverOTP,
    verifyHandoverOTP,
    loading,
    error,
  };
};

/**
 * Parent-side hook for managing handover
 */
export const useParentHandover = (childId: string) => {
  const [currentOTP, setCurrentOTP] = useState<HandoverOTP | null>(null);
  const { generateHandoverOTP, loading, error } = useHandoverOTP();

  const requestHandover = async () => {
    const otp = await generateHandoverOTP(childId);
    setCurrentOTP(otp);
    return otp;
  };

  const cancelHandover = () => {
    setCurrentOTP(null);
  };

  return {
    currentOTP,
    requestHandover,
    cancelHandover,
    loading,
    error,
  };
};

export const useDriverHandover = () => {
  const { verifyHandoverOTP, loading, error } = useHandoverOTP();

  const completeHandover = async (
    childId: string,
    otpCode: string,
    receiverId?: string
  ): Promise<{ success: boolean; message: string }> => {
    const verified = await verifyHandoverOTP(childId, otpCode, receiverId);

    if (verified) {
      return {
        success: true,
        message: 'Child safely handed over',
      };
    }

    return {
      success: false,
      message: error || 'Invalid OTP code',
    };
  };

  return {
    completeHandover,
    loading,
    error,
  };
};


'use client';

import React, { useState } from 'react';
import { Lock, Unlock, User, Clock } from 'lucide-react';
import { Button, Input, Card } from '@/components';
import { useParentHandover, useDriverHandover } from '@/hooks/useHandoverOTP';
import type { ChildProfile } from '@/types';

interface ParentHandoverViewProps {
  child: ChildProfile;
}

export const ParentHandoverView: React.FC<ParentHandoverViewProps> = ({ child }) => {
  const { currentOTP, requestHandover, cancelHandover, loading, error } = useParentHandover(child.id);
  const [showOTP, setShowOTP] = useState(false);

  const handleRequestOTP = async () => {
    await requestHandover();
    setShowOTP(true);
  };

  const handleCancel = () => {
    cancelHandover();
    setShowOTP(false);
  };

  return (
    <Card className="bg-blue-50 border-2 border-blue-600">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Lock className="text-blue-600" size={32} />
          <div>
            <h3 className="text-xl font-bold text-gray-900">Secure Handover</h3>
            <p className="text-sm text-gray-600">
              Generate OTP for {child.name}'s pickup
            </p>
          </div>
        </div>

        {!showOTP ? (
          <Button
            onClick={handleRequestOTP}
            isLoading={loading}
            className="w-full bg-blue-600"
          >
            Generate Handover Code
          </Button>
        ) : (
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-6 text-center border-2 border-blue-600">
              <p className="text-sm text-gray-600 mb-2">Handover Code for Driver</p>
              <div className="text-6xl font-mono font-bold text-blue-600 tracking-widest">
                {currentOTP?.code}
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
                <Clock size={16} />
                Expires in 15 minutes
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
              <p className="text-sm text-yellow-800">
                <strong>Share this code with the driver</strong> when they arrive.
                They must enter it to confirm safe handover.
              </p>
            </div>

            <Button
              onClick={handleCancel}
              variant="secondary"
              className="w-full"
            >
              Cancel Handover
            </Button>
          </div>
        )}

        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded">
            {error}
          </div>
        )}
      </div>
    </Card>
  );
};

interface DriverHandoverViewProps {
  child: ChildProfile;
  onComplete: (success: boolean) => void;
}

export const DriverHandoverView: React.FC<DriverHandoverViewProps> = ({
  child,
  onComplete,
}) => {
  const [otpInput, setOtpInput] = useState(['', '', '', '']);
  const { completeHandover, loading, error } = useDriverHandover();
  const [success, setSuccess] = useState(false);

  const handleOTPChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0];

    const newOTP = [...otpInput];
    newOTP[index] = value;
    setOtpInput(newOTP);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`handover-otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otpInput.join('');
    if (code.length !== 4) {
      alert('Please enter the complete 4-digit code');
      return;
    }

    const result = await completeHandover(child.id, code);

    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        onComplete(true);
      }, 2000);
    } else {
      setOtpInput(['', '', '', '']);
      onComplete(false);
    }
  };

  if (success) {
    return (
      <Card className="bg-green-50 border-2 border-green-600">
        <div className="text-center py-8">
          <Unlock className="text-green-600 mx-auto mb-4" size={64} />
          <h3 className="text-2xl font-bold text-green-900 mb-2">
            Handover Complete!
          </h3>
          <p className="text-green-700">
            {child.name} has been safely delivered
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="bg-yellow-50 border-2 border-yellow-600">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <User className="text-yellow-600" size={32} />
          <div>
            <h3 className="text-xl font-bold text-gray-900">Verify Handover</h3>
            <p className="text-sm text-gray-600">
              Enter code from parent to release {child.name}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6">
          <p className="text-sm text-gray-600 mb-4 text-center">
            4-Digit Handover Code
          </p>
          <div className="flex justify-center gap-3 mb-6">
            {otpInput.map((digit, index) => (
              <input
                key={index}
                id={`handover-otp-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOTPChange(index, e.target.value)}
                className="w-16 h-20 text-center text-3xl font-bold border-2 border-gray-300 rounded-lg focus:border-yellow-600 focus:ring-2 focus:ring-yellow-200 outline-none"
              />
            ))}
          </div>

          <Button
            onClick={handleVerify}
            isLoading={loading}
            className="w-full bg-yellow-600"
          >
            Verify & Complete Handover
          </Button>
        </div>

        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded">
            {error}
          </div>
        )}

        <div className="bg-white border-2 border-gray-200 p-4 rounded-lg">
          <p className="text-xs text-gray-600">
            <strong>Security Note:</strong> Do not release the child without
            verifying the handover code with the parent or authorized guardian.
          </p>
        </div>
      </div>
    </Card>
  );
};


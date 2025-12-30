'use client';

import React, { useState, useRef, KeyboardEvent } from 'react';
import { Button } from '@/components';
import { useAuth } from './hooks';

interface OTPInputProps {
  phoneNumber: string;
  onBack: () => void;
}

const OTPInput: React.FC<OTPInputProps> = ({ phoneNumber, onBack }) => {
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const { verifyOTP, isLoading, error } = useAuth();

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value[0];
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpCode = otp.join('');
    if (otpCode.length === 6) {
      await verifyOTP({ phoneNumber, otp: otpCode });
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Enter OTP</h2>
        <p className="text-gray-600">
          We sent a code to <span className="font-semibold">{phoneNumber}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex justify-center gap-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            />
          ))}
        </div>

        {error && (
          <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-lg">
            {error}
          </div>
        )}

        <Button type="submit" isLoading={isLoading} className="w-full">
          Verify OTP
        </Button>

        <button
          type="button"
          onClick={onBack}
          className="w-full text-gray-600 hover:text-gray-700 font-medium"
        >
          ← Back to Login
        </button>
      </form>
    </div>
  );
};

export default OTPInput;


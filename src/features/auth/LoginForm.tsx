'use client';

import React, { useState } from 'react';
import { Input, Button } from '@/components';
import { useAuth } from './hooks';

interface LoginFormProps {
  onSwitchToSignup: () => void;
  onOTPSent: (phoneNumber: string) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSwitchToSignup, onOTPSent }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const { sendOTP, isLoading, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await sendOTP({ phoneNumber });
      // Navigate to OTP screen
      onOTPSent(phoneNumber);
    } catch (err) {
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
        <p className="text-gray-600">Login to your Safe Taxi account</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Phone Number"
          type="tel"
          placeholder="+27 XX XXX XXXX"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          error={error || undefined}
          required
        />
        <Button type="submit" isLoading={isLoading} className="w-full">
          Send OTP
        </Button>
      </form>

      <div className="text-center">
        <button
          type="button"
          onClick={onSwitchToSignup}
          className="text-blue-600 hover:text-blue-700 font-medium"
        >
          Don't have an account? Sign Up
        </button>
      </div>
    </div>
  );
};

export default LoginForm;


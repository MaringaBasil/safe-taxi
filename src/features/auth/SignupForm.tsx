'use client';

import React, { useState } from 'react';
import { Input, Button } from '@/components';
import { useAuth } from './hooks';
import { UserCircle, Car } from 'lucide-react';

interface SignupFormProps {
  onSwitchToLogin: () => void;
  onOTPSent: (phoneNumber: string) => void;
}

const SignupForm: React.FC<SignupFormProps> = ({ onSwitchToLogin, onOTPSent }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'driver' | 'parent'>('parent');
  const { signup, isLoading, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signup({ phoneNumber, name, role });
      // Navigate to OTP screen
      onOTPSent(phoneNumber);
    } catch (err) {
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
        <p className="text-gray-600">Join the Safe Taxi community</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          type="text"
          placeholder="Connie Mthembu"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <Input
          label="Phone Number"
          type="tel"
          placeholder="+27 XX XXX XXXX"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          error={error || undefined}
          required
        />

        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            I am a...
          </label>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole('parent')}
              className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${
                role === 'parent'
                  ? 'border-blue-600 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <UserCircle
                size={48}
                className={role === 'parent' ? 'text-blue-600' : 'text-gray-400'}
              />
              <span className={`mt-2 font-semibold ${
                role === 'parent' ? 'text-blue-600' : 'text-gray-600'
              }`}>
                Parent
              </span>
              <span className="text-xs text-gray-500 text-center mt-1">
                Track your children's transport
              </span>
            </button>

            <button
              type="button"
              onClick={() => setRole('driver')}
              className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${
                role === 'driver'
                  ? 'border-yellow-500 bg-yellow-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <Car
                size={48}
                className={role === 'driver' ? 'text-yellow-600' : 'text-gray-400'}
              />
              <span className={`mt-2 font-semibold ${
                role === 'driver' ? 'text-yellow-600' : 'text-gray-600'
              }`}>
                Driver
              </span>
              <span className="text-xs text-gray-500 text-center mt-1">
                Manage scholar transport
              </span>
            </button>
          </div>
        </div>

        <Button type="submit" isLoading={isLoading} className="w-full">
          Sign Up
        </Button>
      </form>

      <div className="text-center">
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-blue-600 hover:text-blue-700 font-medium"
        >
          Already have an account? Login
        </button>
      </div>
    </div>
  );
};

export default SignupForm;


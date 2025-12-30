'use client';

import { useState } from 'react';
import { LoginForm, SignupForm, OTPInput } from '@/features/auth';
import { Bus, Shield, Wallet, MapPin } from 'lucide-react';

type AuthView = 'welcome' | 'login' | 'signup' | 'otp';

export default function Home() {
  const [view, setView] = useState<AuthView>('welcome');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleOTPSent = (phone: string) => {
    setPhoneNumber(phone);
    setView('otp');
  };

  if (view === 'otp') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
          <OTPInput phoneNumber={phoneNumber} onBack={() => setView('welcome')} />
        </div>
      </div>
    );
  }

  if (view === 'login') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
          <LoginForm
            onSwitchToSignup={() => setView('signup')}
            onOTPSent={handleOTPSent}
          />
        </div>
      </div>
    );
  }

  if (view === 'signup') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
          <SignupForm
            onSwitchToLogin={() => setView('login')}
            onOTPSent={handleOTPSent}
          />
        </div>
      </div>
    );
  }

  // Welcome View
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-yellow-50">
      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="max-w-4xl w-full text-center space-y-8">
          {/* Logo & Title */}
          <div className="space-y-4">
            <div className="text-7xl">🚐</div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
              Safe Taxi App
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
              Professional Scholar Transport Management for South African Townships
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto py-8">
            <div className="flex flex-col items-center gap-2 p-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <MapPin className="text-blue-600" size={24} />
              </div>
              <span className="text-sm font-medium text-gray-700">Live Tracking</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Shield className="text-green-600" size={24} />
              </div>
              <span className="text-sm font-medium text-gray-700">SOS Safety</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <Wallet className="text-yellow-600" size={24} />
              </div>
              <span className="text-sm font-medium text-gray-700">Easy Payments</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Bus className="text-purple-600" size={24} />
              </div>
              <span className="text-sm font-medium text-gray-700">NFC Check-In</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto pt-4">
            <button
              onClick={() => setView('signup')}
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-bold text-lg rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Get Started
            </button>
            <button
              onClick={() => setView('login')}
              className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 font-bold text-lg rounded-xl border-2 border-blue-600 hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Login
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="pt-8 space-y-3 text-gray-600">
            <p className="text-sm">Trusted by families across South Africa</p>
            <div className="flex items-center justify-center gap-6 text-xs">
              <span className="flex items-center gap-1">
                <Shield size={14} className="text-green-600" />
                Secure & Safe
              </span>
              <span className="flex items-center gap-1">
                <Bus size={14} className="text-blue-600" />
                Licensed Drivers
              </span>
              <span className="flex items-center gap-1">
                <Wallet size={14} className="text-yellow-600" />
                Cashless Payments
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-gray-500">
        <p>© 2025 Safe Taxi App. Building safer communities, one trip at a time.</p>
      </footer>
    </div>
  );
}

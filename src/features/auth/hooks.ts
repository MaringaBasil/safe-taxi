'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { LoginCredentials, OTPVerification, SignupCredentials } from './types';
import { useAuthStore } from '@/store/authStore';
import { authService } from '@/services/authService';

// Development mode - allows login without backend
const DEV_MODE = process.env.NODE_ENV === 'development';

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [otpSent, setOtpSent] = useState(false);
  const [pendingPhone, setPendingPhone] = useState<string>('');
  const [pendingRole, setPendingRole] = useState<'driver' | 'parent'>('parent');
  const [pendingName, setPendingName] = useState<string>('');
  const router = useRouter();
  const { login, logout: storeLogout } = useAuthStore();

  const sendOTP = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError(null);
    try {
      if (DEV_MODE) {
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay
        setOtpSent(true);
        setPendingPhone(credentials.phoneNumber);

        // Check localStorage for previous user data
        const storedAuth = localStorage.getItem('safe-taxi-auth');
        if (storedAuth) {
          try {
            const parsed = JSON.parse(storedAuth);
            if (parsed.state?.user?.role) {
              console.log('🔧 DEV MODE: Found previous user role:', parsed.state.user.role);
              setPendingRole(parsed.state.user.role);
              setPendingName(parsed.state.user.name || '');

              // Store in sessionStorage for OTP verification
              if (typeof sessionStorage !== 'undefined') {
                sessionStorage.setItem('pending-signup', JSON.stringify({
                  phoneNumber: credentials.phoneNumber,
                  name: parsed.state.user.name || '',
                  role: parsed.state.user.role,
                }));
              }
            }
          } catch (e) {
            console.log('🔧 DEV MODE: Could not parse stored auth');
          }
        }

        return { success: true, message: 'OTP sent (dev mode)' };
      }

      const response = await authService.sendOTP(credentials);
      setOtpSent(true);
      setPendingPhone(credentials.phoneNumber);
      return response;
    } catch (err) {
      if (DEV_MODE) {
        setOtpSent(true);
        setPendingPhone(credentials.phoneNumber);
        return { success: true, message: 'OTP sent (dev mode fallback)' };
      }
      setError(err instanceof Error ? err.message : 'Failed to send OTP');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (credentials: SignupCredentials) => {
    setIsLoading(true);
    setError(null);
    try {
      // Store credentials temporarily for OTP verification
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem('pending-signup', JSON.stringify({
          phoneNumber: credentials.phoneNumber,
          name: credentials.name,
          role: credentials.role,
        }));
      }

      // DEV MODE: Auto-approve signup
      if (DEV_MODE) {
        console.log('🔧 DEV MODE: Auto-signing up', credentials);
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay
        setOtpSent(true);
        setPendingPhone(credentials.phoneNumber);
        setPendingRole(credentials.role);
        setPendingName(credentials.name);
        return { success: true, message: 'Signup successful (dev mode)' };
      }

      const response = await authService.signup(credentials);
      setOtpSent(true);
      setPendingPhone(credentials.phoneNumber);
      setPendingRole(credentials.role);
      setPendingName(credentials.name);
      return response;
    } catch (err) {
      if (DEV_MODE) {
        // In dev mode, still proceed even if backend fails
        console.log('🔧 DEV MODE: Backend unavailable, using mock');
        setOtpSent(true);
        setPendingPhone(credentials.phoneNumber);
        setPendingRole(credentials.role);
        setPendingName(credentials.name);
        return { success: true, message: 'Signup successful (dev mode fallback)' };
      }
      setError(err instanceof Error ? err.message : 'Failed to sign up');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOTP = async (verification: OTPVerification) => {
    setIsLoading(true);
    setError(null);
    try {
      // DEV MODE: Accept any OTP
      if (DEV_MODE) {
        console.log('🔧 DEV MODE: Auto-verifying OTP');
        console.log('🔧 DEV MODE: Current pendingRole state:', pendingRole);
        console.log('🔧 DEV MODE: Current pendingName state:', pendingName);
        console.log('🔧 DEV MODE: Current pendingPhone state:', pendingPhone);

        // Try to get pending signup data from sessionStorage
        let userRole = pendingRole;
        let userName = pendingName;

        if (typeof sessionStorage !== 'undefined') {
          const pendingSignup = sessionStorage.getItem('pending-signup');
          if (pendingSignup) {
            try {
              const parsed = JSON.parse(pendingSignup);
              console.log('🔧 DEV MODE: Found pending signup data:', parsed);
              userRole = parsed.role || userRole;
              userName = parsed.name || userName;
            } catch (e) {
              console.log('🔧 DEV MODE: Could not parse pending signup');
            }
          }
        }

        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay

        // Create mock user
        const mockUser = {
          id: `dev-${Date.now()}`,
          phoneNumber: verification.phoneNumber,
          name: userName || 'Test User',
          role: userRole,
          verified: true,
          kycStatus: 'approved' as const,
          createdAt: new Date().toISOString(),
        };

        const mockToken = `dev-token-${Date.now()}`;

        console.log('🔧 DEV MODE: Created mock user:', mockUser);
        console.log('🔧 DEV MODE: Logging in with role:', mockUser.role);

        login(mockUser, mockToken);

        // Clear pending signup data
        if (typeof sessionStorage !== 'undefined') {
          sessionStorage.removeItem('pending-signup');
        }

        // Redirect based on role
        if (mockUser.role === 'driver') {
          console.log('🔧 DEV MODE: Redirecting to /driver');
          router.push('/driver');
        } else if (mockUser.role === 'parent') {
          console.log('🔧 DEV MODE: Redirecting to /parent');
          router.push('/parent');
        }

        return { user: mockUser, token: mockToken };
      }

      const response = await authService.verifyOTP(verification);
      login(response.user, response.token);

      // Redirect based on role
      if (response.user.role === 'driver') {
        console.log('Redirecting driver to /driver');
        router.push('/driver');
      } else if (response.user.role === 'parent') {
        console.log('Redirecting parent to /parent');
        router.push('/parent');
      }

      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to verify OTP');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      storeLogout();
      router.push('/');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return {
    sendOTP,
    signup,
    verifyOTP,
    logout,
    isLoading,
    error,
    otpSent,
    pendingPhone,
    setError,
  };
};


import { apiClient, getAuthHeaders } from './apiClient';
import type { LoginCredentials, OTPVerification, SignupCredentials, User } from '@/features/auth/types';

export const authService = {
  async sendOTP(credentials: LoginCredentials): Promise<{ success: boolean; message: string }> {
    return apiClient('/auth/otp/send', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  async signup(credentials: SignupCredentials): Promise<{ success: boolean; message: string }> {
    return apiClient('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  async verifyOTP(verification: OTPVerification): Promise<{ token: string; user: User }> {
    return apiClient('/auth/otp/verify', {
      method: 'POST',
      body: JSON.stringify(verification),
    });
  },

  async getCurrentUser(token: string): Promise<User> {
    return apiClient('/auth/me', {
      headers: getAuthHeaders(token),
    });
  },

  async logout(token: string): Promise<void> {
    return apiClient('/auth/logout', {
      method: 'POST',
      headers: getAuthHeaders(token),
    });
  },

  async updateProfile(userId: string, data: Partial<User>, token: string): Promise<User> {
    return apiClient(`/users/${userId}`, {
      method: 'PATCH',
      headers: getAuthHeaders(token),
      body: JSON.stringify(data),
    });
  },
};


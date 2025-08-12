import { apiClient } from './client';
import { LoginRequest, RegisterRequest, LoginResponse, UserResponse } from '@/types/auth';

export const authApi = {
  // Login
  login: (credentials: LoginRequest) => {
    return apiClient.post<LoginResponse>('/api/v1/auth/login', credentials, false);
  },

  // Register
  register: (userData: RegisterRequest) => {
    return apiClient.post<UserResponse>('/api/v1/auth/register', userData, false);
  },

  // Logout
  logout: () => {
    return apiClient.post('/api/v1/auth/logout');
  },

  // Get current user
  me: () => {
    return apiClient.get<UserResponse>('/api/v1/auth/me');
  },

  // Refresh token
  refresh: (refreshToken: string) => {
    return apiClient.post<LoginResponse>('/api/v1/auth/refresh', { refreshToken }, false);
  },

  // Update profile
  updateProfile: (updates: Partial<UserResponse>) => {
    return apiClient.put<UserResponse>('/api/v1/users/profile', updates);
  },

  // Change password
  changePassword: (data: { currentPassword: string; newPassword: string }) => {
    return apiClient.put('/api/v1/users/password', data);
  },

  // Forgot password
  forgotPassword: (email: string) => {
    return apiClient.post('/api/v1/auth/forgot-password', { email }, false);
  },

  // Reset password
  resetPassword: (token: string, newPassword: string) => {
    return apiClient.post('/api/v1/auth/reset-password', { token, newPassword }, false);
  },
};

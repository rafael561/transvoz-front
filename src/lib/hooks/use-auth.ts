'use client';

import { useCallback, useEffect } from 'react';
import { useAuthStore } from '@/stores/auth-store';
import { apiClient } from '@/lib/api/client';
import { LoginRequest, RegisterRequest, LoginResponse, UserResponse } from '@/types/auth';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const router = useRouter();
  const { 
    user, 
    accessToken, 
    isLoading, 
    error, 
    setAuth, 
    clearAuth, 
    setLoading, 
    setError,
    updateUser 
  } = useAuthStore();

  // Auto logout on token expiration
  useEffect(() => {
    if (accessToken) {
      // Decode JWT to check expiration
      try {
        const payload = JSON.parse(atob(accessToken.split('.')[1]));
        const expirationTime = payload.exp * 1000;
        const currentTime = Date.now();
        
        if (currentTime >= expirationTime) {
          logout();
        } else {
          // Set timeout for auto logout
          const timeUntilExpiration = expirationTime - currentTime;
          const timeoutId = setTimeout(() => {
            logout();
          }, timeUntilExpiration);

          return () => clearTimeout(timeoutId);
        }
      } catch {
        // Invalid token
        logout();
      }
    }
  }, [accessToken]);

  const login = useCallback(async (credentials: LoginRequest) => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.post<LoginResponse>(
        '/api/v1/auth/login',
        credentials,
        false
      );

      setAuth(response.user, response.accessToken);
      router.push('/dashboard');
      return { success: true };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro no login';
      setError(message);
      return { success: false, error: message };
    }
  }, [setAuth, setLoading, setError, router]);

  const register = useCallback(async (userData: RegisterRequest) => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.post<UserResponse>(
        '/api/v1/auth/register',
        userData,
        false
      );

      // After registration, automatically login
      return await login({
        email: userData.email,
        password: userData.password,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro no cadastro';
      setError(message);
      return { success: false, error: message };
    }
  }, [login, setLoading, setError]);

  const logout = useCallback(async () => {
    try {
      if (accessToken) {
        await apiClient.post('/api/v1/auth/logout');
      }
    } catch {
      // Ignore logout errors
    } finally {
      clearAuth();
      router.push('/');
    }
  }, [accessToken, clearAuth, router]);

  const getCurrentUser = useCallback(async () => {
    try {
      setLoading(true);
      const response = await apiClient.get<UserResponse>('/api/v1/auth/me');
      updateUser(response);
      return { success: true, user: response };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro ao carregar usuário';
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  }, [updateUser, setLoading, setError]);

  const updateProfile = useCallback(async (updates: Partial<UserResponse>) => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.put<UserResponse>(
        '/api/v1/users/profile',
        updates
      );

      updateUser(response);
      return { success: true, user: response };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro ao atualizar perfil';
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  }, [updateUser, setLoading, setError]);

  return {
    user,
    accessToken,
    isLoading,
    error,
    isAuthenticated: !!user && !!accessToken,
    login,
    register,
    logout,
    getCurrentUser,
    updateProfile,
  };
}

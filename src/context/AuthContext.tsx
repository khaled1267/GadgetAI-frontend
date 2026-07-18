'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useProfile, IUser } from '@/hooks/useProfile';
import { useQueryClient } from '@tanstack/react-query';

interface AuthContextType {
  user: IUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, userData: IUser) => void;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<IUser>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [user, setUser] = useState<IUser | null>(null);

  const { data: profileData, isLoading: isProfileLoading, isError } = useProfile();

  useEffect(() => {
    if (profileData) {
      setUser(profileData);
    } else if (isError) {
      localStorage.removeItem('token');
      setUser(null);
    }
  }, [profileData, isError]);

  // Determine if it is initially loading (while token exists and profile query is loading)
  const [hasToken, setHasToken] = useState(false);
  useEffect(() => {
    setHasToken(!!localStorage.getItem('token'));
  }, []);

  const isLoading = hasToken ? isProfileLoading : false;

  const login = (token: string, userData: IUser) => {
    localStorage.setItem('token', token);
    document.cookie = `token=${token}; path=/; max-age=2592000`; // 30 days
    setUser(userData);
    queryClient.setQueryData(['profile'], userData);
    setHasToken(true);
    router.push('/');
    router.refresh();
  };

  const logout = async () => {
    try {
      localStorage.removeItem('token');
      document.cookie = 'token=; Max-Age=0; path=/'; // Clear the cookie so proxy middleware knows we logged out
      setUser(null);
      queryClient.setQueryData(['profile'], null);
      queryClient.clear();
      setHasToken(false);
      router.push('/login');
      router.refresh();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const updateUser = (userData: Partial<IUser>) => {
    setUser((prev) => {
      const updated = prev ? { ...prev, ...userData } : null;
      if (updated) {
        queryClient.setQueryData(['profile'], updated);
      }
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

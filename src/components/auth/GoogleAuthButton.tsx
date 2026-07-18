'use client';

import React, { useState } from 'react';
import { GoogleLogin, type CredentialResponse } from '@react-oauth/google';
import { useAuth } from '@/context/AuthContext';
import { Loader2 } from 'lucide-react';

interface GoogleAuthButtonProps {
  onError?: (message: string) => void;
}

export default function GoogleAuthButton({ onError }: GoogleAuthButtonProps) {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleSuccess = async (credentialResponse: CredentialResponse) => {
    if (!credentialResponse.credential) {
      onError?.('No credential received from Google.');
      return;
    }

    setIsLoading(true);
    try {
      const { googleAuthUser } = await import('@/services/authService');
      const response = await googleAuthUser(credentialResponse.credential);

      if (response.status === 'success') {
        login(response.token, response.user);
      }
    } catch (err: any) {
      onError?.(err.response?.data?.message || 'Google sign-in failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleError = () => {
    onError?.('Google sign-in was cancelled or failed. Please try again.');
  };

  if (isLoading) {
    return (
      <div className="w-full flex items-center justify-center gap-2 rounded-lg border border-card-border py-2.5 text-sm font-medium bg-card-bg/50">
        <Loader2 className="h-4 w-4 animate-spin text-accent-primary" />
        <span className="text-text-muted">Signing in with Google...</span>
      </div>
    );
  }

  return (
    <div className="w-full flex justify-center">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
        theme="filled_black"
        shape="rectangular"
        size="large"
        text="continue_with"
        width="360"
        logo_alignment="left"
      />
    </div>
  );
}

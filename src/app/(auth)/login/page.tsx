'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Cpu, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import PageContainer from '@/components/common/PageContainer';
import GoogleAuthButton from '@/components/auth/GoogleAuthButton';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const { loginUser } = await import('@/services/authService');
      const response = await loginUser({ email, password });
      
      if (response.status === 'success') {
        login(response.token, response.user);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to login');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    const demoEmail = 'demo@example.com';
    const demoPassword = 'password123';
    
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
    setIsSubmitting(true);
    
    try {
      const { loginUser } = await import('@/services/authService');
      const response = await loginUser({ email: demoEmail, password: demoPassword });
      
      if (response.status === 'success') {
        login(response.token, response.user);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to login with demo account');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageContainer>
    <div className="flex min-h-[70vh] flex-col justify-center py-12 sm:px-6 lg:px-8 relative">
      <div className="absolute top-10 left-1/2 -translate-x-1/2 -z-10 h-64 w-64 rounded-full bg-accent-primary/10 blur-3xl" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center text-accent-primary">
          <Cpu className="h-10 w-10 animate-pulse" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold tracking-tight">Sign in to your account</h2>
        <p className="mt-2 text-center text-xs text-text-muted">
          Or{' '}
          <Link href="/register" className="font-semibold text-accent-primary hover:underline">
            create a new account
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="glass-effect py-8 px-4 shadow-sm rounded-2xl sm:px-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="rounded-md bg-red-500/10 p-3 text-xs text-red-500 font-medium">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-text-muted mb-1.5 uppercase">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-accent-primary transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-semibold text-text-muted mb-1.5 uppercase">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-accent-primary transition-colors"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center items-center gap-2 rounded-lg bg-accent-primary py-2.5 text-sm font-semibold text-white hover:bg-accent-primary-hover shadow-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Signing in...</>
                ) : (
                  <>Sign In <ArrowRight className="h-4 w-4" /></>
                )}
              </button>

              <button
                type="button"
                onClick={handleDemoLogin}
                disabled={isSubmitting}
                className="w-full mt-3 flex justify-center items-center gap-2 rounded-lg bg-card-border/50 py-2.5 text-sm font-semibold text-foreground hover:bg-card-border shadow-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                Demo Login
              </button>
            </div>
          </form>

          {/* Google OAuth */}
          <div className="mt-6 border-t border-card-border pt-6 space-y-3">
            <p className="text-center text-xs text-text-muted">or continue with</p>
            <GoogleAuthButton onError={(msg) => setError(msg)} />
          </div>
        </div>
      </div>
    </div>
    </PageContainer>
  );
}

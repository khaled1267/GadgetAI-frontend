import React from 'react';
import Link from 'next/link';
import { Cpu, AlertCircle, Home } from 'lucide-react';
import PageContainer from '@/components/common/PageContainer';

export default function NotFound() {
  return (
    <PageContainer>
      <div className="flex min-h-[70vh] flex-col items-center justify-center py-12 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-64 w-64 rounded-full bg-accent-primary/10 blur-3xl" />
        
        <div className="glass-effect p-8 sm:p-12 rounded-3xl max-w-lg w-full shadow-lg border border-card-border flex flex-col items-center">
          <div className="flex justify-center mb-6 text-accent-primary">
            <div className="relative">
              <Cpu className="h-24 w-24 opacity-20" />
              <AlertCircle className="h-10 w-10 absolute bottom-0 right-0 text-accent-secondary bg-background rounded-full" />
            </div>
          </div>
          
          <h1 className="text-6xl font-extrabold tracking-tight text-foreground mb-2">404</h1>
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">Page Not Found</h2>
          <p className="text-text-muted mb-8 text-sm leading-relaxed max-w-xs">
            Oops! It seems this smart gadget is missing from our inventory. The page you're looking for doesn't exist or has been moved.
          </p>
          
          <Link
            href="/"
            className="inline-flex justify-center items-center gap-2 rounded-lg bg-accent-primary px-6 py-3 text-sm font-semibold text-white hover:bg-accent-primary-hover shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all w-full sm:w-auto"
          >
            <Home className="h-4 w-4" />
            Return to Home
          </Link>
        </div>
      </div>
    </PageContainer>
  );
}

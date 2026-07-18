import React from 'react';

/**
 * PageContainer — provides the standard max-width + padding that the old
 * root layout used to apply globally. Use on every non-landing-page page
 * to maintain consistent spacing.
 */
export default function PageContainer({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 ${className}`}>
      {children}
    </div>
  );
}

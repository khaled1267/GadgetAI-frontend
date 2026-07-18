'use client';

import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';


export default function QueryProvider({ children }: { children: React.ReactNode }) {
  // Use useState to prevent re-creation of QueryClient on state changes
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute stale time
            refetchOnWindowFocus: false, // Prevent aggressive refetching on click focus
            retry: 1, // Limit retries to prevent spamming server
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}

    </QueryClientProvider>
  );
}

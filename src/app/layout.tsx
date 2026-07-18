import type { Metadata } from 'next';
import './globals.css';
import QueryProvider from '@/providers/QueryProvider';
import GoogleProvider from '@/providers/GoogleProvider';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import ChatWidget from '@/components/chat/ChatWidget';

export const metadata: Metadata = {
  title: 'AI Smart Gadget Marketplace',
  description: 'Trade, explore, and search smart AI gadgets with the help of our intelligent Shopping Assistant.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full bg-background text-foreground flex flex-col antialiased">
        <GoogleProvider>
          <QueryProvider>
            <AuthProvider>
              <Navbar />
              <main className="flex-1 w-full">
                {children}
              </main>
              <Footer />
              {/* AI Chat Assistant — available on every page */}
              <ChatWidget />
            </AuthProvider>
          </QueryProvider>
        </GoogleProvider>
      </body>
    </html>
  );
}


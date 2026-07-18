'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Cpu, Menu, X, LogOut, PlusCircle, Settings, User } from 'lucide-react';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Explore', href: '/explore' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="glass-nav sticky top-0 z-50 w-full transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-accent-primary">
              <Cpu className="h-6 w-6 animate-pulse" />
              <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                GadgetAI
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-accent-primary ${
                    isActive(item.href) ? 'text-accent-primary' : 'text-text-muted'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Authenticated / CTA Section (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link
                  href="/add-gadget"
                  className="flex items-center gap-1.5 rounded-full bg-accent-primary/10 px-4 py-1.5 text-xs font-semibold text-accent-primary hover:bg-accent-primary/20 transition-all"
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  List Gadget
                </Link>
                <Link
                  href="/manage-gadgets"
                  className="flex items-center gap-1 text-text-muted hover:text-foreground transition-all"
                  title="Manage Listings"
                >
                  <Settings className="h-4 w-4" />
                </Link>
                <div className="flex items-center gap-2 border-l border-card-border pl-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-primary text-white font-bold text-sm">
                      {user?.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-xs font-medium max-w-[100px] truncate">{user?.name}</span>
                  </div>
                  <button
                    onClick={() => logout()}
                    className="ml-2 text-text-muted hover:text-red-500 transition-colors"
                    title="Logout"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="text-sm font-medium text-text-muted hover:text-foreground transition-colors">
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="rounded-full bg-accent-primary px-5 py-2 text-xs font-semibold text-white hover:bg-accent-primary-hover shadow-sm transition-all duration-300"
                >
                  Create Account
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-text-muted hover:bg-card-border hover:text-foreground focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="md:hidden glass-effect animate-in fade-in slide-in-from-top-5 duration-200 border-b border-card-border">
          <div className="space-y-1 px-2 pb-3 pt-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-md px-3 py-2 text-base font-medium transition-colors ${
                  isActive(item.href) ? 'bg-accent-primary/10 text-accent-primary' : 'text-text-muted hover:bg-card-border'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {isAuthenticated ? (
              <>
                <Link
                  href="/add-gadget"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-text-muted hover:bg-card-border"
                >
                  <PlusCircle className="h-5 w-5 text-accent-primary" />
                  List New Gadget
                </Link>
                <Link
                  href="/manage-gadgets"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-text-muted hover:bg-card-border"
                >
                  <Settings className="h-5 w-5" />
                  Manage Listings
                </Link>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    logout();
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-red-500 hover:bg-card-border text-left"
                >
                  <LogOut className="h-5 w-5" />
                  Log Out
                </button>
              </>
            ) : (
              <div className="mt-4 border-t border-card-border pt-4 px-3 flex flex-col gap-2">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex justify-center rounded-md border border-card-border py-2 text-sm font-medium text-text-muted hover:bg-card-border"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="flex justify-center rounded-md bg-accent-primary py-2 text-sm font-semibold text-white hover:bg-accent-primary-hover"
                >
                  Create Account
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

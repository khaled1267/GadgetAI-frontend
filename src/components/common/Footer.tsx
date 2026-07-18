import React from 'react';
import Link from 'next/link';
import { Cpu, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-card-border bg-card-bg/30 mt-auto py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Pitch */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold text-accent-primary">
              <Cpu className="h-5 w-5" />
              <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                GadgetAI
              </span>
            </Link>
            <p className="text-xs text-text-muted leading-relaxed">
              Discover, compare, and trade premium smart gadgets powered by artificial intelligence capabilities. Assisted shopping made smart.
            </p>
            <div className="flex space-x-3 text-text-muted">
              <a href="#" className="hover:text-accent-primary transition-colors">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-accent-primary transition-colors">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              </a>
              <a href="#" className="hover:text-accent-primary transition-colors">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-xs text-text-muted">
              <li><Link href="/" className="hover:text-accent-primary transition-colors">Home</Link></li>
              <li><Link href="/explore" className="hover:text-accent-primary transition-colors">Explore Marketplace</Link></li>
              <li><Link href="/about" className="hover:text-accent-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-accent-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Popular Categories</h3>
            <ul className="space-y-2 text-xs text-text-muted">
              <li><Link href="/explore?category=Smart%20Home" className="hover:text-accent-primary transition-colors">Smart Home</Link></li>
              <li><Link href="/explore?category=Wearables" className="hover:text-accent-primary transition-colors">Wearables</Link></li>
              <li><Link href="/explore?category=AI%20Assistants" className="hover:text-accent-primary transition-colors">AI Assistants</Link></li>
              <li><Link href="/explore?category=Security" className="hover:text-accent-primary transition-colors">Security Systems</Link></li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Get In Touch</h3>
            <ul className="space-y-2 text-xs text-text-muted">
              <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-accent-primary" /> 100 AI Blvd, Silicon Valley</li>
              <li className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-accent-primary" /> +1 (555) 019-2834</li>
              <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-accent-primary" /> support@gadgetai.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-card-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-text-muted">
          <p>© {new Date().getFullYear()} GadgetAI Marketplace. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

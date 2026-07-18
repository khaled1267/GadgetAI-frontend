'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle, Sparkles, ArrowRight } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section id="newsletter" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.3) 0%, transparent 70%)' }} />

      <div className="max-w-2xl mx-auto relative">
        <motion.div
          className="relative rounded-3xl p-10 sm:p-14 border text-center overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(11,15,25,0.9) 50%, rgba(6,182,212,0.06) 100%)',
            borderColor: 'rgba(129,140,248,0.2)',
            backdropFilter: 'blur(20px)',
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          {/* Decorative inner glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(129,140,248,0.5), transparent)' }} />

          {/* Icon */}
          <motion.div
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6"
            style={{ background: 'rgba(99,102,241,0.15)' }}
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Mail className="h-7 w-7 text-indigo-400" />
          </motion.div>

          {/* Header */}
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5 text-xs font-semibold text-indigo-400 border border-indigo-500/25"
            style={{ background: 'rgba(99,102,241,0.08)' }}>
            <Sparkles className="h-3.5 w-3.5" />
            Stay in the Loop
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Get AI Gadget Drops First
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-md mx-auto">
            Subscribe to our weekly AI digest — new gadget arrivals, exclusive deals, and personalized recommendations delivered straight to your inbox.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="relative flex-1">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  id="newsletter-email-input"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-3.5 rounded-full text-sm text-white placeholder-slate-500 border outline-none focus:border-indigo-400 transition-colors"
                  style={{
                    background: 'rgba(15,23,42,0.8)',
                    borderColor: error ? 'rgba(239,68,68,0.5)' : 'rgba(51,65,85,0.8)',
                  }}
                />
              </div>
              <motion.button
                id="newsletter-submit-btn"
                type="submit"
                className="flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 hover:shadow-lg hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                  boxShadow: '0 0 20px rgba(99,102,241,0.3)',
                }}
                whileTap={{ scale: 0.97 }}
              >
                Subscribe <ArrowRight className="h-4 w-4" />
              </motion.button>
            </form>
          ) : (
            <motion.div
              className="flex flex-col items-center gap-3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/20">
                <CheckCircle className="h-6 w-6 text-emerald-400" />
              </div>
              <p className="text-white font-semibold">You&apos;re subscribed!</p>
              <p className="text-slate-400 text-sm">
                Welcome to the GadgetAI community. Your first digest arrives this Friday.
              </p>
            </motion.div>
          )}

          {error && (
            <p className="text-red-400 text-xs mt-2">{error}</p>
          )}

          <p className="text-slate-600 text-xs mt-5">
            No spam. Unsubscribe at any time. We respect your privacy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

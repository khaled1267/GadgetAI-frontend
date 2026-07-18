'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Cpu, Zap } from 'lucide-react';

export default function FinalCTASection() {
  return (
    <section id="final-cta" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Animated background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 right-0 bottom-0"
          style={{
            background: 'linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(6,182,212,0.04) 50%, rgba(52,211,153,0.06) 100%)',
          }}
        />
        <motion.div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 65%)' }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Top border glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)' }} />

      <div className="max-w-4xl mx-auto relative text-center">
        {/* Floating tech icons */}
        <div className="flex justify-center gap-4 mb-8">
          {[Cpu, Zap, Sparkles].map((Icon, i) => (
            <motion.div
              key={i}
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(129,140,248,0.2)' }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5, delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Icon className="h-5 w-5 text-indigo-400" />
            </motion.div>
          ))}
        </div>

        {/* Headline */}
        <motion.h2
          className="text-3xl sm:text-5xl font-extrabold text-white mb-5 leading-tight"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Ready to Find Your{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #818cf8 0%, #38bdf8 50%, #34d399 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Perfect Smart Gadget?
          </span>
        </motion.h2>

        <motion.p
          className="text-slate-400 text-base sm:text-lg leading-relaxed mb-10 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Join 84,000+ tech enthusiasts who use GadgetAI to discover, compare, and buy the most advanced smart gadgets on the planet.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link
            href="/explore"
            id="final-cta-explore-btn"
            className="group flex items-center justify-center gap-2 rounded-full px-10 py-4 text-sm font-bold text-white transition-all duration-300 hover:shadow-2xl hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
              boxShadow: '0 0 40px rgba(99,102,241,0.35)',
            }}
          >
            Start Exploring
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/register"
            id="final-cta-signup-btn"
            className="flex items-center justify-center gap-2 rounded-full border border-slate-600 px-10 py-4 text-sm font-bold text-slate-200 transition-all duration-300 hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-white"
          >
            Create Free Account
          </Link>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          className="flex flex-wrap justify-center gap-6 mt-10 text-xs text-slate-600"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {['No credit card required', 'Free to browse', '2,500+ gadgets listed', 'Cancel anytime'].map((t, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className="w-1 h-1 rounded-full bg-emerald-500" />
              <span>{t}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

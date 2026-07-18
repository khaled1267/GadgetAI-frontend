'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Clock, HeartHandshake } from 'lucide-react';

const features = [
  {
    id: 1,
    icon: Zap,
    title: 'Lightning-Fast AI Search',
    description:
      'Find your perfect gadget in seconds. Our AI-indexed database returns semantic results instantly, even across thousands of listings.',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.12)',
    border: 'rgba(245,158,11,0.2)',
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: 'Verified Seller Network',
    description:
      'Every seller is authenticated and every listing is structurally validated with JSON specs mapping performance metrics and credentials.',
    color: '#34d399',
    glow: 'rgba(52,211,153,0.12)',
    border: 'rgba(52,211,153,0.2)',
  },
  {
    id: 3,
    icon: Clock,
    title: '24/7 AI Support',
    description:
      'Our Gemini-powered shopping assistant is always online. Get instant answers about specs, pricing, compatibility, and availability.',
    color: '#818cf8',
    glow: 'rgba(129,140,248,0.12)',
    border: 'rgba(129,140,248,0.2)',
  },
  {
    id: 4,
    icon: HeartHandshake,
    title: 'Personalized Experience',
    description:
      'The more you explore, the smarter GadgetAI gets. Our adaptive engine remembers your preferences and evolves with your taste.',
    color: '#f472b6',
    glow: 'rgba(244,114,182,0.12)',
    border: 'rgba(244,114,182,0.2)',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-xs font-semibold text-amber-400 border border-amber-500/25"
            style={{ background: 'rgba(245,158,11,0.08)' }}>
            Our Advantage
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Why Choose GadgetAI?
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            We go beyond a typical marketplace — combining AI intelligence with a curated, trustworthy shopping experience.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.id}
              className="relative group flex gap-5 rounded-2xl p-7 border overflow-hidden transition-all duration-300"
              style={{
                background: 'rgba(11,15,25,0.7)',
                borderColor: feature.border,
                backdropFilter: 'blur(16px)',
              }}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -3 }}
            >
              {/* Glow */}
              <div
                className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-30 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle, ${feature.glow} 0%, transparent 70%)` }}
              />

              {/* Icon */}
              <div
                className="relative w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{ background: feature.glow }}
              >
                <feature.icon className="h-6 w-6" style={{ color: feature.color }} />
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="text-white font-bold text-base mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </div>

              {/* Bottom border glow */}
              <div
                className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

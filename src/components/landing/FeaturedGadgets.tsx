'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Cpu, ArrowRight } from 'lucide-react';

const gadgets = [
  {
    id: 1,
    name: 'NeuralSync AirPods Elite',
    brand: 'SoundAI',
    category: 'Audio Devices',
    price: 349,
    rating: 4.9,
    reviews: 1284,
    badge: 'Best Seller',
    badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    aiFeatures: ['Adaptive Noise Cancellation', 'Voice AI', 'Spatial Audio'],
    emoji: '🎧',
    gradient: 'from-violet-600/20 via-purple-600/10 to-transparent',
    accent: 'violet',
  },
  {
    id: 2,
    name: 'QuantumWatch Series 9',
    brand: 'TechWear',
    category: 'Smart Watches',
    price: 599,
    rating: 4.8,
    reviews: 876,
    badge: 'AI Powered',
    badgeColor: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
    aiFeatures: ['Health Prediction AI', 'Sleep Analysis', 'Fitness Coach'],
    emoji: '⌚',
    gradient: 'from-cyan-600/20 via-blue-600/10 to-transparent',
    accent: 'cyan',
  },
  {
    id: 3,
    name: 'HoloDesk Ultra Laptop',
    brand: 'CognitiveTech',
    category: 'Laptops',
    price: 2499,
    rating: 4.7,
    reviews: 543,
    badge: 'Top Rated',
    badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    aiFeatures: ['Neural Processing Unit', 'AI Code Assistant', 'Smart Battery'],
    emoji: '💻',
    gradient: 'from-emerald-600/20 via-teal-600/10 to-transparent',
    accent: 'emerald',
  },
  {
    id: 4,
    name: 'VisionPhone 15 Ultra',
    brand: 'Nexus AI',
    category: 'Smartphones',
    price: 1199,
    rating: 4.9,
    reviews: 2341,
    badge: 'New Arrival',
    badgeColor: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    aiFeatures: ['Camera AI Pro', 'Predictive Typing', 'AI Security'],
    emoji: '📱',
    gradient: 'from-rose-600/20 via-orange-600/10 to-transparent',
    accent: 'rose',
  },
];

const accentColors: Record<string, string> = {
  violet: 'rgba(139,92,246,0.3)',
  cyan: 'rgba(6,182,212,0.3)',
  emerald: 'rgba(16,185,129,0.3)',
  rose: 'rgba(244,63,94,0.3)',
};

const accentBorders: Record<string, string> = {
  violet: 'rgba(139,92,246,0.25)',
  cyan: 'rgba(6,182,212,0.25)',
  emerald: 'rgba(16,185,129,0.25)',
  rose: 'rgba(244,63,94,0.25)',
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
} as const;

export default function FeaturedGadgets() {
  return (
    <section id="featured-gadgets" className="py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-xs font-semibold text-indigo-400 border border-indigo-500/25"
            style={{ background: 'rgba(99,102,241,0.08)' }}>
            <Cpu className="h-3.5 w-3.5" />
            Curated by AI
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Featured Smart Gadgets
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Hand-picked by our AI recommendation engine based on performance, innovation, and user satisfaction scores.
          </p>
        </motion.div>

        {/* Gadget Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {gadgets.map((gadget) => (
            <motion.div
              key={gadget.id}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className="relative group flex flex-col rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer"
              style={{
                background: 'rgba(15,23,42,0.7)',
                backdropFilter: 'blur(16px)',
                borderColor: accentBorders[gadget.accent],
              }}
            >
              {/* Gradient top */}
              <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${gadget.gradient} pointer-events-none`} />

              {/* Badge */}
              <div className="relative px-5 pt-5 pb-2 flex justify-between items-start">
                <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold border ${gadget.badgeColor}`}>
                  {gadget.badge}
                </span>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: accentColors[gadget.accent] }}
                >
                  <Cpu className="h-5 w-5 text-white/70" />
                </div>
              </div>

              {/* Emoji Icon */}
              <div className="relative px-5 py-4 text-5xl">{gadget.emoji}</div>

              {/* Info */}
              <div className="relative px-5 pb-5 flex-1 flex flex-col">
                <p className="text-slate-500 text-[10px] uppercase tracking-widest font-medium mb-1">{gadget.brand} · {gadget.category}</p>
                <h3 className="text-white font-bold text-base leading-snug mb-2">{gadget.name}</h3>

                {/* Rating */}
                <div className="flex items-center gap-1.5 mb-3">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < Math.floor(gadget.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'}`}
                      />
                    ))}
                  </div>
                  <span className="text-slate-400 text-xs">{gadget.rating} ({gadget.reviews.toLocaleString()})</span>
                </div>

                {/* AI Features */}
                <div className="flex flex-col gap-1 mb-4">
                  {gadget.aiFeatures.map((f, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <div
                        className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: accentColors[gadget.accent].replace('0.3', '0.8') }}
                      />
                      <span className="text-slate-400 text-[10px]">{f}</span>
                    </div>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <p className="text-white font-extrabold text-xl">${gadget.price.toLocaleString()}</p>
                    <p className="text-slate-500 text-[10px]">Free AI Support</p>
                  </div>
                  <Link
                    href={`/explore`}
                    className="flex items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:scale-105"
                    style={{
                      background: `linear-gradient(135deg, ${accentColors[gadget.accent].replace('0.3', '0.7')}, ${accentColors[gadget.accent].replace('0.3', '0.4')})`,
                      border: `1px solid ${accentBorders[gadget.accent]}`,
                    }}
                  >
                    View <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"
                style={{ boxShadow: `inset 0 0 40px ${accentColors[gadget.accent].replace('0.3', '0.08')}` }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* View All */}
        <motion.div
          className="flex justify-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Link
            href="/explore"
            id="view-all-gadgets-btn"
            className="flex items-center gap-2 rounded-full border border-indigo-500/30 px-7 py-3 text-sm font-semibold text-indigo-300 transition-all duration-300 hover:bg-indigo-500/10 hover:border-indigo-400/50"
          >
            View All Gadgets <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

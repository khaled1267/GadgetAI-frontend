'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Smartphone, Monitor, Watch, Headphones, Home, ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Smartphones',
    icon: Smartphone,
    count: '480+',
    description: 'AI-powered flagship & mid-range phones',
    href: '/explore?category=Smartphones',
    color: '#f97316',
    glow: 'rgba(249,115,22,0.15)',
    border: 'rgba(249,115,22,0.25)',
    hoverBg: 'rgba(249,115,22,0.08)',
  },
  {
    id: 2,
    name: 'Laptops',
    icon: Monitor,
    count: '320+',
    description: 'Neural compute laptops & ultrabooks',
    href: '/explore?category=Laptops',
    color: '#818cf8',
    glow: 'rgba(129,140,248,0.15)',
    border: 'rgba(129,140,248,0.25)',
    hoverBg: 'rgba(129,140,248,0.08)',
  },
  {
    id: 3,
    name: 'Smart Watches',
    icon: Watch,
    count: '190+',
    description: 'Health-tracking AI wearables',
    href: '/explore?category=Smart+Watches',
    color: '#34d399',
    glow: 'rgba(52,211,153,0.15)',
    border: 'rgba(52,211,153,0.25)',
    hoverBg: 'rgba(52,211,153,0.08)',
  },
  {
    id: 4,
    name: 'Audio Devices',
    icon: Headphones,
    count: '250+',
    description: 'Spatial audio & adaptive ANC headphones',
    href: '/explore?category=Audio+Devices',
    color: '#a78bfa',
    glow: 'rgba(167,139,250,0.15)',
    border: 'rgba(167,139,250,0.25)',
    hoverBg: 'rgba(167,139,250,0.08)',
  },
  {
    id: 5,
    name: 'Smart Home',
    icon: Home,
    count: '375+',
    description: 'Connected home automation systems',
    href: '/explore?category=Smart+Home',
    color: '#38bdf8',
    glow: 'rgba(56,189,248,0.15)',
    border: 'rgba(56,189,248,0.25)',
    hoverBg: 'rgba(56,189,248,0.08)',
  },
];

export default function CategoriesSection() {
  return (
    <section id="categories" className="py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-xs font-semibold text-indigo-400 border border-indigo-500/25"
            style={{ background: 'rgba(99,102,241,0.08)' }}>
            Browse by Category
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Shop Smart Categories
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
            Explore curated collections of AI-enhanced gadgets across the hottest tech categories.
          </p>
        </motion.div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <Link
                href={cat.href}
                id={`category-${cat.name.toLowerCase().replace(/\s+/g, '-')}-link`}
                className="group relative flex flex-col items-center text-center p-6 rounded-2xl border transition-all duration-300 h-full"
                style={{
                  background: 'rgba(11,15,25,0.7)',
                  borderColor: cat.border,
                  backdropFilter: 'blur(16px)',
                }}
              >
                {/* Hover background */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: cat.hoverBg }}
                />

                {/* Icon */}
                <div
                  className="relative w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: cat.glow }}
                >
                  <cat.icon className="h-7 w-7" style={{ color: cat.color }} />
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ boxShadow: `0 0 20px ${cat.glow}` }}
                  />
                </div>

                {/* Count */}
                <span
                  className="relative text-xs font-bold rounded-full px-2.5 py-0.5 mb-2"
                  style={{ color: cat.color, background: cat.glow }}
                >
                  {cat.count} gadgets
                </span>

                {/* Name */}
                <h3 className="relative text-white font-bold text-sm mb-1">{cat.name}</h3>
                <p className="relative text-slate-500 text-[11px] leading-relaxed mb-3">{cat.description}</p>

                {/* Arrow */}
                <div className="relative flex items-center gap-1 text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                  style={{ color: cat.color }}>
                  Explore <ArrowRight className="h-3 w-3" />
                </div>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-4 right-4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${cat.color}, transparent)` }}
                />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Total count */}
        <motion.p
          className="text-center text-slate-500 text-sm mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          Over <span className="text-indigo-400 font-semibold">1,600+</span> AI-powered gadgets across all categories
        </motion.p>
      </div>
    </section>
  );
}

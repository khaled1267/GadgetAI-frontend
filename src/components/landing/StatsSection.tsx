'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Package, Users, Sparkles, ThumbsUp } from 'lucide-react';

const stats = [
  {
    id: 1,
    icon: Package,
    value: 2547,
    suffix: '+',
    label: 'Total Gadgets',
    description: 'Active listings across all categories',
    color: '#818cf8',
    glow: 'rgba(129,140,248,0.12)',
  },
  {
    id: 2,
    icon: Users,
    value: 84000,
    suffix: '+',
    label: 'Active Users',
    description: 'Shoppers using GadgetAI daily',
    color: '#38bdf8',
    glow: 'rgba(56,189,248,0.12)',
  },
  {
    id: 3,
    icon: Sparkles,
    value: 18,
    suffix: 'M+',
    label: 'Recommendations Generated',
    description: 'AI-powered matches made to date',
    color: '#34d399',
    glow: 'rgba(52,211,153,0.12)',
  },
  {
    id: 4,
    icon: ThumbsUp,
    value: 97,
    suffix: '%',
    label: 'User Satisfaction',
    description: 'Shoppers would recommend GadgetAI',
    color: '#fb923c',
    glow: 'rgba(251,146,60,0.12)',
  },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const steps = 50;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  const formatted =
    target >= 1000
      ? count >= 1000
        ? `${Math.floor(count / 1000)}k`
        : count.toString()
      : count.toString();

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {inView ? suffix : ''}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section id="statistics" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(99,102,241,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-xs font-semibold text-emerald-400 border border-emerald-500/25"
            style={{ background: 'rgba(52,211,153,0.08)' }}>
            <Sparkles className="h-3.5 w-3.5" />
            Platform at a Glance
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Trusted by Thousands of Tech Enthusiasts
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Real numbers that reflect our growing community of smart gadget lovers.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.id}
              className="relative group rounded-2xl p-7 border overflow-hidden transition-all duration-300"
              style={{
                background: 'rgba(11,15,25,0.75)',
                borderColor: `${stat.color}25`,
                backdropFilter: 'blur(16px)',
              }}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              {/* Background glow */}
              <div
                className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-40 pointer-events-none"
                style={{ background: `radial-gradient(circle, ${stat.glow} 0%, transparent 70%)` }}
              />

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: stat.glow }}
              >
                <stat.icon className="h-6 w-6" style={{ color: stat.color }} />
              </div>

              {/* Number */}
              <div
                className="text-4xl font-extrabold mb-1.5"
                style={{ color: stat.color }}
              >
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>

              {/* Label */}
              <p className="text-white font-semibold text-sm mb-1">{stat.label}</p>
              <p className="text-slate-500 text-xs leading-relaxed">{stat.description}</p>

              {/* Bottom border glow */}
              <div
                className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

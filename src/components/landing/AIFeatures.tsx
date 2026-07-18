'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, MessageSquare, GitCompare, Zap, Target, Sparkles } from 'lucide-react';

const aiFeatures = [
  {
    id: 1,
    icon: Brain,
    title: 'AI Recommendation Engine',
    description:
      'Our semantic embedding algorithm analyzes your browsing patterns, preferences, and budget to surface gadgets you\'ll love — before you even search for them.',
    highlights: ['Personalized for you', 'Updates in real-time', 'Semantic matching'],
    color: '#818cf8',
    glow: 'rgba(129,140,248,0.15)',
    border: 'rgba(129,140,248,0.2)',
    tag: 'Core AI',
  },
  {
    id: 2,
    icon: MessageSquare,
    title: 'AI Shopping Assistant',
    description:
      'Chat naturally with Gemini-powered AI to filter thousands of gadgets by specs, budget, brand, and compatibility. It understands context and refines results dynamically.',
    highlights: ['Natural language search', 'Context-aware', 'Powered by Gemini'],
    color: '#38bdf8',
    glow: 'rgba(56,189,248,0.15)',
    border: 'rgba(56,189,248,0.2)',
    tag: 'Conversational AI',
  },
  {
    id: 3,
    icon: GitCompare,
    title: 'AI Gadget Comparison',
    description:
      'Let AI compare multiple gadgets side-by-side across performance, value, longevity, and AI capabilities. Get a clear winner recommendation tailored to your use case.',
    highlights: ['Side-by-side analysis', 'Value scoring', 'Use-case matching'],
    color: '#34d399',
    glow: 'rgba(52,211,153,0.15)',
    border: 'rgba(52,211,153,0.2)',
    tag: 'Smart Compare',
  },
];

const miniStats = [
  { icon: Zap, label: 'Avg. Match Accuracy', value: '97.3%' },
  { icon: Target, label: 'Recommendation Clicks', value: '4.2M+' },
  { icon: Sparkles, label: 'AI Queries Handled', value: '18M+' },
];

export default function AIFeatures() {
  return (
    <section id="ai-features" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)' }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)' }} />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-xs font-semibold text-cyan-400 border border-cyan-500/25"
            style={{ background: 'rgba(6,182,212,0.08)' }}>
            <Brain className="h-3.5 w-3.5" />
            Intelligence Built In
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            AI Features That Set Us Apart
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Three powerful AI systems working together to make gadget discovery effortless, accurate, and personalized.
          </p>
        </motion.div>

        {/* Mini Stats Bar */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {miniStats.map((s, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-2xl p-4 border"
              style={{
                background: 'rgba(15,23,42,0.6)',
                borderColor: 'rgba(99,102,241,0.15)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(99,102,241,0.12)' }}>
                <s.icon className="h-4 w-4 text-indigo-400" />
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-none">{s.value}</p>
                <p className="text-slate-500 text-xs mt-0.5">{s.label}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {aiFeatures.map((feature, i) => (
            <motion.div
              key={feature.id}
              className="relative group rounded-2xl p-7 border flex flex-col gap-5 overflow-hidden transition-all duration-300"
              style={{
                background: 'rgba(11,15,25,0.8)',
                borderColor: feature.border,
                backdropFilter: 'blur(16px)',
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              whileHover={{ y: -4 }}
            >
              {/* Glow top-left corner */}
              <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full opacity-30 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle, ${feature.glow} 0%, transparent 70%)` }} />

              {/* Tag */}
              <div className="flex items-center justify-between">
                <span
                  className="text-[10px] font-semibold uppercase tracking-widest rounded-full px-2.5 py-1 border"
                  style={{ color: feature.color, borderColor: feature.border, background: feature.glow }}
                >
                  {feature.tag}
                </span>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: feature.glow }}
                >
                  <feature.icon className="h-5 w-5" style={{ color: feature.color }} />
                </div>
              </div>

              {/* Title */}
              <h3 className="text-white font-bold text-lg leading-snug">{feature.title}</h3>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed flex-1">{feature.description}</p>

              {/* Highlights */}
              <div className="flex flex-col gap-2 pt-2 border-t" style={{ borderColor: feature.border }}>
                {feature.highlights.map((h, j) => (
                  <div key={j} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: feature.color }} />
                    <span className="text-slate-300 text-xs">{h}</span>
                  </div>
                ))}
              </div>

              {/* Bottom border glow on hover */}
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

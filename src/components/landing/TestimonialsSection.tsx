'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Tech Blogger & Reviewer',
    company: 'TechPulse Media',
    avatar: '👩‍💻',
    rating: 5,
    quote:
      "GadgetAI completely changed how I discover new tech. The AI recommendation engine surfaced the QuantumWatch X before it even hit mainstream reviews. The semantic search is genuinely impressive — it understood exactly what I meant by 'laptop for creative AI work under $2k'.",
    verified: true,
    accentColor: '#818cf8',
  },
  {
    id: 2,
    name: 'Marcus Johnson',
    role: 'Senior Software Engineer',
    company: 'Nexus Systems',
    avatar: '👨‍🔬',
    rating: 5,
    quote:
      "As someone who evaluates gadgets professionally, the AI comparison tool is a game-changer. It doesn't just show specs side-by-side — it actually reasons about which device fits my use case. The AI Shopping Assistant answered my technical questions better than most human support agents.",
    verified: true,
    accentColor: '#38bdf8',
  },
  {
    id: 3,
    name: 'Priya Nair',
    role: 'Product Designer',
    company: 'DesignForward Studio',
    avatar: '👩‍🎨',
    rating: 5,
    quote:
      "I was overwhelmed choosing smart home devices for our new apartment. GadgetAI's assistant asked me the right questions, understood my budget and aesthetic preferences, and had everything shortlisted in minutes. Ordered three items and every single one exceeded expectations.",
    verified: true,
    accentColor: '#34d399',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(56,189,248,0.04) 0%, transparent 70%)',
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
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-xs font-semibold text-pink-400 border border-pink-500/25"
            style={{ background: 'rgba(244,114,182,0.08)' }}>
            Real Reviews
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            What Our Community Says
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Thousands of tech enthusiasts trust GadgetAI to find their next favorite smart device.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              className="relative group flex flex-col rounded-2xl p-7 border overflow-hidden"
              style={{
                background: 'rgba(11,15,25,0.75)',
                borderColor: `${testimonial.accentColor}25`,
                backdropFilter: 'blur(16px)',
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.15 }}
              whileHover={{ y: -4 }}
            >
              {/* Background glow */}
              <div
                className="absolute -top-16 -left-16 w-48 h-48 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle, ${testimonial.accentColor}30 0%, transparent 70%)` }}
              />

              {/* Quote icon */}
              <div className="relative mb-4">
                <Quote className="h-8 w-8 opacity-20" style={{ color: testimonial.accentColor }} />
              </div>

              {/* Star Rating */}
              <div className="relative flex gap-0.5 mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Quote text */}
              <p className="relative text-slate-300 text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="relative flex items-center gap-3 pt-5 border-t" style={{ borderColor: `${testimonial.accentColor}20` }}>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: `${testimonial.accentColor}20` }}
                >
                  {testimonial.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-white font-semibold text-sm truncate">{testimonial.name}</p>
                    {testimonial.verified && (
                      <span className="flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] text-white"
                        style={{ background: testimonial.accentColor }}>
                        ✓
                      </span>
                    )}
                  </div>
                  <p className="text-slate-500 text-xs truncate">{testimonial.role} · {testimonial.company}</p>
                </div>
              </div>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${testimonial.accentColor}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>

        {/* Summary trust bar */}
        <motion.div
          className="flex flex-wrap justify-center gap-8 mt-14 pt-12 border-t border-slate-800"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {[
            { value: '4.9/5', label: 'Average Rating', color: '#f59e0b' },
            { value: '12,400+', label: 'Verified Reviews', color: '#818cf8' },
            { value: '97%', label: 'Would Recommend', color: '#34d399' },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <p className="text-2xl font-extrabold mb-1" style={{ color: item.color }}>{item.value}</p>
              <p className="text-slate-500 text-xs">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

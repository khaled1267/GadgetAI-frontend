'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Cpu, Sparkles, RefreshCw, Zap } from 'lucide-react';
import { useRecommendations } from '@/hooks/useRecommendations';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
} as const;

export default function AIRecommendations() {
  const { data, isLoading, error, refetch } = useRecommendations();

  if (isLoading) {
    return (
      <section className="py-20 px-4 sm:px-6 relative overflow-hidden bg-background">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center space-y-4 animate-pulse">
            <div className="h-6 w-32 bg-card-border/50 rounded mx-auto" />
            <div className="h-10 w-64 bg-card-border/50 rounded mx-auto" />
            <div className="h-4 w-96 bg-card-border/50 rounded mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-effect rounded-2xl h-96 animate-pulse bg-card-bg/50" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 px-4 sm:px-6 relative overflow-hidden bg-background">
        <div className="max-w-3xl mx-auto text-center py-12 glass-effect rounded-3xl border border-red-500/25 space-y-4">
          <p className="text-red-400 font-medium">Failed to load AI Recommendations.</p>
          <button
            onClick={() => refetch()}
            className="inline-flex items-center gap-1.5 text-xs bg-accent-primary hover:bg-accent-primary-hover text-white px-4 py-2 rounded-lg transition-colors"
          >
            <RefreshCw className="h-3 w-3" /> Retry Recommendation Engine
          </button>
        </div>
      </section>
    );
  }

  const gadgets = data?.data?.gadgets || [];
  const explanation = data?.data?.explanation || '';

  if (gadgets.length === 0) {
    return null;
  }

  return (
    <section className="py-24 px-4 sm:px-6 relative overflow-hidden bg-background border-t border-card-border/50">
      {/* Background ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(99,102,241,0.04) 0%, transparent 80%)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-xs font-semibold text-accent-secondary border border-accent-secondary/20"
            style={{ background: 'rgba(168,85,247,0.08)' }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            AI Curated Picks
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            AI Personalized Recommendations
          </h2>

          {/* AI Explanation Banner */}
          {explanation && (
            <div className="max-w-3xl mx-auto glass-effect rounded-2xl p-5 border border-accent-secondary/10 bg-accent-secondary/5 text-slate-300 text-sm leading-relaxed text-center font-medium italic">
              "{explanation}"
            </div>
          )}
        </div>

        {/* Gadget Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {gadgets.map((gadget: any) => (
            <motion.div
              key={gadget._id}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className="relative group flex flex-col rounded-2xl overflow-hidden border border-card-border/60 transition-all duration-300"
              style={{
                background: 'rgba(15,23,42,0.7)',
                backdropFilter: 'blur(16px)',
              }}
            >
              <Link href={`/gadgets/${gadget._id}`} className="flex flex-col h-full">
                {/* Image section */}
                <div className="aspect-video bg-card-border overflow-hidden relative">
                  {gadget.imageUrl ? (
                    <img
                      src={gadget.imageUrl}
                      alt={gadget.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-tr from-card-bg to-card-border flex items-center justify-center">
                      <Cpu className="h-10 w-10 text-accent-secondary/30 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  )}
                  <span className="absolute top-3 left-3 text-[10px] font-semibold bg-accent-secondary/15 text-accent-secondary px-2.5 py-0.5 rounded-full backdrop-blur-md border border-accent-secondary/20">
                    {gadget.category}
                  </span>
                </div>

                {/* Content section */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider">
                        {gadget.brand}
                      </span>
                      <div className="flex items-center gap-1 text-[10px] text-yellow-500 font-semibold">
                        <Star className="h-3 w-3 fill-current" />
                        {gadget.rating > 0 ? gadget.rating.toFixed(1) : 'New'}
                      </div>
                    </div>
                    <h3 className="font-bold text-base text-white group-hover:text-accent-secondary transition-colors line-clamp-1">
                      {gadget.title}
                    </h3>
                    <p className="text-xs text-text-muted mt-2 line-clamp-2 leading-relaxed">
                      {gadget.description}
                    </p>

                    {gadget.aiFeatures && gadget.aiFeatures.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3.5">
                        {gadget.aiFeatures.slice(0, 3).map((feat: string) => (
                          <span
                            key={feat}
                            className="text-[9px] bg-accent-secondary/10 text-accent-secondary px-2 py-0.5 rounded-md font-medium border border-accent-secondary/5"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-card-border/50 pt-4">
                    <span className="font-extrabold text-base text-white">${gadget.price.toFixed(2)}</span>
                    <span className="inline-flex items-center gap-1 text-xs text-accent-secondary font-bold group-hover:underline">
                      <Zap className="h-3.5 w-3.5" /> Specs & Details
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

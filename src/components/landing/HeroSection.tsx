'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ChevronDown, Cpu, Wifi, Battery, Shield } from 'lucide-react';

const floatingCards = [
  {
    id: 1,
    name: 'Neural Buds Pro',
    category: 'Audio',
    price: '$349',
    rating: 4.9,
    icon: '🎧',
    color: 'from-violet-500/20 to-purple-600/20',
    border: 'border-violet-500/30',
    delay: 0,
    position: 'top-[8%] left-[3%]',
  },
  {
    id: 2,
    name: 'QuantumWatch X',
    category: 'Wearable',
    price: '$599',
    rating: 4.8,
    icon: '⌚',
    color: 'from-cyan-500/20 to-blue-600/20',
    border: 'border-cyan-500/30',
    delay: 0.3,
    position: 'top-[5%] right-[4%]',
  },
  {
    id: 3,
    name: 'HoloDesk Laptop',
    category: 'Laptops',
    price: '$2,499',
    rating: 4.7,
    icon: '💻',
    color: 'from-emerald-500/20 to-teal-600/20',
    border: 'border-emerald-500/30',
    delay: 0.6,
    position: 'bottom-[12%] left-[2%]',
  },
  {
    id: 4,
    name: 'VisionPhone 15',
    category: 'Smartphones',
    price: '$1,199',
    rating: 4.9,
    icon: '📱',
    color: 'from-orange-500/20 to-rose-600/20',
    border: 'border-orange-500/30',
    delay: 0.9,
    position: 'bottom-[10%] right-[3%]',
  },
];

const features = [
  { icon: Cpu, label: 'AI-Powered' },
  { icon: Shield, label: 'Verified Listings' },
  { icon: Wifi, label: 'Smart Connect' },
  { icon: Battery, label: 'Long-Lasting' },
];

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number; hue: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const init = () => {
      resize();
      particles = Array.from({ length: 60 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        hue: Math.random() > 0.5 ? 250 : 190,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `hsla(${particles[i].hue}, 80%, 70%, ${(1 - dist / 120) * 0.15})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.opacity})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    init();
    draw();
    window.addEventListener('resize', init);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', init);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[65vh] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0b0f19 0%, #0f172a 40%, #0d1b2a 70%, #0b0f19 100%)' }}
    >
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 60%)' }} />

      {/* Floating Gadget Cards */}
      {floatingCards.map((card) => (
        <motion.div
          key={card.id}
          className={`absolute hidden xl:flex flex-col gap-1.5 p-3 rounded-2xl backdrop-blur-md border ${card.border} bg-gradient-to-br ${card.color} shadow-xl w-44 pointer-events-none select-none`}
          style={{ top: undefined, left: undefined }}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{
            opacity: 1,
            y: [0, -10, 0],
            scale: 1,
          }}
          transition={{
            opacity: { delay: card.delay + 0.5, duration: 0.6 },
            scale: { delay: card.delay + 0.5, duration: 0.6 },
            y: {
              delay: card.delay + 1.1,
              duration: 3.5,
              repeat: Infinity,
              ease: 'easeInOut',
              repeatType: 'mirror',
            },
          }}
        >
          <div className={`absolute ${card.position} hidden xl:block w-44`} />
          <div className="text-2xl">{card.icon}</div>
          <p className="text-white text-xs font-semibold leading-tight">{card.name}</p>
          <p className="text-white/50 text-[10px]">{card.category}</p>
          <div className="flex items-center justify-between mt-1">
            <span className="text-white font-bold text-sm">{card.price}</span>
            <span className="text-yellow-400 text-[10px] font-medium">★ {card.rating}</span>
          </div>
        </motion.div>
      ))}

      {/* Floating cards positioned absolutely outside motion for CSS positioning */}
      <FloatingCard card={floatingCards[0]} />
      <FloatingCard card={floatingCards[1]} />
      <FloatingCard card={floatingCards[2]} />
      <FloatingCard card={floatingCards[3]} />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 max-w-5xl mx-auto py-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8 text-xs font-semibold text-indigo-300 border border-indigo-500/30"
          style={{ background: 'rgba(99,102,241,0.1)', backdropFilter: 'blur(8px)' }}
        >
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
          Powered by Gemini AI · 2,500+ Smart Gadgets Listed
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Discover Smart Gadgets{' '}
          <span
            className="block mt-2"
            style={{
              background: 'linear-gradient(135deg, #818cf8 0%, #38bdf8 50%, #34d399 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Powered by AI
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          The ultimate AI-driven marketplace for premium smart devices. Our intelligent recommendation engine
          analyzes your needs to match you with the perfect gadget — powered by semantic search and real-time AI insights.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-md mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link
            href="/explore"
            id="hero-explore-btn"
            className="group flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-indigo-500/30 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', boxShadow: '0 0 30px rgba(99,102,241,0.3)' }}
          >
            Explore Gadgets
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/explore?ai=true"
            id="hero-ai-btn"
            className="flex items-center justify-center gap-2 rounded-full border border-slate-600 px-8 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-sm transition-all duration-300 hover:border-cyan-500/60 hover:text-cyan-300 hover:bg-cyan-500/10"
          >
            <Sparkles className="h-4 w-4" />
            AI Recommendations
          </Link>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.65 }}
        >
          {features.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-slate-400 border border-slate-700/60"
              style={{ background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(8px)' }}
            >
              <f.icon className="h-3 w-3 text-indigo-400" />
              {f.label}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-xs cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={() => {
          document.getElementById('featured-gadgets')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="tracking-widest uppercase text-[10px]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-5 w-5 text-indigo-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// Positioned floating card overlay (renders the actual visible cards)
function FloatingCard({ card }: { card: typeof floatingCards[0] }) {
  return (
    <motion.div
      className={`absolute hidden xl:flex flex-col gap-1.5 p-3.5 rounded-2xl border ${card.border} shadow-2xl w-44 pointer-events-none select-none ${card.position}`}
      style={{
        background: `linear-gradient(135deg, rgba(99,102,241,0.12), rgba(6,182,212,0.08))`,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -12, 0],
      }}
      transition={{
        opacity: { delay: card.delay + 0.8, duration: 0.5 },
        scale: { delay: card.delay + 0.8, duration: 0.5 },
        y: {
          delay: card.delay + 1.3,
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          repeatType: 'mirror',
        },
      }}
    >
      <div className="text-2xl">{card.icon}</div>
      <p className="text-white text-xs font-semibold leading-tight">{card.name}</p>
      <p className="text-slate-400 text-[10px]">{card.category}</p>
      <div className="flex items-center justify-between mt-1">
        <span className="text-white font-bold text-sm">{card.price}</span>
        <span className="text-yellow-400 text-[10px] font-medium">★ {card.rating}</span>
      </div>
    </motion.div>
  );
}

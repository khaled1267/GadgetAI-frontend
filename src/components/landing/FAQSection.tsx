'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    id: 1,
    question: 'How does the AI recommendation engine work?',
    answer:
      'Our recommendation engine uses semantic embedding technology powered by Google\'s vector similarity models. When you view a gadget or set preferences, we encode your behavior into a vector representation and compare it against all listed gadgets. The closest semantic matches — factoring in specs, tags, price range, and category — are surfaced as personalized recommendations.',
  },
  {
    id: 2,
    question: 'Is the AI Shopping Assistant powered by a real LLM?',
    answer:
      'Yes. The GadgetAI Shopping Assistant is built on Google\'s Gemini 1.5 Flash and Gemini 2.0 Flash models. It can understand natural language queries, interpret technical gadget specifications, and dynamically call our search and filter APIs to return live gadget results based on your conversation. It remembers context throughout your session.',
  },
  {
    id: 3,
    question: 'Can I list my own gadgets on the marketplace?',
    answer:
      'Absolutely. Create a free seller account and you can list any AI-enabled smart gadget. Each listing supports structured JSON specifications, AI feature tags, and product images. Our AI validation layer will suggest category classifications and missing spec fields to maximize your listing\'s visibility in search results.',
  },
  {
    id: 4,
    question: 'How are gadget prices determined?',
    answer:
      'Sellers set their own prices for each listing. GadgetAI does not take a transaction cut on the displayed prices — we operate as a discovery and connection platform. Our AI price analysis tool can optionally show you whether a listing is priced competitively compared to similar gadgets in our database.',
  },
  {
    id: 5,
    question: 'Is my personal data secure?',
    answer:
      'Security is a top priority. All user data is encrypted at rest and in transit using AES-256 and TLS 1.3. We do not sell personal data to third parties. Behavioral data used for AI recommendations is anonymized and stored in isolated compute environments. You can delete your account and all associated data at any time.',
  },
  {
    id: 6,
    question: 'What makes GadgetAI different from Amazon or Best Buy?',
    answer:
      'Unlike general retail platforms, GadgetAI is purpose-built for AI-enhanced smart gadgets with deep specification indexing. Our AI features — semantic search, conversational assistant, and personalized matching — are native to the platform rather than bolt-ons. We also foster a community of tech enthusiasts who contribute detailed reviews and comparisons.',
  },
];

export default function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggle = (id: number) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="faq" className="py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-xs font-semibold text-violet-400 border border-violet-500/25"
            style={{ background: 'rgba(139,92,246,0.08)' }}>
            <HelpCircle className="h-3.5 w-3.5" />
            Questions & Answers
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Everything you need to know about GadgetAI and how our platform works.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                className="rounded-2xl border overflow-hidden transition-all duration-200"
                style={{
                  background: isOpen ? 'rgba(99,102,241,0.08)' : 'rgba(11,15,25,0.7)',
                  borderColor: isOpen ? 'rgba(129,140,248,0.3)' : 'rgba(30,41,59,0.6)',
                  backdropFilter: 'blur(16px)',
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
              >
                {/* Question Row */}
                <button
                  id={`faq-toggle-${faq.id}`}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  onClick={() => toggle(faq.id)}
                >
                  <span className="text-white font-semibold text-sm sm:text-base leading-snug">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown
                      className="h-5 w-5 transition-colors"
                      style={{ color: isOpen ? '#818cf8' : '#475569' }}
                    />
                  </motion.div>
                </button>

                {/* Answer (Accordion) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-slate-400 text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <motion.p
          className="text-center text-slate-500 text-sm mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          Still have questions?{' '}
          <a href="/contact" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
            Contact our support team →
          </a>
        </motion.p>
      </div>
    </section>
  );
}

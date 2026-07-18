'use client';

import React from 'react';
import HeroSection from '@/components/landing/HeroSection';
import FeaturedGadgets from '@/components/landing/FeaturedGadgets';
import AIRecommendations from '@/components/landing/AIRecommendations';
import AIFeatures from '@/components/landing/AIFeatures';
import CategoriesSection from '@/components/landing/CategoriesSection';
import StatsSection from '@/components/landing/StatsSection';
import WhyChooseUs from '@/components/landing/WhyChooseUs';
import TestimonialsSection from '@/components/landing/TestimonialsSection';
import FAQSection from '@/components/landing/FAQSection';
import NewsletterSection from '@/components/landing/NewsletterSection';
import FinalCTASection from '@/components/landing/FinalCTASection';

export default function Home() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <HeroSection />
      <FeaturedGadgets />
      <AIRecommendations />
      <AIFeatures />
      <CategoriesSection />
      <StatsSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <FAQSection />
      <NewsletterSection />
      <FinalCTASection />
    </div>
  );
}

'use client';

import React, { use } from 'react';
import { Cpu, Star, ArrowLeft, ShieldCheck, Zap, User, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useGadget } from '@/hooks/useGadgets';
import PageContainer from '@/components/common/PageContainer';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function GadgetDetails({ params }: PageProps) {
  const resolvedParams = use(params);
  const { data, isLoading, error } = useGadget(resolvedParams.id);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-accent-primary" />
      </div>
    );
  }

  if (error || !data?.data) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="text-2xl font-bold text-red-500">Gadget not found</h2>
        <p className="text-text-muted">The gadget you're looking for doesn't exist or has been removed.</p>
        <Link href="/explore" className="inline-block mt-4 text-sm bg-accent-primary text-white px-4 py-2 rounded-lg">
          Back to Explore
        </Link>
      </div>
    );
  }

  const gadget = data.data;

  // Determine seller name (populate might give an object, or it might be string ID if not populated)
  const sellerName = typeof gadget.seller === 'object' && gadget.seller.name ? gadget.seller.name : 'Verified Seller';
  const sellerRating = 4.8; // mock until seller rating is added to User model

  return (
    <PageContainer>
    <div className="space-y-8 py-4">
      {/* Back link */}
      <div>
        <Link href="/explore" className="inline-flex items-center gap-1.5 text-xs text-text-muted hover:text-accent-primary transition-colors">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Explore
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Gallery/Image section placeholder */}
        <div className="glass-effect rounded-2xl aspect-square flex items-center justify-center bg-gradient-to-tr from-card-bg to-card-border overflow-hidden">
          {gadget.imageUrl ? (
            <img src={gadget.imageUrl} alt={gadget.title} className="w-full h-full object-cover" />
          ) : (
            <div className="text-center space-y-4">
              <Cpu className="h-20 w-20 text-accent-primary mx-auto animate-pulse" />
              <span className="text-xs text-text-muted">Interactive 3D Render Placeholder</span>
            </div>
          )}
        </div>

        {/* Content detail panel */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold bg-accent-primary/10 text-accent-primary px-2.5 py-0.5 rounded-full">
                {gadget.category}
              </span>
              <span className="text-xs text-text-muted uppercase tracking-wider font-bold">{gadget.brand}</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">{gadget.title}</h1>
            <div className="flex items-center gap-2 text-xs">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 fill-current ${i < Math.floor(gadget.rating || 0) ? '' : 'text-gray-300 dark:text-gray-700'}`} />
                ))}
              </div>
              <span className="font-semibold">{gadget.rating > 0 ? gadget.rating.toFixed(1) : 'New'}</span>
              <span className="text-text-muted">| {gadget.stock} units left in stock</span>
            </div>
          </div>

          <div className="text-2xl font-bold text-foreground">${gadget.price.toFixed(2)}</div>

          <p className="text-sm text-text-muted leading-relaxed whitespace-pre-wrap">{gadget.description}</p>

          {/* AI Features list */}
          {gadget.aiFeatures && gadget.aiFeatures.length > 0 && (
            <div className="space-y-3 border-t border-card-border pt-6">
              <h2 className="text-sm font-semibold flex items-center gap-1.5 text-accent-secondary">
                <Zap className="h-4 w-4" /> AI Integrations
              </h2>
              <div className="flex flex-wrap gap-2">
                {gadget.aiFeatures.map((feat) => (
                  <span key={feat} className="text-xs bg-accent-secondary/10 text-accent-secondary px-3 py-1 rounded-md font-medium">
                    {feat}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tech Specifications */}
          {gadget.specs && Object.keys(gadget.specs).length > 0 && (
            <div className="space-y-3 border-t border-card-border pt-6">
              <h2 className="text-sm font-semibold">Technical Specifications</h2>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(gadget.specs).map(([key, val]) => (
                  <div key={key} className="glass-effect rounded-xl p-3 text-xs">
                    <span className="text-text-muted block mb-1">{key}</span>
                    <span className="font-semibold">{String(val)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Seller / CTA */}
          <div className="border-t border-card-border pt-6 space-y-4">
            <div className="flex items-center justify-between p-4 glass-effect rounded-xl">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-accent-primary/20 flex items-center justify-center">
                  {typeof gadget.seller === 'object' && gadget.seller.avatarUrl ? (
                    <img src={gadget.seller.avatarUrl} alt={sellerName} className="h-9 w-9 rounded-full object-cover" />
                  ) : (
                    <User className="h-4 w-4 text-accent-primary" />
                  )}
                </div>
                <div>
                  <h4 className="text-xs font-semibold">{sellerName}</h4>
                  <span className="text-[10px] text-text-muted">Seller rating: {sellerRating}⭐</span>
                </div>
              </div>
              <span className="text-[10px] flex items-center gap-1 text-green-500 font-semibold bg-green-500/10 px-2 py-0.5 rounded-full">
                <ShieldCheck className="h-3 w-3" /> Verified Merchant
              </span>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 bg-accent-primary hover:bg-accent-primary-hover text-white text-sm font-semibold py-3 rounded-xl shadow-md transition-colors">
                Contact Seller
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </PageContainer>
  );
}

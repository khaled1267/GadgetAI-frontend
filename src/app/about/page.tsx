import React from 'react';
import PageContainer from '@/components/common/PageContainer';
import { Cpu, Shield, Zap, Globe } from 'lucide-react';

export default function About() {
  return (
    <PageContainer>
      <div className="max-w-4xl mx-auto py-12 space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">About AI Smart Gadgets</h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
            We are revolutionizing the way you discover, trade, and experience the next generation of artificial intelligence devices.
          </p>
        </div>

        <div className="glass-effect rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-accent-primary/10 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Our Mission</h2>
              <p className="text-sm text-text-muted leading-relaxed">
                To create the world's most intelligent marketplace where advanced AI technology meets seamless user experience. We believe that finding the perfect smart gadget shouldn't require hours of research, which is why we built our context-aware AI Shopping Assistant.
              </p>
              <div className="pt-4 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-accent-primary/15 flex items-center justify-center text-accent-primary">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium">Smart AI Recommendations</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-accent-secondary/15 flex items-center justify-center text-accent-secondary">
                    <Shield className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium">Verified Seller Network</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Why We're Different</h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Unlike traditional marketplaces, every interaction on our platform is enhanced by artificial intelligence. From intelligent search semantics to automated gadget specification mapping, we handle the complexity so you can focus on the innovation.
              </p>
              <div className="pt-4 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-blue-500/15 flex items-center justify-center text-blue-500">
                    <Zap className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium">Lightning Fast Search</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-green-500/15 flex items-center justify-center text-green-500">
                    <Globe className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium">Global Trading Platform</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

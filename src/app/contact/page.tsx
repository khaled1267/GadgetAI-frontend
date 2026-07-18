import React from 'react';
import PageContainer from '@/components/common/PageContainer';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <PageContainer>
      <div className="max-w-2xl mx-auto py-12 space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-extrabold tracking-tight">Contact Us</h1>
          <p className="text-sm text-text-muted">
            Have questions or feedback? We would love to hear from you.
          </p>
        </div>

        <div className="glass-effect rounded-2xl p-8 space-y-6">
          <div className="flex items-center gap-4">
            <Mail className="text-accent-primary" />
            <div>
              <p className="text-xs font-semibold uppercase text-text-muted">Email</p>
              <p className="text-sm">support@gagetai.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Phone className="text-accent-secondary" />
            <div>
              <p className="text-xs font-semibold uppercase text-text-muted">Phone</p>
              <p className="text-sm">+1 (555) 123-4567</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <MapPin className="text-blue-500" />
            <div>
              <p className="text-xs font-semibold uppercase text-text-muted">Office</p>
              <p className="text-sm">100 Innovation Way, Silicon Valley, CA</p>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

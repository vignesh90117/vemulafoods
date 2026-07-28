import React from 'react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import ContactPageContent from '@/components/contact/ContactPageContent';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Contact Us',
  description: 'Connect with Vemula Foods. Find our phone numbers, email address, corporate plant address, opening hours, and submit an enquiry message.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="pb-24">
      {/* Page Header */}
      <div className="bg-emerald-950 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">Connect With Us</h1>
          <p className="text-sm text-emerald-100/70 max-w-xl mx-auto">
            Have questions about ordering samples, distributor openings, or crop packaging? Write to us today.
          </p>
        </div>
      </div>

      <Breadcrumbs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <ContactPageContent />
      </div>
    </div>
  );
}

import React, { Suspense } from 'react';
import db from '@/lib/db/dbClient';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import FaqPageContent from '@/components/faq/FaqPageContent';
import Loader from '@/components/ui/Loader';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Frequently Asked Questions',
  description: 'Find answers to common questions about Vemula Foods product shelf lives, pesticide testing, bulk orders, and retailer dealership requirements.',
  path: '/faq',
});

export const revalidate = 0; // Dynamic updates for new FAQ uploads

export default async function FaqPage() {
  // Fetch all FAQs
  const faqs = await db.faq.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="pb-24">
      {/* Page Header */}
      <div className="bg-emerald-950 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">Help Center &amp; FAQs</h1>
          <p className="text-sm text-emerald-100/70 max-w-xl mx-auto">
            Browse our compiled answers to questions about unpolished dals, Basmati grain aging, and retail partnership programs.
          </p>
        </div>
      </div>

      <Breadcrumbs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <Suspense fallback={<Loader size="lg" />}>
          <FaqPageContent initialFaqs={faqs} />
        </Suspense>
      </div>
    </div>
  );
}

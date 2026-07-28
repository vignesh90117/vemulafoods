import React from 'react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import DealerPortalContent from '@/components/dealer/DealerPortalContent';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Dealer Partner Portal',
  description: 'Apply to become an authorized retailer/dealer of Vemula Foods. View pricing margins, retail collaterals support, and shop registration steps.',
  path: '/dealer',
});

export default function DealerPage() {
  return (
    <div className="pb-24">
      {/* Page Header */}
      <div className="bg-emerald-950 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">Retailer &amp; Dealer Program</h1>
          <p className="text-sm text-emerald-100/70 max-w-xl mx-auto">
            Partner with Vemula Foods to supply premium unpolished dals, rice, and millets to your customers.
          </p>
        </div>
      </div>

      <Breadcrumbs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <DealerPortalContent />
      </div>
    </div>
  );
}

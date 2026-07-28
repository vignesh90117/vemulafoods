import React from 'react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import DistributorPortalContent from '@/components/distributor/DistributorPortalContent';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Distributor Partner Portal',
  description: 'Apply for exclusive area distribution rights of Vemula Foods. Review warehouse storage dimensions, investment terms, and logistics specifications.',
  path: '/distributor',
});

export default function DistributorPage() {
  return (
    <div className="pb-24">
      {/* Page Header */}
      <div className="bg-emerald-950 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">Area Distributorship Program</h1>
          <p className="text-sm text-emerald-100/70 max-w-xl mx-auto">
            Secure exclusive territory shipping rights and onboarding logistics guides to expand Vemula Foods presence.
          </p>
        </div>
      </div>

      <Breadcrumbs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <DistributorPortalContent />
      </div>
    </div>
  );
}

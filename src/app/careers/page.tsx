import React, { Suspense } from 'react';
import db from '@/lib/db/dbClient';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import CareersPageContent from '@/components/careers/CareersPageContent';
import Loader from '@/components/ui/Loader';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Careers Opportunities',
  description: 'Join the team at Vemula Foods. Explore active job openings for sales executives, quality chemists, plant engineers, and apply today.',
  path: '/careers',
});

export const revalidate = 0; // Dynamic updates for new job listings

export default async function CareersPage() {
  // Retrieve job openings
  const openings = await db.careerOpening.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="pb-24">
      {/* Page Header */}
      <div className="bg-emerald-950 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">Grow With Vemula Foods</h1>
          <p className="text-sm text-emerald-100/70 max-w-xl mx-auto">
            We are always looking for passionate professionals in sales, quality assurance, food technology, and logistics.
          </p>
        </div>
      </div>

      <Breadcrumbs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <Suspense fallback={<Loader size="lg" />}>
          <CareersPageContent openings={openings} />
        </Suspense>
      </div>
    </div>
  );
}

import React, { Suspense } from 'react';
import db from '@/lib/db/dbClient';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import GalleryPageContent from '@/components/gallery/GalleryPageContent';
import Loader from '@/components/ui/Loader';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Media Gallery',
  description: 'View photos of the Vemula Foods sorting factory, organic basmati rice fields, automated packaging floor, warehousing operations, and logistics fleets.',
  path: '/gallery',
});

export const revalidate = 0; // Dynamic updates for new gallery photos

export default async function GalleryPage() {
  // Retrieve all media items
  const items = await db.gallery.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="pb-24">
      {/* Page Header */}
      <div className="bg-emerald-950 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">Vemula Visual Gallery</h1>
          <p className="text-sm text-emerald-100/70 max-w-xl mx-auto">
            Take a visual tour of our automated sortex factory, dry crop warehouses, harvesting fields, and partner farmers.
          </p>
        </div>
      </div>

      <Breadcrumbs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <Suspense fallback={<Loader size="lg" />}>
          <GalleryPageContent initialItems={items} />
        </Suspense>
      </div>
    </div>
  );
}

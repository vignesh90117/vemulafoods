import React, { Suspense } from 'react';
import db from '@/lib/db/dbClient';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import ProductsPageContent from '@/components/products/ProductsPageContent';
import Loader from '@/components/ui/Loader';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Our Products',
  description: 'Explore the premium unpolished FMCG range from Vemula Foods. Browse our selection of aged basmati rice, organic dals, grains, and gluten-free millets.',
  path: '/products',
});

export const revalidate = 0; // Fresh products on category changes

export default async function ProductsPage() {
  // Fetch categories and products on the server
  const categories = await db.category.findMany({
    orderBy: { name: 'asc' },
  });

  const products = await db.product.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="pb-24">
      {/* Page Header */}
      <div className="bg-emerald-950 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">Our Staple Harvest</h1>
          <p className="text-sm text-emerald-100/70 max-w-xl mx-auto">
            Cleaned, sorted, and unpolished. High in nutritional fiber and naturally preserved.
          </p>
        </div>
      </div>

      <Breadcrumbs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <Suspense fallback={<Loader size="lg" />}>
          <ProductsPageContent
            initialProducts={products}
            categories={categories}
          />
        </Suspense>
      </div>
    </div>
  );
}

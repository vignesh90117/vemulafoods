import React, { Suspense } from 'react';
import db from '@/lib/db/dbClient';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import CustomerPortalContent from '@/components/customer/CustomerPortalContent';
import Loader from '@/components/ui/Loader';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Customer Shopping Portal | Order Fresh Grains',
  description: 'Buy unpolished rice, organic pulses, millets, and flours directly from Vemula Foods. Enjoy free delivery over ₹999, cash on delivery, and instant order tracking.',
  path: '/customer',
});

export const revalidate = 0; // Dynamic rendering for fresh stock

export default async function CustomerPortalPage() {
  // Fetch categories and products on server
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
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">Customer Shopping Portal</h1>
          <p className="text-sm text-emerald-100/70 max-w-xl mx-auto">
            Order fresh unpolished grains, track your deliveries, and enjoy direct family savings.
          </p>
        </div>
      </div>

      <Breadcrumbs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <Suspense fallback={<Loader size="lg" />}>
          <CustomerPortalContent
            initialProducts={products}
            categories={categories}
          />
        </Suspense>
      </div>
    </div>
  );
}

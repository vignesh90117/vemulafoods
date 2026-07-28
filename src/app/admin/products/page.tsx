import React from 'react';
import db from '@/lib/db/dbClient';
import AdminProductsList from '@/components/admin/AdminProductsList';

export const revalidate = 0; // Fresh list on deletions/creations

export default async function AdminProductsPage() {
  const products = await db.product.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-serif text-2xl font-extrabold text-gray-900 leading-tight">
          Catalogue Inventory Manager
        </h1>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
          Products Sourcing Database CRUD
        </p>
      </div>

      <AdminProductsList initialProducts={products} />
    </div>
  );
}

import React from 'react';
import db from '@/lib/db/dbClient';
import ProductForm from '@/components/admin/ProductForm';

export const revalidate = 0; // Dynamic fetch for categories

export default async function AdminNewProductPage() {
  const categories = await db.category.findMany({
    orderBy: { name: 'asc' },
  });

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-serif text-2xl font-extrabold text-gray-900 leading-tight">
          Catalogue Inventory Manager
        </h1>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
          Add New Product Crop
        </p>
      </div>

      <ProductForm categories={categories} />
    </div>
  );
}

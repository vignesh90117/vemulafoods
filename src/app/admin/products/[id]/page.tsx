import React from 'react';
import { notFound } from 'next/navigation';
import db from '@/lib/db/dbClient';
import ProductForm from '@/components/admin/ProductForm';

export const revalidate = 0; // Dynamic fetch for editing specific product

interface Props {
  params: Promise<{ id: string }>;
}

export default async function AdminEditProductPage({ params }: Props) {
  const { id } = await params;

  // Retrieve product and categories
  const product = await db.product.findUnique({
    where: { id },
  });

  const categories = await db.category.findMany({
    orderBy: { name: 'asc' },
  });

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-serif text-2xl font-extrabold text-gray-900 leading-tight">
          Catalogue Inventory Manager
        </h1>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
          Edit Product: {product.name}
        </p>
      </div>

      <ProductForm
        initialData={product}
        categories={categories}
        isEdit={true}
      />
    </div>
  );
}

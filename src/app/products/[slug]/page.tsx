import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import db from '@/lib/db/dbClient';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import ProductDetailPageContent from '@/components/products/ProductDetailPageContent';
import Loader from '@/components/ui/Loader';
import { generatePageMetadata } from '@/lib/seo';
import { Metadata } from 'next';

export const revalidate = 0; // Fresh updates for sizes & stock

interface Props {
  params: Promise<{ slug: string }>;
}

// Dynamic SEO metadata generator
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await db.product.findUnique({
    where: { slug },
  });

  if (!product) {
    return generatePageMetadata({
      title: 'Product Not Found',
      description: 'The requested product could not be located in our catalogue.',
      path: `/products/${slug}`,
    });
  }

  return generatePageMetadata({
    title: product.name,
    description: product.description,
    path: `/products/${slug}`,
    ogImage: product.images.split(',')[0].trim(),
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  // Retrieve the core product
  const product = await db.product.findUnique({
    where: { slug },
  });

  if (!product) {
    notFound();
  }

  // Retrieve related products in the same category (excluding active product)
  const relatedProducts = await db.product.findMany({
    where: {
      categorySlug: product.categorySlug,
      id: { not: product.id },
    },
    take: 3,
  });

  // Custom Breadcrumbs configuration
  const breadcrumbItems = [
    { name: 'Products', href: '/products' },
    { name: product.name, href: `/products/${product.slug}` },
  ];

  return (
    <div className="pb-24">
      <Breadcrumbs customItems={breadcrumbItems} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <Suspense fallback={<Loader size="lg" />}>
          <ProductDetailPageContent
            product={product}
            relatedProducts={relatedProducts}
          />
        </Suspense>
      </div>
    </div>
  );
}

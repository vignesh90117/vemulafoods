import React, { Suspense } from 'react';
import db from '@/lib/db/dbClient';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import BlogPageContent from '@/components/blog/BlogPageContent';
import Loader from '@/components/ui/Loader';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Food Journals & Blogs',
  description: 'Read the latest insights from Vemula Foods. Discover the health benefits of unpolished millets, secrets to aged basmati biryani, and direct farmer sourcing news.',
  path: '/blog',
});

export const revalidate = 0; // Dynamic updates for fresh blogs

export default async function BlogListingPage() {
  // Fetch all articles
  const blogs = await db.blog.findMany({
    orderBy: { publishedAt: 'desc' },
  });

  return (
    <div className="pb-24">
      {/* Page Header */}
      <div className="bg-emerald-950 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">Health &amp; Culinary Journals</h1>
          <p className="text-sm text-emerald-100/70 max-w-xl mx-auto">
            Discover nutrition research, cooking guidelines, and updates from partner farming unions.
          </p>
        </div>
      </div>

      <Breadcrumbs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <Suspense fallback={<Loader size="lg" />}>
          <BlogPageContent initialBlogs={blogs} />
        </Suspense>
      </div>
    </div>
  );
}

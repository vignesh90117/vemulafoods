import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import db from '@/lib/db/dbClient';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import Loader from '@/components/ui/Loader';
import { formatDate } from '@/lib/utils';
import { generatePageMetadata } from '@/lib/seo';
import { ArticleJsonLd } from '@/components/common/JsonLd';
import { User, Calendar, Clock, Link as LinkIcon } from 'lucide-react';
import { Facebook, Twitter } from '@/components/common/SocialIcons';
import { Metadata } from 'next';

export const revalidate = 0; // Dynamic updates for new articles

interface Props {
  params: Promise<{ slug: string }>;
}

// Generate dynamic SEO metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await db.blog.findUnique({
    where: { slug },
  });

  if (!blog) {
    return generatePageMetadata({
      title: 'Article Not Found',
      description: 'The requested article could not be located in our journals.',
      path: `/blog/${slug}`,
    });
  }

  return generatePageMetadata({
    title: blog.title,
    description: blog.excerpt,
    path: `/blog/${slug}`,
    ogImage: blog.image,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  // Retrieve the specific article
  const blog = await db.blog.findUnique({
    where: { slug },
  });

  if (!blog) {
    notFound();
  }

  // Retrieve 2 related articles in the same category (excluding active article)
  const relatedArticles = await db.blog.findMany({
    where: {
      category: blog.category,
      id: { not: blog.id },
    },
    take: 2,
  });

  // Custom Breadcrumbs configuration
  const breadcrumbItems = [
    { name: 'Blogs', href: '/blog' },
    { name: blog.title, href: `/blog/${blog.slug}` },
  ];

  return (
    <>
      {/* Article JSON-LD Schema */}
      <ArticleJsonLd
        title={blog.title}
        image={blog.image}
        datePublished={blog.publishedAt}
        dateModified={blog.updatedAt || blog.publishedAt}
        authorName={blog.author}
        description={blog.excerpt}
      />

      <div className="pb-24">
        <Breadcrumbs customItems={breadcrumbItems} />

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-8">
          
          {/* Header Metadata */}
          <div className="space-y-4 text-center">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200/50 inline-block shadow-xs">
              {blog.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight max-w-3xl mx-auto">
              {blog.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-400 font-semibold uppercase tracking-wider pt-2 border-y border-gray-100 py-3">
              <span className="flex items-center space-x-1.5">
                <User className="h-4 w-4 text-amber-500" />
                <span>{blog.author}</span>
              </span>
              <span className="hidden sm:inline text-gray-300">|</span>
              <span className="flex items-center space-x-1.5">
                <Calendar className="h-4 w-4 text-amber-500" />
                <span>{formatDate(blog.publishedAt)}</span>
              </span>
              <span className="hidden sm:inline text-gray-300">|</span>
              <span className="flex items-center space-x-1.5">
                <Clock className="h-4 w-4 text-amber-500" />
                <span>{blog.readTime}</span>
              </span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative aspect-video w-full bg-gray-50 border border-gray-100 rounded-3xl overflow-hidden shadow-xs">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              className="object-cover"
              priority
              unoptimized
            />
          </div>

          {/* Social Share & Article Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
            
            {/* Share Sidebar (Sticky) */}
            <div className="lg:col-span-1 lg:sticky lg:top-36 flex lg:flex-col items-center justify-center lg:justify-start gap-3.5 order-2 lg:order-1 border-t lg:border-t-0 pt-6 lg:pt-0">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 lg:hidden">
                Share Article:
              </span>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-gray-200 text-gray-400 hover:text-[#1877F2] hover:border-[#1877F2]/20 hover:bg-[#1877F2]/5 transition-all cursor-pointer"
                title="Share on Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-gray-200 text-gray-400 hover:text-[#1DA1F2] hover:border-[#1DA1F2]/20 hover:bg-[#1DA1F2]/5 transition-all cursor-pointer"
                title="Share on Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <button
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Article link copied to clipboard!');
                  }
                }}
                className="p-2.5 rounded-xl border border-gray-200 text-gray-400 hover:text-emerald-800 hover:border-emerald-700/20 hover:bg-emerald-50 transition-all cursor-pointer focus:outline-none"
                title="Copy Link URL"
              >
                <LinkIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Main Editorial Text */}
            <div className="lg:col-span-11 prose prose-emerald max-w-none order-1 lg:order-2 space-y-6 text-sm text-gray-700 leading-relaxed font-medium">
              {blog.content.split('\n\n').map((paragraph: string, i: number) => {
                if (paragraph.startsWith('###')) {
                  return (
                    <h3 key={i} className="font-serif text-lg font-bold text-emerald-950 pt-4 leading-snug">
                      {paragraph.replace('###', '').trim()}
                    </h3>
                  );
                }
                if (paragraph.startsWith('1.')) {
                  const items = paragraph.split('\n');
                  return (
                    <ol key={i} className="list-decimal pl-5 space-y-1.5 font-medium text-gray-600">
                      {items.map((item: string, idx: number) => (
                        <li key={idx}>{item.replace(/^\d+\.\s*/, '')}</li>
                      ))}
                    </ol>
                  );
                }
                return (
                  <p key={i} className="leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>

          </div>

          {/* Related Articles Footer */}
          {relatedArticles.length > 0 && (
            <div className="pt-16 border-t border-gray-100">
              <h3 className="font-serif text-xl font-extrabold text-gray-900 mb-8">
                Read Next in {blog.category}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {relatedArticles.map((art: any) => (
                  <Link
                    key={art.id}
                    href={`/blog/${art.slug}`}
                    className="group border border-gray-100 bg-white rounded-3xl p-5 hover:shadow-xl hover:shadow-black/2 transition-all duration-300 flex items-start gap-4 cursor-pointer premium-shadow"
                  >
                    <div className="relative h-20 w-20 bg-gray-50 rounded-xl overflow-hidden shrink-0">
                      <Image src={art.image} alt={art.title} fill className="object-cover" unoptimized />
                    </div>
                    <div className="space-y-1 py-1">
                      <span className="text-[9px] font-bold text-amber-600 uppercase tracking-widest">
                        {art.category}
                      </span>
                      <h4 className="font-serif text-sm font-bold text-gray-900 group-hover:text-emerald-800 transition-colors line-clamp-2">
                        {art.title}
                      </h4>
                      <span className="block text-[10px] text-gray-400 font-medium">
                        {art.readTime}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </article>
      </div>
    </>
  );
}

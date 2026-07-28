import React from 'react';
import Link from 'next/link';
import db from '@/lib/db/dbClient';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { generatePageMetadata } from '@/lib/seo';
import { Compass, ShoppingBag, BookOpen, Scale, Award, ArrowRight, HelpCircle } from 'lucide-react';

export const metadata = generatePageMetadata({
  title: 'Website Directory & Sitemap',
  description: 'Explore the complete directory of Vemula Foods. Access our products, unpolished quality research blogs, dealer networks, policies, and company timelines.',
  path: '/sitemap',
});

export default async function VisualSitemapPage() {
  // Query dynamic items to display total counts in sitemap directory
  const productsCount = await db.product.count();
  const blogsCount = await db.blog.count();
  const products: { id: string; name: string; slug: string }[] = await db.product.findMany({ select: { id: true, name: true, slug: true } });
  const blogs: { id: string; title: string; slug: string }[] = await db.blog.findMany({ select: { id: true, title: true, slug: true } });

  const directorySections = [
    {
      title: 'Main Navigation',
      icon: <Compass className="h-6 w-6 text-emerald-800" />,
      desc: 'Primary website portals and company pages.',
      links: [
        { label: 'Home Page', href: '/' },
        { label: 'Our Story & Heritage', href: '/about' },
        { label: 'Quality Policy & Sortex Clean', href: '/quality' },
        { label: 'Factory Operations Gallery', href: '/gallery' },
        { label: 'Contact Us', href: '/contact' },
        { label: 'Interactive Cooking Helper', href: '/#recipes' },
      ],
    },
    {
      title: 'Business Partnerships',
      icon: <Award className="h-6 w-6 text-amber-600" />,
      desc: 'Programs for retailers, bulk buyers, and career seekers.',
      links: [
        { label: 'Apply for Dealership', href: '/dealer' },
        { label: 'Apply for Distribution', href: '/distributor' },
        { label: 'Work With Us (Careers)', href: '/careers' },
        { label: 'Frequently Asked Questions', href: '/faq' },
      ],
    },
    {
      title: 'Legal & Shipping Policies',
      icon: <Scale className="h-6 w-6 text-gray-600" />,
      desc: 'Website compliance terms and shipping rules.',
      links: [
        { label: 'Shipping & Delivery Policy', href: '/shipping-policy' },
        { label: 'Cancellation & Return Policy', href: '/return-policy' },
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms & Conditions', href: '/terms' },
        { label: 'Cookie Policy', href: '/cookie-policy' },
      ],
    },
  ];

  return (
    <div className="pb-24">
      {/* Page Header */}
      <div className="bg-emerald-950 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">Website Directory</h1>
          <p className="text-sm text-emerald-100/70 max-w-xl mx-auto">
            A comprehensive overview sitemap of all pages, products, and articles on the Vemula Foods portal.
          </p>
        </div>
      </div>

      <Breadcrumbs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 mt-8">
        
        {/* Directory Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {directorySections.map((sec, i) => (
            <div
              key={i}
              className="bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl p-6 sm:p-8 space-y-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center space-x-3 border-b pb-4">
                <div className="h-12 w-12 rounded-xl bg-gray-50 border flex items-center justify-center">
                  {sec.icon}
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-gray-900">{sec.title}</h3>
                  <p className="text-[10px] text-gray-400 font-medium">{sec.desc}</p>
                </div>
              </div>

              <ul className="space-y-3.5">
                {sec.links.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      className="text-xs font-bold text-gray-700 hover:text-emerald-800 flex items-center group transition-colors"
                    >
                      <ArrowRight className="h-3.5 w-3.5 mr-2 text-gray-300 group-hover:text-emerald-800 transition-colors shrink-0" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Dynamic Products and Blogs Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Products Column */}
          <div className="bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                  <ShoppingBag className="h-6 w-6 text-emerald-800" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-gray-900">Crop Catalogue</h3>
                  <p className="text-[10px] text-gray-400 font-medium">Browse our active product offerings.</p>
                </div>
              </div>
              <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
                {productsCount} Items
              </span>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {products.map(p => (
                <li key={p.id}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="text-xs font-bold text-gray-700 hover:text-emerald-800 flex items-center group transition-colors"
                  >
                    <ArrowRight className="h-3.5 w-3.5 mr-2 text-gray-300 group-hover:text-emerald-800 transition-colors shrink-0" />
                    <span>{p.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Blogs Column */}
          <div className="bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-gray-900">Articles &amp; Blogs</h3>
                  <p className="text-[10px] text-gray-400 font-medium">Read about our sourcing and farming standards.</p>
                </div>
              </div>
              <span className="text-[10px] font-extrabold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-100">
                {blogsCount} Posts
              </span>
            </div>

            <ul className="space-y-3.5">
              {blogs.map(b => (
                <li key={b.id}>
                  <Link
                    href={`/blog/${b.slug}`}
                    className="text-xs font-bold text-gray-700 hover:text-emerald-800 flex items-center group transition-colors"
                  >
                    <ArrowRight className="h-3.5 w-3.5 mr-2 text-gray-300 group-hover:text-emerald-800 transition-colors shrink-0" />
                    <span className="truncate">{b.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </section>

      </div>
    </div>
  );
}

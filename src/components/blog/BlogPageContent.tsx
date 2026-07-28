'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Calendar, User, Clock, ArrowRight } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  readTime: string;
  publishedAt: string;
}

interface BlogPageContentProps {
  initialBlogs: Blog[];
}

export const BlogPageContent: React.FC<BlogPageContentProps> = ({ initialBlogs }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { name: 'All Topics', slug: 'all' },
    { name: 'Health & Nutrition', slug: 'Health & Nutrition' },
    { name: 'Culinary Secrets', slug: 'Culinary Secrets' },
    { name: 'Agricultural Sourcing', slug: 'Agricultural Sourcing' },
  ];

  // Filter articles based on keyword search and category selector
  const filteredBlogs = initialBlogs.filter(blog => {
    if (selectedCategory !== 'all' && blog.category !== selectedCategory) {
      return false;
    }
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const matchTitle = blog.title.toLowerCase().includes(term);
      const matchExcerpt = blog.excerpt.toLowerCase().includes(term);
      const matchContent = blog.content.toLowerCase().includes(term);
      if (!matchTitle && !matchExcerpt && !matchContent) return false;
    }
    return true;
  });

  return (
    <div className="space-y-12">
      {/* Search & Category filter header bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8 flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`text-xs font-semibold px-4 py-2.5 rounded-full border transition-all cursor-pointer focus:outline-none ${
                selectedCategory === cat.slug
                  ? 'bg-emerald-800 border-emerald-800 text-white font-bold shadow-md shadow-emerald-900/10'
                  : 'bg-white border-gray-200 text-gray-600 hover:border-emerald-800 hover:text-emerald-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="md:col-span-4 relative">
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search articles..."
            className="w-full text-xs bg-gray-50 border border-gray-100 rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
          />
          <Search className="absolute left-3 top-3 h-4.5 w-4.5 text-gray-400" />
        </div>
      </div>

      {/* Articles Grid */}
      {filteredBlogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredBlogs.map(blog => (
            <article
              key={blog.id}
              className="bg-white border border-gray-100 rounded-3xl p-6 hover:shadow-2xl hover:shadow-black/2 hover:border-emerald-700/5 transition-all duration-300 flex flex-col h-full premium-shadow group"
            >
              {/* Cover Image */}
              <div className="relative aspect-video w-full bg-gray-50 rounded-2xl overflow-hidden shrink-0">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover group-hover:scale-103 transition-transform duration-500"
                  unoptimized
                />
                <span className="absolute top-4 left-4 text-[9px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50/95 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-emerald-700/10 shadow-xs">
                  {blog.category}
                </span>
              </div>

              {/* Text content details */}
              <div className="flex-grow flex flex-col justify-between pt-5 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                    <span className="flex items-center space-x-1">
                      <User className="h-3 w-3 text-amber-500" />
                      <span>{blog.author}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3 text-amber-500" />
                      <span>{formatDate(blog.publishedAt)}</span>
                    </span>
                  </div>
                  <Link href={`/blog/${blog.slug}`}>
                    <h3 className="font-serif text-lg font-bold text-gray-900 group-hover:text-emerald-800 transition-colors leading-snug line-clamp-2">
                      {blog.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                    {blog.excerpt}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-gray-50/50">
                  <span className="flex items-center space-x-1 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                    <Clock className="h-3.5 w-3.5 text-gray-300" />
                    <span>{blog.readTime}</span>
                  </span>
                  
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-800 hover:text-amber-600 transition-colors cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-100">
          <p className="text-sm text-gray-500 font-medium">
            No articles match your keyword filters.
          </p>
        </div>
      )}

    </div>
  );
};
export default BlogPageContent;

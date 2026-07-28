'use client';

import React, { useState } from 'react';
import Accordion from '@/components/ui/Accordion';
import { Search, HelpCircle } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

interface FaqPageContentProps {
  initialFaqs: FaqItem[];
}

export const FaqPageContent: React.FC<FaqPageContentProps> = ({ initialFaqs }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { name: 'All FAQs', slug: 'all' },
    { name: 'General Inquiries', slug: 'general' },
    { name: 'Product Sourcing', slug: 'products' },
    { name: 'Quality &amp; Testing', slug: 'quality' },
    { name: 'Retailer / Dealer', slug: 'dealer' },
    { name: 'Area Distributor', slug: 'distributor' },
  ];

  // Filter FAQs based on active category tab and search query keyword
  const filteredFaqs = initialFaqs.filter(faq => {
    if (selectedCategory !== 'all' && faq.category !== selectedCategory) {
      return false;
    }
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const matchQ = faq.question.toLowerCase().includes(term);
      const matchA = faq.answer.toLowerCase().includes(term);
      if (!matchQ && !matchA) return false;
    }
    return true;
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      
      {/* Category Tabs Sidebar */}
      <div className="lg:col-span-3 flex flex-col space-y-1.5 bg-gray-50/50 p-4 rounded-3xl border border-gray-100">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-600 px-3 pb-3 border-b border-gray-100/50 mb-2 block">
          FAQ Categories
        </span>
        {categories.map(cat => (
          <button
            key={cat.slug}
            onClick={() => setSelectedCategory(cat.slug)}
            className={`w-full text-left text-xs py-2.5 px-3.5 rounded-xl font-semibold transition-all cursor-pointer focus:outline-none ${
              selectedCategory === cat.slug
                ? 'bg-emerald-800 text-white shadow-md shadow-emerald-950/15'
                : 'text-gray-600 hover:bg-gray-100/80 hover:text-emerald-800'
            }`}
          >
            {cat.name.replace('&amp;', '&')}
          </button>
        ))}
      </div>

      {/* Search Input & Accordion list */}
      <div className="lg:col-span-9 space-y-6">
        
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Type your question keywords..."
            className="w-full text-xs bg-gray-50 border border-gray-100 rounded-2xl pl-11 pr-4 py-3.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors shadow-xs"
          />
          <Search className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gray-400" />
        </div>

        <div className="flex justify-between items-center text-xs text-gray-400 font-bold uppercase tracking-wider">
          <span>Found {filteredFaqs.length} answered questions</span>
          {selectedCategory !== 'all' && (
            <span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/50">
              Filter: {selectedCategory}
            </span>
          )}
        </div>

        {filteredFaqs.length > 0 ? (
          <Accordion items={filteredFaqs} />
        ) : (
          <div className="text-center py-16 bg-gray-50 border border-dashed border-gray-100 rounded-3xl space-y-2">
            <HelpCircle className="h-8 w-8 text-gray-300 mx-auto" />
            <p className="text-xs text-gray-500 font-medium">
              No matching questions found in this category.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchTerm('');
              }}
              className="text-xs font-bold text-amber-600 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
export default FaqPageContent;

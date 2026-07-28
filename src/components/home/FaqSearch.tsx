'use client';

import React, { useState } from 'react';
import Accordion from '../ui/Accordion';
import { Search } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

interface FaqSearchProps {
  initialFaqs: FaqItem[];
}

export const FaqSearch: React.FC<FaqSearchProps> = ({ initialFaqs }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFaqs = initialFaqs.filter(
    faq =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-3xl mx-auto w-full">
      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Search questions e.g. organic, shelf life, shipping..."
          className="w-full text-sm bg-gray-50 border border-gray-100 rounded-2xl pl-11 pr-4 py-3.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors shadow-xs"
        />
        <Search className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gray-400" />
      </div>

      {/* FAQs List */}
      {filteredFaqs.length > 0 ? (
        <Accordion items={filteredFaqs} />
      ) : (
        <div className="text-center py-10 bg-gray-50 rounded-3xl border border-dashed border-gray-100">
          <p className="text-sm text-gray-500 font-medium">
            No matching questions found. Try searching for something else.
          </p>
        </div>
      )}
    </div>
  );
};
export default FaqSearch;

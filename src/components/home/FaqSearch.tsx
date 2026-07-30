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

const defaultFaqs: FaqItem[] = [
  {
    id: '1',
    question: 'Are Vemula Foods grains 100% unpolished?',
    answer: 'Yes! All our staple rice, pulses, and millets retain their natural outer bran coat without any chemical polishing, artificial colors, or mineral oils.',
    category: 'general'
  },
  {
    id: '2',
    question: 'What is Optical Sortex Cleaning?',
    answer: 'Sortex cleaning uses advanced optical cameras and laser sensors to detect and reject damaged grains, discolored seeds, or foreign particles with 99.9% accuracy.',
    category: 'quality'
  },
  {
    id: '3',
    question: 'Do you offer free doorstep delivery?',
    answer: 'We provide free doorstep delivery across India on all consumer orders above ₹999.',
    category: 'general'
  },
  {
    id: '4',
    question: 'How can I become a wholesale dealer or distributor?',
    answer: 'Visit our Authorized Dealer Portal (/dealer) or Distributor Application (/distributor) to submit your commercial inquiry and access wholesale pricing.',
    category: 'b2b'
  }
];

interface FaqSearchProps {
  initialFaqs?: FaqItem[];
}

export const FaqSearch: React.FC<FaqSearchProps> = ({ initialFaqs = defaultFaqs }) => {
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

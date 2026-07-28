'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface TestimonialItem {
  id: string | number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image?: string;
}

interface TestimonialsProps {
  items?: TestimonialItem[];
}

export const Testimonials: React.FC<TestimonialsProps> = ({ items }) => {
  const defaultItems: TestimonialItem[] = [
    {
      id: 1,
      name: 'Ravi Teja',
      role: 'Proprietor',
      company: 'Teja Supermarkets, Hyderabad',
      content: 'Our customers love the consistency of Vemula Foods Basmati Rice and Toor Dal. The packaging is premium, and their supply chain is highly reliable.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Sunita Sharma',
      role: 'Home Maker',
      company: 'Delhi',
      content: 'The Sharbati Atta is exceptionally soft. Rotis stay soft even after 6 hours. I feel secure feeding my family healthy, unpolished dals.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Chef Vikrant Kapoor',
      role: 'Executive Chef',
      company: 'The Grand Palace Hotel',
      content: 'For a chef, grain elongation and aroma are everything. Vemula Foods Aged Basmati performs consistently in every batch. Truly a premium product.',
      rating: 5,
    },
  ];

  const activeItems = items || defaultItems;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {activeItems.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="bg-white border border-gray-100 rounded-3xl p-6 hover:shadow-xl hover:shadow-black/2 hover:border-emerald-700/5 transition-all duration-300 flex flex-col justify-between space-y-6 premium-shadow"
        >
          {/* Star Rating & Quote */}
          <div className="space-y-4">
            <div className="flex items-center space-x-1">
              {Array.from({ length: item.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400 shrink-0" />
              ))}
            </div>
            <p className="text-sm text-gray-600 italic leading-relaxed font-medium">
              &ldquo;{item.content}&rdquo;
            </p>
          </div>

          {/* Reviewer Details */}
          <div className="flex items-center space-x-3.5 pt-4 border-t border-gray-50/50">
            {/* Elegant initials circle placeholder */}
            <div className="h-11 w-11 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-800 text-sm font-extrabold uppercase shrink-0">
              {item.name.charAt(0)}
            </div>
            <div className="space-y-0.5">
              <h4 className="font-serif text-sm font-bold text-gray-900">
                {item.name}
              </h4>
              <span className="block text-[11px] text-gray-500 font-semibold uppercase tracking-wider">
                {item.role}, {item.company}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
export default Testimonials;

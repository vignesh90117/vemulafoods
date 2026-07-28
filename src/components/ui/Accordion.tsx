'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AccordionItem {
  id: string | number;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({ items, allowMultiple = false }) => {
  const [openIds, setOpenIds] = useState<(string | number)[]>([]);

  const toggleItem = (id: string | number) => {
    if (allowMultiple) {
      if (openIds.includes(id)) {
        setOpenIds(openIds.filter(x => x !== id));
      } else {
        setOpenIds([...openIds, id]);
      }
    } else {
      if (openIds.includes(id)) {
        setOpenIds([]);
      } else {
        setOpenIds([id]);
      }
    }
  };

  return (
    <div className="space-y-4 w-full">
      {items.map(item => {
        const isOpen = openIds.includes(item.id);
        
        return (
          <div
            key={item.id}
            className="border border-gray-100 rounded-2xl bg-white hover:border-emerald-700/10 hover:shadow-lg hover:shadow-black/2 transition-all duration-300 overflow-hidden"
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full flex items-center justify-between p-5 text-left font-serif text-base font-bold text-emerald-900 focus:outline-none cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`h-4 w-4 text-amber-600 transition-transform duration-300 shrink-0 ml-4 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                >
                  <div className="px-5 pb-5 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-50/50 font-medium">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
export default Accordion;

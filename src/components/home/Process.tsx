'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, TestTube2, Sparkles, Box } from 'lucide-react';

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

interface ProcessProps {
  steps?: ProcessStep[];
}

export const Process: React.FC<ProcessProps> = ({ steps }) => {
  const defaultSteps: ProcessStep[] = [
    { step: '1', title: 'Farm Sourcing', description: 'Partnering directly with crop unions at harvest season to secure premium grains.' },
    { step: '2', title: 'Rigorous Testing', description: 'Verifying moisture indexes, grain lengths, and ensuring zero chemical additives.' },
    { step: '3', title: 'Optical Sorting', description: 'Passing raw grains through advanced optical sortex machines to eliminate impurities.' },
    { step: '4', title: 'Premium Packaging', description: 'Sealing grains in nitrogen-flushed packages to preserve natural crop oils and shelf life.' },
  ];

  const activeSteps = steps || defaultSteps;

  const getIcon = (stepNum: string) => {
    switch (stepNum) {
      case '1':
        return <Sprout className="h-6 w-6 text-emerald-700" />;
      case '2':
        return <TestTube2 className="h-6 w-6 text-emerald-700" />;
      case '3':
        return <Sparkles className="h-6 w-6 text-emerald-700" />;
      default:
        return <Box className="h-6 w-6 text-emerald-700" />;
    }
  };

  return (
    <div className="relative pt-6">
      {/* Connecting line on desktop */}
      <div className="absolute top-1/2 left-12 right-12 h-0.5 bg-gray-100 -translate-y-12 hidden lg:block z-0" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
        {activeSteps.map((item, index) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 bg-white border border-gray-50 rounded-3xl p-6 shadow-xs"
          >
            {/* Step Icon Badge */}
            <div className="relative">
              <div className="h-16 w-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shadow-xs">
                {getIcon(item.step)}
              </div>
              <span className="absolute -top-2.5 -right-2.5 h-6 w-6 rounded-full bg-amber-500 text-white font-extrabold text-[11px] flex items-center justify-center border-2 border-white shadow-xs">
                {item.step}
              </span>
            </div>

            {/* Step Content */}
            <div className="space-y-1.5">
              <h3 className="font-serif text-base font-bold text-gray-900 capitalize">
                {item.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
export default Process;

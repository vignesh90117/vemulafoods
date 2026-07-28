'use client';

import React from 'react';
import { useCompare } from '@/context/CompareContext';
import { X, Scale, Check, AlertTriangle, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export const ProductComparison: React.FC = () => {
  const { compareItems, removeFromCompare, clearCompare, isOpen, setIsOpen } = useCompare();

  if (!isOpen) return null;

  // Gather unique nutrition keys across compared products
  const getNutritionKeys = () => {
    const keys = new Set<string>();
    compareItems.forEach(item => {
      try {
        const nutObj = JSON.parse(item.nutrition);
        Object.keys(nutObj).forEach(k => {
          if (k !== 'servingSize') keys.add(k);
        });
      } catch (e) {}
    });
    return Array.from(keys);
  };

  const nutritionKeys = getNutritionKeys();

  const getNutritionVal = (product: any, key: string) => {
    try {
      const nutObj = JSON.parse(product.nutrition);
      return nutObj[key] || '-';
    } catch (e) {
      return '-';
    }
  };

  const getServingSize = (product: any) => {
    try {
      const nutObj = JSON.parse(product.nutrition);
      return nutObj.servingSize || '-';
    } catch (e) {
      return '-';
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-black/40 backdrop-blur-xs"
        />

        {/* Comparison Panel Drawer */}
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 150 }}
          className="relative w-full max-w-6xl bg-white rounded-t-3xl shadow-2xl border-t border-gray-100 z-50 overflow-hidden"
          style={{ maxHeight: '85vh' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
            <div className="flex items-center space-x-2">
              <Scale className="h-5 w-5 text-emerald-800" />
              <h2 className="text-lg font-bold text-gray-900 font-serif">
                Product Comparison Matrix
              </h2>
              <span className="text-xs text-gray-500 font-medium">
                (Comparing {compareItems.length} of 3 items)
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={clearCompare}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50 transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear All</span>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Compare Table Area */}
          <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(85vh - 75px)' }}>
            {compareItems.length === 0 ? (
              <div className="py-20 text-center flex flex-col items-center justify-center space-y-3">
                <Scale className="h-12 w-12 text-gray-300" />
                <p className="text-gray-500 text-sm font-medium">
                  No products selected for comparison.
                </p>
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-emerald-800 text-white rounded-xl text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
                >
                  Browse Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-6 min-w-[800px]">
                {/* Attribute Names Column */}
                <div className="col-span-1 space-y-6 pt-2">
                  <div className="h-28 flex items-end">
                    <span className="text-xs font-extrabold uppercase text-amber-600 tracking-wider">
                      Specifications
                    </span>
                  </div>
                  <div className="space-y-4 text-xs font-bold text-gray-500 divide-y divide-gray-50">
                    <div className="py-2">Category</div>
                    <div className="py-2">Availability</div>
                    <div className="py-2">Packaging Sizes</div>
                    <div className="py-2">Serving Size</div>
                    {nutritionKeys.map(key => (
                      <div key={key} className="py-2 capitalize">
                        {key} (per serving)
                      </div>
                    ))}
                    <div className="py-3">Key Sourcing Benefits</div>
                  </div>
                </div>

                {/* Product Data Columns */}
                {compareItems.map(item => (
                  <div key={item.id} className="col-span-1 bg-gray-50/40 rounded-2xl border border-gray-100 p-4 relative space-y-6">
                    {/* Delete Trigger */}
                    <button
                      onClick={() => removeFromCompare(item.id)}
                      className="absolute top-2 right-2 p-1 bg-white hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-full border border-gray-100 shadow-sm cursor-pointer"
                      title="Remove product"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>

                    {/* Product Basic Summary */}
                    <div className="h-28 flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider bg-emerald-50 px-2 py-0.5 rounded">
                          {item.categorySlug}
                        </span>
                        <h3 className="font-serif text-sm font-extrabold text-gray-900 line-clamp-2 mt-1">
                          {item.name}
                        </h3>
                      </div>
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="text-xs text-amber-600 font-semibold hover:underline block cursor-pointer"
                      >
                        View Details →
                      </Link>
                    </div>

                    {/* Specifications list matching rows */}
                    <div className="space-y-4 text-xs divide-y divide-gray-100 text-gray-900 font-medium">
                      <div className="py-2 capitalize">{item.categorySlug}</div>
                      <div className="py-2 flex items-center">
                        {item.availability ? (
                          <span className="flex items-center space-x-1 text-emerald-700">
                            <Check className="h-3.5 w-3.5" />
                            <span>In Stock</span>
                          </span>
                        ) : (
                          <span className="flex items-center space-x-1 text-red-500">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            <span>Out of Stock</span>
                          </span>
                        )}
                      </div>
                      <div className="py-2 line-clamp-1" title={item.sizes}>
                        {item.sizes}
                      </div>
                      <div className="py-2">{getServingSize(item)}</div>

                      {/* Nutrition Rows */}
                      {nutritionKeys.map(key => (
                        <div key={key} className="py-2 font-semibold">
                          {getNutritionVal(item, key)}
                        </div>
                      ))}

                      {/* Sourcing Benefits */}
                      <div className="py-3">
                        <ul className="space-y-1 text-[11px] text-gray-600">
                          {item.benefits
                            .split(';')
                            .slice(0, 4)
                            .map((benefit, i) => (
                              <li key={i} className="flex items-start space-x-1">
                                <span className="text-emerald-700 font-bold shrink-0">•</span>
                                <span className="line-clamp-1">{benefit}</span>
                              </li>
                            ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Empty column placeholder if less than 3 compared */}
                {compareItems.length < 3 &&
                  Array.from({ length: 3 - compareItems.length }).map((_, i) => (
                    <div
                      key={i}
                      className="col-span-1 rounded-2xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center p-6 text-center text-gray-400 space-y-2"
                    >
                      <Scale className="h-8 w-8 text-gray-200" />
                      <span className="text-xs">Add another product to compare specifications</span>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
export default ProductComparison;

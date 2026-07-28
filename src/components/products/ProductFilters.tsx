'use client';

import React from 'react';
import { Search, SlidersHorizontal, Check } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface ProductFiltersProps {
  categories: Category[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedSize: string;
  setSelectedSize: (size: string) => void;
  showOnlyAvailable: boolean;
  setShowOnlyAvailable: (avail: boolean) => void;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  searchTerm,
  setSearchTerm,
  selectedSize,
  setSelectedSize,
  showOnlyAvailable,
  setShowOnlyAvailable,
}) => {
  const sizes = ['All Sizes', '500g', '1kg', '5kg', '10kg', '25kg'];

  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-6 space-y-6 shadow-sm shadow-black/1">
      {/* Header */}
      <div className="flex items-center space-x-2 pb-4 border-b border-gray-50">
        <SlidersHorizontal className="h-4.5 w-4.5 text-emerald-800" />
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider font-sans">
          Filter Options
        </h3>
      </div>

      {/* Keyword Search */}
      <div className="space-y-2">
        <label htmlFor="search" className="text-xs font-bold text-gray-700">
          Search Products
        </label>
        <div className="relative">
          <input
            id="search"
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search e.g. Basmati..."
            className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl pl-9 pr-3 py-3 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
          />
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        </div>
      </div>

      {/* Category List */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-gray-700 block">Categories</span>
        <div className="flex flex-col space-y-1.5">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`w-full text-left text-xs py-2 px-3 rounded-lg font-medium transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-emerald-50 text-emerald-800 font-bold'
                : 'text-gray-600 hover:bg-gray-50 hover:text-emerald-800'
            }`}
          >
            All Products
          </button>
          {categories.map(cat => (
            <button
              key={cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`w-full text-left text-xs py-2 px-3 rounded-lg font-medium transition-colors cursor-pointer ${
                selectedCategory === cat.slug
                  ? 'bg-emerald-50 text-emerald-800 font-bold'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-emerald-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Packaging Size Filters */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-gray-700 block">Packaging Sizes</span>
        <div className="flex flex-wrap gap-1.5">
          {sizes.map(size => {
            const isSelected =
              size === 'All Sizes' ? selectedSize === '' : selectedSize === size;
            
            return (
              <button
                key={size}
                onClick={() => setSelectedSize(size === 'All Sizes' ? '' : size)}
                className={`text-[10px] font-semibold px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500 border-amber-500 text-white'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-amber-500 hover:text-amber-600'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sourcing Availability */}
      <div className="pt-2 border-t border-gray-50 flex items-center justify-between">
        <label htmlFor="available" className="text-xs font-bold text-gray-700 cursor-pointer">
          In Stock Only
        </label>
        <button
          id="available"
          onClick={() => setShowOnlyAvailable(!showOnlyAvailable)}
          className={`h-5 w-5 rounded-md border flex items-center justify-center transition-colors cursor-pointer focus:outline-none ${
            showOnlyAvailable
              ? 'bg-emerald-800 border-emerald-800 text-white'
              : 'bg-white border-gray-200 text-transparent hover:border-emerald-800'
          }`}
          aria-label="Filter by availability"
        >
          <Check className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
export default ProductFilters;

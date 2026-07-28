'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import ProductCard from './ProductCard';
import ProductFilters from './ProductFilters';
import { Modal } from '../ui/Modal';
import { Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface Product {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  description: string;
  nutrition: string;
  benefits: string;
  sizes: string;
  images: string;
  availability: boolean;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

interface ProductsPageContentProps {
  initialProducts: Product[];
  categories: Category[];
}

export const ProductsPageContent: React.FC<ProductsPageContentProps> = ({
  initialProducts,
  categories,
}) => {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Read initial query filters
  const categoryParam = searchParams.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);

  // Enquiry Modal States
  const [enquiryProduct, setEnquiryProduct] = useState<string | null>(null);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [enquiryLoading, setEnquiryLoading] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  // Update selected category when query parameter changes
  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  // Synchronize category state with URL parameters
  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    const params = new URLSearchParams(window.location.search);
    if (cat === 'all') {
      params.delete('category');
    } else {
      params.set('category', cat);
    }
    router.replace(`/products?${params.toString()}`, { scroll: false });
  };

  // Filter products locally based on multiple states
  const filteredProducts = initialProducts.filter(product => {
    // 1. Category filter
    if (selectedCategory !== 'all' && product.categorySlug !== selectedCategory) {
      return false;
    }
    // 2. Keyword search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const matchName = product.name.toLowerCase().includes(term);
      const matchDesc = product.description.toLowerCase().includes(term);
      const matchBenefits = product.benefits.toLowerCase().includes(term);
      if (!matchName && !matchDesc && !matchBenefits) return false;
    }
    // 3. Packaging Size filter
    if (selectedSize) {
      const productSizes = product.sizes.split(',').map(s => s.trim());
      if (!productSizes.includes(selectedSize)) return false;
    }
    // 4. Availability filter
    if (showOnlyAvailable && !product.availability) {
      return false;
    }
    return true;
  });

  const handleOpenEnquiry = (productName: string) => {
    setEnquiryProduct(productName);
    setEnquirySubmitted(false);
    setEnquiryForm({
      name: '',
      email: '',
      phone: '',
      message: `Namaste, I am interested in Vemula Foods ${productName}. Please share price quotes and dealership delivery terms.`,
    });
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryLoading(true);

    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: enquiryForm.name,
          email: enquiryForm.email,
          phone: enquiryForm.phone,
          subject: `Enquiry: ${enquiryProduct}`,
          message: enquiryForm.message,
        }),
      });

      if (res.ok) {
        setEnquirySubmitted(true);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setEnquiryLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar Filter Panel */}
      <div className="lg:col-span-1">
        <ProductFilters
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={handleCategoryChange}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
          showOnlyAvailable={showOnlyAvailable}
          setShowOnlyAvailable={setShowOnlyAvailable}
        />
      </div>

      {/* Products Grid Output */}
      <div className="lg:col-span-3 space-y-6">
        <div className="flex justify-between items-center text-xs text-gray-500 font-bold uppercase tracking-wider">
          <span>Showing {filteredProducts.length} crop products</span>
          {selectedCategory !== 'all' && (
            <span className="text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200/50">
              Category: {selectedCategory}
            </span>
          )}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(prod => (
              <ProductCard
                key={prod.id}
                product={prod}
                onEnquire={handleOpenEnquiry}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-gray-50 border border-dashed border-gray-100 rounded-3xl space-y-3">
            <p className="text-sm text-gray-500 font-medium">
              No products match your active filter combinations.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchTerm('');
                setSelectedSize('');
                setShowOnlyAvailable(false);
              }}
              className="text-xs font-bold text-amber-600 hover:underline"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* Enquiry Modal */}
      <Modal
        isOpen={enquiryProduct !== null}
        onClose={() => setEnquiryProduct(null)}
        title={`Inquire about ${enquiryProduct}`}
      >
        {enquirySubmitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="h-16 w-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mx-auto text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-serif text-lg font-bold text-gray-900">Enquiry Received!</h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed font-medium">
              Thank you for inquiring about {enquiryProduct}. Our local area sales manager will email you the catalog and pricing list shortly.
            </p>
            <button
              onClick={() => setEnquiryProduct(null)}
              className="mt-4 px-5 py-2.5 bg-emerald-800 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 cursor-pointer"
            >
              Back to Products
            </button>
          </div>
        ) : (
          <form onSubmit={handleEnquirySubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">{t('common.name')}</label>
                <input
                  type="text"
                  required
                  value={enquiryForm.name}
                  onChange={e => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                  placeholder="e.g. Anand Gowda"
                  className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">{t('common.phone')}</label>
                <input
                  type="tel"
                  required
                  value={enquiryForm.phone}
                  onChange={e => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                  placeholder="e.g. 9876543210"
                  className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">{t('common.email')}</label>
              <input
                type="email"
                required
                value={enquiryForm.email}
                onChange={e => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                placeholder="e.g. anand@email.com"
                className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">Message / Sourcing Requirements</label>
              <textarea
                rows={4}
                required
                value={enquiryForm.message}
                onChange={e => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={enquiryLoading}
              className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center space-x-1.5 cursor-pointer focus:outline-none"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{enquiryLoading ? 'Submitting...' : 'Send Enquiry Inquiry'}</span>
            </button>
          </form>
        )}
      </Modal>
    </div>
  );
};
export default ProductsPageContent;

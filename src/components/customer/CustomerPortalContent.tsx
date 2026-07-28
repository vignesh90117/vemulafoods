'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  Check, 
  Plus, 
  Minus, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Zap, 
  Package, 
  ArrowRight,
  Clock,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { getProductPrice } from '@/lib/prices';
import Toast from '@/components/ui/Toast';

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
}

interface CustomerPortalContentProps {
  initialProducts: Product[];
  categories: Category[];
}

export const CustomerPortalContent: React.FC<CustomerPortalContentProps> = ({
  initialProducts,
  categories,
}) => {
  const router = useRouter();
  const { addToCart, cartCount } = useCart();

  // State management
  const [activeTab, setActiveTab] = useState<'shop' | 'tracking' | 'offers'>('shop');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [toastMsg, setToastMsg] = useState<string>('');
  const [addedItemSlug, setAddedItemSlug] = useState<string | null>(null);

  // Order tracking state
  const [trackOrderId, setTrackOrderId] = useState<string>('');
  const [trackingResult, setTrackingResult] = useState<any>(null);
  const [trackingError, setTrackingError] = useState<string>('');
  const [trackingLoading, setTrackingLoading] = useState<boolean>(false);

  // Helper for product image
  const getProductImage = (imgStr: string) => {
    if (!imgStr) return '/images/products/basmati.png';
    return imgStr.split(',')[0].trim();
  };

  // Helper for available sizes
  const getProductSizes = (sizesStr: string) => {
    if (!sizesStr) return ['1kg', '5kg', '10kg'];
    return sizesStr.split(',').map(s => s.trim());
  };

  // Get selected size for product
  const getSelectedSize = (productId: string, sizesStr: string) => {
    if (selectedSizes[productId]) return selectedSizes[productId];
    return getProductSizes(sizesStr)[0];
  };

  // Set selected size
  const handleSizeChange = (productId: string, size: string) => {
    setSelectedSizes(prev => ({ ...prev, [productId]: size }));
  };

  // Get selected quantity
  const getQuantity = (productId: string) => {
    return quantities[productId] || 1;
  };

  // Handle quantity change
  const handleQuantityChange = (productId: string, delta: number) => {
    const current = getQuantity(productId);
    const updated = Math.max(1, current + delta);
    setQuantities(prev => ({ ...prev, [productId]: updated }));
  };

  // Handle Add to Cart
  const handleAddToCart = (product: Product) => {
    const size = getSelectedSize(product.id, product.sizes);
    const qty = getQuantity(product.id);
    const image = getProductImage(product.images);

    addToCart(
      {
        id: product.id,
        name: product.name,
        slug: product.slug,
        image,
      },
      size,
      qty
    );

    setAddedItemSlug(product.slug);
    setToastMsg(`Added ${qty}x ${product.name} (${size}) to cart!`);
    setTimeout(() => setAddedItemSlug(null), 1500);
  };

  // Handle Instant Buy Now
  const handleBuyNow = (product: Product) => {
    handleAddToCart(product);
    router.push('/checkout');
  };

  // Filter products
  const filteredProducts = initialProducts.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.categorySlug === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Track order API handler
  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackOrderId.trim()) return;

    setTrackingLoading(true);
    setTrackingError('');
    setTrackingResult(null);

    try {
      // Formatted query
      const formattedId = trackOrderId.trim();
      const res = await fetch(`/api/orders?search=${encodeURIComponent(formattedId)}`);
      if (!res.ok) throw new Error('Order not found');
      
      const orders = await res.json();
      if (Array.isArray(orders) && orders.length > 0) {
        setTrackingResult(orders[0]);
      } else {
        setTrackingError('No order found matching this Order ID or Email. Please check your confirmation mail.');
      }
    } catch (err) {
      setTrackingError('Failed to fetch tracking status. Please verify your Order ID.');
    } finally {
      setTrackingLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      <Toast message={toastMsg} type="success" onClose={() => setToastMsg('')} />

      {/* Customer Header Banner Perks */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-emerald-800/60">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-amber-500/10 to-transparent pointer-events-none" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20 inline-block">
              🛒 Customer Shopping Hub
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-extrabold tracking-tight">
              Pure Unpolished Staples Direct to Your Kitchen
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/70 max-w-xl font-medium leading-relaxed">
              Order fresh Basmati, organic dals, whole wheat atta, and millets with free doorstep delivery on orders above ₹999.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
            <Link
              href="/checkout"
              className="w-full py-3.5 px-6 rounded-2xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold text-xs transition-all shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>View Shopping Cart ({cartCount})</span>
            </Link>
            <Link
              href="/checkout"
              className="w-full py-3.5 px-6 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs transition-all text-center flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Instant Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Perks ribbon */}
        <div className="mt-6 pt-6 border-t border-emerald-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="flex items-center justify-center space-x-2 text-[11px] font-bold text-emerald-200">
            <Truck className="h-4 w-4 text-amber-400" />
            <span>Free Shipping &gt; ₹999</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-[11px] font-bold text-emerald-200">
            <ShieldCheck className="h-4 w-4 text-amber-400" />
            <span>Cash on Delivery (COD)</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-[11px] font-bold text-emerald-200">
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span>100% Sortex Clean</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-[11px] font-bold text-emerald-200">
            <Clock className="h-4 w-4 text-amber-400" />
            <span>24h Dispatch Speed</span>
          </div>
        </div>
      </div>

      {/* Customer Navigation Tabs */}
      <div className="flex justify-center border-b pb-4">
        <div className="bg-gray-100 p-1.5 rounded-2xl flex space-x-2 border">
          <button
            onClick={() => setActiveTab('shop')}
            className={`px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center space-x-2 ${
              activeTab === 'shop'
                ? 'bg-emerald-800 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Shop Catalogue ({initialProducts.length})</span>
          </button>
          
          <button
            onClick={() => setActiveTab('tracking')}
            className={`px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center space-x-2 ${
              activeTab === 'tracking'
                ? 'bg-emerald-800 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Package className="h-4 w-4" />
            <span>Track Customer Order</span>
          </button>

          <button
            onClick={() => setActiveTab('offers')}
            className={`px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center space-x-2 ${
              activeTab === 'offers'
                ? 'bg-emerald-800 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Zap className="h-4 w-4 text-amber-400" />
            <span>Family Savings Bundles</span>
          </button>
        </div>
      </div>

      {/* TAB 1: SHOP CATALOGUE */}
      {activeTab === 'shop' && (
        <div className="space-y-8">
          
          {/* Search & Category Filter Bar */}
          <div className="bg-white p-4 rounded-3xl border border-gray-150 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search rice, dal, flour..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-xs font-medium text-gray-800 focus:outline-none focus:border-emerald-800 transition-colors"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto overflow-x-auto py-1">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All Categories
              </button>
              {categories.map(c => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.slug)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold capitalize transition-all cursor-pointer ${
                    selectedCategory === c.slug
                      ? 'bg-emerald-800 text-white shadow-xs'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* E-Commerce Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => {
              const sizes = getProductSizes(product.sizes);
              const activeSize = getSelectedSize(product.id, product.sizes);
              const price = getProductPrice(product.slug, activeSize);
              const qty = getQuantity(product.id);
              const image = getProductImage(product.images);
              const isAdded = addedItemSlug === product.slug;

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl border border-gray-150 p-6 flex flex-col justify-between space-y-5 hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
                >
                  {/* Stock Tag */}
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
                      {product.categorySlug}
                    </span>
                    <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-emerald-700 bg-emerald-50/60 px-2 py-0.5 rounded-full border border-emerald-100">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                      <span>In Stock</span>
                    </span>
                  </div>

                  {/* Product Image */}
                  <Link href={`/products/${product.slug}`} className="relative aspect-square w-full bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 flex items-center justify-center p-4 group-hover:scale-102 transition-transform duration-300">
                    <Image
                      src={image}
                      alt={product.name}
                      fill
                      className="object-contain p-2"
                      unoptimized
                    />
                  </Link>

                  {/* Title & Description */}
                  <div className="space-y-1.5">
                    <Link href={`/products/${product.slug}`}>
                      <h3 className="font-serif text-lg font-bold text-gray-900 hover:text-emerald-800 transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-gray-500 font-medium line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Size Selector Radio Buttons */}
                  <div className="space-y-2 pt-2 border-t border-gray-100">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                      Select Bag Size
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {sizes.map(s => (
                        <button
                          key={s}
                          onClick={() => handleSizeChange(product.id, s)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            activeSize === s
                              ? 'bg-emerald-800 text-white shadow-xs'
                              : 'bg-gray-50 border border-gray-200 text-gray-700 hover:border-emerald-700'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price & Quantity Bar */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-bold text-gray-400 uppercase block">Price ({activeSize})</span>
                      <span className="font-mono text-2xl font-extrabold text-emerald-950">
                        ₹{price * qty}
                      </span>
                    </div>

                    {/* Quantity Stepper */}
                    <div className="flex items-center space-x-2 bg-gray-50 border border-gray-200 rounded-xl p-1">
                      <button
                        onClick={() => handleQuantityChange(product.id, -1)}
                        className="p-1 rounded-lg hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-mono font-bold text-xs w-6 text-center text-gray-900">
                        {qty}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(product.id, 1)}
                        className="p-1 rounded-lg hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Add to Cart & Buy Now Buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className={`py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 cursor-pointer border ${
                        isAdded
                          ? 'bg-emerald-900 text-white border-emerald-900'
                          : 'bg-white border-emerald-800 text-emerald-800 hover:bg-emerald-50'
                      }`}
                    >
                      {isAdded ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                      <span>{isAdded ? 'Added!' : 'Add to Cart'}</span>
                    </button>

                    <button
                      onClick={() => handleBuyNow(product)}
                      className="py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold text-xs transition-all shadow-xs flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <span>Buy Now</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16 bg-white rounded-3xl border border-gray-150 space-y-3">
              <Package className="h-10 w-10 text-gray-300 mx-auto" />
              <h4 className="text-base font-bold text-gray-700">No matching products found</h4>
              <p className="text-xs text-gray-400">Try searching for different keywords or resetting your category filter.</p>
              <button
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                className="px-4 py-2 bg-emerald-800 text-white rounded-xl text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: ORDER TRACKER */}
      {activeTab === 'tracking' && (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-gray-150 p-6 sm:p-10 space-y-6 shadow-lg">
          <div className="text-center space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-500/20 inline-block">
              Real-Time Tracking
            </span>
            <h3 className="font-serif text-2xl font-bold text-gray-900">Track Customer Order Status</h3>
            <p className="text-xs text-gray-500 font-medium">Enter your Order ID (e.g. #ORDERS-4EE63C28) or email address below.</p>
          </div>

          <form onSubmit={handleTrackOrder} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Enter Order ID or Email address"
              value={trackOrderId}
              onChange={e => setTrackOrderId(e.target.value)}
              className="flex-grow px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-800 focus:outline-none focus:border-emerald-800"
              required
            />
            <button
              type="submit"
              disabled={trackingLoading}
              className="px-6 py-3 bg-emerald-800 hover:bg-emerald-950 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center justify-center space-x-2"
            >
              {trackingLoading ? <span>Searching...</span> : <><span>Track Order</span><Search className="h-4 w-4" /></>}
            </button>
          </form>

          {trackingError && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-xs font-semibold">
              {trackingError}
            </div>
          )}

          {trackingResult && (
            <div className="p-6 bg-emerald-50/60 border border-emerald-100 rounded-3xl space-y-6">
              <div className="flex justify-between items-start border-b border-emerald-100 pb-4">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400">Order Reference</span>
                  <h4 className="font-serif text-lg font-bold text-gray-900">#{trackingResult.id.toUpperCase()}</h4>
                  <span className="text-xs text-gray-500 font-medium">{trackingResult.customerName} ({trackingResult.customerEmail})</span>
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${
                  trackingResult.orderStatus === 'DELIVERED' 
                    ? 'bg-emerald-800 text-white' 
                    : trackingResult.orderStatus === 'SHIPPED' 
                      ? 'bg-amber-500 text-white' 
                      : 'bg-emerald-100 text-emerald-900'
                }`}>
                  {trackingResult.orderStatus}
                </span>
              </div>

              {/* Progress Timeline */}
              <div className="grid grid-cols-3 gap-2 text-center py-2">
                <div className="space-y-1">
                  <div className="h-3 rounded-full bg-emerald-700" />
                  <span className="text-[10px] font-bold text-emerald-900">1. Order Placed</span>
                </div>
                <div className="space-y-1">
                  <div className={`h-3 rounded-full ${['SHIPPED', 'DELIVERED'].includes(trackingResult.orderStatus) ? 'bg-emerald-700' : 'bg-gray-200'}`} />
                  <span className="text-[10px] font-bold text-gray-600">2. Dispatched</span>
                </div>
                <div className="space-y-1">
                  <div className={`h-3 rounded-full ${trackingResult.orderStatus === 'DELIVERED' ? 'bg-emerald-700' : 'bg-gray-200'}`} />
                  <span className="text-[10px] font-bold text-gray-600">3. Delivered</span>
                </div>
              </div>

              {/* Details breakdown */}
              <div className="bg-white p-4 rounded-2xl border text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-500 font-semibold">Delivery Address</span>
                  <span className="text-gray-900 font-bold">{trackingResult.address}, {trackingResult.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-semibold">Payment Method</span>
                  <span className="text-gray-900 font-bold">{trackingResult.paymentMethod} ({trackingResult.paymentStatus})</span>
                </div>
                <div className="flex justify-between border-t pt-2 font-extrabold text-emerald-950 text-sm">
                  <span>Grand Total</span>
                  <span>₹{trackingResult.totalAmount}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: FAMILY SAVINGS BUNDLES */}
      {activeTab === 'offers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-emerald-950 rounded-3xl p-8 space-y-4 shadow-xl">
            <span className="text-[10px] font-extrabold uppercase tracking-widest bg-emerald-950 text-amber-400 px-3 py-1 rounded-full inline-block">
              Family Saver Pack #1
            </span>
            <h3 className="font-serif text-2xl font-extrabold">Complete Grain &amp; Pulse Combo</h3>
            <p className="text-xs font-semibold opacity-90 leading-relaxed">
              Includes 5kg Aged Basmati Rice + 2kg Unpolished Toor Dal + 2kg Organic Moong Dal + 5kg Stone Ground Atta.
            </p>
            <div className="flex items-center justify-between pt-4 border-t border-emerald-950/20">
              <div>
                <span className="text-xs line-through opacity-70 block">₹1,850</span>
                <span className="font-mono text-3xl font-extrabold">₹1,499</span>
              </div>
              <Link href="/checkout" className="px-6 py-3 bg-emerald-950 text-white rounded-xl text-xs font-bold hover:bg-emerald-900 transition-colors">
                Order Bundle Now
              </Link>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white rounded-3xl p-8 space-y-4 shadow-xl">
            <span className="text-[10px] font-extrabold uppercase tracking-widest bg-amber-500 text-emerald-950 px-3 py-1 rounded-full inline-block">
              Diabetic Friendly Pack #2
            </span>
            <h3 className="font-serif text-2xl font-extrabold">Superfood Millets &amp; Low-GI Rice</h3>
            <p className="text-xs font-medium text-emerald-100/80 leading-relaxed">
              Includes 5kg Sona Masoori Rice + 2kg Whole Jowar + 2kg Finger Millet (Ragi) + 1kg Chana Dal.
            </p>
            <div className="flex items-center justify-between pt-4 border-t border-emerald-800">
              <div>
                <span className="text-xs line-through text-emerald-300/60 block">₹1,420</span>
                <span className="font-mono text-3xl font-extrabold text-amber-400">₹1,199</span>
              </div>
              <Link href="/checkout" className="px-6 py-3 bg-amber-500 text-emerald-950 rounded-xl text-xs font-bold hover:bg-amber-400 transition-colors">
                Order Bundle Now
              </Link>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CustomerPortalContent;

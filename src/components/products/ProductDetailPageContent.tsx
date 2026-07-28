'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, ShieldCheck, Scale, FileDown, MessageSquare, Info, BookOpen, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCompare } from '@/context/CompareContext';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { getProductPrice } from '@/lib/prices';
import { Modal } from '@/components/ui/Modal';
import { ProductJsonLd } from '@/components/common/JsonLd';
import ProductViewer3D from '@/components/products/ProductViewer3D';

interface Product {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  description: string;
  nutrition: string; // JSON string
  benefits: string; // Semicolon-separated string
  sizes: string; // Comma-separated string
  images: string; // Comma-separated string
  availability: boolean;
  brochureUrl: string | null;
}

interface ProductDetailPageContentProps {
  product: Product;
  relatedProducts: Product[];
}

interface GrainSpec {
  aroma: number;
  moisture: string;
  purity: number;
  origin: string;
  soil: string;
  aging: string;
  hotspots: { title: string; desc: string }[];
}

const GRAIN_SPECS: Record<string, GrainSpec> = {
  'premium-basmati-rice': {
    aroma: 98,
    moisture: '11.8%',
    purity: 99.9,
    origin: 'Himalayan Terai Basins',
    soil: 'Mineral-Rich Silt Clay',
    aging: '12 Months Silo Aged',
    hotspots: [
      { title: 'Extra-Long Grain', desc: 'Aged kernel stretches up to 2x its length when cooked.' },
      { title: 'Aged Aroma Cells', desc: '12-month dry-aging concentrates natural acetyl-pyrroline compounds.' },
      { title: 'Gluten-Free Kernel', desc: 'Low glycemic index starch structure for easy digestion.' }
    ]
  },
  'classic-sona-masoori': {
    aroma: 75,
    moisture: '11.2%',
    purity: 99.8,
    origin: 'Krishna-Godavari River Plains',
    soil: 'Dry Deccan Clay-Loam',
    aging: '8 Months Silo Aged',
    hotspots: [
      { title: 'Medium-Grain Slenderness', desc: 'Ideal lightweight composition for daily dining.' },
      { title: 'Zero-Starch Washing', desc: 'Double pre-swept to remove outer mill dust without washing.' },
      { title: 'High-Expansion Yield', desc: 'Absorbs water evenly for fluffier cooked plates.' }
    ]
  },
  'unpolished-toor-dal': {
    aroma: 65,
    moisture: '10.5%',
    purity: 99.9,
    origin: 'Central Deccan Plateau (Latur)',
    soil: 'Black Regur Soil',
    aging: 'Sun-Dried Natural Cure',
    hotspots: [
      { title: 'Natural Fiber Shell', desc: 'Keeps the outer protein-rich seed coat 100% intact.' },
      { title: 'Zero Oil Polish', desc: 'Never coated with talc, oil, or artificial luster sweeps.' },
      { title: 'High Lecithin Yield', desc: 'Rich in healthy essential amino-acids and natural folate.' }
    ]
  },
  'organic-moong-dal': {
    aroma: 60,
    moisture: '10.8%',
    purity: 99.9,
    origin: 'Anantapur Semi-Arid Belt',
    soil: 'Sandy Sandy-Loam Soils',
    aging: 'Naturally Cured',
    hotspots: [
      { title: 'Chemical-Free Wash', desc: 'Sortex cleaned under dry air sweeps without color wash.' },
      { title: 'Unpolished Texture', desc: 'Retains high mineral and dietary fiber count.' },
      { title: 'Quick cooking structure', desc: 'Softens uniformly without turning mushy.' }
    ]
  },
  'whole-jowar-grain': {
    aroma: 50,
    moisture: '9.8%',
    purity: 99.8,
    origin: 'Marathwada Dry Plains',
    soil: 'Semi-Arid Dry Soil',
    aging: 'Dry Silo Cured',
    hotspots: [
      { title: 'Whole Bran Shell', desc: 'Preserves the entire outer grain coating for slow carbs release.' },
      { title: 'High Iron Retention', desc: 'Lab verified retention of essential minerals and zinc.' },
      { title: 'Gluten-Free Kernel', desc: 'Perfect base grain for diabetic-friendly flour milling.' }
    ]
  },
  'whole-ragi-grain': {
    aroma: 55,
    moisture: '9.6%',
    purity: 99.9,
    origin: 'Southern Karnataka Foothills',
    soil: 'Red Sandy Loam Soil',
    aging: 'Dry Silo Cured',
    hotspots: [
      { title: 'Calcium Dense Hull', desc: 'Retains maximum calcium density of any natural cereal.' },
      { title: 'Zero Added Coloring', desc: 'Deep red hue is 100% natural, never color dyed or sprayed.' },
      { title: 'Dietary Fiber Bran', desc: 'Packed with polyphenol antioxidants for cardiac health.' }
    ]
  },
  'atta': {
    aroma: 70,
    moisture: '12.0%',
    purity: 99.9,
    origin: 'Sehore Madhya Bharat plains',
    soil: 'Golden Loam Silt plains',
    aging: 'Freshly Ground',
    hotspots: [
      { title: 'Stone Ground Milling', desc: 'Processed at low temperatures to prevent heat nutrient burn.' },
      { title: 'Zero Maida Blends', desc: '100% whole wheat bran, no refining extraction is done.' },
      { title: 'Natural Bran Elasticity', desc: 'High glutenin fibers for soft, puffy rotis without softeners.' }
    ]
  }
};

export const ProductDetailPageContent: React.FC<ProductDetailPageContentProps> = ({
  product,
  relatedProducts,
}) => {
  const { t } = useLanguage();
  const { compareItems, addToCompare, removeFromCompare } = useCompare();
  const { addToCart } = useCart();

  const isCompared = compareItems.some(item => item.id === product.id);

  // Gallery States
  const images = product.images.split(',').map(img => img.trim());
  const [activeImage, setActiveImage] = useState(images[0]);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.split(',').map(s => s.trim())[0]
  );

  // E-commerce Cart States
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const itemPrice = getProductPrice(product.slug, selectedSize);

  const spec = GRAIN_SPECS[product.slug] || {
    aroma: 60,
    moisture: '11.0%',
    purity: 99.9,
    origin: 'Selected Farm Cooperatives',
    soil: 'Sandy Clay Silt Loam',
    aging: 'Dry Silo Cured',
    hotspots: [
      { title: 'Sortex Pre-Swept', desc: 'Grains are mechanically swept to remove field husks and dust.' },
      { title: 'Nutritious Kernel', desc: 'Unpolished processing locks in vital fibers and minerals.' }
    ]
  };

  // Enquiry Modal States
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [enquiryLoading, setEnquiryLoading] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: `Namaste, I want to enquire about bulk dealership rates for Vemula Foods ${product.name} (packaging size: ${selectedSize}). Please share delivery terms.`,
  });

  const handleCompareToggle = () => {
    if (isCompared) {
      removeFromCompare(product.id);
    } else {
      addToCompare(product);
    }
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
          subject: `Product Enquiry: ${product.name} (${selectedSize})`,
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

  // Parse Nutrition JSON
  let nutritionFacts: Record<string, string> = {};
  let servingSize = '100g';
  try {
    const parsed = JSON.parse(product.nutrition);
    servingSize = parsed.servingSize || '100g';
    Object.keys(parsed).forEach(k => {
      if (k !== 'servingSize') {
        nutritionFacts[k] = parsed[k];
      }
    });
  } catch (e) {}

  // Parse Sourcing Benefits
  const benefitsList = product.benefits.split(';').map(b => b.trim());

  // Set up schema offers
  const schemaOffers = {
    price: '150.00', // Mock baseline pricing for localBusiness aggregates
    priceCurrency: 'INR',
    availability: product.availability ? 'InStock' : 'OutOfStock',
  };

  return (
    <>
      {/* Product JSON-LD Schema */}
      <ProductJsonLd
        name={product.name}
        image={images[0]}
        description={product.description}
        sku={product.id}
        category={product.categorySlug}
        sizes={product.sizes.split(',').map(s => s.trim())}
        offers={schemaOffers}
        url={`https://vemulafoods.com/products/${product.slug}`}
      />

      <div className="space-y-16">
        {/* Main Info Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Large Image & Gallery Grid */}
          <div className="lg:col-span-5 space-y-4">
            <ProductViewer3D
              productName={product.name}
              imageSrc={activeImage}
              slug={product.slug}
              category={product.categorySlug}
            />
            
            {/* Gallery Thumbnails */}
            {images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto py-1">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(img)}
                    className={`relative h-20 w-20 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer focus:outline-none ${
                      activeImage === img ? 'border-amber-500 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image src={img} alt={`thumbnail-${i}`} fill className="object-cover" unoptimized />
                  </button>
                ))}
              </div>
            )}

            {/* Spec Inspection Card */}
            <div className="bg-emerald-950 text-white rounded-3xl p-5 border border-emerald-900/60 shadow-lg space-y-6 pt-6">
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">Exclusive Grain Audit</span>
              </div>
              
              {/* Purity progress bars */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="space-y-1">
                  <span className="text-[8px] font-bold text-emerald-300/70 uppercase tracking-wider block">Aroma</span>
                  <div className="relative h-14 w-14 mx-auto flex items-center justify-center font-mono font-bold text-xs">
                    <svg className="absolute inset-0 transform -rotate-90" viewBox="0 0 36 36">
                      <path className="text-emerald-900/60" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <path className="text-amber-400" strokeDasharray={`${spec.aroma}, 100`} strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    </svg>
                    <span>{spec.aroma}%</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[8px] font-bold text-emerald-300/70 uppercase tracking-wider block">Moisture</span>
                  <div className="h-14 flex items-center justify-center font-mono font-extrabold text-sm text-amber-400">
                    {spec.moisture}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[8px] font-bold text-emerald-300/70 uppercase tracking-wider block">Purity</span>
                  <div className="relative h-14 w-14 mx-auto flex items-center justify-center font-mono font-bold text-xs">
                    <svg className="absolute inset-0 transform -rotate-90" viewBox="0 0 36 36">
                      <path className="text-emerald-900/60" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <path className="text-emerald-400" strokeDasharray={`${spec.purity}, 100`} strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    </svg>
                    <span>{spec.purity}%</span>
                  </div>
                </div>
              </div>

              {/* Origin & Sourcing info */}
              <div className="space-y-3 pt-3 border-t border-emerald-900/60 text-xs font-semibold text-emerald-100/60">
                <div className="flex justify-between">
                  <span>Soil Type</span>
                  <span className="text-white font-bold">{spec.soil}</span>
                </div>
                <div className="flex justify-between">
                  <span>Origin Zone</span>
                  <span className="text-white font-bold">{spec.origin}</span>
                </div>
                <div className="flex justify-between">
                  <span>Aging Code</span>
                  <span className="text-white font-bold">{spec.aging}</span>
                </div>
              </div>
            </div>

            {/* Hotspots Inspector */}
            <div className="bg-white rounded-3xl border p-5 space-y-4">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Microscopic Inspection Hotspots</span>
              
              <div className="space-y-2.5">
                {spec.hotspots.map((hs, i) => (
                  <div key={i} className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-1 hover:border-amber-500/20 transition-all cursor-pointer">
                    <div className="flex items-center space-x-2">
                      <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                      <h5 className="text-xs font-bold text-gray-900">{hs.title}</h5>
                    </div>
                    <p className="text-[10px] text-gray-400 font-medium pl-4 leading-relaxed">{hs.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Description & Purchase Information */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-700/10 inline-block shadow-xs">
                Category: {product.categorySlug}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center space-x-4 pt-1">
                <span className={`inline-flex items-center space-x-1 text-xs font-bold ${
                  product.availability ? 'text-emerald-700' : 'text-red-500'
                }`}>
                  <span className={`h-2.5 w-2.5 rounded-full fill-current ${
                    product.availability ? 'bg-emerald-700 animate-pulse' : 'bg-red-500'
                  }`} />
                  <span>{product.availability ? 'In Stock / Ready for Dispatch' : 'Temporarily Out of Stock'}</span>
                </span>
                <span className="text-gray-300">|</span>
                <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider flex items-center space-x-1">
                  <ShieldCheck className="h-4 w-4 text-amber-500" />
                  <span>100% sortex cleaned</span>
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              {product.description}
            </p>

            {/* Packaging Sizes selector */}
            <div className="space-y-2.5 pt-2">
              <span className="text-xs font-bold text-gray-700 block">Available Packaging Sizes</span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.split(',').map(s => s.trim()).map(size => (
                  <button
                    key={size}
                    onClick={() => {
                      setSelectedSize(size);
                      setQuantity(1);
                    }}
                    className={`text-xs font-semibold px-4 py-2.5 rounded-xl border transition-all cursor-pointer focus:outline-none ${
                      selectedSize === size
                        ? 'bg-emerald-800 border-emerald-800 text-white font-bold shadow-md shadow-emerald-900/10'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-emerald-800 hover:text-emerald-800'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Pricing & Add to Cart Section */}
            <div className="space-y-4 pt-4 border-t border-gray-150">
              <div className="flex items-baseline space-x-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Price:</span>
                <span className="font-serif text-3xl font-extrabold text-emerald-800">
                  ₹{itemPrice * quantity}
                </span>
                {quantity > 1 && (
                  <span className="text-xs text-gray-400 font-semibold">
                    (₹{itemPrice} x {quantity})
                  </span>
                )}
                <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md ml-2 uppercase tracking-wide">
                  Incl. Taxes
                </span>
              </div>

              <div className="flex items-center space-x-3.5">
                {/* Quantity Counter */}
                <div className="flex items-center border border-gray-200 rounded-xl bg-gray-50 p-1 shrink-0">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 px-2 text-gray-500 hover:text-emerald-800 transition-colors cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-2 text-xs font-extrabold text-gray-800 min-w-6 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 px-2 text-gray-500 hover:text-emerald-800 transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Add to Cart button */}
                <button
                  onClick={() => {
                    addToCart({
                      id: product.id,
                      name: product.name,
                      slug: product.slug,
                      image: images[0]
                    }, selectedSize, quantity);
                    setAddedToCart(true);
                    setTimeout(() => setAddedToCart(false), 2000);
                  }}
                  className="px-8 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-500/10 flex items-center justify-center space-x-2 transition-all cursor-pointer flex-grow focus:outline-none"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{addedToCart ? 'Added to Cart!' : 'Add to Cart'}</span>
                </button>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap gap-3.5 pt-4 border-t border-gray-50/50">
              <button
                onClick={() => setEnquiryOpen(true)}
                className="px-6 py-4 rounded-full bg-emerald-800 text-white hover:bg-emerald-700 text-sm font-bold shadow-lg shadow-emerald-900/10 transition-all flex items-center justify-center space-x-2 cursor-pointer focus:outline-none flex-grow sm:flex-none"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                <span>Submit Dealership Enquiry</span>
              </button>

              {product.brochureUrl && (
                <a
                  href={product.brochureUrl}
                  download
                  className="px-6 py-4 rounded-full bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-amber-500 text-sm font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer flex-grow sm:flex-none"
                >
                  <FileDown className="h-4.5 w-4.5 text-amber-500" />
                  <span>Download Product Brochure</span>
                </a>
              )}

              <button
                onClick={handleCompareToggle}
                className={`px-4 py-4 rounded-full border shadow-sm transition-all flex items-center justify-center space-x-1.5 text-xs font-bold cursor-pointer focus:outline-none ${
                  isCompared
                    ? 'bg-amber-500 border-amber-500 text-white'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-amber-500 hover:text-amber-600'
                }`}
              >
                <Scale className="h-4 w-4" />
                <span>{isCompared ? 'Remove Compare' : 'Add to Compare'}</span>
              </button>
            </div>

          </div>
        </div>

        {/* Nutritional & Sourcing details Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-6">
          {/* Key Benefits */}
          <div className="lg:col-span-6 space-y-5">
            <h3 className="font-serif text-lg font-bold text-gray-900 border-b border-gray-50 pb-2">
              Product Benefits &amp; Features
            </h3>
            <ul className="space-y-3">
              {benefitsList.map((benefit, i) => (
                <li key={i} className="flex items-start space-x-3 text-sm text-gray-600 font-medium">
                  <div className="h-5 w-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 text-emerald-800">
                    <Check className="h-3 w-3" />
                  </div>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Storage & Sourcing Instructions */}
            <div className="bg-gray-50/50 border border-gray-100 rounded-3xl p-6 mt-6 space-y-3">
              <h4 className="font-serif text-sm font-bold text-gray-900 flex items-center space-x-1.5">
                <Info className="h-4 w-4 text-emerald-800" />
                <span>Storage &amp; Usage Instructions</span>
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Store in an airtight container in a cool, dry place. Protect from moisture and direct sunlight. Since this crop is completely unpolished and preservative-free, we recommend consuming within 4 months of packaging.
              </p>
            </div>
          </div>

          {/* Nutrition Table */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between border-b border-gray-50 pb-2">
              <h3 className="font-serif text-lg font-bold text-gray-900">
                Nutritional Facts
              </h3>
              <span className="text-xs text-gray-400 font-semibold">
                (Standard serving size: {servingSize})
              </span>
            </div>
            
            {Object.keys(nutritionFacts).length > 0 ? (
              <div className="border border-gray-100 rounded-3xl overflow-hidden bg-white">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-[11px] uppercase tracking-wider text-gray-400 font-extrabold border-b border-gray-100">
                      <th className="px-5 py-3 text-left">Nutrient component</th>
                      <th className="px-5 py-3 text-right">Value per serving</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
                    {Object.entries(nutritionFacts).map(([key, val]) => (
                      <tr key={key} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-5 py-3 capitalize">{key}</td>
                        <td className="px-5 py-3 text-right font-bold text-gray-900">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-6 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-100">
                <p className="text-xs text-gray-500 font-medium">Nutritional values are not available.</p>
              </div>
            )}
          </div>
        </div>

        {/* Section: Related Products */}
        {relatedProducts.length > 0 && (
          <section className="pt-12 border-t border-gray-100">
            <h3 className="font-serif text-xl font-extrabold text-gray-900 mb-8">
              Related Crop Products
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.slice(0, 3).map(prod => (
                <div
                  key={prod.id}
                  className="bg-white rounded-3xl border border-gray-100 hover:border-emerald-700/10 hover:shadow-2xl hover:shadow-black/2 transition-all duration-300 overflow-hidden flex flex-col h-full premium-shadow"
                >
                  <div className="relative aspect-square w-full bg-gray-50/50 overflow-hidden">
                    <Image
                      src={prod.images.split(',')[0]}
                      alt={prod.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                    <div className="absolute top-4 left-4">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50/95 backdrop-blur-xs px-2 py-0.5 rounded-lg border border-emerald-700/10 shadow-xs">
                        {prod.categorySlug}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-1">
                      <h4 className="font-serif text-base font-bold text-gray-900">
                        {prod.name}
                      </h4>
                      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                        {prod.description}
                      </p>
                    </div>
                    <Link
                      href={`/products/${prod.slug}`}
                      className="text-xs text-emerald-800 font-bold hover:text-amber-600 flex items-center space-x-1"
                    >
                      <span>View Specifications</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Product Specific Enquiry Modal */}
      <Modal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        title={`Dealership enquiry for ${product.name}`}
      >
        {enquirySubmitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="h-16 w-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mx-auto text-emerald-700">
              <Check className="h-8 w-8" />
            </div>
            <h3 className="font-serif text-lg font-bold text-gray-900">Enquiry Received!</h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed font-medium">
              Thank you for enquiring about our premium crop catalog. Our regional sales manager will contact you at your email address to provide pricing sheets and minimum order quantities.
            </p>
            <button
              onClick={() => setEnquiryOpen(false)}
              className="mt-4 px-5 py-2.5 bg-emerald-800 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 cursor-pointer"
            >
              Close Window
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
                  placeholder="e.g. Ramesh Reddy"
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
                placeholder="e.g. ramesh@store.com"
                className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">Enquiry message &amp; sizes needed</label>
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
              <MessageSquare className="h-4.5 w-4.5" />
              <span>{enquiryLoading ? 'Submitting...' : 'Send Enquiry Inquiry'}</span>
            </button>
          </form>
        )}
      </Modal>
    </>
  );
};
export default ProductDetailPageContent;

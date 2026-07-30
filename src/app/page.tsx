import React from 'react';
import Hero from '@/components/home/Hero';
import Interactive3DSourcingMap from '@/components/home/Interactive3DSourcingMap';
import RecipeSelector from '@/components/home/RecipeSelector';
import Process from '@/components/home/Process';
import Testimonials from '@/components/home/Testimonials';
import FaqSearch from '@/components/home/FaqSearch';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, Award, Sparkles, CheckCircle2, Truck, Wheat, ShoppingBag } from 'lucide-react';

export default function HomePage() {
  const featuredCategories = [
    {
      name: 'Royal Basmati Rice',
      slug: 'rice',
      desc: '100% Aged Extra Long Grain Basmati Rice sourced directly from Himalayan foot-hill farmers.',
      image: '/images/products/basmati.png',
      badge: 'Aged 24 Months',
    },
    {
      name: 'Organic Unpolished Dals',
      slug: 'pulses',
      desc: 'Protein-packed Latur Toor Dal & Split Yellow Moong Dal cleaned with optical Sortex lasers.',
      image: '/images/products/toor_dal.png',
      badge: 'High Protein',
    },
    {
      name: 'Superfood Millets',
      slug: 'millets',
      desc: 'Gluten-free nutrient powerhouse Sorghum (Jowar) and Finger Millets (Ragi) for healthy living.',
      image: '/images/products/jowar.png',
      badge: 'Gluten Free',
    },
    {
      name: 'Stone-Ground Chakki Atta',
      slug: 'flour',
      desc: 'Whole wheat Sharbati Atta ground in traditional stone mills for super soft rotis.',
      image: '/images/products/atta.png',
      badge: '100% Whole Grain',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 flex flex-col">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Brand Value Proposition Banner */}
      <section className="bg-emerald-950 text-white py-12 border-y border-emerald-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="text-amber-400 font-extrabold text-3xl font-serif">100%</div>
              <div className="text-xs uppercase tracking-widest text-emerald-200 font-bold">Sortex Cleaned</div>
              <p className="text-[11px] text-emerald-300/80">Optical laser zero-impurity guarantee</p>
            </div>
            <div className="space-y-2 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="text-amber-400 font-extrabold text-3xl font-serif">Direct</div>
              <div className="text-xs uppercase tracking-widest text-emerald-200 font-bold">Farmer Sourcing</div>
              <p className="text-[11px] text-emerald-300/80">Fair compensation &amp; farm freshness</p>
            </div>
            <div className="space-y-2 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="text-amber-400 font-extrabold text-3xl font-serif">0%</div>
              <div className="text-xs uppercase tracking-widest text-emerald-200 font-bold">Polish or Additives</div>
              <p className="text-[11px] text-emerald-300/80">Natural bran coat &amp; nutrition retained</p>
            </div>
            <div className="space-y-2 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="text-amber-400 font-extrabold text-3xl font-serif">24h</div>
              <div className="text-xs uppercase tracking-widest text-emerald-200 font-bold">Fast Dispatch</div>
              <p className="text-[11px] text-emerald-300/80">Doorstep delivery across India</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive 3D Sourcing Map */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-amber-600 bg-amber-50 px-4 py-1.5 rounded-full border border-amber-200/60 inline-flex items-center space-x-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive 3D Origin Explorer</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-emerald-950 mt-4">
            Direct Farm Sourcing Across India
          </h2>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto mt-2">
            Click on origin hotspots on our 3D interactive map below to explore where our Basmati, Dals, and Millets are cultivated.
          </p>
        </div>
        <Interactive3DSourcingMap />
      </section>

      {/* 4. Featured Product Categories */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-extrabold text-emerald-800 bg-emerald-100/80 px-3.5 py-1.5 rounded-full border border-emerald-200">
                Premium Selection
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-emerald-950 mt-3">
                Explore Our Core Grain Collections
              </h2>
            </div>
            <Link
              href="/products"
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors"
            >
              <span>View All 20+ Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCategories.map((cat, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-3xl p-6 border border-gray-150 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-emerald-50/50 mb-5 p-4 flex items-center justify-center">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className="object-contain p-2 group-hover:scale-110 transition-transform duration-500"
                      unoptimized
                    />
                    <span className="absolute top-3 left-3 bg-emerald-900 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      {cat.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-emerald-950 font-serif group-hover:text-amber-600 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="text-xs font-extrabold text-emerald-800 hover:text-amber-600 transition-colors flex items-center space-x-1"
                  >
                    <span>Browse Products</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/customer"
                    className="p-2 rounded-xl bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors"
                    title="Order Now"
                  >
                    <ShoppingBag className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Culinary Recipe & Cooking Assistant */}
      <section className="py-20 bg-white">
        <RecipeSelector />
      </section>

      {/* 6. Sortex Quality & Processing Standard */}
      <section className="py-20 bg-slate-50">
        <Process />
      </section>

      {/* 7. Customer Reviews & Testimonials */}
      <section className="py-20 bg-white">
        <Testimonials />
      </section>

      {/* 8. FAQ Section */}
      <section className="py-20 bg-slate-50">
        <FaqSearch />
      </section>

      {/* 9. B2B Partner Callout Banner */}
      <section className="py-16 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-amber-400 bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
            Commercial Partnership Opportunities
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-serif text-white max-w-3xl mx-auto">
            Become an Authorized Vemula Foods Retailer or Distributor
          </h2>
          <p className="text-sm sm:text-base text-emerald-200 max-w-2xl mx-auto">
            Join over 250+ retail chains and distributors across India. Gain access to high-margin wholesale pricing and 3D profit projection tools.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/dealer"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold text-xs shadow-xl transition-all flex items-center justify-center space-x-2"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>3D Dealer ROI Calculator</span>
            </Link>
            <Link
              href="/distributor"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all flex items-center justify-center space-x-2"
            >
              <span>Distributor Network Application</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

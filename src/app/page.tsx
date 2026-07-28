import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import db from '@/lib/db/dbClient';
import Hero from '@/components/home/Hero';
import Process from '@/components/home/Process';
import Testimonials from '@/components/home/Testimonials';
import ProductCard from '@/components/products/ProductCard';
import FaqSearch from '@/components/home/FaqSearch';
import RecipeSelector from '@/components/home/RecipeSelector';
import Interactive3DSourcingMap from '@/components/home/Interactive3DSourcingMap';
import { Shield, Award, Users, CheckCircle, ArrowRight, Check } from 'lucide-react';

export const revalidate = 0; // Dynamic rendering for CMS updates

export default async function HomePage() {
  // 1. Fetch CMS details
  let cmsContent = await db.homepageCMS.findUnique({
    where: { id: 'homepage_content' },
  });

  if (!cmsContent) {
    cmsContent = {
      heroTitle: 'Pure Grains. Pure Trust.',
      heroSubtitle: 'Sourcing the finest quality rice, premium pulses, and superfood millets directly from Indian farmers to bring natural nourishment to your dining table.',
      heroBgImage: '/images/hero/hero_bg.jpg',
      whyChooseUsJson: JSON.stringify([
        { title: 'Farmer Direct Sourcing', description: 'We source directly from farm unions, ensuring fair pricing for farmers and pure crops for consumers.' },
        { title: 'Optical Sorting Technology', description: 'Advanced sortex machines remove impurities, damaged grains, and foreign particles completely.' },
        { title: 'Zero Polishing', description: 'No artificial oil, powder, or water polishing is done to our dals, keeping their nutrition intact.' }
      ]),
      processJson: JSON.stringify([
        { step: '1', title: 'Farm Sourcing', description: 'Selecting prime fields and sourcing directly at harvest.' },
        { step: '2', title: 'Rigorous Testing', description: 'Verifying grain size, moisture, and chemical-free status.' },
        { step: '3', title: 'Optical Sorting', description: 'Passing through multi-channel sortex color cleaners.' },
        { step: '4', title: 'Premium Packaging', description: 'Nitrogen-flushed packing to prevent oxidation and moisture.' }
      ])
    };
  }

  const whyChooseUs = JSON.parse(cmsContent.whyChooseUsJson);
  const processSteps = JSON.parse(cmsContent.processJson);

  // 2. Fetch featured products (limit to 3)
  const products = await db.product.findMany({
    take: 3,
  });

  // 3. Fetch latest blogs (limit to 2)
  const blogs = await db.blog.findMany({
    take: 2,
    orderBy: { publishedAt: 'desc' },
  });

  // 4. Fetch FAQs (limit to 5)
  const faqs = await db.faq.findMany({
    take: 5,
  });

  // 5. Sourcing certifications
  const certs = [
    { title: 'FSSAI Approved', subtitle: 'Food safety compliant', icon: <Shield className="h-6 w-6 text-amber-500" /> },
    { title: 'ISO 22000:2018', subtitle: 'Quality management system', icon: <Award className="h-6 w-6 text-amber-500" /> },
    { title: 'HACCP Certified', subtitle: 'Hazard check protocol', icon: <CheckCircle className="h-6 w-6 text-amber-500" /> },
    { title: 'GMP Conformance', subtitle: 'Good manufacturing practice', icon: <Users className="h-6 w-6 text-amber-500" /> }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. Hero Banner Section */}
      <Hero
        title={cmsContent.heroTitle}
        subtitle={cmsContent.heroSubtitle}
        bgImage={cmsContent.heroBgImage}
      />

      {/* 2. Brand Value Props: Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest">
            Brand Values
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
            Sustaining Pure Traditions
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed font-medium">
            At Vemula Foods, we preserve the grain’s natural structure. Our unpolished range ensures dietary fiber and nutrients remain in your food, not in mill runoffs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {whyChooseUs.map((value: any, index: number) => (
            <div
              key={index}
              className="bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl p-8 space-y-4 hover:-translate-y-1 hover:border-amber-500/30 hover:shadow-2xl hover:shadow-emerald-950/5 transition-all duration-300"
            >
              <div className="h-12 w-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                <Check className="h-5 w-5 text-emerald-800" />
              </div>
              <h3 className="font-serif text-lg font-bold text-gray-900">
                {value.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Products Grid */}
      <section className="bg-white/10 backdrop-blur-xs py-20 border-y border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
            <div className="space-y-4 max-w-xl">
              <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest block">
                Vemula Harvest
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                Our Signature Products
              </h2>
              <p className="text-sm text-gray-500 font-medium">
                Sortex cleaned, organic, and naturally aged crops packed under strict hygiene conditions.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center space-x-1.5 text-sm font-bold text-emerald-800 hover:text-amber-600 transition-colors cursor-pointer shrink-0"
            >
              <span>Browse All Categories</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((prod: any) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Manufacturing Process Flow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest">
            Sourcing Flow
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
            How We Clean and Pack
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed font-medium">
            From the fertile black soil of Central and South India directly to clean automated bagging.
          </p>
        </div>
        <Process steps={processSteps} />
      </section>

      {/* 5. Recipe Selector Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RecipeSelector />
      </section>

      {/* 6. Interactive 3D Farm Sourcing Origin Hub */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Interactive3DSourcingMap />
      </section>

      {/* 5. About Preview & Quality Callout */}
      <section className="bg-emerald-950 text-white rounded-3xl max-w-7xl mx-auto px-6 py-12 sm:px-12 sm:py-16 mx-4 sm:mx-6 lg:mx-8 relative overflow-hidden shadow-2xl shadow-emerald-950/20">
        <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-radial from-emerald-800/40 to-transparent pointer-events-none" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <span className="text-xs uppercase font-extrabold text-amber-400 tracking-widest block">
              Quality Policy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold leading-tight">
              Our Zero-Compromise Food Safety Promise
            </h2>
            <p className="text-sm text-emerald-100/70 leading-relaxed font-sans">
              For over a decade, Vemula Foods has stood as a guardian of purity. Every sack of rice, millet grain, and pulse batch is cleared by certified lab technicians before moving to packaging. We ensure complete transparency and traceability from crop seed to packaging batch.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/quality"
                className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold text-xs transition-colors cursor-pointer"
              >
                Read Quality Guidelines
              </Link>
              <Link
                href="/about"
                className="px-5 py-3 rounded-xl border border-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                Our Story
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {certs.map((c, i) => (
              <div
                key={i}
                className="bg-emerald-900/40 border border-emerald-900/30 p-5 rounded-2xl space-y-2.5 backdrop-blur-xs"
              >
                <div className="h-10 w-10 rounded-lg bg-emerald-900/60 flex items-center justify-center">
                  {c.icon}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{c.title}</h4>
                  <p className="text-[10px] text-emerald-100/50 mt-0.5">{c.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Partner Opportunity CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center hover:shadow-xl transition-shadow duration-300">
          <div className="lg:col-span-2 space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-500/10 inline-block shadow-xs">
              Retailer & Dealership Program
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
              Expand Your Food Business with Vemula Foods
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">
              We offer attractive margins, optical sortex quality consistency, and robust marketing support for grocery dealers, distributors, supermarket chains, and hotels.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
            <Link
              href="/dealer"
              className="px-5 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold text-center transition-colors cursor-pointer"
            >
              Become a Dealer Retailer
            </Link>
            <Link
              href="/distributor"
              className="px-5 py-3 rounded-xl bg-white border border-gray-200 text-gray-800 text-xs font-bold text-center hover:bg-gray-50 hover:border-amber-500 transition-all cursor-pointer"
            >
              Apply for Area Distributorship
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Reviews: Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest">
            Client Feedback
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
            Voices of Trust
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed font-medium">
            Hear what grocery retailers, chefs, and homemakers say about our packaging consistency.
          </p>
        </div>
        <Testimonials items={cmsContent.testimonials} />
      </section>

      {/* 8. Recent Blogs Section */}
      <section className="bg-white/10 backdrop-blur-xs py-20 border-y border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
            <div className="space-y-4 max-w-xl">
              <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest block">
                Food Journals
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                Health & Culinary Insights
              </h2>
              <p className="text-sm text-gray-500 font-medium">
                Tips on cooking basmati, grain benefits, and maintaining a healthy mineral diet.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center space-x-1.5 text-sm font-bold text-emerald-800 hover:text-amber-600 transition-colors cursor-pointer shrink-0"
            >
              <span>Explore All Articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogs.map((blog: any) => (
              <div
                key={blog.id}
                className="bg-white/50 backdrop-blur-md border border-white/30 rounded-3xl p-6 hover:shadow-xl hover:shadow-emerald-950/5 transition-all duration-300 flex flex-col sm:flex-row gap-6 premium-shadow group"
              >
                <div className="relative w-full sm:w-44 aspect-video sm:aspect-square bg-gray-50 rounded-2xl overflow-hidden shrink-0">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-103 transition-transform duration-500"
                    unoptimized
                  />
                </div>
                <div className="flex flex-col justify-between py-1">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">
                      {blog.category}
                    </span>
                    <Link href={`/blog/${blog.slug}`}>
                      <h3 className="font-serif text-base font-bold text-gray-900 group-hover:text-emerald-800 transition-colors line-clamp-2">
                        {blog.title}
                      </h3>
                    </Link>
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-gray-400 font-semibold uppercase tracking-wider pt-4">
                    <span>{blog.author}</span>
                    <span>• {blog.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQs Search Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest">
            Faq
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
            Frequently Answered Queries
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed font-medium">
            Have questions about bulk dealer packaging sizes, farm sourcing, or sample products?
          </p>
        </div>
        <FaqSearch initialFaqs={faqs} />
      </section>
    </div>
  );
}

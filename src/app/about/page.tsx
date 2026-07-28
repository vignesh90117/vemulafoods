import React from 'react';
import Image from 'next/image';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { generatePageMetadata } from '@/lib/seo';
import { Target, Eye, Leaf, ShieldAlert, Award, Star } from 'lucide-react';

export const metadata = generatePageMetadata({
  title: 'About Us',
  description: 'Learn about the history, vision, and core values of Vemula Foods. Sourcing pure, unpolished crops directly from Indian farmers.',
  path: '/about',
});

export default function AboutPage() {
  const milestones = [
    { year: '2012', title: 'Humble Beginnings', desc: 'Started as a small grain trading business in Guntur, dealing directly with local paddy growers.' },
    { year: '2015', title: 'Optical Sorting Plant', desc: 'Inaugurated our first automated sorting facility, introducing optical color cleaners to local farmers.' },
    { year: '2018', title: 'FMCG Expansion', desc: 'Launched the "Vemula Foods" retail brand packaging unpolished pulses, aged basmati rice, and stone-ground atta.' },
    { year: '2022', title: 'Superfood Millets Sourcing', desc: 'Expanded contract farming agreements for organic, drought-resistant millets across dry zone unions.' },
    { year: '2026', title: '₹100 Crore Milestone', desc: 'Serving over 2 million families with pure trust and extending operations to cold-pressed natural oils.' }
  ];

  const values = [
    { title: 'Farmer First Sourcing', desc: 'Ensuring fair price disbursements directly to crop producers, strengthening agrarian ties.', icon: <Leaf className="h-5 w-5 text-emerald-800" /> },
    { title: 'Zero Preservatives', desc: 'No synthetic chemicals, artificial polishers, or coloring powders are added to any batch.', icon: <ShieldAlert className="h-5 w-5 text-emerald-800" /> },
    { title: '光学 sorting standard', desc: 'Removing impurities, damaged grains, and micro-particles completely.', icon: <Award className="h-5 w-5 text-emerald-800" /> },
    { title: 'Traditional Stone Milled', desc: 'Stone-milling wheat at low temperatures to lock in dietary fiber and vitamins.', icon: <Star className="h-5 w-5 text-emerald-800" /> }
  ];

  return (
    <div className="pb-24">
      {/* Page Header */}
      <div className="bg-emerald-950 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">Our Story &amp; Vision</h1>
          <p className="text-sm text-emerald-100/70 max-w-xl mx-auto">
            Pure Grains. Pure Trust. Preserving traditional culinary values since 2012.
          </p>
        </div>
      </div>

      <Breadcrumbs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 mt-8">
        
        {/* Section 1: Editorial Company Story */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest block">
              Heritage Sourcing
            </span>
            <h2 className="font-serif text-3xl font-extrabold text-gray-900 leading-tight">
              Bridging Fertile Indian Fields to Modern Kitchens
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              Vemula Foods began with a clear purpose: to bridge the gap between hard-working Indian farmers and consumers seeking pure, unadulterated nourishment. In a market crowded with polished, chemically-treated grains, we decided to take the path less traveled.
            </p>
            <p className="text-xs text-gray-500 leading-relaxed">
              We partnered with crop unions, invested in optical sortex cleaners, and eliminated chemical wash processes. Our dals retain their nutritious seed coat; our rice is naturally aged rather than treated with steam-polishing agents. Today, we stand as a trusted FMCG pioneer in unpolished food essentials.
            </p>
          </div>
          <div className="lg:col-span-5 relative aspect-square bg-emerald-50 border border-emerald-100 rounded-3xl overflow-hidden shadow-lg shadow-black/2 shrink-0">
            <Image
              src="/images/gallery/farmers1.svg"
              alt="Farmers and fields"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </section>

        {/* Section 2: History Timeline */}
        <section className="bg-gray-50/50 border border-gray-100 rounded-3xl p-8 sm:p-12 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest">
              Chronology
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900">
              Our Milestones
            </h2>
          </div>

          <div className="relative border-l border-emerald-800/10 pl-6 sm:pl-10 space-y-10 max-w-4xl mx-auto">
            {milestones.map((m, i) => (
              <div key={i} className="relative space-y-1">
                {/* Timeline node circle */}
                <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-amber-500 border-4 border-white shadow-md shadow-amber-500/30" />
                
                <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md inline-block">
                  {m.year}
                </span>
                <h3 className="font-serif text-base font-bold text-gray-900 mt-1">
                  {m.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Mission & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="bg-emerald-950 text-white rounded-3xl p-8 space-y-4 shadow-xl border border-emerald-900/40">
            <div className="h-12 w-12 rounded-xl bg-emerald-900/60 flex items-center justify-center">
              <Target className="h-6 w-6 text-amber-400" />
            </div>
            <h3 className="font-serif text-xl font-bold">Our Mission</h3>
            <p className="text-xs text-emerald-100/70 leading-relaxed font-medium">
              To supply unpolished, high-fiber, and sortex-cleaned crop essentials directly to families, ensuring fair pricing models for agricultural unions while maintaining zero chemical processing standards.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-amber-500 text-emerald-950 rounded-3xl p-8 space-y-4 shadow-xl border border-amber-400">
            <div className="h-12 w-12 rounded-xl bg-amber-400/50 flex items-center justify-center">
              <Eye className="h-6 w-6 text-emerald-950" />
            </div>
            <h3 className="font-serif text-xl font-bold">Our Vision</h3>
            <p className="text-xs text-emerald-900/80 leading-relaxed font-medium">
              To establish Vemula Foods as India&apos;s most trusted, nature-aligned FMCG staple brand, empowering sustainable farming and promoting chemical-free nutrition across global markets by 2030.
            </p>
          </div>
        </section>

        {/* Section 4: Core Values */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest">
              Beliefs
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900">
              Core Values We Uphold
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div
                key={i}
                className="bg-white/50 backdrop-blur-md border border-white/30 rounded-3xl p-6 space-y-3 shadow-xs"
              >
                <div className="h-10 w-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                  {v.icon}
                </div>
                <h4 className="font-serif text-sm font-bold text-gray-900">{v.title}</h4>
                <p className="text-[11px] text-gray-500 leading-relaxed font-medium">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Founder Message */}
        <section className="bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center hover:shadow-xl transition-shadow duration-300">
          <div className="lg:col-span-4 relative aspect-square bg-emerald-50 rounded-2xl overflow-hidden shadow-sm shrink-0">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
            <Image
              src="/images/vignesh.jpg"
              alt="Owner Vignesh Vemula"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <div className="lg:col-span-8 space-y-4">
            <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest block">
              Leadership Address
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
              “Nourishing Generations is a Responsibility, Not Just a Business”
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed italic font-medium">
              &ldquo;When we founded Vemula Foods, we took a pledge never to wash our pulses in oil or treat our basmati rice with paraffin polish just to make them shine on supermarket shelves. Purity is in the nutrient content, not the artificial sheen. We are proud of our network of 5,000 farmers who supply us with raw, natural crops, and we commit to delivering nothing but absolute honesty to your table.&rdquo;
            </p>
            <div>
              <span className="block font-bold text-sm text-gray-900 mt-4">Vignesh Vemula</span>
              <span className="block text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                Owner &amp; Managing Director
              </span>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

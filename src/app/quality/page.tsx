import React from 'react';
import Image from 'next/image';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { generatePageMetadata } from '@/lib/seo';
import { CheckCircle2, ShieldAlert, Award, FileSpreadsheet, SearchCode, Database } from 'lucide-react';
import SortexSimulator from '@/components/quality/SortexSimulator';

export const metadata = generatePageMetadata({
  title: 'Our Quality Promise',
  description: 'Read the Vemula Foods quality policy. Explore our optical sortex sorting, raw crop testing, nitrogen-flushed packaging, and warehouse sanitation protocols.',
  path: '/quality',
});

export default function QualityPage() {
  const steps = [
    {
      title: 'Raw Material Sourcing',
      desc: 'Our quality supervisors inspect crops directly at farms during harvest. Only grain batches meeting specific sizes and moisture indexes are procured.',
      icon: <SearchCode className="h-6 w-6 text-emerald-800" />
    },
    {
      title: 'In-House Laboratory Testing',
      desc: 'Incoming grain batches undergo moisture analysis, pesticide residual checks, and chemical-free validation in our dedicated testing laboratory.',
      icon: <FileSpreadsheet className="h-6 w-6 text-emerald-800" />
    },
    {
      title: 'Optical Sortex Cleaning',
      desc: 'Crops pass through high-channel optical sorting machines. Damaged grains, discolored seeds, and micro-impurities are detected and blown away.',
      icon: <Award className="h-6 w-6 text-emerald-800" />
    },
    {
      title: 'Automated Bagging',
      desc: 'Cleaned grains are immediately packaged using automated systems. We use nitrogen-flushed food-grade bags to prevent oxidation and insects.',
      icon: <CheckCircle2 className="h-6 w-6 text-emerald-800" />
    },
    {
      title: 'Clean Warehousing',
      desc: 'Our stock rooms are completely dry, temperature-controlled, and fumigated with natural agents. Bins are elevated to avoid ground moisture.',
      icon: <Database className="h-6 w-6 text-emerald-800" />
    },
    {
      title: 'Batch Traceability Logs',
      desc: 'Every packaged box receives a batch number mapped directly to the farmer group and testing date, facilitating complete track-and-trace audits.',
      icon: <ShieldAlert className="h-6 w-6 text-emerald-800" />
    }
  ];

  return (
    <div className="pb-24">
      {/* Page Header */}
      <div className="bg-emerald-950 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">Our Quality Promise</h1>
          <p className="text-sm text-emerald-100/70 max-w-xl mx-auto">
            Zero-chemical polishing, strict lab testing, and optical color sortex cleaning.
          </p>
        </div>
      </div>

      <Breadcrumbs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 mt-8">
        
        {/* Quality Policy Editorial */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest block">
              Purity Policy
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
              Absolute Cleanliness. Uncompromised Nutrients.
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              Vemula Foods is built on a foundation of pure trust. We believe food processing should protect, not strip, what nature created. While standard commercial millings polish pulses with talc, oil, or water to make them shine (which washes away the outer fiber and protein coating), we enforce a **strict unpolished policy**.
            </p>
            <div className="bg-emerald-50 border border-emerald-100/30 p-5 rounded-2xl">
              <p className="text-xs text-emerald-900 leading-relaxed font-semibold italic">
                “Our crops look organic and natural because they are. We do not use chemical coloring, artificial polishing oils, or water wash cycles. We rely on clean air sweeps and optical color sorting to deliver premium hygiene.”
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 relative aspect-video sm:aspect-square bg-emerald-50 rounded-3xl overflow-hidden shadow-md shrink-0">
            <Image
              src="/images/gallery/factory1.svg"
              alt="Optical sortex factory"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </section>

        {/* Quality Sourcing Steps Grid */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest">
              Processing Stages
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900">
              The Vemula Quality Workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div
                key={i}
                className="bg-white/50 backdrop-blur-md border border-white/30 hover:border-amber-500/30 hover:shadow-xl hover:shadow-emerald-950/5 transition-all duration-300 rounded-3xl p-6 space-y-4"
              >
                <div className="h-12 w-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                  {s.icon}
                </div>
                <h3 className="font-serif text-base font-bold text-gray-900">
                  {s.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Sortex Simulator Section */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest">
              Live Demonstration
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900">
              Interactive Quality Clean-Sweep
            </h2>
            <p className="text-sm text-gray-500 font-medium">
              See the processing technology that powers Vemula Foods' pure unpolished promise in real-time.
            </p>
          </div>
          <SortexSimulator />
        </section>

        {/* Certifications and Compliance Banner */}
        <section className="bg-emerald-950 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl shadow-emerald-950/20 max-w-4xl mx-auto">
          <h3 className="font-serif text-2xl font-bold">National &amp; International Standards</h3>
          <p className="text-xs text-emerald-100/70 max-w-xl mx-auto leading-relaxed font-sans">
            Our crop processing plants strictly conform to FSSAI standards, ISO 22000:2018 food safety system rules, and HACCP hazard validation steps. We are currently preparing guidelines for APEDA organic export certifications.
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-4 text-xs font-bold text-amber-400">
            <span className="bg-emerald-900/60 px-4 py-2 rounded-full border border-emerald-800">FSSAI Certified</span>
            <span className="bg-emerald-900/60 px-4 py-2 rounded-full border border-emerald-800">ISO 22000:2018</span>
            <span className="bg-emerald-900/60 px-4 py-2 rounded-full border border-emerald-800">HACCP Aligned</span>
            <span className="bg-emerald-900/60 px-4 py-2 rounded-full border border-emerald-800">GMP Compliant</span>
          </div>
        </section>

      </div>
    </div>
  );
}

import React from 'react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Terms of Service',
  description: 'Review the terms and conditions of Vemula Foods. Read our corporate business policies, trademark usage, and dealership ordering terms.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <div className="pb-24">
      <div className="bg-emerald-950 text-white py-16 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold">Terms of Service</h1>
      </div>
      
      <Breadcrumbs />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 prose prose-emerald text-sm text-gray-600 leading-relaxed font-medium space-y-6">
        <p className="text-xs text-gray-400">Last updated: June 18, 2026</p>
        
        <h2 className="font-serif text-lg font-bold text-gray-900">1. Acceptance of Terms</h2>
        <p>
          By accessing the website of Vemula Foods (located at vemulafoods.com), you agree to comply with and be bound by these Terms of Service. These terms apply to all visitors, retailers, dealers, distributors, and bulk purchasers who interact with our online portal, CMS registry, and form submissions.
        </p>

        <h2 className="font-serif text-lg font-bold text-gray-900">2. Intellectual Property Rights</h2>
        <p>
          All content displayed on this website, including but not limited to the brand name &ldquo;Vemula Foods,&rdquo; the brand slogan &ldquo;Pure Grains. Pure Trust.,&rdquo; packaging graphics, product descriptions, recipe blogs, and media gallery photos, is the exclusive property of Vemula Foods and is protected by Indian trademark and copyright laws.
        </p>

        <h2 className="font-serif text-lg font-bold text-gray-900">3. Partner Registration &amp; Form Submissions</h2>
        <p>
          Dealers and distributors applying for area partnership must provide accurate, complete, and verifiable commercial details (including business entity names, target states, logistics availability, and GST codes where applicable). Submitting false information will result in immediate disqualification from the partner program.
        </p>

        <h2 className="font-serif text-lg font-bold text-gray-900">4. Limitation of Liability</h2>
        <p>
          Vemula Foods strives to ensure crop availability and pricing sheets are up-to-date. However, agricultural stocks are subject to seasonal crop yields and logistics dispatches. We are not liable for direct or indirect losses caused by stock shortages, transit delays, or temporary website service disruptions.
        </p>

        <h2 className="font-serif text-lg font-bold text-gray-900">5. Governing Law</h2>
        <p>
          These Terms of Service shall be governed by and construed in accordance with the laws of India. Any legal disputes arising out of the use of this website or partnership applications shall be subject to the exclusive jurisdiction of the courts in Guntur, Andhra Pradesh.
        </p>
      </div>
    </div>
  );
}

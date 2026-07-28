import React from 'react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Return Policy',
  description: 'Read the return and refund policy of Vemula Foods. Find guidelines on crop transit damages, batch quality claims, and replacement credit cycles.',
  path: '/return-policy',
});

export default function ReturnPolicyPage() {
  return (
    <div className="pb-24">
      <div className="bg-emerald-950 text-white py-16 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold">Return &amp; Credit Refund Policy</h1>
      </div>
      
      <Breadcrumbs />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 prose prose-emerald text-sm text-gray-600 leading-relaxed font-medium space-y-6">
        <p className="text-xs text-gray-400">Last updated: June 18, 2026</p>
        
        <h2 className="font-serif text-lg font-bold text-gray-900">1. Sacking Transit Damage Claims</h2>
        <p>
          Wholesale partners must inspect stock bags during unload at their docks. Any torn sacks, moisture seepage, or packaging defects must be reported to the delivery driver and photographed. Claims must be submitted to: <strong>claims@vemulafoods.com</strong> within **48 hours of delivery**.
        </p>

        <h2 className="font-serif text-lg font-bold text-gray-900">2. Quality &amp; Batch Recalls</h2>
        <p>
          Vemula Foods guarantees sortex cleaning and FSSAI safety. If any batch fails quality expectations due to internal dampness or bag sealing issues, we will recall the entire batch at our expense. We will dispatch replacement stock within 5 business days or issue equivalent credit notes.
        </p>

        <h2 className="font-serif text-lg font-bold text-gray-900">3. Return Exclusions</h2>
        <p>
          We do not accept returns for:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Stock damaged due to improper storage at dealer warehouses (moist floors, lack of fumigation, open windows).</li>
          <li>Products beyond 3 months from the packaging date.</li>
          <li>Unsold inventory due to slow retail movement (territory sales shifts).</li>
        </ul>

        <h2 className="font-serif text-lg font-bold text-gray-900">4. Credit Cycles</h2>
        <p>
          Approved refunds are issued as credit notes that can be offset against subsequent wholesale orders. Cash refunds are subject to corporate audit checks and are settled within 14 business days.
        </p>
      </div>
    </div>
  );
}

import React from 'react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Shipping Policy',
  description: 'Review the shipping policy of Vemula Foods. Read bulk dispatch timelines, local area retailer deliveries, and transport logistics details.',
  path: '/shipping-policy',
});

export default function ShippingPolicyPage() {
  return (
    <div className="pb-24">
      <div className="bg-emerald-950 text-white py-16 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold">Shipping &amp; Logistics Policy</h1>
      </div>
      
      <Breadcrumbs />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 prose prose-emerald text-sm text-gray-600 leading-relaxed font-medium space-y-6">
        <p className="text-xs text-gray-400">Last updated: June 18, 2026</p>
        
        <h2 className="font-serif text-lg font-bold text-gray-900">1. Bulk Dealership Shipments</h2>
        <p>
          Vemula Foods dispatches wholesale orders directly from our manufacturing plants in Guntur and Guntur district warehouses. Minimum order quantities (MOQ) for dealer pricing models start at 1 metric ton (1,000 kg) across assorted grain sacks.
        </p>

        <h2 className="font-serif text-lg font-bold text-gray-900">2. Dispatch &amp; Delivery Timelines</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Intra-State (AP &amp; Telangana):</strong> Stock is delivered via our dedicated logistics fleet within 2 to 3 business days from order confirmation and payments clearance.</li>
          <li><strong>Inter-State:</strong> Shipped through partner cargo transport networks, taking 4 to 7 business days depending on distance (e.g. Pune, Delhi, Bengaluru).</li>
        </ul>

        <h2 className="font-serif text-lg font-bold text-gray-900">3. Transit Sacking Inspection</h2>
        <p>
          All sacks (25 kg jute/non-woven poly bags and retail box packets) undergo triple checks during loading. If any moisture damage or split packing is identified upon arrival at your distributor warehouse, it must be noted on the Lorry Receipt (LR) for immediate insurance credits.
        </p>

        <h2 className="font-serif text-lg font-bold text-gray-900">4. Tracking Shipments</h2>
        <p>
          Once stock is dispatched, our logistics desk emails the Lorry Receipt (LR) number, driver contact details, and truck number. Authorized partners can also coordinate with their dedicated area sales manager for real-time transit updates.
        </p>
      </div>
    </div>
  );
}

import React from 'react';
import db from '@/lib/db/dbClient';
import AdminSettingsManager from '@/components/admin/AdminSettingsManager';

export const revalidate = 0; // Fresh list on CMS changes

export default async function AdminSettingsPage() {
  let settings = await db.homepageCMS.findUnique({
    where: { id: 'homepage_content' },
  });

  if (!settings) {
    settings = {
      heroTitle: 'Pure Grains. Pure Trust.',
      heroSubtitle: 'Sourcing the finest quality rice, premium pulses, and superfood millets directly from Indian farmers to bring nourishment to your family.',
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

  // Format data for form defaults
  const formatted = {
    heroTitle: settings.heroTitle,
    heroSubtitle: settings.heroSubtitle,
    heroBgImage: settings.heroBgImage,
    whyChooseUs: JSON.parse(settings.whyChooseUsJson),
    process: JSON.parse(settings.processJson),
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-serif text-2xl font-extrabold text-gray-900 leading-tight">
          Homepage CMS Content Panel
        </h1>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
          Manage Hero Copy, Process Steps, &amp; Sourcing Milestones
        </p>
      </div>

      <AdminSettingsManager initialSettings={formatted} />
    </div>
  );
}

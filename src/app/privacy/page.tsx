import React from 'react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Privacy Policy',
  description: 'Read the privacy policy of Vemula Foods. Understand how we collect, process, and protect your business partnership and dealer data.',
  path: '/privacy',
});

export default function PrivacyPolicyPage() {
  return (
    <div className="pb-24">
      <div className="bg-emerald-950 text-white py-16 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold">Privacy Policy</h1>
      </div>
      
      <Breadcrumbs />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 prose prose-emerald text-sm text-gray-600 leading-relaxed font-medium space-y-6">
        <p className="text-xs text-gray-400">Last updated: June 18, 2026</p>
        
        <h2 className="font-serif text-lg font-bold text-gray-900">1. Information We Collect</h2>
        <p>
          We collect personal information that you voluntarily provide to us when you fill out forms on our website, including the Contact Form, Dealer Application Form, Distributor Registration Form, and Newsletter Subscription. This may include your name, email address, phone number, company/shop name, city, state, and specific message requirements.
        </p>

        <h2 className="font-serif text-lg font-bold text-gray-900">2. How We Use Your Information</h2>
        <p>
          We use the collected information to process partnership queries, verify regional dealer eligibility, dispatch sample product kits, respond to contact inquiries, send newsletter emails, and analyze our retail network footprint. We never sell, rent, or distribute your email database to third parties.
        </p>

        <h2 className="font-serif text-lg font-bold text-gray-900">3. Data Security &amp; Storage</h2>
        <p>
          Your data is stored securely using industry-standard database protocols. If database connections are configured locally, the data is saved in structured local JSON files. We restrict system access only to authorized administrative staff members who manage CMS settings and incoming dealer inquiries.
        </p>

        <h2 className="font-serif text-lg font-bold text-gray-900">4. Cookies &amp; Analytics</h2>
        <p>
          Our website uses cookies to store user preference states (such as active language switcher choice: English, Telugu, or Hindi, and compared product items list). You can manage cookie permissions inside your individual web browser settings.
        </p>

        <h2 className="font-serif text-lg font-bold text-gray-900">5. Contact Privacy Coordinator</h2>
        <p>
          If you want to review, edit, or delete your contact logs, dealer registrations, or unsubscribe from the newsletter system, email our privacy desk at: <strong>privacy@vemulafoods.com</strong>.
        </p>
      </div>
    </div>
  );
}

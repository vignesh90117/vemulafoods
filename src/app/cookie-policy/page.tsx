import React from 'react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { generatePageMetadata } from '@/lib/seo';

export const metadata = generatePageMetadata({
  title: 'Cookie Policy',
  description: 'Read the cookie policy of Vemula Foods. Find out how we store your language choices and compared items preferences.',
  path: '/cookie-policy',
});

export default function CookiePolicyPage() {
  return (
    <div className="pb-24">
      <div className="bg-emerald-950 text-white py-16 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold">Cookie Policy</h1>
      </div>
      
      <Breadcrumbs />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 prose prose-emerald text-sm text-gray-600 leading-relaxed font-medium space-y-6">
        <p className="text-xs text-gray-400">Last updated: June 18, 2026</p>
        
        <h2 className="font-serif text-lg font-bold text-gray-900">What are Cookies?</h2>
        <p>
          Cookies are small text files placed on your computer or mobile device when you browse websites. They are widely used to make websites work efficiently, as well as to provide reporting statistics.
        </p>

        <h2 className="font-serif text-lg font-bold text-gray-900">How Vemula Foods Uses Cookies</h2>
        <p>
          We use first-party cookies and local browser storage to save your user-facing preference configurations, such as:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Language Switcher:</strong> Remembering if you chose English, Telugu, or Hindi.</li>
          <li><strong>Product Comparison:</strong> Storing the list of up to 3 products added to the comparison drawer.</li>
          <li><strong>Administrative Session:</strong> Storing secure, encrypted NextAuth JWT tokens when logged in to the `/admin` dashboard.</li>
        </ul>

        <h2 className="font-serif text-lg font-bold text-gray-900">Managing Your Cookie Preferences</h2>
        <p>
          You can choose to disable cookies completely inside your browser preferences. If you disable cookies, please note that the product comparison drawer, language switcher memories, and admin panel login state will not function correctly.
        </p>
      </div>
    </div>
  );
}

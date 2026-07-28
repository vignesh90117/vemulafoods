import { Metadata } from 'next';

interface SEOParams {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  noIndex?: boolean;
}

export function generatePageMetadata({
  title,
  description,
  path,
  ogImage = '/images/og-default.jpg',
  noIndex = false,
}: SEOParams): Metadata {
  const siteUrl = process.env.NEXTAUTH_URL || 'https://vemulafoods.com';
  const canonicalUrl = `${siteUrl}${path}`;
  const fullTitle = `${title} | Vemula Foods - Pure Grains. Pure Trust.`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: 'Vemula Foods',
      images: [
        {
          url: ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
  };
}

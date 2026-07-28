import React from 'react';

interface BreadcrumbSchemaProps {
  items: { name: string; item: string }[];
}

export const BreadcrumbJsonLd: React.FC<BreadcrumbSchemaProps> = ({ items }) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

interface LocalBusinessSchemaProps {
  name: string;
  image: string;
  telephone: string;
  email: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  openingHours: string[];
}

export const LocalBusinessJsonLd: React.FC<LocalBusinessSchemaProps> = ({
  name,
  image,
  telephone,
  email,
  address,
  openingHours,
}) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FoodEstablishment', // FMCG / Food Sourcing business
    name,
    image,
    telephone,
    email,
    address: {
      '@type': 'PostalAddress',
      ...address,
    },
    openingHoursSpecification: openingHours.map(hours => {
      // Expecting format like "Mo-Fr 09:00-18:00"
      const [days, timeRange] = hours.split(' ');
      const [opens, closes] = timeRange.split('-');
      return {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: days === 'Mo-Fr' ? ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] : ['Saturday'],
        opens,
        closes,
      };
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

interface ProductSchemaProps {
  name: string;
  image: string;
  description: string;
  sku: string;
  category: string;
  sizes: string[];
  offers: {
    price: string;
    priceCurrency: string;
    availability: string;
  };
  url?: string;
}

export const ProductJsonLd: React.FC<ProductSchemaProps> = ({
  name,
  image,
  description,
  sku,
  category,
  sizes,
  offers,
  url,
}) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    image,
    description,
    sku,
    category,
    additionalProperty: sizes.map(size => ({
      '@type': 'PropertyValue',
      name: 'Packaging Size',
      value: size,
    })),
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: offers.priceCurrency,
      lowPrice: offers.price,
      highPrice: offers.price,
      offerCount: '1',
      offers: [
        {
          '@type': 'Offer',
          price: offers.price,
          priceCurrency: offers.priceCurrency,
          availability: offers.availability === 'InStock' ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          url: url || '',
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

interface ArticleSchemaProps {
  title: string;
  image: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  description: string;
}

export const ArticleJsonLd: React.FC<ArticleSchemaProps> = ({
  title,
  image,
  datePublished,
  dateModified,
  authorName,
  description,
}) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: title,
    image: [image],
    datePublished,
    dateModified,
    author: [
      {
        '@type': 'Person',
        name: authorName,
      },
    ],
    publisher: {
      '@type': 'Organization',
      name: 'Vemula Foods',
      logo: {
        '@type': 'ImageObject',
        url: 'https://vemulafoods.com/logo.jpg',
      },
    },
    description,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

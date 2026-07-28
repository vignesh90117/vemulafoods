import { MetadataRoute } from 'next';
import db from '@/lib/db/dbClient';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://vemulafoods.com';

  // 1. Core static pages
  const staticPaths = [
    '',
    '/customer',
    '/about',
    '/products',
    '/blog',
    '/contact',
    '/dealer',
    '/distributor',
    '/careers',
    '/faq',
    '/gallery',
    '/quality',
    '/privacy',
    '/terms',
    '/shipping-policy',
    '/return-policy',
    '/cookie-policy',
  ];

  const staticUrls = staticPaths.map(path => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1.0 : 0.8,
  }));

  // 2. Dynamic products
  let productUrls: MetadataRoute.Sitemap = [];
  try {
    const products = await db.product.findMany({
      select: { slug: true, updatedAt: true },
    });
    productUrls = products.map((prod: { slug: string; updatedAt: Date }) => ({
      url: `${baseUrl}/products/${prod.slug}`,
      lastModified: new Date(prod.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }));
  } catch (error) {
    console.error('Sitemap product query failed', error);
  }

  // 3. Dynamic blogs
  let blogUrls: MetadataRoute.Sitemap = [];
  try {
    const blogs = await db.blog.findMany({
      select: { slug: true, publishedAt: true },
    });
    blogUrls = blogs.map((b: { slug: string; publishedAt: Date }) => ({
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified: new Date(b.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));
  } catch (error) {
    console.error('Sitemap blog query failed', error);
  }

  return [...staticUrls, ...productUrls, ...blogUrls];
}

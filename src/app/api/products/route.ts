import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db/dbClient';
import { z } from 'zod';

const productSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  categorySlug: z.string().min(1, 'Category is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  nutrition: z.object({
    servingSize: z.string().default('100g'),
    calories: z.string().default('0 kcal'),
    protein: z.string().default('0g'),
    carbs: z.string().default('0g'),
    fat: z.string().default('0g'),
    fiber: z.string().default('0g'),
    sodium: z.string().default('0mg')
  }),
  benefits: z.string().min(3, 'At least one benefit is required'),
  sizes: z.string().min(1, 'At least one size is required'),
  images: z.string().min(1, 'At least one image path is required'),
  availability: z.boolean().default(true),
  brochureUrl: z.string().nullable().optional(),
});

// GET: Retrieve products with category filter
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    
    let queryArgs: any = {
      orderBy: { createdAt: 'desc' },
    };

    if (category && category !== 'all') {
      queryArgs.where = { categorySlug: category };
    }

    const products = await db.product.findMany(queryArgs);
    return NextResponse.json(products);
  } catch (error) {
    console.error('API products GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

// POST: Create a product (Admin only)
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const result = productSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
    }

    const data = result.data;
    
    // Generate a clean slug
    const slug = data.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/[\s_]+/g, '-')
      .replace(/-+/g, '-');

    // Check if slug is unique
    const existing = await db.product.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: { name: ['Product name already exists'] } }, { status: 400 });
    }

    const newProduct = await db.product.create({
      data: {
        name: data.name,
        slug,
        categorySlug: data.categorySlug,
        description: data.description,
        nutrition: JSON.stringify(data.nutrition),
        benefits: data.benefits,
        sizes: data.sizes,
        images: data.images,
        availability: data.availability,
        brochureUrl: data.brochureUrl || null,
      },
    });

    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    console.error('API products POST error:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}

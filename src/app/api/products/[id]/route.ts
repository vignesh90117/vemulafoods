import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db/dbClient';
import { z } from 'zod';

const productUpdateSchema = z.object({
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

// GET: Retrieve a specific product by ID or Slug
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Check if ID is a slug or an ID
    const product = await db.product.findFirst({
      where: {
        OR: [
          { id: id },
          { slug: id }
        ]
      }
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error('API product item GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}

// PUT: Update a specific product (Admin only)
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const result = productUpdateSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
    }

    const data = result.data;

    // Verify product exists
    const product = await db.product.findUnique({ where: { id } });
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Optional: Regenerate slug only if the name has changed
    let slug = product.slug;
    if (data.name !== product.name) {
      slug = data.name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/[\s_]+/g, '-')
        .replace(/-+/g, '-');
      
      const slugCollision = await db.product.findFirst({
        where: { slug, id: { not: id } }
      });
      if (slugCollision) {
        return NextResponse.json({ error: { name: ['Product name already exists'] } }, { status: 400 });
      }
    }

    const updatedProduct = await db.product.update({
      where: { id },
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

    return NextResponse.json(updatedProduct);
  } catch (error) {
    console.error('API product item PUT error:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

// DELETE: Delete a specific product (Admin only)
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    // Verify product exists
    const product = await db.product.findUnique({ where: { id } });
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    await db.product.delete({ where: { id } });
    return NextResponse.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('API product item DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}

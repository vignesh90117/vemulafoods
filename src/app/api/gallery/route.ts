import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db/dbClient';
import { z } from 'zod';

const gallerySchema = z.object({
  imageUrl: z.string().min(1, 'Image path is required'),
  caption: z.string().min(3, 'Caption must be at least 3 characters'),
  category: z.string().min(1, 'Category is required'),
});

// GET: Fetch gallery images
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    let queryArgs: any = {
      orderBy: { createdAt: 'desc' },
    };

    if (category && category !== 'all') {
      queryArgs.where = { category: category };
    }

    const items = await db.gallery.findMany(queryArgs);
    return NextResponse.json(items);
  } catch (error) {
    console.error('API gallery GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch gallery items' }, { status: 500 });
  }
}

// POST: Add gallery image (Admin only)
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const result = gallerySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
    }

    const newItem = await db.gallery.create({
      data: result.data,
    });

    return NextResponse.json(newItem, { status: 201 });
  } catch (error) {
    console.error('API gallery POST error:', error);
    return NextResponse.json({ error: 'Failed to add gallery item' }, { status: 500 });
  }
}

// DELETE: Delete gallery image (Admin only)
export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Gallery item ID is required' }, { status: 400 });
    }

    // Verify item exists
    const item = await db.gallery.findUnique({ where: { id } });
    if (!item) {
      return NextResponse.json({ error: 'Gallery item not found' }, { status: 404 });
    }

    await db.gallery.delete({ where: { id } });
    return NextResponse.json({ message: 'Gallery item deleted successfully' });
  } catch (error) {
    console.error('API gallery DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete gallery item' }, { status: 500 });
  }
}
